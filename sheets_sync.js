
(() => {
  'use strict';
  const provider = 'fc_sync_provider_v1';
  const cfgKey = 'fc_sheets_config_v1';
  const baseKey = 'fc_sheets_base_v1';
  const cardsKey = 'minimal_flashcards_data_v6';
  const planKey = 'ielts_plan_v1';
  const maps = ['ielts_cambridge_progress_v2', 'ielts_listening_attempts_v1', 'ielts_course_drafts_v1'];
  const blobs = ['ielts_cambridge_saved_vocab', 'listening_saved_words', 'ielts_writing_draft_v1', 'speaking_user_state_v1', 'speaking_voice_stats_v1', 'roleplay_session_v1', 'minimal_flashcards_pref_v1', 'minimal_flashcards_gamify_v1'];
  const planInner = ['done','results','course','reviews'];
  const keys = [cardsKey,planKey,...maps,...blobs];
  const own = (o,k) => Object.hasOwn(o,k);
  const safe = k => typeof k === 'string' && k.length <= 250 && !['__proto__','constructor','prototype'].includes(k);
  const obj = x => x && typeof x === 'object' && !Array.isArray(x);
  const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch (_) { return fallback; } };
  const id = (...parts) => JSON.stringify(parts);
  function locate(key) {
    try {
      const p = JSON.parse(key);
      if (!Array.isArray(p) || !p.every(safe) || !keys.includes(p[0])) return null;
      const [k,f,s,e] = p;
      if (k === planKey) {
        if (p.length === 2 && !planInner.includes(f) && f !== 'updatedAt') return p;
        if (p.length === 3 && ['done','results'].includes(f)) return p;
        if (p.length === 4 && ['course','reviews'].includes(f) && ['writing','speaking'].includes(s) && e) return p;
      } else if (p.length === (blobs.includes(k) ? 1 : 2)) return p;
    } catch (_) {}
    return null;
  }
  function snapshot() {
    const out = new Map();
    const put = (p,v) => { const key = id(...p); if (locate(key)) out.set(key,JSON.stringify(v)); };
    for (const k of keys) {
      const v = read(k,null);
      if (v === null) continue;
      if (k === cardsKey) {
        if (Array.isArray(v)) for (const c of v) if (obj(c) && ['number','string'].includes(typeof c.id)) put([k,String(c.id)], c);
      } else if (k === planKey && obj(v)) {
        for (const [f,x] of Object.entries(v)) {
          if (['done','results'].includes(f) && obj(x)) for (const [s,y] of Object.entries(x)) put([k,f,s],y);
          else if (['course','reviews'].includes(f) && obj(x)) {
            for (const s of ['writing','speaking']) if (obj(x[s])) for (const [e,y] of Object.entries(x[s])) put([k,f,s,e],y);
          } else put([k,f],x);
        }
      } else if (maps.includes(k) && obj(v)) for (const [f,x] of Object.entries(v)) put([k,f],x);
      else if (blobs.includes(k)) put([k],v);
    }
    return out;
  }
  async function signature(value) {
    if (value == null) return '';
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))), b=>b.toString(16).padStart(2,'0')).join('');
  }
  function decode(rows) {
    const out = new Map(); const rejected = new Set();
    for (const row of rows) {
      const [key, previous, revision, operation, ...chunks] = row;
      const p = locate(key);
      if (!p || !/^[a-f0-9-]{36}$/.test(revision || '') || !['delete','put'].includes(operation)) continue;
      const current = out.get(key);
      if (current?.revision === revision) continue;
      if ((current?.revision || '') !== (previous && previous !== '-' ? previous : '')) { rejected.add(revision); continue; }
      const value = operation === 'delete' ? null : chunks.join('');
      if (value !== null) {
        try {
          const x = JSON.parse(value);
          if (p[0] === cardsKey && (!obj(x) || String(x.id) !== p[1])) continue;
        } catch (_) { continue; }
      }
      out.set(key,{revision,value});
    }
    return {out,rejected};
  }
  function materialize(changes) {
    const payloads = new Map();
    for (const [key,value] of changes) {
      const [k,...p] = locate(key);
      if (!p.length) { payloads.set(k,value === null ? null : JSON.parse(value)); continue; }
      if (!payloads.has(k)) {
        const before = read(k,k === cardsKey ? [] : {});
        payloads.set(k,k === cardsKey ? new Map((Array.isArray(before) ? before : []).filter(obj).map(c=>[String(c.id),c])) : obj(before) ? before : {});
      }
      const root = payloads.get(k);
      if (k === cardsKey) {
        if (value === null) root.delete(p[0]); else root.set(p[0],JSON.parse(value));
      } else {
        let current = root;
        for (const step of p.slice(0,-1)) { if (!own(current,step) || !obj(current[step])) current[step] = {}; current = current[step]; }
        if (value === null) delete current[p.at(-1)]; else current[p.at(-1)] = JSON.parse(value);
      }
    }
    for (const [k,value] of payloads) {
      if (value === null) localStorage.removeItem(k);
      else localStorage.setItem(k,JSON.stringify(value instanceof Map ? Array.from(value.values()) : value));
    }
  }
  const panel = document.getElementById('sheets-panel');
  if (!panel) return;
  const el = name => document.getElementById('sheets-'+name);
  const mode = () => localStorage.getItem(provider) === 'sheets';
  const say = message => { el('status').textContent = message; };
  const prefs = read(cfgKey,{});
  el('client').value = prefs.client || window.APP_CONFIG?.GOOGLE_DRIVE?.CLIENT_ID || read('speaking_gemini_config_v1',{}).driveClientId || '';
  el('turnoff').hidden = !mode();
  document.getElementById('legacy-supabase-sync').hidden = mode();
  if (!mode()) el('connect').textContent = 'Chọn Google Sheets';
  const setLink = sid => {
    const good = /^[\w-]{16,100}$/.test(sid || '');
    el('link').hidden = !good;
    if (good) el('link').href = 'https://docs.google.com/spreadsheets/d/'+sid+'/edit';
  };
  setLink(prefs.file);
  let token = '', expiresAt = 0, running = false, pending, sheet = '', clientID = '';
  let service;
  if (mode()) say('Kết nối lại Google để đồng bộ phiên học này. Bạn không cần mở Sheet.');
  async function request(url, method = 'GET', data) {
    if (!token || Date.now() >= expiresAt) throw new Error('Hãy bấm Kết nối Google để tiếp tục đồng bộ.');
    const response = await fetch(url,{method,headers:{Authorization:'Bearer '+token,...(data ? {'Content-Type':'application/json'} : {})},...(data ? {body:JSON.stringify(data)} : {})});
    if (!response.ok) {
      if (response.status === 401) { token = ''; throw new Error('Phiên Google đã hết hạn. Bấm Kết nối Google để tiếp tục.'); }
      if (response.status === 403) throw new Error('Google không cấp quyền. Kiểm tra tài khoản, API Drive/Sheets và cấu hình OAuth.');
      throw new Error('Google chưa đồng bộ được (HTTP '+response.status+'). Dữ liệu vẫn ở trên máy này.');
    }
    return response.status === 204 ? {} : response.json();
  }
  const drive = 'https://www.googleapis.com/drive/v3/files';
  let tabRange = '';
  const workbook = file => 'https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(file);
  const q = "trashed = false and mimeType = 'application/vnd.google-apps.spreadsheet' and appProperties has { key='purpose' and value='flashcardsStudyV1' }";
  async function checkFile(file) {
    const fields = '?fields=id,ownedByMe,trashed,appProperties,capabilities(canEdit)';
    const meta = await request(drive+'/'+encodeURIComponent(file)+fields);
    const perms = await request(drive+'/'+encodeURIComponent(file)+'/permissions?fields=nextPageToken,permissions(type,role,deleted)&pageSize=100');
    const p = perms.permissions;
    if (!meta.ownedByMe || meta.trashed || !meta.capabilities?.canEdit || meta.appProperties?.purpose !== 'flashcardsStudyV1' || perms.nextPageToken || p?.length !== 1 || p[0].type !== 'user' || p[0].role !== 'owner' || p[0].deleted) throw new Error('Sheet không còn riêng tư hoặc không thuộc tài khoản này. Không đọc hoặc ghi dữ liệu.');
  }
  async function connectFile() {
    const files = await request(drive+'?q='+encodeURIComponent(q)+'&fields=nextPageToken,files(id,ownedByMe)&pageSize=100');
    const mine = (files.files || []).filter(f=>f.ownedByMe);
    const expected = read(cfgKey,{}).file;
    if (expected && !mine.some(f=>f.id === expected)) throw new Error('Không tìm thấy Sheet đã kết nối. Hãy dùng đúng tài khoản Google và Client ID.');
    if (files.nextPageToken || mine.length > 1) throw new Error('Có nhiều Sheet Flashcards. Chưa đồng bộ để tránh trộn dữ liệu.');
    const file = mine.length ? mine[0] : await request(drive+'?fields=id','POST',{name:'Flashcards · Tiến độ học',mimeType:'application/vnd.google-apps.spreadsheet',appProperties:{purpose:'flashcardsStudyV1'}});
    if (!/^[\w-]{16,100}$/.test(file?.id || '')) throw new Error('Google chưa trả về Sheet hợp lệ.');
    await checkFile(file.id);
    const book = await request(workbook(file.id)+'?fields=sheets(properties(sheetId,title,index))');
    const tabs = (book.sheets || []).map(x=>x.properties).sort((a,b)=>a.index-b.index);
    if (tabs.length !== 1 || !tabs[0]?.title) throw new Error('Sheet đồng bộ cần đúng một tab dữ liệu.');
    tabRange = "'" + tabs[0].title.replace(/'/g,"''") + "'";
    return file.id;
  }
  const backup = () => {
    const blob = new Blob([JSON.stringify(Object.fromEntries(keys.map(k=>[k,read(k,null)])),null,2)],{type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href=url; a.download='flashcards-sao-luu-'+new Date().toISOString().slice(0,10)+'.json'; a.click();
    setTimeout(()=>URL.revokeObjectURL(url),10000);
  };
  function base() {
    const last = read(baseKey,{});
    return last.file === sheet && obj(last.entries) ? last.entries : {};
  }
  const setBase = entries => localStorage.setItem(baseKey,JSON.stringify({file:sheet,entries}));
  const record = async value => [value.revision,await signature(value.value)];
  async function sync() {
    if (running || !mode() || !sheet || !token) return;
    if (Date.now() >= expiresAt) { token = ''; say('Phiên Google hết hạn. Bấm Kết nối Google để tiếp tục.'); return; }
    running = true;
    try {
      await checkFile(sheet);
      const endpoint = workbook(sheet)+'/values/'; const url=endpoint+encodeURIComponent(tabRange);
      const r = await request(url);
      const {out:remote} = decode(r.values || []);
      const local = snapshot();
      const prior = base();
      const entries = {...prior};
      const upload = [];
      const incoming = new Map();
      let conflicts = 0;
      const firstJoin = !Object.keys(prior).length && remote.size > 0;
      for (const key of new Set([...local.keys(),...remote.keys(),...Object.keys(prior)])) {
        const value = local.get(key) ?? null;
        const other = remote.get(key);
        const before = own(prior,key) ? prior[key] : null;
        const h = await signature(value);
        if (other && value === other.value) { entries[key] = [other.revision,h]; continue; }
        if (firstJoin || (!before && other) || (before && other?.revision !== before[0])) {
          if (other) { incoming.set(key,other); if (value !== null && (!before || h !== before[1])) conflicts++; }
          continue;
        }
        if ((!before && value !== null) || (before && h !== before[1])) {
          const revision = crypto.randomUUID();
          const chunks = [];
          if (value !== null) for (let i=0; i<value.length;) {
            let end=Math.min(i+24000,value.length);
            const c=value.charCodeAt(end-1);
            if (end<value.length && c>=0xD800 && c<=0xDBFF) end--;
            chunks.push(value.slice(i,end)); i=end;
          }
          if (chunks.length>80) throw new Error('Một mục quá lớn để đồng bộ. Dữ liệu vẫn lưu trên máy.');
          upload.push({key,revision,h,row:[key,before?.[0] || '-',revision,value === null ? 'delete' : 'put',...chunks]});
        }
      }
      // Keep meaningful work on a second device, but never seed defaults over authoritative data.
      if (!firstJoin) {
        for (let i=0;i<upload.length;) {
          const b=[]; let size=0;
          while(i<upload.length && b.length<200) {
            const cost=JSON.stringify(upload[i].row).length;
            if(b.length && size+cost>300000) break;
            b.push(upload[i++]); size+=cost;
          }
          await request(endpoint+encodeURIComponent(tabRange+'!A:A')+':append?valueInputOption=RAW&insertDataOption=INSERT_ROWS','POST',{values:b.map(x=>x.row)});
        }
        if (upload.length) {
          const confirmed=decode((await request(url)).values || []);
          for (const write of upload) {
            const other=confirmed.out.get(write.key);
            if (other?.revision===write.revision && !confirmed.rejected.has(write.revision)) entries[write.key]=[write.revision,write.h];
            else if (other) { incoming.set(write.key,other); conflicts++; }
          }
        }
      }
      setBase(entries);
      pending = incoming.size ? {incoming,conflicts,observed:local} : null;
      el('apply').hidden = !pending;
      say(pending ? (conflicts ? 'Có mục khác giữa Sheet và máy này. Sao lưu trước khi nhận dữ liệu.' : 'Có tiến độ mới. Bấm Nhận dữ liệu để cập nhật.') : 'Đã đồng bộ lúc '+new Date().toLocaleTimeString('vi-VN')+'.');
    } catch (err) { say(err.message || 'Đồng bộ chưa hoàn tất.'); } finally { running=false; }
  }
  el('backup').addEventListener('click',backup);
  el('apply').addEventListener('click',async() => {
    if (running || !pending) return;
    const next=snapshot();
    const current=pending;
    for (const key of current.incoming.keys()) if (next.get(key)!==current.observed.get(key)) { await sync(); return; }
    if (current.conflicts && !window.confirm('Dữ liệu ở Sheet sẽ thay các mục khác nhau trên máy này. Hãy sao lưu nếu cần giữ bản trên máy. Tiếp tục?')) return;
    running=true;
    try {
      await checkFile(sheet);
      const entries=base();
      const changes=new Map();
      for (const [key,val] of current.incoming) { entries[key]=await record(val); changes.set(key,val.value); }
      const latest=snapshot();
      for (const key of changes.keys()) if(latest.get(key)!==next.get(key)) throw new Error('Dữ liệu vừa thay đổi. Bấm Đồng bộ ngay để lấy bản mới.');
      materialize(changes); setBase(entries);
      location.reload();
    } catch (err) { say(err.message); } finally { running=false; }
  });
  el('now').addEventListener('click',()=> token && sheet ? sync() : say('Hãy bấm Kết nối Google.'));
  el('turnoff').addEventListener('click',()=>{ localStorage.removeItem(provider); location.reload(); });
  el('connect').addEventListener('click',()=>{
    if (running) return;
    clientID=el('client').value.trim();
    if (!/^[a-zA-Z0-9_-]+\.apps\.googleusercontent\.com$/.test(clientID)) { say('Nhập Client ID của ứng dụng Google (không phải mật khẩu hay client secret).'); return; }
    if (!window.google?.accounts?.oauth2) { say('Chưa tải được kết nối Google. Kiểm tra mạng rồi thử lại.'); return; }
    if (!mode()) {
      if (!window.confirm('Google Sheets sẽ thay Supabase làm nơi đồng bộ trên trình duyệt này. Hãy tải hết tiến độ từ Supabase và sao lưu trước. Chuyển bây giờ?')) return;
      localStorage.setItem(cfgKey,JSON.stringify({client:clientID}));
      localStorage.setItem(provider,'sheets'); location.reload(); return;
    }
    try {
      service=google.accounts.oauth2.initTokenClient({
        client_id:clientID, scope:'https://www.googleapis.com/auth/drive.file', include_granted_scopes:false,
        error_callback:()=>say('Cửa sổ Google chưa hoàn tất. Bạn có thể thử kết nối lại.'),
        callback:async result=>{
          if (result.error || !result.access_token) { say('Google chưa cấp quyền. Không gửi dữ liệu.'); return; }
          token=result.access_token; expiresAt=Date.now()+Number(result.expires_in || 3500)*1000-15000;
          sheet=''; setLink(''); pending=null; el('apply').hidden=true; running=true;
          try {
            say('Đang kiểm tra Sheet riêng tư…');
            sheet=await connectFile();
            localStorage.setItem(cfgKey,JSON.stringify({file:sheet,client:clientID}));
            setLink(sheet);
          } catch (err) { say(err.message); }
          finally { running=false; }
          if (sheet) await sync();
        }
      });
      service.requestAccessToken({prompt:''});
    } catch (_) { say('Không mở được kết nối Google.'); }
  });
  setInterval(()=> { if(document.visibilityState==='visible') sync(); },55000);
  window.addEventListener('focus',sync);
  window.addEventListener('online',sync);
})();
