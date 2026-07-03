/* ===========================================
   状态管理 - 用 localStorage 持久化
   =========================================== */

const STORAGE_KEY = 'codex-orange-study-v1';

const defaultState = {
  // 进度：lessonId -> { studied, quiz, prompt, completed }
  progress: {},
  // 总积分（暂时没用）
  score: 0,
  // 首次访问日期
  startDate: today()
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return Object.assign({}, defaultState);
    return Object.assign({}, defaultState, JSON.parse(raw));
  } catch (e) {
    return Object.assign({}, defaultState);
  }
}

function saveState(s) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch (e) {
    console.error('save state failed', e);
  }
}

const State = {
  data: loadState(),

  // 记录小节进度
  markLesson(lessonId, updates) {
    const cur = this.data.progress[lessonId] || {
      studied: false, quiz: null, prompt: null, completed: false
    };
    this.data.progress[lessonId] = Object.assign(cur, updates);
    if (cur.quiz && cur.prompt) {
      this.data.progress[lessonId].completed = true;
    }
    saveState(this.data);
    this.refreshBadge();
  },

  // 获取单节进度
  getLesson(lessonId) {
    return this.data.progress[lessonId] || {
      studied: false, quiz: null, prompt: null, completed: false
    };
  },

  // 获取整本书进度
  getOverallProgress() {
    const all = window.CHAPTERS || [];
    let total = 0, done = 0;
    all.forEach(function (p) {
      p.lessons.forEach(function (l) {
        total++;
        if (State.getLesson(l.id).completed) done++;
      });
    });
    return { done: done, total: total, pct: total ? Math.round(done / total * 100) : 0 };
  },

  refreshBadge() {
    const el = document.getElementById('progress-badge');
    if (!el) return;
    const p = this.getOverallProgress();
    el.innerHTML = '进度 <strong>' + p.pct + '%</strong> (' + p.done + '/' + p.total + ')';
  },

  reset() {
    if (confirm('确定要清空所有学习进度吗？此操作不可撤销。')) {
      localStorage.removeItem(STORAGE_KEY);
      this.data = Object.assign({}, defaultState);
      this.refreshBadge();
      toast('进度已重置', 'success');
      location.hash = '#/home';
    }
  }
};