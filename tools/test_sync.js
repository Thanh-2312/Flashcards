// Kiểm tra luồng đồng bộ Supabase trong app.js + plan.js + index.html. Chạy: node tools/test_sync.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

// 1. Mọi ID giao diện đồng bộ trong app.js phải tồn tại trong index.html
const html = read('index.html');
const syncIds = [
  'modal-cloud-sync', 'btn-close-sync-modal', 'modal-sync-pulse',
  'modal-sync-status-text', 'modal-sync-last-time', 'btn-force-push', 'btn-force-pull',
  'sync-account-bar', 'sync-account-email', 'btn-sync-signout',
  'sync-auth-form', 'sync-email-input', 'sync-password-input', 'sync-auth-error',
  'btn-sync-signin', 'btn-sync-signup', 'sync-project-details', 'sync-project-summary',
  'supabase-url-input', 'supabase-key-input', 'btn-save-supabase-project', 'btn-clear-supabase-project'
];
syncIds.forEach(id => {
  assert.ok(html.includes(`id="${id}"`), `Thiếu id="${id}" trong index.html`);
});
assert.ok(!/firebase/i.test(html), 'index.html không còn nạp Firebase SDK');
assert.ok(html.includes('@supabase/supabase-js@2'), 'index.html phải nạp Supabase JS v2');
assert.ok(html.includes('supabase_config.js'), 'index.html phải nạp supabase_config.js');

// 2. Chạy thử app.js với mock DOM + mock Supabase client
function makeEl(id = '') {
  const listeners = {};
  return {
    id, value: '', textContent: '', innerHTML: '', hidden: false, open: false, disabled: false, paused: true,
    style: {}, dataset: {}, children: [], options: [],
    className: '',
    pause() {},
    classList: {
      _s: new Set(),
      add(...xs) { xs.forEach(x => this._s.add(x)); },
      remove(...xs) { xs.forEach(x => this._s.delete(x)); },
      toggle(x, f) { if (f === undefined ? !this._s.has(x) : f) { this._s.add(x); return true; } this._s.delete(x); return false; },
      contains(x) { return this._s.has(x); }
    },
    addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
    setAttribute() {}, getAttribute() { return null; },
    querySelector() { return makeEl(); }, querySelectorAll() { return []; },
    closest() { return null; }, contains() { return false; }, focus() {},
    appendChild() {}, remove() {}, scrollIntoView() {}
  };
}

const elCache = new Map();
const getEl = id => {
  if (!elCache.has(id)) elCache.set(id, makeEl(id));
  return elCache.get(id);
};

const ls = new Map();
const localStorageMock = {
  getItem: k => (ls.has(k) ? ls.get(k) : null),
  setItem: (k, v) => ls.set(k, String(v)),
  removeItem: k => ls.delete(k)
};

// Mock Supabase DB store + realtime callback
const dbRows = new Map(); // `${user_id}:${namespace}` -> row
let realtimeCb = null;
let authCb = null;
const mockUser = { id: 'user-111', email: 'thanh@example.com' };
let activeSession = { user: mockUser };

// Pre-seed remote cloud data from "PC"
dbRows.set('user-111:flashcards', {
  user_id: 'user-111',
  namespace: 'flashcards',
  updated_at: 2000,
  data: {
    updatedAt: 2000,
    dailySchemaV2: true,
    device: 'pc',
    progress: {
      'card-01': { interval: 7, boxLevel: 3, nextReviewDate: 9999999999999, lastReviewed: 2000, updatedAt: 2000 }
    },
    customCards: [
      { id: 'card-custom-pc', category: 'words', english: 'ubiquitous', vietnamese: 'phổ biến khắp nơi', frontText: 'Phones are __________.', interval: 1, boxLevel: 1, nextReviewDate: 2000, updatedAt: 2000 }
    ]
  }
});
dbRows.set('user-111:plan', {
  user_id: 'user-111',
  namespace: 'plan',
  updated_at: 3000,
  data: { updatedAt: 3000, examDate: '2027-06-15', results: { cam15_t1_listening: { band: 7.0, at: 3000 } } }
});
dbRows.set('user-111:settings', {
  user_id: 'user-111',
  namespace: 'settings',
  updated_at: 2500,
  data: { apiKey: 'AIzaTestKey123', model: 'gemini-3.8-flash', targetLevel: 'b2', updatedAt: 2500 }
});

let removedChannels = 0;
let signOutCalled = 0;
const mockSupabaseClient = {
  auth: {
    onAuthStateChange(cb) { authCb = cb; return { data: { subscription: { unsubscribe() {} } } }; },
    async getSession() { return { data: { session: activeSession }, error: null }; },
    async signInWithPassword({ email }) { activeSession = { user: { id: 'user-111', email } }; return { data: { user: activeSession.user, session: activeSession }, error: null }; },
    async signUp({ email }) { activeSession = { user: { id: 'user-111', email } }; return { data: { user: activeSession.user, session: activeSession }, error: null }; },
    async signOut() { signOutCalled++; activeSession = null; return { error: null }; }
  },
  from(table) {
    assert.strictEqual(table, 'user_sync');
    return {
      select() {
        return {
          async eq(_col, uid) {
            const rows = [];
            for (const row of dbRows.values()) if (row.user_id === uid) rows.push(row);
            return { data: rows, error: null };
          }
        };
      },
      async upsert(payload) {
        const list = Array.isArray(payload) ? payload : [payload];
        list.forEach(r => dbRows.set(`${r.user_id}:${r.namespace}`, r));
        return { error: null };
      }
    };
  },
  channel() {
    const ch = {
      on(_type, _filter, cb) { realtimeCb = cb; return ch; },
      subscribe(cb) { if (cb) cb('SUBSCRIBED'); return ch; }
    };
    return ch;
  },
  removeChannel() { removedChannels++; }
};

let reloadedSpeaking = 0;
let attachedPlanPush = null;
let receivedPlanRemote = null;

const documentMock = {
  readyState: 'complete',
  visibilityState: 'visible',
  activeElement: { tagName: 'BODY' },
  body: makeEl('body'),
  getElementById: getEl,
  querySelector: () => makeEl(),
  querySelectorAll: () => [],
  createElement: tag => makeEl(tag),
  addEventListener() {}
};

const sandbox = {
  console, setTimeout, clearTimeout, Date, Math, JSON, Set, Map, Array, Object, Promise, RegExp, Number, String, Boolean, Error,
  document: documentMock,
  localStorage: localStorageMock,
  navigator: { userAgent: 'Mozilla/5.0 (iPhone)', storage: { persist: () => Promise.resolve(true) }, clipboard: { writeText: () => Promise.resolve() } },
  location: { origin: 'https://thanh-2312.github.io', pathname: '/Flashcards/', search: '', hash: '' },
  history: { replaceState() {} },
  scrollTo() {},
  speechSynthesis: { cancel() {}, speak() {}, getVoices: () => [] },
  SpeechSynthesisUtterance: function (t) { this.text = t; },
  AudioContext: null,
  webkitAudioContext: null
};
sandbox.window = sandbox;
sandbox.window.SUPABASE_CONFIG = { url: 'https://demo.supabase.co', anonKey: 'sb_publishable_demo' };
sandbox.window.supabase = { createClient: (url, key) => { assert.strictEqual(url, 'https://demo.supabase.co'); assert.strictEqual(key, 'sb_publishable_demo'); return mockSupabaseClient; } };
sandbox.window.reloadSpeakingConfig = () => { reloadedSpeaking++; };
sandbox.window.todayModule = {
  attachCloud(pushFn, initialRemote) { attachedPlanPush = pushFn; receivedPlanRemote = initialRemote; },
  onCloudData(remote) { receivedPlanRemote = remote; },
  getState: () => ({ updatedAt: 4000, examDate: '2027-06-15' }),
  refresh() {}
};

vm.runInNewContext(read('app.js'), sandbox, { filename: 'app.js' });

(async () => {
  // Đợi initClient -> getSession -> onSignedIn -> pullAll hoàn tất
  await new Promise(r => setTimeout(r, 40));

  const sync = sandbox.window.appSync;
  assert.strictEqual(sync.fromBakedConfig, true, 'Phải tự đọc config gắn sẵn từ supabase_config.js');
  assert.strictEqual(sync.isConnected, true, 'Phải tự động kết nối khi có sẵn phiên đăng nhập');
  assert.strictEqual(getEl('sync-account-email').textContent, 'thanh@example.com');
  assert.strictEqual(getEl('sync-project-details').open, false, 'Đã gắn sẵn config thì ẩn khung nhập URL/Key');

  // Flashcards đã nhận tiến độ + thẻ tùy chỉnh từ PC
  const storedCards = JSON.parse(localStorageMock.getItem('minimal_flashcards_data_v6'));
  const card1 = storedCards.find(c => c.id === 'card-01');
  assert.strictEqual(card1.interval, 7, 'Tiến độ card-01 phải được tải từ Supabase');
  assert.ok(storedCards.some(c => c.id === 'card-custom-pc'), 'Thẻ custom từ PC phải được nhập về');

  // Plan đã được attach + nhận dữ liệu cloud
  assert.strictEqual(typeof attachedPlanPush, 'function', 'plan.js phải nhận hàm đẩy lên Supabase');
  assert.strictEqual(receivedPlanRemote.examDate, '2027-06-15', 'plan.js phải nhận lịch học từ Supabase');

  // Cài đặt Gemini AI đã tự động đồng bộ về thiết bị mới
  const spkCfg = JSON.parse(localStorageMock.getItem('speaking_gemini_config_v1'));
  assert.strictEqual(spkCfg.apiKey, 'AIzaTestKey123', 'Gemini API key phải tự đồng bộ về thiết bị mới');
  assert.strictEqual(reloadedSpeaking, 1, 'speaking.js phải được reload cấu hình mới');

  // Thêm thẻ mới qua bridge (trước đây gọi sai syncCardsToCloud) + đẩy thủ công lên Cloud
  sandbox.window.addWordCard({ english: 'ephemeral', vietnamese: 'ngắn ngủi', exampleEn: 'Fame is ephemeral.' });
  sync.pushProgressToCloud(true);
  await new Promise(r => setTimeout(r, 20));
  const pushedFc = dbRows.get('user-111:flashcards');
  assert.ok(pushedFc.data.customCards.some(c => c.english === 'ephemeral'), 'customCards phải chứa thẻ mới');
  assert.ok(!pushedFc.data.allCards, 'Không được gửi trùng lặp toàn bộ allCards built-in nặng');
  assert.strictEqual(dbRows.get('user-111:plan').data.updatedAt, 4000, 'Đẩy thủ công phải đẩy cả plan');

  // Realtime event từ máy khác cập nhật thẻ ngay lập tức mà không ghi đè thẻ mới hơn ở máy hiện tại
  assert.strictEqual(typeof realtimeCb, 'function', 'Phải đăng ký Supabase Realtime');
  realtimeCb({
    new: {
      namespace: 'flashcards',
      data: {
        updatedAt: Date.now() + 5000,
        dailySchemaV2: true,
        device: 'pc',
        progress: {
          'card-02': { interval: 14, boxLevel: 4, nextReviewDate: 8888888888888, lastReviewed: 9000, updatedAt: 9000 }
        },
        customCards: []
      }
    }
  });
  const afterRt = JSON.parse(localStorageMock.getItem('minimal_flashcards_data_v6'));
  assert.strictEqual(afterRt.find(c => c.id === 'card-02').interval, 14, 'Realtime phải cập nhật card-02');
  assert.strictEqual(afterRt.find(c => c.id === 'card-01').interval, 7, 'Realtime không được làm mất tiến độ card-01');

  // Đăng xuất phải dọn kênh realtime + tách plan.js
  await sync.signOut();
  assert.strictEqual(sync.isConnected, false);
  assert.strictEqual(attachedPlanPush, null);
  assert.ok(removedChannels >= 1 && signOutCalled === 1);

  console.log('test_sync.js: tất cả kiểm tra Supabase đều đạt!');
})().catch(err => {
  console.error(err);
  process.exit(1);
});
