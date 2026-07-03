/* ===========================================
   Prompt 练习引擎 v2 - 适配花叔设计
   =========================================== */

const PromptLab = {
  // 渲染一个 Prompt 练习
  render(container, cfg, onComplete) {
    const html =
      '<div class="prompt-lab">' +
        '<div class="prompt-pane">' +
          '<div class="prompt-pane-header">场景任务 · Scenario</div>' +
          '<div class="prompt-scenario">' + renderMd(cfg.scenario) + '</div>' +
          '<div class="prompt-requirements">' +
            '<div class="prompt-requirements-title">需要 Codex 完成</div>' +
            '<ul>' +
              cfg.requirements.map(function (r) { return '<li>' + escapeHtml(r) + '</li>'; }).join('') +
            '</ul>' +
          '</div>' +
          (cfg.tips && cfg.tips.length ?
            '<div class="prompt-tips">' +
              '<div class="prompt-tips-title">提示 · Tips</div>' +
              '<ul>' +
                cfg.tips.map(function (t) { return '<li>' + escapeHtml(t) + '</li>'; }).join('') +
              '</ul>' +
            '</div>' : '') +
          '<textarea class="prompt-input" id="prompt-input" placeholder="例：&#10;请帮我做一个简单的个人主页，要求：&#10;1. ...&#10;2. ..."></textarea>' +
          '<button class="btn-eval" id="btn-eval">让 Codex 帮你评分 →</button>' +
        '</div>' +
        '<div class="prompt-pane">' +
          '<div class="prompt-pane-header">评分结果 · Eval</div>' +
          '<div class="prompt-eval" id="prompt-eval">' +
            '<p class="prompt-eval-empty">提交后这里会显示<br>Codex 对你 prompt 的评分与反馈</p>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.innerHTML = html;

    const btn = container.querySelector('#btn-eval');
    const input = container.querySelector('#prompt-input');
    const evalBox = container.querySelector('#prompt-eval');

    btn.addEventListener('click', function () {
      const text = input.value.trim();
      if (!text) {
        toast('请先写一个 prompt', 'error');
        return;
      }
      btn.disabled = true;
      btn.textContent = '分析中...';
      setTimeout(function () {
        const result = PromptLab.score(text, cfg);
        PromptLab.renderResult(evalBox, result, cfg);
        btn.disabled = false;
        btn.textContent = '🔄 重新评分';
        if (onComplete) onComplete(result);
      }, 800);
    });
  },

  // 评分逻辑
  score(text, cfg) {
    const lower = text.toLowerCase();
    const checks = [];
    let score = 0;
    const max = 5;

    const hasContext = /项目|网页|页面|文件|代码|目录|文件夹|app|网站/.test(lower);
    checks.push({
      label: '说明具体场景',
      hit: hasContext,
      tip: '告诉 Codex 你要做什么项目、什么文件、在哪里'
    });
    if (hasContext) score++;

    const hasList = /\n\s*[\-0-9一二三四五六七八九十①]/.test(text) || /\d+\s*[\.、]/.test(text);
    checks.push({
      label: '清晰列点要求',
      hit: hasList,
      tip: '用"1. 2. 3."或"-"列出具体要求，Codex 看得更明白'
    });
    if (hasList) score++;

    const hasConstraint = /不要|不能|不允许|限制|保持|不要修改|不要删除/.test(text);
    checks.push({
      label: '说明约束边界',
      hit: hasConstraint,
      tip: '"不要修改其他文件""只改这一个 bug" 这种限制很关键'
    });
    if (hasConstraint) score++;

    const hasFormat = /回复|输出|告诉我|请用|格式|请总结/.test(text);
    checks.push({
      label: '要求输出格式',
      hit: hasFormat,
      tip: '"完成后告诉我改了哪些文件""请用 markdown 输出"'
    });
    if (hasFormat) score++;

    const executable = text.length >= 30 && text.length <= 800;
    checks.push({
      label: '长度合理可执行',
      hit: executable,
      tip: '太短说不明，太长 Codex 容易抓不住重点（30-800 字最佳）'
    });
    if (executable) score++;

    let grade = 's' + score;
    if (score === 0) grade = 's0';
    else if (score <= 2) grade = 's' + score;
    else if (score === 3) grade = 's3';
    else if (score === 4) grade = 's4';
    else grade = 's5';

    return {
      score: score,
      max: max,
      grade: grade,
      checks: checks,
      pass: score >= 3
    };
  },

  renderResult(box, result, cfg) {
    const comment = result.score === 5 ? '完美 prompt！可以直接交给 Codex。' :
                     result.score >= 3 ? '不错！再补一两条会更稳。' :
                     result.score >= 1 ? '还差点意思，看看下面的反馈再改一版。' :
                     '需要重写。看看示例，照着结构来。';

    let html =
      '<div class="prompt-score ' + result.grade + '">' + result.score +
        '<span class="score-max">/ ' + result.max + '</span>' +
      '</div>' +
      '<p class="prompt-comment">' + comment + '</p>' +
      '<ul class="prompt-feedback-list">';

    result.checks.forEach(function (c) {
      const cls = c.hit ? 'ok' : 'no';
      const icon = c.hit ? '✓' : '✗';
      html += '<li>' +
        '<span class="fb-icon ' + cls + '">' + icon + '</span>' +
        '<span>' +
          '<strong>' + escapeHtml(c.label) + '</strong>' +
          (c.hit ? '' : '<span class="fb-tip">' + escapeHtml(c.tip) + '</span>') +
        '</span>' +
      '</li>';
    });
    html += '</ul>';

    if (cfg.example) {
      html += '<div class="prompt-example">' +
        '<div class="prompt-example-title">参考示例 · Reference</div>' +
        '<pre>' + escapeHtml(cfg.example) + '</pre>' +
      '</div>';
    }

    box.innerHTML = html;
  }
};