/* ===========================================
   主应用 - 视图渲染 v2
   设计语言：花叔 design-styles + 反 AI slop
   =========================================== */

(function () {

  // ============ 首页 ============
  function renderHome() {
    const prog = State.getOverallProgress();
    document.getElementById('app').innerHTML =
      '<section class="hero">' +
        '<div class="hero-eyebrow">Codex Orange Book · 学习站</div>' +
        '<h1>用<em>费曼学习法</em><br>从 0 到上手 Codex<span class="accent-dot">.</span></h1>' +
        '<p class="hero-sub">把橙皮书做成可交互的教学式网站。' +
          '每节 4 步闭环：<em>学 → 讲 → 卡 → 练</em>，小白也能跟得上手。</p>' +
        '<div>' +
          '<a class="btn-primary" href="#/roadmap">开始学习 →</a>' +
          '<a class="btn-secondary" href="#/lesson/part1/p1-l1">直接看第 1 节</a>' +
        '</div>' +
        '<div class="hero-stats">' +
          '<div class="hero-stat"><strong>5<span class="plus">+</span></strong><span>篇章</span></div>' +
          '<div class="hero-stat"><strong>32</strong><span>小节</span></div>' +
          '<div class="hero-stat"><strong>100<span class="plus">+</span></strong><span>练习题</span></div>' +
          '<div class="hero-stat"><strong>' + prog.pct + '<span class="plus">%</span></strong><span>已完成</span></div>' +
        '</div>' +
        '<div class="features">' +
          '<div class="feature-card">' +
            '<div class="feature-num">01</div>' +
            '<h3>4 步闭环</h3>' +
            '<p>学原文 → 讲给自己听 → 卡住测一下 → 练一个真实任务。每个概念都能真正掌握。</p>' +
          '</div>' +
          '<div class="feature-card">' +
            '<div class="feature-num">02</div>' +
            '<h3>100+ 实战题</h3>' +
            '<p>选择题、判断题、Prompt 写作评分——不只读，还能上手。</p>' +
          '</div>' +
          '<div class="feature-card">' +
            '<div class="feature-num">03</div>' +
            '<h3>零门槛上手</h3>' +
            '<p>无需安装 Codex、无需 ChatGPT 账号，浏览器打开就能开始学。</p>' +
          '</div>' +
          '<div class="feature-card">' +
            '<div class="feature-num">04</div>' +
            '<h3>进度自动保存</h3>' +
            '<p>学习进度存在本地，下次回来继续。完成全部小节解锁实战案例。</p>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  // ============ 学习地图 ============
  function renderRoadmap() {
    const overall = State.getOverallProgress();
    let html = '<header class="page-header">' +
        '<div class="eyebrow">Learning Path · 5 篇 / 32 节</div>' +
        '<h1>学习地图<span style="color:var(--color-accent);">.</span></h1>' +
        '<p>共 ' + overall.total + ' 个学习节点。按难度递进，可以从任意一篇切入。</p>' +
      '</header>' +
      '<div class="roadmap">';

    window.CHAPTERS.forEach(function (ch, idx) {
      let done = 0;
      ch.lessons.forEach(function (l) {
        if (State.getLesson(l.id).completed) done++;
      });
      const pct = ch.lessons.length ? Math.round(done / ch.lessons.length * 100) : 0;

      html += '<a class="part-card" href="#/chapter/' + ch.id + '">' +
        '<div class="part-num">第 ' + ch.num + ' 篇 · ' + ch.lessons.length + ' 节</div>' +
        '<h3>' + escapeHtml(ch.title) + '<span style="color:var(--color-accent);">.</span></h3>' +
        '<p class="part-desc">' + escapeHtml(ch.subtitle) + '</p>' +
        '<div class="part-meta">' +
          '<span>进度 ' + done + '/' + ch.lessons.length + '</span>' +
          '<span>' + pct + '%</span>' +
        '</div>' +
        '<div class="part-progress-bar"><div class="part-progress-fill" style="width:' + pct + '%;"></div></div>' +
      '</a>';
    });

    html += '</div>' +
      '<div style="max-width:1200px; margin:0 auto; padding:0 32px 96px; text-align:center;">' +
        '<p style="color:var(--color-ink-mute); font-size:13px; margin-bottom:12px;">⚙ 设置</p>' +
        '<button class="btn-secondary" onclick="State.reset()">清空学习进度</button>' +
      '</div>';
    document.getElementById('app').innerHTML = html;
  }

  // ============ 章节页（列出所有小节）============
  function renderChapter(chapterId) {
    const ch = window.findChapter(chapterId);
    if (!ch) { Router.go('/roadmap'); return; }

    let html = '<header class="page-header">' +
        '<div class="eyebrow">第 ' + ch.num + ' 篇</div>' +
        '<h1>' + escapeHtml(ch.title) + '<span style="color:var(--color-accent);">.</span></h1>' +
        '<p>' + escapeHtml(ch.subtitle) + '</p>' +
      '</header>' +
      '<div class="lesson-list">';

    ch.lessons.forEach(function (l, idx) {
      const status = State.getLesson(l.id);
      const cls = status.completed ? 'lesson-list-tag green' :
                  status.studied ? 'lesson-list-tag orange' :
                  'lesson-list-tag';
      const statusText = status.completed ? '已完成' :
                        status.studied ? '进行中' : '未开始';
      const star = status.completed ? '●' : status.studied ? '◐' : '○';

      html += '<a class="lesson-list-item" href="#/lesson/' + ch.id + '/' + l.id + '">' +
        '<div class="lesson-list-num">' + String(idx + 1).padStart(2, '0') + '</div>' +
        '<div class="lesson-list-content">' +
          '<div class="lesson-list-title">' + escapeHtml(l.title) + '</div>' +
          '<div class="lesson-list-meta">' +
            '<span>' + escapeHtml(l.duration) + '</span>' +
            '<span>难度 ' + '★'.repeat(l.level) + '</span>' +
            '<span class="' + cls + '">' + statusText + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="lesson-list-status" style="color:' +
          (status.completed ? 'var(--color-success)' :
           status.studied ? 'var(--color-accent)' : 'var(--color-ink-faint)') +
          '">' + star + '</div>' +
      '</a>';
    });

    html += '</div>';
    document.getElementById('app').innerHTML = html;
  }

  // ============ 章节小节页（4 步闭环）============
  function renderLesson(chapterId, lessonId) {
    const ch = window.findChapter(chapterId);
    if (!ch) { Router.go('/roadmap'); return; }
    const lessonData = (window['PART' + chapterId.replace('part', '')] || []).find(function (l) {
      return l.id === lessonId;
    });
    if (!lessonData) {
      document.getElementById('app').innerHTML =
        '<div class="container">' +
          '<div class="complete-card">' +
            '<h2>该小节内容准备中</h2>' +
            '<p>这是占位章节，完整内容正在持续补充。</p>' +
            '<a class="btn-primary" href="#/chapter/' + chapterId + '">返回 ' + escapeHtml(ch.title) + '</a>' +
          '</div>' +
        '</div>';
      return;
    }

    // 找前一节、后一节
    const allInPart = ch.lessons;
    const idx = allInPart.findIndex(function (l) { return l.id === lessonId; });
    const all = window.allLessons();
    const gIdx = all.findIndex(function (l) { return l.id === lessonId; });
    const globalPrev = gIdx > 0 ? all[gIdx - 1] : null;
    const globalNext = gIdx < all.length - 1 ? all[gIdx + 1] : null;

    // 状态进度
    const status = State.getLesson(lessonId);
    const stepsDone = (status.studied ? 1 : 0) + (status.quiz ? 1 : 0) + (status.prompt ? 1 : 0);
    const overallPct = Math.round(stepsDone / 3 * 100);

    let html = '<div class="lesson-page">' +
      renderSidebar(ch, lessonId) +
      '<div class="lesson-main">' +
        '<div class="lesson-progress"><div class="lesson-progress-fill" style="width:' + overallPct + '%;"></div></div>' +
        '<div class="lesson-header">' +
          '<div class="lesson-breadcrumb">' +
            '<span>第 ' + ch.num + ' 篇</span>' +
            '<span class="bc-sep">/</span>' +
            '<span>' + escapeHtml(ch.title) + '</span>' +
            '<span class="bc-sep">/</span>' +
            '<span>第 ' + (idx + 1) + ' 节</span>' +
          '</div>' +
          '<h1 class="lesson-title">' + escapeHtml(lessonData.title) + '</h1>' +
          '<p class="lesson-subtitle">' + escapeHtml(lessonData.subtitle) + '</p>' +
        '</div>' +
        // 4 步 tab
        '<div class="step-tabs" id="step-tabs">' +
          '<div class="step-tab active" data-step="learn"><span class="step-num">1</span> 学</div>' +
          '<div class="step-tab" data-step="feynman"><span class="step-num">2</span> 讲</div>' +
          '<div class="step-tab" data-step="quiz"><span class="step-num">3</span> 卡</div>' +
          '<div class="step-tab" data-step="prompt"><span class="step-num">4</span> 练</div>' +
        '</div>' +
        // 4 个 step 内容
        '<div class="step-content active" data-step="learn" id="step-learn">' +
          '<div class="lesson-body">' + renderMd(lessonData.learn) + '</div>' +
          '<div class="action-box">' +
            '<div class="action-eyebrow">Reading Complete · 阅读完成</div>' +
            '<h4>下一步</h4>' +
            '<ol>' +
              '<li>用 1 句话总结这个概念，看自己能不能讲清楚</li>' +
              '<li>点击「讲」步骤，看马哥怎么用费曼法讲这个</li>' +
            '</ol>' +
          '</div>' +
        '</div>' +
        '<div class="step-content" data-step="feynman" id="step-feynman">' +
          '<div class="lesson-body">' + (lessonData.feynman || '<p>本节暂无费曼讲解。</p>') + '</div>' +
        '</div>' +
        '<div class="step-content" data-step="quiz" id="step-quiz">' +
          '<p class="quiz-intro">做几道题检验一下，错了会立刻告诉你正确答案和解析。</p>' +
          '<div id="quiz-mount"></div>' +
        '</div>' +
        '<div class="step-content" data-step="prompt" id="step-prompt">' +
          '<p class="prompt-intro">综合练习：写一段 prompt 让 Codex 完成一个真实任务，Codex 会按 5 个维度给你打分。</p>' +
          '<div id="prompt-mount"></div>' +
        '</div>' +
        // 底部导航
        '<div class="lesson-footer">' +
          (globalPrev ?
            '<a class="btn-nav" href="#/lesson/' + globalPrev.chapter + '/' + globalPrev.id + '">← ' + escapeHtml(globalPrev.title) + '</a>' :
            '<a class="btn-nav" href="#/chapter/' + chapterId + '">← 返回章节目录</a>') +
          (globalNext ?
            '<a class="btn-nav primary" href="#/lesson/' + globalNext.chapter + '/' + globalNext.id + '">' + escapeHtml(globalNext.title) + ' →</a>' :
            '<a class="btn-nav primary" href="#/chapter/' + chapterId + '">🎉 已学完全部</a>') +
        '</div>' +
      '</div>' +
    '</div>';

    document.getElementById('app').innerHTML = html;

    // 绑定 tab 切换
    document.querySelectorAll('.step-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        document.querySelectorAll('.step-tab').forEach(function (t) { t.classList.remove('active'); });
        document.querySelectorAll('.step-content').forEach(function (c) { c.classList.remove('active'); });
        tab.classList.add('active');
        document.querySelector('.step-content[data-step="' + tab.dataset.step + '"]').classList.add('active');
        if (tab.dataset.step === 'learn') State.markLesson(lessonId, { studied: true });
        if (tab.dataset.step === 'quiz' && !status.quiz) {
          if (!document.querySelector('#quiz-mount').dataset.rendered) {
            Quiz.render(document.querySelector('#quiz-mount'), lessonData.quiz || [], function (r) {
              State.markLesson(lessonId, { quiz: r });
              toast('本次答对 ' + r.correct + '/' + r.total + ' 题', r.pct >= 80 ? 'success' : '');
            });
            document.querySelector('#quiz-mount').dataset.rendered = '1';
          }
        }
        if (tab.dataset.step === 'prompt' && !status.prompt) {
          if (!document.querySelector('#prompt-mount').dataset.rendered) {
            PromptLab.render(document.querySelector('#prompt-mount'), lessonData.prompt || {}, function (r) {
              State.markLesson(lessonId, { prompt: r });
              if (r.pass) {
                toast('Prompt 评分通过 (' + r.score + '/' + r.max + ')', 'success');
              } else {
                toast('Prompt 评分 ' + r.score + '/' + r.max + '，继续打磨');
              }
              State.refreshBadge();
            });
            document.querySelector('#prompt-mount').dataset.rendered = '1';
          }
        }
      });
    });

    State.refreshBadge();
  }

  function renderSidebar(ch, currentLessonId) {
    let html = '<aside class="sidebar">' +
      '<div class="sidebar-eyebrow">第 ' + ch.num + ' 篇</div>' +
      '<ul class="sidebar-list">';
    ch.lessons.forEach(function (l, idx) {
      const st = State.getLesson(l.id);
      const cls = (l.id === currentLessonId ? 'active' : '') + ' ' + (st.completed ? 'completed' : '');
      html += '<li class="sidebar-item ' + cls + '" onclick="location.hash=\'#/lesson/' + ch.id + '/' + l.id + '\'">' +
        '<span class="si-num">' + String(idx + 1).padStart(2, '0') + '</span>' +
        '<span style="flex:1;">' + escapeHtml(l.title) + '</span>' +
        (st.completed ? '<span class="si-mark">●</span>' : '') +
      '</li>';
    });
    html += '</ul></aside>';
    return html;
  }

  // ============ 路由注册 ============
  Router.on('/home', renderHome);
  Router.on('/roadmap', renderRoadmap);
  Router.on('/chapter/:ch', function (ch) { renderChapter(ch); });
  Router.on('/lesson/:ch/:id', function (ch, id) { renderLesson(ch, id); });

  // 启动
  document.addEventListener('DOMContentLoaded', function () {
    State.refreshBadge();
    Router.start();
  });

  // 监听 hash 变化更新 nav 高亮
  window.addEventListener('hashchange', function () {
    const path = (location.hash || '#/home').slice(1);
    const mainRoute = '/' + (path.split('/')[1] || 'home');
    document.querySelectorAll('.nav-link').forEach(function (link) {
      const route = link.dataset.route;
      if (!route) return;
      const expected = '/' + route;
      link.classList.toggle('active', path === expected || path.startsWith(expected + '/'));
    });
  });
})();