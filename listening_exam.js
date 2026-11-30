/**
 * ============================================================================
 * ENGNOVATE-STYLE IELTS LISTENING EXAM SIMULATOR
 * Supports all Cambridge IELTS 10–20 Listening tests in two modes:
 *   1. Standard Mode (Engnovate 1:1): count-up timer, per-part audio controls,
 *      review/preview modal, split-screen interactive transcript, Explain more,
 *      What's the trap?, highlight & sticky notes, print/PDF export.
 *   2. Real Exam Mode (Thi thật): pre-exam gate, continuous locked audio
 *      (no pause/seek, volume only), 30:00 countdown + 02:00 check phase,
 *      auto-submit on timeout.
 * ============================================================================
 */
(function () {
  'use strict';

  const ATTEMPTS_STORAGE_KEY = 'ielts_listening_attempts_v1';
  const DEFAULT_AUDIO_RELEASE_BASE = 'https://github.com/Thanh-2312/Flashcards/releases/download/v1.0-audio/';

  const LISTENING_BAND_TABLE = [
    { min: 39, max: 40, band: 9.0 },
    { min: 37, max: 38, band: 8.5 },
    { min: 35, max: 36, band: 8.0 },
    { min: 32, max: 34, band: 7.5 },
    { min: 30, max: 31, band: 7.0 },
    { min: 26, max: 29, band: 6.5 },
    { min: 23, max: 25, band: 6.0 },
    { min: 18, max: 22, band: 5.5 },
    { min: 16, max: 17, band: 5.0 },
    { min: 13, max: 15, band: 4.5 },
    { min: 10, max: 12, band: 4.0 },
    { min: 8, max: 9, band: 3.5 },
    { min: 6, max: 7, band: 3.0 },
    { min: 4, max: 5, band: 2.5 },
    { min: 2, max: 3, band: 2.0 },
    { min: 1, max: 1, band: 1.0 },
    { min: 0, max: 0, band: 0.0 }
  ];

  const state = {
    isOpen: false,
    test: null,
    mode: 'standard', // 'standard' | 'exam'
    viewMode: 'normal', // 'normal' | 'focus' | 'fullscreen'
    currentPartIndex: 0,
    currentQ: 1,
    practiceSectionRange: null, // [start, end] | null
    answers: {}, // { [qNum]: string }
    submitted: false,
    result: null, // { score, total, band, elapsedSec, date, details: { [qNum]: {...} } }
    examPhase: 'gate', // 'gate' | 'listening' | 'check' | 'done'
    examAudioPartIndex: 0,
    examVolume: 1.0,
    timerSec: 0,
    timerInterval: null,
    splitPct: 50,
    selectedDndCard: null, // { groupId, letter, text }
    audioPlayedParts: new Set(),
    isSingleAudioFile: false,
    audioEls: {}, // { [partIndex]: HTMLAudioElement } or { shared: HTMLAudioElement }
    examAudioEl: null,
    clueStopTimer: null,
    dropdownOpen: false,
    activeModal: null, // 'preview' | 'results' | 'picker' | null
    activePopover: null, // { type: 'explain' | 'trap', qNum, rect } | null
    stickyNotes: {}, // { [id]: { id, text, x, y, open } }
    openStickyId: null,
    noteCounter: 1,
    pendingSelectionRange: null,
    callbacks: {}
  };

  let rootEl = null;

  // --------------------------------------------------------------------------
  // UTILITIES
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatHMS(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return [h, m, sec].map(v => String(v).padStart(2, '0')).join(':');
  }

  function formatMS(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds || 0));
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }

  function resolveAudioSrc(src) {
    if (!src) return '';
    if (typeof window.resolveAudioUrl === 'function') {
      return window.resolveAudioUrl(src);
    }
    if (src.startsWith('http://') || src.startsWith('https://')) return src;
    return encodeURI(src);
  }

  function attachAudioErrorFallback(audioEl, rawSrc) {
    if (!audioEl || audioEl._engFallbackAttached) return;
    audioEl._engFallbackAttached = true;
    audioEl.addEventListener('error', () => {
      const currentSrc = audioEl.src || '';
      const releaseBase = (window.APP_CONFIG && window.APP_CONFIG.AUDIO_RELEASE_URL)
        ? window.APP_CONFIG.AUDIO_RELEASE_URL.replace(/\/$/, '') + '/'
        : DEFAULT_AUDIO_RELEASE_BASE;
      if (currentSrc && !currentSrc.includes('/releases/download/')) {
        const fileSource = rawSrc || currentSrc;
        const filename = decodeURIComponent(fileSource.split('/').pop().trim());
        if (filename && filename.length > 3) {
          audioEl.src = `${releaseBase}${encodeURIComponent(filename)}`;
          audioEl.load();
        }
      }
    });
  }

  function toast(msg) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg);
    }
  }

  // --------------------------------------------------------------------------
  // PERSISTENCE (SAVED ATTEMPTS)
  // --------------------------------------------------------------------------
  function loadAllAttempts() {
    try {
      const raw = localStorage.getItem(ATTEMPTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function getSavedAttempt(testId) {
    const map = loadAllAttempts();
    return map[testId] || null;
  }

  function saveAttempt(testId, payload) {
    try {
      const map = loadAllAttempts();
      map[testId] = payload;
      const keys = Object.keys(map);
      if (keys.length > 44) {
        keys.sort((a, b) => (map[a].savedAt || 0) - (map[b].savedAt || 0));
        while (keys.length > 44) {
          const oldest = keys.shift();
          delete map[oldest];
        }
      }
      localStorage.setItem(ATTEMPTS_STORAGE_KEY, JSON.stringify(map));
    } catch (e) {
      console.warn('[ListeningSim] Could not persist attempt:', e);
    }
  }

  // --------------------------------------------------------------------------
  // DATA NORMALIZATION HELPERS
  // --------------------------------------------------------------------------
  function getParts() {
    return state.test?.listening?.parts || [];
  }

  function getPartGroups(part) {
    if (!part) return [];
    if (Array.isArray(part.groups) && part.groups.length > 0) return part.groups;
    if (Array.isArray(part.questions) && part.questions.length > 0) {
      const qs = part.questions;
      return [{
        range: [qs[0].q, qs[qs.length - 1].q],
        type: qs[0].type || 'fill',
        instruction: `Questions ${qs[0].q}-${qs[qs.length - 1].q}`,
        options: null,
        image: null,
        questions: qs
      }];
    }
    return [];
  }

  function getAllQuestions() {
    const out = [];
    getParts().forEach((part, pIdx) => {
      const pNum = part.n || part.part || (pIdx + 1);
      getPartGroups(part).forEach(group => {
        (group.questions || []).forEach(q => {
          out.push({ q, group, part, pNum, pIdx });
        });
      });
    });
    return out;
  }

  function getPartQuestionNumbers(pIdx) {
    const part = getParts()[pIdx];
    if (!part) return [];
    const nums = [];
    getPartGroups(part).forEach(g => {
      (g.questions || []).forEach(q => nums.push(Number(q.q)));
    });
    if (nums.length > 0) return nums;
    const start = pIdx * 10 + 1;
    return Array.from({ length: 10 }, (_, i) => start + i);
  }

  function findPartIndexForQuestion(qNum) {
    const parts = getParts();
    for (let i = 0; i < parts.length; i++) {
      if (getPartQuestionNumbers(i).includes(Number(qNum))) return i;
    }
    return Math.min(Math.max(0, Math.floor((qNum - 1) / 10)), Math.max(0, parts.length - 1));
  }

  function parseOption(opt, idx) {
    const str = String(opt || '').trim();
    const m = str.match(/^([A-Z])[\.\)\:\s]+(.+)$/i);
    if (m) {
      return { letter: m[1].toUpperCase(), text: m[2].trim(), full: `${m[1].toUpperCase()}. ${m[2].trim()}` };
    }
    const letter = String.fromCharCode(65 + idx);
    return { letter, text: str, full: `${letter}. ${str}` };
  }

  // --------------------------------------------------------------------------
  // GRADING & BAND SCORE
  // --------------------------------------------------------------------------
  function normalizeAnswer(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()'"]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractLetterTokens(str) {
    const cleaned = String(str || '').toUpperCase().replace(/\bAND\b/g, ' ').replace(/[&,;\/\s]+/g, ' ').trim();
    if (!cleaned) return null;
    const tokens = cleaned.split(/\s+/);
    if (tokens.every(t => /^[A-Z]$/.test(t))) {
      return Array.from(new Set(tokens)).sort();
    }
    if (/^[A-Z]{2,4}$/.test(cleaned)) {
      return Array.from(new Set(cleaned.split(''))).sort();
    }
    return null;
  }

  function checkAnswer(userAns, acceptedList) {
    const rawUser = String(userAns || '').trim();
    if (!rawUser) return false;
    const uNorm = normalizeAnswer(rawUser);
    if (!uNorm) return false;

    const list = Array.isArray(acceptedList) ? acceptedList : [acceptedList];
    const uLetters = extractLetterTokens(rawUser);

    return list.some(acc => {
      if (acc === null || acc === undefined) return false;
      const accStr = String(acc).trim();
      if (!accStr) return false;

      if (uNorm === normalizeAnswer(accStr)) return true;

      if (uLetters) {
        const aLetters = extractLetterTokens(accStr);
        if (aLetters && aLetters.length === uLetters.length && aLetters.every((v, i) => v === uLetters[i])) {
          return true;
        }
      }

      if (accStr.includes('/')) {
        const slashParts = accStr.split('/').map(p => normalizeAnswer(p));
        if (slashParts.includes(uNorm)) return true;
      }

      const withoutParen = accStr.replace(/\([^)]*\)/g, ' ').trim();
      if (withoutParen && normalizeAnswer(withoutParen) === uNorm) return true;
      const withParen = accStr.replace(/[()]/g, ' ').trim();
      if (withParen && normalizeAnswer(withParen) === uNorm) return true;

      return false;
    });
  }

  function calculateListeningBand(score, total) {
    const scaled = Math.round((score / Math.max(1, total)) * 40);
    for (const row of LISTENING_BAND_TABLE) {
      if (scaled >= row.min && scaled <= row.max) return row.band;
    }
    return 0.0;
  }

  function formatBandDisplay(band) {
    return Number.isInteger(band) ? String(band) : band.toFixed(1);
  }

  // --------------------------------------------------------------------------
  // AUDIO MANAGEMENT
  // --------------------------------------------------------------------------
  function detectSingleAudioFile() {
    const parts = getParts();
    if (parts.length <= 1) return false;
    const urls = parts.map(p => resolveAudioSrc(p.audio?.src || p.audio_src || '')).filter(Boolean);
    return urls.length > 1 && new Set(urls).size === 1;
  }

  function stopAllAudio() {
    if (state.clueStopTimer) {
      clearInterval(state.clueStopTimer);
      state.clueStopTimer = null;
    }
    Object.values(state.audioEls).forEach(el => {
      if (el && !el.paused) el.pause();
    });
    if (state.examAudioEl && !state.examAudioEl.paused) {
      state.examAudioEl.pause();
    }
  }

  function destroyAudioElements() {
    stopAllAudio();
    state.audioEls = {};
    state.examAudioEl = null;
  }

  function getOrCreateStandardAudio(partIndex) {
    const parts = getParts();
    const key = state.isSingleAudioFile ? 'shared' : String(partIndex);
    if (state.audioEls[key]) return state.audioEls[key];

    const part = parts[partIndex] || parts[0];
    const rawSrc = part?.audio?.src || part?.audio_src || '';
    const el = document.createElement('audio');
    el.className = 'eng-l-native-audio';
    el.controls = true;
    el.preload = 'metadata';
    el.src = resolveAudioSrc(rawSrc);
    attachAudioErrorFallback(el, rawSrc);

    el.addEventListener('play', () => {
      // Pause any other part audio
      Object.entries(state.audioEls).forEach(([k, other]) => {
        if (k !== key && other && !other.paused) other.pause();
      });
      const markIdx = state.isSingleAudioFile ? state.currentPartIndex : partIndex;
      state.audioPlayedParts.add(markIdx);
      const wrap = el.closest('.eng-l-audio-wrap');
      if (wrap) {
        wrap.classList.remove('is-waiting');
        const hint = wrap.querySelector('.eng-l-audio-hint');
        if (hint) hint.style.display = 'none';
      }
    });

    el.addEventListener('loadedmetadata', () => {
      if (state.submitted) {
        interpolateTimestampsIfNeeded(state.isSingleAudioFile ? state.currentPartIndex : partIndex, el.duration);
      }
    });

    el.addEventListener('timeupdate', () => {
      if (state.submitted) {
        syncTranscriptHighlight(el.currentTime);
      }
    });

    state.audioEls[key] = el;
    return el;
  }

  function startExamAudioFromPart(partIndex) {
    const parts = getParts();
    const part = parts[partIndex];
    if (!part) return;

    state.examAudioPartIndex = partIndex;
    if (!state.examAudioEl) {
      const el = document.createElement('audio');
      el.preload = 'auto';
      el.volume = state.examVolume;
      el.addEventListener('timeupdate', () => updateLockedAudioBarUI());
      el.addEventListener('loadedmetadata', () => updateLockedAudioBarUI());
      el.addEventListener('ended', () => {
        if (!state.isOpen || state.mode !== 'exam' || state.submitted) return;
        const nextIdx = state.examAudioPartIndex + 1;
        if (!state.isSingleAudioFile && nextIdx < getParts().length) {
          toast(`Hết Part ${state.examAudioPartIndex + 1} — Tự động chuyển sang Part ${nextIdx + 1}...`);
          startExamAudioFromPart(nextIdx);
          updateLockedAudioBarUI();
        } else {
          enterExamCheckPhase();
        }
      });
      state.examAudioEl = el;
    }

    const rawSrc = part.audio?.src || part.audio_src || '';
    const resolved = resolveAudioSrc(rawSrc);
    if (state.examAudioEl.src !== resolved) {
      state.examAudioEl.src = resolved;
      state.examAudioEl._engFallbackAttached = false;
      attachAudioErrorFallback(state.examAudioEl, rawSrc);
    }
    state.examAudioEl.volume = state.examVolume;
    state.examAudioEl.play().catch(err => {
      console.warn('[ListeningSim] Exam audio autoplay prevented:', err);
      toast('Trình duyệt chặn phát audio tự động. Vui lòng bấm Bắt đầu lại.');
    });
  }

  function updateLockedAudioBarUI() {
    if (!rootEl || state.mode !== 'exam' || state.submitted) return;
    const fill = rootEl.querySelector('.eng-l-locked-progress-fill');
    const timeEl = rootEl.querySelector('.eng-l-locked-time');
    const eqEl = rootEl.querySelector('.eng-l-eq-text');
    const audio = state.examAudioEl;
    if (!audio) return;

    const cur = audio.currentTime || 0;
    const dur = audio.duration || 0;
    if (fill) {
      fill.style.width = dur > 0 ? `${Math.min(100, (cur / dur) * 100)}%` : '0%';
    }
    if (timeEl) {
      timeEl.textContent = `${formatMS(cur)} / ${dur > 0 ? formatMS(dur) : '--:--'}`;
    }
    if (eqEl) {
      if (state.examPhase === 'check') {
        eqEl.textContent = 'Hết audio • Đang kiểm tra đáp án';
      } else if (state.isSingleAudioFile) {
        eqEl.textContent = 'Đang phát liên tục (Toàn bài • Không thể tua)';
      } else {
        eqEl.textContent = `Đang phát Part ${state.examAudioPartIndex + 1}/${getParts().length} • Không thể tua`;
      }
    }
  }

  function enterExamCheckPhase() {
    if (state.examPhase === 'check' || state.submitted) return;
    state.examPhase = 'check';
    if (state.examAudioEl && !state.examAudioEl.paused) {
      state.examAudioEl.pause();
    }
    state.timerSec = Math.min(state.timerSec > 0 ? state.timerSec : 120, 120);
    toast('Đã phát xong toàn bộ Audio! Bạn có 02:00 để kiểm tra lại đáp án.');
    updateTimerDOM();
    updateLockedAudioBarUI();
  }

  // --------------------------------------------------------------------------
  // TIMER
  // --------------------------------------------------------------------------
  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function startTimer() {
    stopTimer();
    state.timerInterval = setInterval(() => {
      if (!state.isOpen || state.submitted) return;
      if (state.mode === 'exam') {
        if (state.examPhase === 'gate') return;
        if (state.timerSec > 0) {
          state.timerSec -= 1;
          updateTimerDOM();
        }
        if (state.timerSec <= 0) {
          if (state.examPhase === 'listening') {
            enterExamCheckPhase();
          } else if (state.examPhase === 'check') {
            stopTimer();
            toast('Hết thời gian làm bài! Hệ thống tự động nộp bài.');
            submitExam(true);
          }
        }
      } else {
        state.timerSec += 1;
        updateTimerDOM();
      }
    }, 1000);
  }

  function updateTimerDOM() {
    if (!rootEl) return;
    const timerEl = rootEl.querySelector('.eng-l-timer');
    const phaseEl = rootEl.querySelector('.eng-l-phase-pill');
    if (!timerEl) return;

    const textSpan = timerEl.querySelector('.eng-l-timer-text');
    if (state.mode === 'exam' && !state.submitted) {
      if (textSpan) textSpan.textContent = formatMS(state.timerSec);
      timerEl.classList.toggle('is-warning', state.timerSec <= 300 && state.timerSec > 120);
      timerEl.classList.toggle('is-danger', state.timerSec <= 120);
      if (phaseEl) {
        phaseEl.style.display = 'inline-flex';
        phaseEl.classList.toggle('is-check', state.examPhase === 'check');
        phaseEl.textContent = state.examPhase === 'check' ? 'Kiểm tra đáp án' : 'Thi thật';
      }
    } else {
      const displaySec = state.submitted && state.result ? state.result.elapsedSec : state.timerSec;
      if (textSpan) textSpan.textContent = formatHMS(displaySec);
      timerEl.classList.remove('is-warning', 'is-danger');
      if (phaseEl) phaseEl.style.display = 'none';
    }
  }

  // --------------------------------------------------------------------------
  // TRANSCRIPT TIMESTAMP INTERPOLATION & EVIDENCE MATCHING
  // --------------------------------------------------------------------------
  function interpolateTimestampsIfNeeded(partIdx, totalDuration) {
    const part = getParts()[partIdx];
    if (!part || !Array.isArray(part.segments) || part.segments.length === 0) return;
    if (!totalDuration || totalDuration <= 0 || isNaN(totalDuration)) return;
    if (part.segments.some(s => s.end > 0)) return;

    let totalWords = 0;
    const counts = part.segments.map(s => {
      const c = Math.max(1, (String(s.text || '').match(/\S+/g) || []).length);
      totalWords += c;
      return c;
    });
    if (totalWords === 0) return;

    let cursor = 0;
    part.segments.forEach((seg, i) => {
      const dur = (counts[i] / totalWords) * totalDuration;
      seg.start = Math.round(cursor * 10) / 10;
      cursor += dur;
      seg.end = Math.round(cursor * 10) / 10;
    });
  }

  function syncTranscriptHighlight(currentTime) {
    if (!rootEl) return;
    const pane = rootEl.querySelector('.eng-l-transcript-pane');
    if (!pane) return;
    const spans = pane.querySelectorAll('.eng-l-sentence[data-start]');
    spans.forEach(sp => {
      const st = parseFloat(sp.dataset.start || '0');
      const en = parseFloat(sp.dataset.end || '0');
      const active = en > st && currentTime >= st && currentTime <= en;
      sp.classList.toggle('is-playing', active);
    });
  }

  function cleanQuote(raw) {
    return String(raw || '')
      .replace(/\(Q\d+\)/gi, '')
      .replace(/^[A-Z\s]+:\s*/, '')
      .replace(/^\.\.\./, '')
      .replace(/\.\.\.$/, '')
      .trim();
  }

  function extractQuoteCandidates(raw) {
    const cleaned = String(raw || '').replace(/\(Q\d+\)/gi, '').trim();
    if (!cleaned) return [];
    const parts = cleaned
      .split(/(?:\.\.\.|[A-Z][A-Z\s]{1,20}:)/)
      .map(s => s.trim())
      .filter(s => s.length >= 6);
    const full = cleanQuote(cleaned);
    if (full.length >= 6 && !parts.includes(full)) parts.unshift(full);
    return parts;
  }

  function buildHighlightedTranscriptHtml(part, partIdx) {
    const segments = part?.segments || [];
    if (segments.length === 0) {
      return `<p style="color:#666;font-style:italic;">Bài thi này chưa có dữ liệu transcript cho Part ${part?.n || partIdx + 1}.</p>`;
    }

    const audio = getOrCreateStandardAudio(partIdx);
    if (audio && audio.duration > 0) {
      interpolateTimestampsIfNeeded(partIdx, audio.duration);
    }

    // Pass 1: Match evidence quotes across all segments first
    const segMatches = {}; // segIndex -> [{ qNum, start, len }]
    const matchedByQuote = new Set();
    const questionsInPart = [];

    getPartGroups(part).forEach(g => {
      (g.questions || []).forEach(q => {
        questionsInPart.push(q);
        const candidates = extractQuoteCandidates(q.evidence?.quote);
        for (let sIdx = 0; sIdx < segments.length; sIdx++) {
          const segText = String(segments[sIdx].text || '');
          const segLower = segText.toLowerCase();
          let found = null;
          for (const cand of candidates) {
            const pos = segLower.indexOf(cand.toLowerCase());
            if (pos !== -1) {
              found = { qNum: q.q, start: pos, len: cand.length };
              break;
            }
          }
          if (found) {
            if (!segMatches[sIdx]) segMatches[sIdx] = [];
            segMatches[sIdx].push(found);
            matchedByQuote.add(q.q);
            break;
          }
        }
      });
    });

    // Pass 2: For questions not matched by quote, match by evidence timestamp or seg ID
    const segFallbackBadges = {}; // segIndex -> [qNum]
    questionsInPart.forEach(q => {
      if (matchedByQuote.has(q.q)) return;
      const ev = q.evidence || {};
      let targetIdx = -1;
      if (ev.start > 0) {
        targetIdx = segments.findIndex(s => s.end > 0 && ev.start >= s.start - 1.5 && ev.start <= s.end + 1.5);
      }
      if (targetIdx === -1) {
        const segIds = Array.isArray(ev.seg) ? ev.seg : (ev.seg ? [ev.seg] : []);
        targetIdx = segments.findIndex(s => segIds.includes(s.id));
      }
      if (targetIdx !== -1) {
        if (!segFallbackBadges[targetIdx]) segFallbackBadges[targetIdx] = [];
        segFallbackBadges[targetIdx].push(q.q);
      }
    });

    return segments.map((seg, idx) => {
      const text = String(seg.text || '');
      const speakerHtml = seg.speaker ? `<span class="eng-l-speaker-tag">${escapeHtml(seg.speaker)}:</span>` : '';
      let renderedText = escapeHtml(text);

      const qMatches = segMatches[idx] || [];
      if (qMatches.length > 0) {
        const first = qMatches[0];
        const before = escapeHtml(text.slice(0, first.start));
        const mid = escapeHtml(text.slice(first.start, first.start + first.len));
        const after = escapeHtml(text.slice(first.start + first.len));
        const badges = qMatches.map(m => `<span class="eng-l-ev-num" data-jump-q="${m.qNum}" title="Xem câu ${m.qNum}">${m.qNum}</span>`).join('');
        renderedText = `${before}<span class="eng-l-ev-hl">${mid}</span>${badges}${after}`;
      } else if (segFallbackBadges[idx] && segFallbackBadges[idx].length > 0) {
        const badges = segFallbackBadges[idx].map(n => `<span class="eng-l-ev-num" data-jump-q="${n}" title="Xem câu ${n}">${n}</span>`).join('');
        renderedText = `<span class="eng-l-ev-hl">${renderedText}</span>${badges}`;
      }

      const start = Number(seg.start || 0);
      const end = Number(seg.end || 0);
      return `<p class="eng-l-sentence-p">${speakerHtml}<span class="eng-l-sentence" data-start="${start}" data-end="${end}" title="Click to play from here">${renderedText}</span></p>`;
    }).join('');
  }

  // --------------------------------------------------------------------------
  // QUESTION RENDERING (ALL ENG-LISTENING FORMATS)
  // --------------------------------------------------------------------------
  function renderInlineFeedback(qNum) {
    if (!state.submitted || !state.result) return '';
    const detail = state.result.details[qNum];
    if (!detail) return '';
    const icon = detail.isCorrect
      ? `<span class="eng-l-mark-ok">✓</span>`
      : `<span class="eng-l-mark-bad">×</span>`;
    const ansLabel = `<span class="eng-l-correct-ans">Answer: ${escapeHtml(detail.correctDisplay)}</span>`;
    return `
      <span class="eng-l-feedback-inline">
        ${icon}
        ${ansLabel}
        <button type="button" class="eng-l-explain-btn" data-explain-q="${qNum}">Explain more ▶</button>
        <button type="button" class="eng-l-trap-btn" data-trap-q="${qNum}">What's the trap? 💡</button>
      </span>
    `;
  }

  function renderQBadge(qNum) {
    let cls = 'eng-l-qnum';
    if (state.submitted && state.result && state.result.details[qNum]) {
      cls += state.result.details[qNum].isCorrect ? ' is-correct' : ' is-incorrect';
    }
    return `<strong class="${cls}" id="eng-qnum-${qNum}" data-q="${qNum}">${qNum}</strong>`;
  }

  function renderFillInput(qNum) {
    const val = state.answers[qNum] || '';
    const ro = state.submitted ? 'readonly' : '';
    return `<input type="text" class="eng-l-input" id="eng-input-${qNum}" data-q="${qNum}" value="${escapeHtml(val)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" ${ro}>`;
  }

  function renderStemWithInlineBlank(q) {
    const qNum = q.q;
    const rawStem = String(q.stem || q.question || q.label || '');
    const badge = renderQBadge(qNum);
    const input = renderFillInput(qNum);
    const fb = renderInlineFeedback(qNum);

    // Replace [ Q1 ], [Q1], or ____ with inline badge + input (+ review feedback)
    const blankRegex = /\[\s*Q?\d+\s*\]|_{3,}/i;
    if (blankRegex.test(rawStem)) {
      const parts = rawStem.split(blankRegex);
      const head = escapeHtml(parts[0]);
      const tail = escapeHtml(parts.slice(1).join(''));
      return `${head}${badge}${input}${tail}${fb}`;
    }

    if (/^Question\s+\d+$/i.test(rawStem.trim()) || !rawStem.trim()) {
      return `${badge}${input}${fb}`;
    }

    return `${escapeHtml(rawStem)} ${badge}${input}${fb}`;
  }

  function renderFillGroup(group) {
    const qs = group.questions || [];
    // Detect Part 1 "Label: Value" rows
    const colonRows = qs.map(q => {
      const stem = String(q.stem || q.question || '');
      const m = stem.match(/^([^:]{2,55}):\s*(.+)$/);
      return m ? { label: m[1].trim(), value: m[2].trim(), q } : null;
    });
    const colonCount = colonRows.filter(Boolean).length;
    const isTableLike = qs.length >= 3 && colonCount >= Math.ceil(qs.length * 0.5);

    if (isTableLike) {
      let html = `<table class="eng-l-form-table"><tbody>`;
      let i = 0;
      while (i < qs.length) {
        const row = colonRows[i];
        if (!row) {
          html += `<tr><td colspan="2">${renderStemWithInlineBlank(qs[i])}</td></tr>`;
          i++;
          continue;
        }
        // Merge consecutive rows sharing the exact same label
        const label = row.label;
        const groupedItems = [{ ...qs[i], stem: row.value }];
        let j = i + 1;
        while (j < qs.length && colonRows[j] && colonRows[j].label.toLowerCase() === label.toLowerCase()) {
          groupedItems.push({ ...qs[j], stem: colonRows[j].value });
          j++;
        }
        html += `<tr><td>${escapeHtml(label)}:</td><td>${groupedItems.map(item => `<div class="eng-l-form-line">${renderStemWithInlineBlank(item)}</div>`).join('')}</td></tr>`;
        i = j;
      }
      html += `</tbody></table>`;
      return html;
    }

    // Notes / Bullet completion box
    return `
      <div class="eng-l-notes-box">
        <ul class="eng-l-notes-list">
          ${qs.map(q => `<li>${renderStemWithInlineBlank(q)}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  function renderMcqOrMultiGroup(group) {
    const qs = group.questions || [];
    const groupType = group.type || 'mcq';
    let html = '';
    let idx = 0;

    while (idx < qs.length) {
      const q = qs[idx];
      const qType = q.type || groupType;
      const options = (q.options && q.options.length > 0) ? q.options : (group.options || []);

      // If no options exist in data, render as clean inline input
      if (!options || options.length === 0) {
        html += `<div class="eng-l-form-line" style="margin:12px 0;">${renderStemWithInlineBlank(q)}</div>`;
        idx++;
        continue;
      }

      if (qType === 'mcq_multi') {
        // Check if consecutive questions share the same stem (e.g., Q11 & Q12 Choose TWO)
        const baseStem = String(q.stem || '').replace(/\(\d+\s*[&,]\s*\d+\)/g, '').trim();
        const sharedQs = [q];
        let j = idx + 1;
        while (j < qs.length) {
          const nextStem = String(qs[j].stem || '').replace(/\(\d+\s*[&,]\s*\d+\)/g, '').trim();
          if (nextStem && nextStem === baseStem) {
            sharedQs.push(qs[j]);
            j++;
          } else {
            break;
          }
        }

        const limit = sharedQs.length > 1 ? sharedQs.length : 2;
        const qNums = sharedQs.map(item => item.q);
        const primaryQ = qNums[0];
        const selectedLetters = new Set();
        qNums.forEach(n => {
          const tokens = extractLetterTokens(state.answers[n] || '') || [];
          tokens.forEach(t => selectedLetters.add(t));
        });

        const badgesHtml = qNums.map(n => renderQBadge(n)).join(' ');
        const feedbackHtml = qNums.map(n => renderInlineFeedback(n)).join(' ');

        html += `<div class="eng-l-mcq-block" data-multi-qs="${qNums.join(',')}" data-limit="${limit}">`;
        html += `<div class="eng-l-mcq-stem">${badgesHtml} ${escapeHtml(q.stem || '')} ${feedbackHtml}</div>`;
        options.forEach((opt, oIdx) => {
          const parsed = parseOption(opt, oIdx);
          const isChecked = selectedLetters.has(parsed.letter);
          const isDisabled = state.submitted || (!isChecked && selectedLetters.size >= limit);
          html += `
            <label class="eng-l-option ${isDisabled && !state.submitted ? 'is-disabled-opt' : ''}">
              <span class="eng-l-opt-letter">${parsed.letter}</span>
              <input type="checkbox"
                     data-multi-group="${primaryQ}"
                     data-multi-qs="${qNums.join(',')}"
                     data-limit="${limit}"
                     value="${parsed.letter}"
                     ${isChecked ? 'checked' : ''}
                     ${isDisabled ? 'disabled' : ''}>
              <span>${escapeHtml(parsed.text)}</span>
            </label>
          `;
        });
        html += `</div>`;
        idx = j;
        continue;
      }

      // Single-select MCQ (radio)
      const savedVal = String(state.answers[q.q] || '').toUpperCase().trim();
      html += `<div class="eng-l-mcq-block">`;
      html += `<div class="eng-l-mcq-stem">${renderQBadge(q.q)} ${escapeHtml(q.stem || '')} ${renderInlineFeedback(q.q)}</div>`;
      options.forEach((opt, oIdx) => {
        const parsed = parseOption(opt, oIdx);
        const isChecked = savedVal === parsed.letter;
        html += `
          <label class="eng-l-option">
            <span class="eng-l-opt-letter">${parsed.letter}</span>
            <input type="radio"
                   name="eng_mcq_${q.q}"
                   data-q="${q.q}"
                   value="${parsed.letter}"
                   ${isChecked ? 'checked' : ''}
                   ${state.submitted ? 'disabled' : ''}>
            <span>${escapeHtml(parsed.text)}</span>
          </label>
        `;
      });
      html += `</div>`;
      idx++;
    }

    return html;
  }

  function renderMatchDndGroup(group, groupId) {
    const qs = group.questions || [];
    const options = group.options || [];
    if (options.length === 0) {
      return renderFillGroup(group);
    }

    const parsedOptions = options.map((opt, idx) => parseOption(opt, idx));
    const usedLetters = new Set();
    qs.forEach(q => {
      const val = String(state.answers[q.q] || '').toUpperCase().trim();
      if (val) usedLetters.add(val);
    });

    const leftHtml = qs.map(q => {
      const val = String(state.answers[q.q] || '').toUpperCase().trim();
      const matchedOpt = parsedOptions.find(o => o.letter === val);
      const isFilled = Boolean(val);
      return `
        <div class="eng-l-dnd-row">
          <span class="eng-l-dnd-stem">• ${escapeHtml(q.stem || q.label || `Item ${q.q}`)}</span>
          <div class="eng-l-drop-zone ${isFilled ? 'is-filled' : ''}"
               data-drop-q="${q.q}"
               data-group-id="${groupId}">
            ${renderQBadge(q.q)}
            ${isFilled
              ? `<span>${escapeHtml(matchedOpt ? matchedOpt.full : val)}</span>${!state.submitted ? `<button type="button" class="eng-l-drop-clear" data-clear-q="${q.q}" title="Xóa">×</button>` : ''}`
              : `<span class="eng-l-drop-placeholder">Drop answer here</span>`
            }
          </div>
          ${renderInlineFeedback(q.q)}
        </div>
      `;
    }).join('');

    const rightHtml = `
      <div class="eng-l-dnd-panel">
        <div class="eng-l-dnd-hint">Drag an option into a blank, or click an option and then a blank.</div>
        ${parsedOptions.map(opt => {
          const isUsed = usedLetters.has(opt.letter);
          const isSelected = state.selectedDndCard && state.selectedDndCard.groupId === groupId && state.selectedDndCard.letter === opt.letter;
          return `
            <div class="eng-l-dnd-card ${isUsed ? 'is-used' : ''} ${isSelected ? 'is-selected' : ''}"
                 draggable="${!state.submitted && !isUsed}"
                 data-dnd-group="${groupId}"
                 data-dnd-letter="${opt.letter}"
                 data-dnd-text="${escapeHtml(opt.full)}">
              <strong>${opt.letter}.</strong> ${escapeHtml(opt.text)}
            </div>
          `;
        }).join('')}
      </div>
    `;

    return `
      <div class="eng-l-dnd-layout">
        <div class="eng-l-dnd-questions">${leftHtml}</div>
        ${rightHtml}
      </div>
    `;
  }

  function renderQuestionGroupHtml(group, partIdx, gIdx) {
    const range = group.range || [];
    const heading = range.length === 2 ? `Questions ${range[0]}-${range[1]}` : (group.instruction || 'Questions');
    const groupId = `p${partIdx}_g${gIdx}`;
    const qType = group.type || 'fill';

    let bodyHtml = '';
    if (qType === 'match' && group.options && group.options.length > 0) {
      bodyHtml = renderMatchDndGroup(group, groupId);
    } else if (qType === 'mcq' || qType === 'mcq_multi') {
      bodyHtml = renderMcqOrMultiGroup(group);
    } else {
      bodyHtml = renderFillGroup(group);
    }

    if (group.image) {
      bodyHtml = `
        <div class="eng-l-img-split">
          <div class="eng-l-img-wrap">
            <img src="${escapeHtml(group.image)}" alt="Listening diagram">
          </div>
          <div>${bodyHtml}</div>
        </div>
      `;
    }

    const isFocused = state.practiceSectionRange && range.length === 2
      && state.practiceSectionRange[0] === range[0] && state.practiceSectionRange[1] === range[1];

    return `
      <section class="eng-l-q-section">
        <div class="eng-l-group-header">
          <h2>${escapeHtml(heading)}</h2>
          ${range.length === 2 ? `
            <button type="button" class="eng-l-practice-sec-btn" data-practice-range="${range[0]}-${range[1]}">
              ${isFocused ? 'Show full part' : 'Practice this section only'}
            </button>
          ` : ''}
        </div>
        ${group.instruction && group.instruction !== heading ? `<div class="eng-l-instruction">${escapeHtml(group.instruction)}</div>` : ''}
        ${bodyHtml}
      </section>
    `;
  }

  // --------------------------------------------------------------------------
  // MAIN RENDERING
  // --------------------------------------------------------------------------
  function ensureRoot() {
    rootEl = document.getElementById('eng-listening-exam-root');
    if (!rootEl) {
      rootEl = document.createElement('div');
      rootEl.id = 'eng-listening-exam-root';
      rootEl.className = 'eng-l-root';
      document.body.appendChild(rootEl);
    }
    return rootEl;
  }

  function render() {
    if (!state.isOpen || !state.test) return;
    ensureRoot();

    // Sync viewMode classes
    rootEl.classList.toggle('is-focus', state.viewMode === 'focus');
    rootEl.classList.toggle('is-fullscreen', state.viewMode === 'fullscreen');

    const parts = getParts();
    const part = parts[state.currentPartIndex] || parts[0];
    const partNum = part?.n || part?.part || (state.currentPartIndex + 1);
    const partQNums = getPartQuestionNumbers(state.currentPartIndex);
    const firstQ = partQNums[0] || (state.currentPartIndex * 10 + 1);
    const lastQ = partQNums[partQNums.length - 1] || (firstQ + 9);

    const focusBtnLabel = state.viewMode === 'normal' ? 'Focus' : (state.viewMode === 'focus' ? 'Fullscreen' : 'Exit');
    const submitLabel = state.submitted ? 'Retake Test' : 'Submit';
    const contentClass = state.submitted ? 'eng-l-content split-review' : 'eng-l-content question-only';

    let groups = getPartGroups(part);
    if (state.practiceSectionRange) {
      const [rStart, rEnd] = state.practiceSectionRange;
      const filtered = groups.filter(g => g.range && g.range[0] === rStart && g.range[1] === rEnd);
      if (filtered.length > 0) groups = filtered;
    }

    const questionsHtml = groups.map((g, idx) => renderQuestionGroupHtml(g, state.currentPartIndex, idx)).join('');
    const transcriptHtml = state.submitted ? buildHighlightedTranscriptHtml(part, state.currentPartIndex) : '';

    // Bottom 4-part palette
    const paletteHtml = parts.map((p, idx) => {
      const pN = p.n || p.part || (idx + 1);
      const qNums = getPartQuestionNumbers(idx);
      const isCurrent = idx === state.currentPartIndex;
      if (!isCurrent) {
        return `
          <div class="eng-l-part-card" data-switch-part="${idx}" role="button" tabindex="0">
            <span class="eng-l-part-title">Part ${pN}<span class="eng-l-part-colon">:</span></span>
            <span class="eng-l-part-count">${qNums.length} questions</span>
          </div>
        `;
      }
      const tilesHtml = qNums.map(n => {
        let cls = 'eng-l-q-tile';
        if (state.submitted && state.result?.details[n]) {
          cls += state.result.details[n].isCorrect ? ' correct' : ' incorrect';
        } else if (String(state.answers[n] || '').trim()) {
          cls += ' completed';
        }
        if (Number(state.currentQ) === n) cls += ' is-active-q';
        return `<button type="button" class="${cls}" data-jump-q="${n}">${n}</button>`;
      }).join('');
      return `
        <div class="eng-l-part-card current">
          <span class="eng-l-part-title">Part ${pN}:</span>
          <div class="eng-l-part-tiles">${tilesHtml}</div>
        </div>
      `;
    }).join('');

    const showExamGate = state.mode === 'exam' && state.examPhase === 'gate' && !state.submitted;
    const isLockedAudio = state.mode === 'exam' && !state.submitted;
    const hasPlayedThisPart = state.audioPlayedParts.has(state.currentPartIndex);

    rootEl.style.setProperty('--eng-split-left', `${state.splitPct}%`);

    rootEl.innerHTML = `
      <header class="eng-l-page-header">
        <div class="eng-l-header-left">
          <button type="button" class="eng-l-back-btn" id="eng-l-exit-btn">← Kho đề</button>
          <span class="eng-l-brand-badge" title="IELTS Simulator">E</span>
        </div>
        <h1 class="eng-l-page-title">${escapeHtml(state.test.title)} Listening (Online Test)</h1>
        <div class="eng-l-header-right">
          <div class="eng-l-mode-switch" role="group" aria-label="Chế độ làm bài">
            <button type="button" class="eng-l-mode-btn ${state.mode === 'standard' ? 'active' : ''}" data-mode="standard">Chuẩn</button>
            <button type="button" class="eng-l-mode-btn ${state.mode === 'exam' ? 'active' : ''}" data-mode="exam">Thi thật</button>
          </div>
          <button type="button" class="eng-l-export-btn" id="eng-l-export-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Export
          </button>
        </div>
      </header>

      <div class="eng-l-test-container">
        <div class="eng-l-toolbar">
          <div class="eng-l-toolbar-left">
            <button type="button" class="eng-l-focus-btn" id="eng-l-focus-btn">[ ] ${focusBtnLabel}</button>
            ${state.practiceSectionRange ? `
              <span class="eng-l-section-badge">
                Câu ${state.practiceSectionRange[0]}–${state.practiceSectionRange[1]}
                <button type="button" class="eng-l-section-exit" id="eng-l-clear-section" title="Hiện đầy đủ Part">×</button>
              </span>
            ` : ''}
          </div>

          <div class="eng-l-extra-info">
            ${state.submitted && state.result ? `<div class="eng-l-band-score">Band Score: ${formatBandDisplay(state.result.band)}</div>` : ''}
            <div class="eng-l-timer-row">
              <div class="eng-l-timer">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span class="eng-l-timer-text"></span>
              </div>
              <span class="eng-l-phase-pill" style="display:none;"></span>
            </div>
          </div>

          <div class="eng-l-toolbar-right">
            <button type="button" class="eng-l-menu-btn" id="eng-l-menu-btn" title="Menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
            ${state.dropdownOpen ? `
              <div class="eng-l-dropdown" id="eng-l-dropdown">
                <button type="button" class="eng-l-dropdown-item" data-menu-action="picker">📚 Chuyển đề nhanh (Cam 10–20)</button>
                <button type="button" class="eng-l-dropdown-item" data-menu-action="toggle-mode">
                  ${state.mode === 'exam' ? '🎧 Chuyển về chế độ Engnovate chuẩn' : '⏱️ Chuyển sang chế độ Thi thật (30:00)'}
                </button>
                <div class="eng-l-dropdown-sep"></div>
                <button type="button" class="eng-l-dropdown-item" data-menu-action="export">📄 Export as PDF</button>
                <button type="button" class="eng-l-dropdown-item" data-menu-action="exit">🏠 Quay lại Kho Đề Thi</button>
              </div>
            ` : ''}
          </div>
        </div>

        <div class="${contentClass}" id="eng-l-content">
          <div class="eng-l-audio-banner">
            <div class="eng-l-part-label">
              <span>Part ${partNum}: Listen and answer questions ${firstQ}-${lastQ}</span>
              ${state.isSingleAudioFile && !isLockedAudio ? `<span class="eng-l-audio-notice">Audio dùng chung cả bài • Nghe liên tục qua 4 Part</span>` : ''}
            </div>
            ${isLockedAudio ? `
              <div class="eng-l-locked-audio">
                <span class="eng-l-eq-indicator"><span class="eng-l-eq-dot"></span><span class="eng-l-eq-text">Đang chuẩn bị...</span></span>
                <div class="eng-l-locked-progress-track"><div class="eng-l-locked-progress-fill"></div></div>
                <span class="eng-l-locked-time">00:00 / --:--</span>
                <label class="eng-l-volume-wrap">
                  🔊
                  <input type="range" class="eng-l-volume-slider" id="eng-l-exam-vol" min="0" max="1" step="0.05" value="${state.examVolume}">
                </label>
              </div>
            ` : `
              <div class="eng-l-audio-wrap ${hasPlayedThisPart ? '' : 'is-waiting'}" id="eng-l-audio-slot">
                ${hasPlayedThisPart ? '' : `<div class="eng-l-audio-hint">Press ▶ to start the Part ${partNum} audio</div>`}
              </div>
            `}
          </div>

          ${state.submitted ? `
            <div class="eng-l-transcript-pane" id="eng-l-transcript-pane">
              <div class="eng-l-transcript-head">
                <span>Transcript • Part ${partNum} (Click câu bất kỳ để nghe từ đoạn đó)</span>
                <span>${escapeHtml(part?.title || '')}</span>
              </div>
              ${transcriptHtml}
            </div>
            <div class="eng-l-resize-handle" id="eng-l-resize-handle" title="Kéo để thay đổi độ rộng">
              <div class="eng-l-resize-pill">↔</div>
            </div>
          ` : ''}

          <div class="eng-l-question-pane" id="eng-l-question-pane">
            ${questionsHtml}
          </div>

          ${showExamGate ? `
            <div class="eng-l-exam-gate">
              <div class="eng-l-exam-gate-card">
                <h3>Chế độ Thi Thật — IELTS Listening</h3>
                <ul>
                  <li>Audio chạy <strong>liên tục từ Part 1 đến Part 4</strong>, không thể dừng hoặc tua lại (chỉ chỉnh âm lượng).</li>
                  <li>Đồng hồ đếm ngược <strong>30:00</strong> làm bài + tự động chuyển sang <strong>02:00</strong> kiểm tra đáp án cuối giờ.</li>
                  <li>Bạn có thể chuyển tự do giữa Part 1–4 để đọc trước đề trong khi audio đang chạy.</li>
                  <li>Hết giờ hệ thống tự động nộp bài và mở giao diện chữa bài chi tiết.</li>
                </ul>
                <div class="eng-l-gate-actions">
                  <button type="button" class="eng-l-btn-primary-red" id="eng-l-start-real-exam">Bắt đầu thi thật ▶</button>
                  <button type="button" class="eng-l-btn-secondary" id="eng-l-switch-standard">Chuyển sang chế độ Engnovate chuẩn</button>
                </div>
              </div>
            </div>
          ` : ''}
        </div>

        <div class="eng-l-bottom-panel">
          <div class="eng-l-nav-arrows">
            <button type="button" class="eng-l-arrow-btn" id="eng-l-prev-q" ${state.currentQ <= 1 ? 'disabled' : ''} title="Câu trước">←</button>
            <button type="button" class="eng-l-arrow-btn" id="eng-l-next-q" ${state.currentQ >= 40 ? 'disabled' : ''} title="Câu sau">→</button>
          </div>

          <div class="eng-l-action-btns">
            <button type="button" class="eng-l-review-btn" id="eng-l-review-btn" title="${state.submitted ? 'Xem bảng kết quả' : 'Xem trước đáp án đã điền'}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
            </button>
            <button type="button" class="eng-l-submit-btn" id="eng-l-submit-btn">
              <span>${submitLabel}</span>
              ${state.submitted ? '' : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`}
            </button>
          </div>

          <div class="eng-l-palette">${paletteHtml}</div>
        </div>
      </div>

      <div class="eng-l-tip-bar">
        Tip: Nhấn F11 (Windows) hoặc Ctrl+Shift+F để chuyển nhanh giữa các chế độ Normal, Focus và Fullscreen.
      </div>
    `;

    // Mount standard audio element into slot (preserving playback across re-renders)
    if (!isLockedAudio) {
      const slot = rootEl.querySelector('#eng-l-audio-slot');
      if (slot) {
        const audioEl = getOrCreateStandardAudio(state.currentPartIndex);
        slot.insertBefore(audioEl, slot.firstChild);
      }
    } else {
      updateLockedAudioBarUI();
    }

    updateTimerDOM();
    renderStickyPinsOverlay();
    bindRenderedEvents();
  }

  // --------------------------------------------------------------------------
  // EVENT BINDING & INTERACTIONS
  // --------------------------------------------------------------------------
  function updateBottomTileForQuestion(qNum) {
    if (!rootEl || state.submitted) return;
    const tile = rootEl.querySelector(`.eng-l-q-tile[data-jump-q="${qNum}"]`);
    if (tile) {
      const answered = Boolean(String(state.answers[qNum] || '').trim());
      tile.classList.toggle('completed', answered);
    }
  }

  function jumpToQuestion(qNum) {
    const num = Math.max(1, Math.min(40, Number(qNum)));
    state.currentQ = num;
    const targetPart = findPartIndexForQuestion(num);

    if (targetPart !== state.currentPartIndex || state.practiceSectionRange) {
      if (state.practiceSectionRange && (num < state.practiceSectionRange[0] || num > state.practiceSectionRange[1])) {
        state.practiceSectionRange = null;
      }
      state.currentPartIndex = targetPart;
      render();
    } else {
      rootEl.querySelectorAll('.eng-l-q-tile').forEach(t => {
        t.classList.toggle('is-active-q', Number(t.dataset.jumpQ) === num);
      });
      const prevBtn = rootEl.querySelector('#eng-l-prev-q');
      const nextBtn = rootEl.querySelector('#eng-l-next-q');
      if (prevBtn) prevBtn.disabled = num <= 1;
      if (nextBtn) nextBtn.disabled = num >= 40;
    }

    requestAnimationFrame(() => {
      const badge = rootEl.querySelector(`#eng-qnum-${num}`);
      if (badge) {
        badge.scrollIntoView({ behavior: 'smooth', block: 'center' });
        badge.classList.add('is-pulse');
        setTimeout(() => badge.classList.remove('is-pulse'), 650);
      }
      const inp = rootEl.querySelector(`#eng-input-${num}`);
      if (inp && !state.submitted) inp.focus({ preventScroll: true });
    });
  }

  function assignDndAnswer(qNum, letter) {
    if (state.submitted) return;
    const prev = state.answers[qNum];
    if (prev === letter) return;
    state.answers[qNum] = letter;
    state.selectedDndCard = null;
    state.currentQ = Number(qNum);
    render();
  }

  function bindRenderedEvents() {
    if (!rootEl) return;

    // Header & Toolbar controls
    rootEl.querySelector('#eng-l-exit-btn')?.addEventListener('click', () => close());
    rootEl.querySelector('#eng-l-export-btn')?.addEventListener('click', () => window.print());
    rootEl.querySelector('#eng-l-focus-btn')?.addEventListener('click', cycleViewMode);
    rootEl.querySelector('#eng-l-clear-section')?.addEventListener('click', () => {
      state.practiceSectionRange = null;
      render();
    });

    // Mode toggle (Chuẩn | Thi thật)
    rootEl.querySelectorAll('.eng-l-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.mode;
        if (nextMode && nextMode !== state.mode) switchMode(nextMode);
      });
    });

    // Hamburger dropdown
    rootEl.querySelector('#eng-l-menu-btn')?.addEventListener('click', e => {
      e.stopPropagation();
      state.dropdownOpen = !state.dropdownOpen;
      render();
    });

    rootEl.querySelectorAll('[data-menu-action]').forEach(item => {
      item.addEventListener('click', () => {
        const act = item.dataset.menuAction;
        state.dropdownOpen = false;
        if (act === 'picker') openTestPickerModal();
        else if (act === 'toggle-mode') switchMode(state.mode === 'exam' ? 'standard' : 'exam');
        else if (act === 'export') { render(); window.print(); }
        else if (act === 'exit') close();
      });
    });

    // Real Exam Gate
    rootEl.querySelector('#eng-l-start-real-exam')?.addEventListener('click', () => {
      state.examPhase = 'listening';
      state.timerSec = 1800; // 30:00
      render();
      startExamAudioFromPart(0);
    });
    rootEl.querySelector('#eng-l-switch-standard')?.addEventListener('click', () => switchMode('standard'));

    const volSlider = rootEl.querySelector('#eng-l-exam-vol');
    if (volSlider) {
      volSlider.addEventListener('input', () => {
        state.examVolume = parseFloat(volSlider.value);
        if (state.examAudioEl) state.examAudioEl.volume = state.examVolume;
      });
    }

    // Practice this section only
    rootEl.querySelectorAll('[data-practice-range]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [a, b] = btn.dataset.practiceRange.split('-').map(Number);
        if (state.practiceSectionRange && state.practiceSectionRange[0] === a && state.practiceSectionRange[1] === b) {
          state.practiceSectionRange = null;
        } else {
          state.practiceSectionRange = [a, b];
        }
        render();
      });
    });

    // Text inputs
    rootEl.querySelectorAll('.eng-l-input[data-q]').forEach(inp => {
      inp.addEventListener('input', () => {
        const qNum = Number(inp.dataset.q);
        state.answers[qNum] = inp.value;
        state.currentQ = qNum;
        updateBottomTileForQuestion(qNum);
      });
      inp.addEventListener('focus', () => {
        state.currentQ = Number(inp.dataset.q);
        rootEl.querySelectorAll('.eng-l-q-tile').forEach(t => {
          t.classList.toggle('is-active-q', Number(t.dataset.jumpQ) === state.currentQ);
        });
      });
    });

    // Single-select MCQ radios
    rootEl.querySelectorAll('input[type="radio"][data-q]').forEach(rad => {
      rad.addEventListener('change', () => {
        const qNum = Number(rad.dataset.q);
        state.answers[qNum] = rad.value;
        state.currentQ = qNum;
        updateBottomTileForQuestion(qNum);
      });
    });

    // Multi-select checkboxes with limit enforcement
    rootEl.querySelectorAll('input[type="checkbox"][data-multi-qs]').forEach(cb => {
      cb.addEventListener('change', () => {
        const qNums = cb.dataset.multiQs.split(',').map(Number);
        const limit = Number(cb.dataset.limit || 2);
        const block = cb.closest('.eng-l-mcq-block');
        if (!block) return;

        const allCbs = Array.from(block.querySelectorAll('input[type="checkbox"]'));
        const checkedVals = allCbs.filter(x => x.checked).map(x => x.value.toUpperCase()).sort();

        if (checkedVals.length > limit) {
          cb.checked = false;
          return;
        }

        // Update disabled state on remaining checkboxes
        allCbs.forEach(x => {
          const dis = !x.checked && checkedVals.length >= limit;
          x.disabled = dis;
          x.closest('.eng-l-option')?.classList.toggle('is-disabled-opt', dis);
        });

        // Map selected letters cleanly across the grouped question numbers
        if (qNums.length > 1) {
          qNums.forEach((n, idx) => {
            state.answers[n] = checkedVals[idx] || '';
            updateBottomTileForQuestion(n);
          });
        } else {
          state.answers[qNums[0]] = checkedVals.join(', ');
          updateBottomTileForQuestion(qNums[0]);
        }
      });
    });

    // Drag-and-Drop & Click-to-Place Matching
    rootEl.querySelectorAll('.eng-l-dnd-card').forEach(card => {
      card.addEventListener('dragstart', e => {
        if (state.submitted || card.classList.contains('is-used')) {
          e.preventDefault();
          return;
        }
        e.dataTransfer.setData('text/plain', JSON.stringify({
          groupId: card.dataset.dndGroup,
          letter: card.dataset.dndLetter,
          text: card.dataset.dndText
        }));
      });
      card.addEventListener('click', () => {
        if (state.submitted || card.classList.contains('is-used')) return;
        const already = state.selectedDndCard
          && state.selectedDndCard.groupId === card.dataset.dndGroup
          && state.selectedDndCard.letter === card.dataset.dndLetter;
        state.selectedDndCard = already ? null : {
          groupId: card.dataset.dndGroup,
          letter: card.dataset.dndLetter,
          text: card.dataset.dndText
        };
        render();
      });
    });

    rootEl.querySelectorAll('.eng-l-drop-zone').forEach(zone => {
      zone.addEventListener('dragover', e => {
        if (state.submitted) return;
        e.preventDefault();
        zone.classList.add('is-drag-over');
      });
      zone.addEventListener('dragleave', () => zone.classList.remove('is-drag-over'));
      zone.addEventListener('drop', e => {
        e.preventDefault();
        zone.classList.remove('is-drag-over');
        if (state.submitted) return;
        try {
          const payload = JSON.parse(e.dataTransfer.getData('text/plain') || '{}');
          if (payload.letter && payload.groupId === zone.dataset.groupId) {
            assignDndAnswer(Number(zone.dataset.dropQ), payload.letter);
          }
        } catch (err) {}
      });
      zone.addEventListener('click', e => {
        if (e.target.closest('.eng-l-drop-clear') || state.submitted) return;
        if (state.selectedDndCard && state.selectedDndCard.groupId === zone.dataset.groupId) {
          assignDndAnswer(Number(zone.dataset.dropQ), state.selectedDndCard.letter);
        }
      });
    });

    rootEl.querySelectorAll('.eng-l-drop-clear').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        if (state.submitted) return;
        const qNum = Number(btn.dataset.clearQ);
        state.answers[qNum] = '';
        render();
      });
    });

    // Bottom Palette Part switches & Question tiles
    rootEl.querySelectorAll('[data-switch-part]').forEach(card => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.switchPart);
        state.currentPartIndex = idx;
        state.practiceSectionRange = null;
        const firstPartQ = getPartQuestionNumbers(idx)[0];
        if (firstPartQ) state.currentQ = firstPartQ;
        render();
      });
    });

    rootEl.querySelectorAll('[data-jump-q]').forEach(tile => {
      tile.addEventListener('click', () => jumpToQuestion(Number(tile.dataset.jumpQ)));
    });

    rootEl.querySelector('#eng-l-prev-q')?.addEventListener('click', () => jumpToQuestion(state.currentQ - 1));
    rootEl.querySelector('#eng-l-next-q')?.addEventListener('click', () => jumpToQuestion(state.currentQ + 1));

    // Review & Submit / Retake
    rootEl.querySelector('#eng-l-review-btn')?.addEventListener('click', () => {
      if (state.submitted) openResultsModal();
      else openPreviewModal();
    });

    rootEl.querySelector('#eng-l-submit-btn')?.addEventListener('click', () => {
      if (state.submitted) retakeTest();
      else submitExam(false);
    });

    // Transcript sentence click-to-play & evidence jump
    rootEl.querySelectorAll('.eng-l-sentence[data-start]').forEach(sp => {
      sp.addEventListener('click', e => {
        if (e.target.closest('.eng-l-ev-num')) return;
        const start = parseFloat(sp.dataset.start || '0');
        const audio = getOrCreateStandardAudio(state.currentPartIndex);
        if (audio) {
          audio.currentTime = Math.max(0, start);
          audio.play().catch(() => {});
        }
      });
    });

    // Explain more & What's the trap popovers
    rootEl.querySelectorAll('[data-explain-q]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        openPopover('explain', Number(btn.dataset.explainQ), btn.getBoundingClientRect());
      });
    });

    rootEl.querySelectorAll('[data-trap-q]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        openPopover('trap', Number(btn.dataset.trapQ), btn.getBoundingClientRect());
      });
    });

    // Split-pane draggable resizer
    const resizer = rootEl.querySelector('#eng-l-resize-handle');
    if (resizer) {
      resizer.addEventListener('pointerdown', e => {
        e.preventDefault();
        const content = rootEl.querySelector('#eng-l-content');
        if (!content) return;
        const onMove = ev => {
          const rect = content.getBoundingClientRect();
          const pct = Math.max(20, Math.min(80, ((ev.clientX - rect.left) / rect.width) * 100));
          state.splitPct = Math.round(pct * 10) / 10;
          rootEl.style.setProperty('--eng-split-left', `${state.splitPct}%`);
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    }

    // Text selection highlight/note popup inside question or transcript panes
    const qPane = rootEl.querySelector('#eng-l-question-pane');
    const tPane = rootEl.querySelector('#eng-l-transcript-pane');
    [qPane, tPane].forEach(pane => {
      if (!pane) return;
      pane.addEventListener('mouseup', () => setTimeout(() => handleTextSelection(pane), 10));
    });
  }

  // --------------------------------------------------------------------------
  // SUBMISSION, GRADING & REVIEW FLOW
  // --------------------------------------------------------------------------
  function submitExam(autoSubmit = false) {
    if (state.submitted) return;
    if (!autoSubmit && !window.confirm('Are you sure you want to submit your answers?')) {
      return;
    }

    const submitBtn = rootEl?.querySelector('#eng-l-submit-btn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';
    }

    stopTimer();
    stopAllAudio();

    // Evaluating spinner overlay (authentic Engnovate UX)
    const spinner = document.createElement('div');
    spinner.className = 'eng-l-spinner-overlay';
    spinner.innerHTML = `<div class="eng-l-spinner-ring"></div><div>Our system is evaluating your answers...</div>`;
    document.body.appendChild(spinner);

    setTimeout(() => {
      spinner.remove();
      const allQs = getAllQuestions();
      let score = 0;
      const details = {};
      const wrongList = [];

      allQs.forEach(({ q, group, pNum, pIdx }) => {
        const userAns = String(state.answers[q.q] || '').trim();
        const accepted = Array.isArray(q.answer) ? q.answer : [q.answer];
        const isCorrect = checkAnswer(userAns, accepted);
        if (isCorrect) score++;

        const detailObj = {
          q: q.q,
          type: q.type || group?.type || 'fill',
          stem: q.stem || q.question || q.label || '',
          userAnswer: userAns,
          correctAnswers: accepted,
          correctDisplay: accepted.join(' / '),
          isCorrect,
          evidence: q.evidence || {},
          keywords: q.keywords || [],
          trap: q.trap || '',
          explain: q.explain || q.explanation || '',
          partN: pNum,
          partIndex: pIdx
        };
        details[q.q] = detailObj;
        if (!isCorrect) wrongList.push(detailObj);
      });

      const total = allQs.length || 40;
      const band = calculateListeningBand(score, total);
      const elapsedSec = state.mode === 'exam'
        ? Math.max(0, 1800 - state.timerSec)
        : state.timerSec;
      const now = new Date();
      const dateStr = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;

      state.submitted = true;
      state.examPhase = 'done';
      state.result = { score, total, band, elapsedSec, date: dateStr, details };

      saveAttempt(state.test.id, {
        testId: state.test.id,
        answers: { ...state.answers },
        result: state.result,
        savedAt: Date.now()
      });

      if (typeof state.callbacks.onSubmitted === 'function') {
        state.callbacks.onSubmitted({
          testId: state.test.id,
          skill: 'listening',
          score,
          total,
          band,
          date: dateStr,
          wrong: wrongList
        });
      }

      render();
      openResultsModal();
    }, 420);
  }

  function retakeTest() {
    if (!window.confirm('Bạn muốn làm lại bài thi này từ đầu?')) return;
    destroyAudioElements();
    closeOverlayArtifacts();
    state.answers = {};
    state.submitted = false;
    state.result = null;
    state.practiceSectionRange = null;
    state.currentPartIndex = 0;
    state.currentQ = 1;
    state.audioPlayedParts = new Set();
    state.selectedDndCard = null;
    if (state.mode === 'exam') {
      state.examPhase = 'gate';
      state.timerSec = 1800;
    } else {
      state.timerSec = 0;
    }
    startTimer();
    render();
  }

  function switchMode(nextMode) {
    if (nextMode === state.mode) return;
    if (!state.submitted && Object.values(state.answers).some(v => String(v || '').trim())) {
      if (!window.confirm('Chuyển chế độ sẽ reset đồng hồ của phiên hiện tại. Tiếp tục?')) return;
    }
    destroyAudioElements();
    closeOverlayArtifacts();
    state.mode = nextMode;
    state.submitted = false;
    state.result = null;
    state.audioPlayedParts = new Set();
    if (nextMode === 'exam') {
      state.examPhase = 'gate';
      state.timerSec = 1800;
    } else {
      state.examPhase = 'done';
      state.timerSec = 0;
    }
    startTimer();
    render();
  }

  // --------------------------------------------------------------------------
  // MODALS: PREVIEW, RESULTS, QUICK TEST PICKER
  // --------------------------------------------------------------------------
  function removeTransientModal() {
    document.querySelectorAll('.eng-l-modal-overlay').forEach(el => el.remove());
  }

  function openPreviewModal() {
    removeTransientModal();
    const allQs = getAllQuestions();
    const rows = allQs.map(({ q }) => {
      const val = String(state.answers[q.q] || '').trim();
      return `
        <tr class="row-clickable" data-modal-jump="${q.q}">
          <td><strong>${q.q}</strong></td>
          <td>${val ? escapeHtml(val) : '<span style="color:#999;font-style:italic;">(Chưa điền)</span>'}</td>
        </tr>
      `;
    }).join('');

    const overlay = document.createElement('div');
    overlay.className = 'eng-l-modal-overlay';
    overlay.innerHTML = `
      <div class="eng-l-modal-box">
        <button type="button" class="eng-l-modal-close" aria-label="Đóng">×</button>
        <div class="eng-l-result-summary">
          <div class="eng-l-result-score">Xem lại câu trả lời (Click vào dòng để đi tới câu)</div>
        </div>
        <div class="eng-l-modal-table-wrap">
          <table class="eng-l-modal-table">
            <thead><tr><th style="width:70px;">#</th><th>Your Answer</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
    bindModalOverlay(overlay);
    document.body.appendChild(overlay);
  }

  function openResultsModal() {
    if (!state.result) return;
    removeTransientModal();
    const { score, total, band, elapsedSec, details } = state.result;
    const allQs = getAllQuestions();
    const rows = allQs.map(({ q }) => {
      const d = details[q.q];
      if (!d) return '';
      return `
        <tr class="row-clickable ${d.isCorrect ? 'row-correct' : 'row-incorrect'}" data-modal-jump="${q.q}">
          <td><strong>${q.q}</strong></td>
          <td>${escapeHtml(d.userAnswer)}</td>
          <td><strong>${escapeHtml(d.correctDisplay)}</strong></td>
        </tr>
      `;
    }).join('');

    const overlay = document.createElement('div');
    overlay.className = 'eng-l-modal-overlay';
    overlay.innerHTML = `
      <div class="eng-l-modal-box">
        <button type="button" class="eng-l-modal-close" aria-label="Đóng">×</button>
        <div class="eng-l-result-summary">
          <div class="eng-l-result-band">Band Score: ${formatBandDisplay(band)}</div>
          <div class="eng-l-result-score">${score}/${total}</div>
          <div class="eng-l-result-time">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${formatHMS(elapsedSec)}
          </div>
        </div>
        <div class="eng-l-modal-table-wrap">
          <table class="eng-l-modal-table">
            <thead><tr><th style="width:70px;">#</th><th>Your Answer</th><th>Correct Answer</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
    bindModalOverlay(overlay);
    document.body.appendChild(overlay);
  }

  function openTestPickerModal() {
    removeTransientModal();
    const books = window.CAMBRIDGE_DATA?.books || [];
    const itemsHtml = books.flatMap(b => (b.tests || []).map(t => {
      const isCur = t.id === state.test?.id;
      return `<button type="button" class="eng-l-picker-item ${isCur ? 'is-current' : ''}" data-pick-test="${escapeHtml(t.id)}">${escapeHtml(t.title)}</button>`;
    })).join('');

    const overlay = document.createElement('div');
    overlay.className = 'eng-l-modal-overlay';
    overlay.innerHTML = `
      <div class="eng-l-modal-box">
        <button type="button" class="eng-l-modal-close" aria-label="Đóng">×</button>
        <div class="eng-l-result-summary">
          <div class="eng-l-result-score">Chọn nhanh đề Cambridge Listening (44 đề)</div>
        </div>
        <div class="eng-l-test-picker-grid">${itemsHtml}</div>
      </div>
    `;
    overlay.querySelector('.eng-l-modal-close')?.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.remove();
      const pick = e.target.closest('[data-pick-test]');
      if (pick) {
        const nextId = pick.dataset.pickTest;
        overlay.remove();
        if (typeof state.callbacks.onSwitchTest === 'function') {
          state.callbacks.onSwitchTest(nextId, state.mode);
        }
      }
    });
    document.body.appendChild(overlay);
  }

  function bindModalOverlay(overlay) {
    overlay.querySelector('.eng-l-modal-close')?.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.remove();
      const row = e.target.closest('[data-modal-jump]');
      if (row) {
        const qNum = Number(row.dataset.modalJump);
        overlay.remove();
        jumpToQuestion(qNum);
      }
    });
  }

  // --------------------------------------------------------------------------
  // POPOVERS: EXPLAIN MORE & WHAT'S THE TRAP?
  // --------------------------------------------------------------------------
  function removePopover() {
    document.querySelectorAll('.eng-l-popover').forEach(el => el.remove());
    state.activePopover = null;
  }

  function openPopover(type, qNum, anchorRect) {
    const detail = state.result?.details[qNum];
    if (!detail) return;
    removePopover();

    const pop = document.createElement('div');
    pop.className = 'eng-l-popover';
    const isExplain = type === 'explain';
    const ev = detail.evidence || {};

    let bodyHtml = '';
    if (isExplain) {
      const hasAudioSlice = (ev.start !== undefined && ev.end !== undefined && ev.end > ev.start);
      bodyHtml = `
        <div class="eng-l-popover-label">Correct Answer</div>
        <div><strong>${escapeHtml(detail.correctDisplay)}</strong></div>
        ${ev.quote ? `
          <div class="eng-l-popover-label">Transcript Excerpt</div>
          <div class="eng-l-popover-quote">"${escapeHtml(ev.quote)}"</div>
        ` : ''}
        ${hasAudioSlice ? `
          <button type="button" class="eng-l-play-clue-btn" id="eng-l-play-clue">
            ▶ Nghe đoạn dẫn chứng (${formatMS(ev.start)} - ${formatMS(ev.end)})
          </button>
        ` : ''}
        <div class="eng-l-popover-label">Answer Explanation</div>
        <div>${escapeHtml(detail.explain || 'Đối chiếu trực tiếp thông tin trong đoạn trích dẫn transcript ở trên để xác nhận đáp án.')}</div>
        ${detail.keywords && detail.keywords.length > 0 ? `
          <div class="eng-l-popover-label">Paraphrase Keywords</div>
          <div class="eng-l-kw-list">
            ${detail.keywords.map(kw => `<span class="eng-l-kw-chip">${escapeHtml(kw.q)} ⇄ <strong>${escapeHtml(kw.p)}</strong></span>`).join('')}
          </div>
        ` : ''}
      `;
    } else {
      const fallbackTrap = detail.type === 'fill'
        ? 'Người nói thường nêu thông tin gây nhiễu trước rồi tự sửa lại (self-correction), hoặc đổi dạng từ / số ít-số nhiều. Hãy nghe kỹ các từ chuyển ý như "actually", "sorry", "no wait", "rather than".'
        : 'Các phương án nhiễu thường lặp lại nguyên văn một từ trong audio nhưng sai về thời điểm, chủ thể hoặc ý phủ định (distractor).';
      bodyHtml = `
        <div class="eng-l-popover-label">The Trap</div>
        <div>${escapeHtml(detail.trap && detail.trap.trim() ? detail.trap : fallbackTrap)}</div>
        <div class="eng-l-popover-label">The Fix</div>
        <div>Theo dõi sát từ khóa định vị trước câu ${qNum} và kiểm tra lại giới hạn từ / ngữ pháp sau khi nghe hết câu nói của người nói.</div>
      `;
    }

    pop.innerHTML = `
      <div class="eng-l-popover-head ${isExplain ? 'is-explain' : 'is-trap'}">
        <span>${isExplain ? `Explain more • Câu ${qNum}` : `What's the trap? • Câu ${qNum}`}</span>
        <button type="button" class="eng-l-popover-close" aria-label="Đóng">×</button>
      </div>
      <div class="eng-l-popover-body">${bodyHtml}</div>
    `;

    document.body.appendChild(pop);

    // Position smartly within viewport
    const popRect = pop.getBoundingClientRect();
    let top = anchorRect.bottom + 8;
    if (top + popRect.height > window.innerHeight - 12) {
      top = Math.max(12, anchorRect.top - popRect.height - 8);
    }
    let left = Math.min(anchorRect.left, window.innerWidth - popRect.width - 12);
    left = Math.max(12, left);
    pop.style.top = `${top}px`;
    pop.style.left = `${left}px`;

    pop.querySelector('.eng-l-popover-close')?.addEventListener('click', removePopover);
    pop.querySelector('#eng-l-play-clue')?.addEventListener('click', () => {
      playClueSlice(detail.partIndex, ev.start || 0, ev.end || 0);
    });
    state.activePopover = { type, qNum };
  }

  function playClueSlice(partIdx, start, end) {
    if (partIdx !== state.currentPartIndex) {
      state.currentPartIndex = partIdx;
      render();
    }
    const audio = getOrCreateStandardAudio(partIdx);
    if (!audio) return;
    if (state.clueStopTimer) clearInterval(state.clueStopTimer);
    audio.currentTime = Math.max(0, start - 0.5);
    audio.play().catch(() => {});
    if (end > start) {
      state.clueStopTimer = setInterval(() => {
        if (audio.currentTime >= end) {
          audio.pause();
          clearInterval(state.clueStopTimer);
          state.clueStopTimer = null;
        }
      }, 150);
    }
  }

  // --------------------------------------------------------------------------
  // HIGHLIGHT, STICKY NOTES & FLASHCARD SAVE
  // --------------------------------------------------------------------------
  function removeHighlightPopup() {
    document.querySelectorAll('.eng-l-hl-popup').forEach(el => el.remove());
  }

  function handleTextSelection(pane) {
    removeHighlightPopup();
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.toString().trim()) return;
    const range = sel.getRangeAt(0);
    if (!pane.contains(range.commonAncestorContainer)) return;

    // Ignore selections inside inputs/buttons
    const anchorEl = range.commonAncestorContainer.nodeType === 1
      ? range.commonAncestorContainer
      : range.commonAncestorContainer.parentElement;
    if (anchorEl && anchorEl.closest('input, button, select, textarea')) return;

    state.pendingSelectionRange = range.cloneRange();
    const rect = range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) return;

    const popup = document.createElement('div');
    popup.className = 'eng-l-hl-popup';
    popup.innerHTML = `
      <button type="button" class="eng-l-hl-btn" data-hl-act="highlight" title="Tô vàng (Highlight)">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="darkorange" stroke-width="2.2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
      </button>
      <button type="button" class="eng-l-hl-btn" data-hl-act="dehighlight" title="Xóa tô vàng">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.2"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/></svg>
      </button>
      <button type="button" class="eng-l-hl-btn" data-hl-act="note" title="Thêm ghi chú (Sticky Note)">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 15h6"/></svg>
      </button>
      <button type="button" class="eng-l-hl-btn" data-hl-act="flashcard" title="Lưu vào Flashcards">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
      </button>
    `;

    document.body.appendChild(popup);
    const pRect = popup.getBoundingClientRect();
    const top = Math.max(8, rect.top - pRect.height - 8);
    const left = Math.max(8, Math.min(rect.left + rect.width / 2 - pRect.width / 2, window.innerWidth - pRect.width - 8));
    popup.style.top = `${top}px`;
    popup.style.left = `${left}px`;

    popup.addEventListener('mousedown', e => e.preventDefault());
    popup.querySelectorAll('[data-hl-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.hlAct;
        const r = state.pendingSelectionRange;
        if (!r) return;
        if (act === 'highlight') wrapRangeTextNodes(r);
        else if (act === 'dehighlight') unwrapHighlightInRange(r);
        else if (act === 'note') addStickyNoteAtRange(r);
        else if (act === 'flashcard') saveSelectedFlashcard(r.toString().trim());
        window.getSelection()?.removeAllRanges();
        removeHighlightPopup();
      });
    });
  }

  // Safe DOM text-node highlighter that never throws InvalidStateError across elements
  function wrapRangeTextNodes(range) {
    const root = range.commonAncestorContainer.nodeType === 1
      ? range.commonAncestorContainer
      : range.commonAncestorContainer.parentNode;
    if (!root) return;

    const textNodes = [];
    if (range.startContainer === range.endContainer && range.startContainer.nodeType === 3) {
      textNodes.push(range.startContainer);
    } else {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          if (node.parentElement?.closest('.eng-l-note-hl, input, button')) return NodeFilter.FILTER_REJECT;
          return range.intersectsNode(node) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });
      let cur;
      while ((cur = walker.nextNode())) textNodes.push(cur);
    }

    textNodes.forEach(node => {
      const len = node.nodeValue.length;
      const startOff = node === range.startContainer ? range.startOffset : 0;
      const endOff = node === range.endContainer ? range.endOffset : len;
      if (endOff <= startOff) return;

      const selectedPart = node.splitText(startOff);
      selectedPart.splitText(endOff - startOff);
      const span = document.createElement('span');
      span.className = 'eng-l-note-hl';
      selectedPart.parentNode.replaceChild(span, selectedPart);
      span.appendChild(selectedPart);
    });
  }

  function unwrapHighlightInRange(range) {
    const container = range.commonAncestorContainer.nodeType === 1
      ? range.commonAncestorContainer
      : range.commonAncestorContainer.parentElement;
    if (!container) return;

    const candidates = container.classList?.contains('eng-l-note-hl')
      ? [container]
      : Array.from(container.querySelectorAll('.eng-l-note-hl')).filter(el => range.intersectsNode(el));

    candidates.forEach(span => {
      const parent = span.parentNode;
      if (!parent) return;
      while (span.firstChild) parent.insertBefore(span.firstChild, span);
      parent.removeChild(span);
      parent.normalize();
    });
  }

  function addStickyNoteAtRange(range) {
    const id = `note_${state.noteCounter++}`;
    const rect = range.getBoundingClientRect();
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'eng-l-note-pin';
    pin.dataset.noteId = id;
    pin.title = 'Mở ghi chú';
    pin.textContent = '📝';

    const collapsed = range.cloneRange();
    collapsed.collapse(false);
    collapsed.insertNode(pin);

    state.stickyNotes[id] = {
      id,
      text: '',
      x: Math.max(16, Math.min(rect.right + 8, window.innerWidth - 240)),
      y: Math.max(16, Math.min(rect.top, window.innerHeight - 210))
    };
    state.openStickyId = id;
    pin.addEventListener('click', () => {
      state.openStickyId = state.openStickyId === id ? null : id;
      renderStickyPinsOverlay();
    });
    renderStickyPinsOverlay();
  }

  function renderStickyPinsOverlay() {
    document.querySelectorAll('.eng-l-sticky-note').forEach(el => el.remove());
    if (!state.openStickyId || !state.stickyNotes[state.openStickyId]) return;

    const note = state.stickyNotes[state.openStickyId];
    const box = document.createElement('div');
    box.className = 'eng-l-sticky-note';
    box.style.left = `${note.x}px`;
    box.style.top = `${note.y}px`;
    box.innerHTML = `
      <div class="eng-l-sticky-head">
        <span>Sticky Note</span>
        <div class="eng-l-sticky-actions">
          <button type="button" data-note-act="delete" title="Xóa ghi chú">🗑</button>
          <button type="button" data-note-act="close" title="Thu gọn">×</button>
        </div>
      </div>
      <textarea class="eng-l-sticky-textarea" placeholder="Nhập ghi chú nghe...">${escapeHtml(note.text)}</textarea>
    `;
    const ta = box.querySelector('textarea');
    ta.addEventListener('input', () => { note.text = ta.value; });
    box.querySelector('[data-note-act="close"]').addEventListener('click', () => {
      state.openStickyId = null;
      box.remove();
    });
    box.querySelector('[data-note-act="delete"]').addEventListener('click', () => {
      delete state.stickyNotes[note.id];
      state.openStickyId = null;
      rootEl?.querySelector(`.eng-l-note-pin[data-note-id="${note.id}"]`)?.remove();
      box.remove();
    });
    document.body.appendChild(box);
    ta.focus();
  }

  function saveSelectedFlashcard(text) {
    if (!text) return;
    if (typeof window.addWordCard === 'function') {
      const clean = text.length > 80 ? text.slice(0, 80) : text;
      window.addWordCard({
        english: clean,
        vietnamese: 'Từ vựng rút từ bài Listening',
        exampleEn: text,
        exampleVi: state.test?.title || '',
        ipa: '/vocab/'
      });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
      toast(`Đã sao chép "${text}"`);
    }
  }

  // --------------------------------------------------------------------------
  // VIEW MODE & GLOBAL LISTENERS
  // --------------------------------------------------------------------------
  function cycleViewMode() {
    if (state.viewMode === 'normal') {
      state.viewMode = 'focus';
      render();
    } else if (state.viewMode === 'focus') {
      state.viewMode = 'fullscreen';
      if (rootEl && rootEl.requestFullscreen && !document.fullscreenElement) {
        rootEl.requestFullscreen().catch(() => {});
      }
      render();
    } else {
      state.viewMode = 'normal';
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      render();
    }
  }

  function closeOverlayArtifacts() {
    removeTransientModal();
    removePopover();
    removeHighlightPopup();
    document.querySelectorAll('.eng-l-sticky-note').forEach(el => el.remove());
  }

  let globalBound = false;
  function bindGlobalEventsOnce() {
    if (globalBound) return;
    globalBound = true;

    document.addEventListener('click', e => {
      if (!state.isOpen) return;
      if (state.dropdownOpen && !e.target.closest('#eng-l-dropdown') && !e.target.closest('#eng-l-menu-btn')) {
        state.dropdownOpen = false;
        render();
      }
      if (state.activePopover && !e.target.closest('.eng-l-popover') && !e.target.closest('[data-explain-q]') && !e.target.closest('[data-trap-q]')) {
        removePopover();
      }
      const jumpBadge = e.target.closest('.eng-l-ev-num[data-jump-q]');
      if (jumpBadge) {
        jumpToQuestion(Number(jumpBadge.dataset.jumpQ));
      }
    });

    document.addEventListener('fullscreenchange', () => {
      if (!state.isOpen) return;
      if (!document.fullscreenElement && state.viewMode === 'fullscreen') {
        state.viewMode = 'normal';
        render();
      }
    });

    document.addEventListener('keydown', e => {
      if (!state.isOpen) return;
      if (e.key === 'F11' || (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'f')) {
        e.preventDefault();
        cycleViewMode();
      } else if (e.key === 'Escape') {
        if (document.querySelector('.eng-l-modal-overlay')) {
          removeTransientModal();
        } else if (state.activePopover) {
          removePopover();
        } else if (state.viewMode === 'focus') {
          state.viewMode = 'normal';
          render();
        }
      }
    });
  }

  // --------------------------------------------------------------------------
  // PUBLIC API
  // --------------------------------------------------------------------------
  function open(testObj, options = {}) {
    if (!testObj) return;
    bindGlobalEventsOnce();
    destroyAudioElements();
    closeOverlayArtifacts();
    stopTimer();

    state.test = testObj;
    state.isOpen = true;
    state.mode = options.mode === 'exam' ? 'exam' : 'standard';
    state.viewMode = 'normal';
    state.currentPartIndex = options.initialPart || 0;
    state.practiceSectionRange = null;
    state.selectedDndCard = null;
    state.dropdownOpen = false;
    state.stickyNotes = {};
    state.openStickyId = null;
    state.audioPlayedParts = new Set();
    state.isSingleAudioFile = detectSingleAudioFile();
    state.callbacks = {
      onSubmitted: options.onSubmitted || null,
      onExit: options.onExit || null,
      onSwitchTest: options.onSwitchTest || null
    };

    const firstNums = getPartQuestionNumbers(state.currentPartIndex);
    state.currentQ = firstNums[0] || 1;

    if (options.reviewOnly && options.savedAttempt && options.savedAttempt.result) {
      state.answers = { ...(options.savedAttempt.answers || {}) };
      state.result = options.savedAttempt.result;
      state.submitted = true;
      state.examPhase = 'done';
      state.timerSec = state.result.elapsedSec || 0;
    } else if (options.reviewOnly) {
      // Fallback if completed before attempts storage existed
      state.answers = {};
      const details = {};
      const allQs = getAllQuestions();
      allQs.forEach(({ q, group, pNum, pIdx }) => {
        const accepted = Array.isArray(q.answer) ? q.answer : [q.answer];
        details[q.q] = {
          q: q.q,
          type: q.type || group?.type || 'fill',
          stem: q.stem || q.question || q.label || '',
          userAnswer: accepted[0] || '',
          correctAnswers: accepted,
          correctDisplay: accepted.join(' / '),
          isCorrect: true,
          evidence: q.evidence || {},
          keywords: q.keywords || [],
          trap: q.trap || '',
          explain: q.explain || q.explanation || '',
          partN: pNum,
          partIndex: pIdx
        };
        state.answers[q.q] = accepted[0] || '';
      });
      state.result = { score: allQs.length, total: allQs.length, band: 9.0, elapsedSec: 0, date: '', details };
      state.submitted = true;
      state.examPhase = 'done';
      state.timerSec = 0;
    } else {
      state.answers = {};
      state.submitted = false;
      state.result = null;
      state.examPhase = state.mode === 'exam' ? 'gate' : 'done';
      state.timerSec = state.mode === 'exam' ? 1800 : 0;
      startTimer();
    }

    const root = ensureRoot();
    root.style.display = 'flex';
    root.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    render();
  }

  function close() {
    if (!state.isOpen) return;
    state.isOpen = false;
    stopTimer();
    destroyAudioElements();
    closeOverlayArtifacts();
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    if (rootEl) {
      rootEl.style.display = 'none';
      rootEl.setAttribute('aria-hidden', 'true');
      rootEl.innerHTML = '';
    }
    document.body.style.overflow = '';
    if (typeof state.callbacks.onExit === 'function') {
      state.callbacks.onExit();
    }
  }

  window.engnovateListeningSim = {
    open,
    close,
    isOpen: () => state.isOpen,
    getSavedAttempt
  };
})();
