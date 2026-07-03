/* ===========================================
   模拟终端 - 让小白看到"如果真的跑命令会怎样"
   =========================================== */

const Terminal = {
  // 渲染一个"模拟终端"练习
  // cfg: { title, scenario, options: [{cmd, output, correct, explain}], next }
  render(container, cfg, onComplete) {
    let answered = false;
    const html =
      '<div class="terminal">' +
        '<div class="terminal-header">' +
          '<span class="terminal-dot dot-r"></span>' +
          '<span class="terminal-dot dot-y"></span>' +
          '<span class="terminal-dot dot-g"></span>' +
          '<span style="margin-left:auto; font-size:12px; color:#888;">' + escapeHtml(cfg.title || 'PowerShell') + '</span>' +
        '</div>' +
        '<div class="terminal-body" id="term-body"></div>' +
      '</div>' +
      '<div style="margin-top:12px; padding:12px; background:#fff7ed; border-radius:8px; font-size:14px;">' +
        '<strong style="color:var(--color-orange-deep);">🎯 任务：</strong> ' +
        escapeHtml(cfg.scenario) +
      '</div>' +
      '<div style="margin-top:8px; font-size:13px; color:var(--color-text-soft);">' +
        '👇 选择你认为最合适的命令：</div>' +
      '<div class="terminal-options" id="term-options"></div>' +
      '<div class="quiz-feedback" id="term-feedback"></div>';

    container.innerHTML = html;

    const body = container.querySelector('#term-body');
    const optsBox = container.querySelector('#term-options');
    const fb = container.querySelector('#term-feedback');

    // 先打印初始目录
    Terminal.printLine(body, '$ pwd', 'prompt');
    Terminal.printLine(body, cfg.workDir || 'D:\\AI-Codex-Projects\\hello-codex', 'info');

    cfg.options.forEach(function (opt) {
      const btn = document.createElement('div');
      btn.className = 'terminal-option';
      btn.textContent = opt.cmd;
      btn.addEventListener('click', function () {
        if (answered) return;
        answered = true;

        Terminal.printLine(body, '$ ' + opt.cmd, 'prompt');
        if (opt.output) {
          opt.output.split('\n').forEach(function (line) {
            const cls = line.startsWith('[ERR]') ? 'error' :
                        line.startsWith('[OK]') ? 'success' :
                        line.startsWith('[!]') ? 'info' : 'output';
            Terminal.printLine(body, line.replace(/^\[(ERR|OK|!)\]\s*/, ''), cls);
          });
        }

        optsBox.querySelectorAll('.terminal-option').forEach(function (x) {
          x.style.pointerEvents = 'none';
        });

        if (opt.correct) {
          btn.classList.add('correct');
          fb.className = 'quiz-feedback show correct';
          fb.innerHTML = '✅ <strong>选对了！</strong> ' + escapeHtml(opt.explain || '');
          setTimeout(function () {
            if (onComplete) onComplete({ correct: true });
          }, 800);
        } else {
          btn.classList.add('wrong');
          fb.className = 'quiz-feedback show wrong';
          fb.innerHTML = '❌ <strong>选错了。</strong> ' + escapeHtml(opt.explain || '');
          // 高亮正确选项
          cfg.options.forEach(function (o, i) {
            if (o.correct) optsBox.children[i].classList.add('correct');
          });
          setTimeout(function () {
            if (onComplete) onComplete({ correct: false });
          }, 1200);
        }
      });
      optsBox.appendChild(btn);
    });
  },

  printLine(body, text, cls) {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    const clsMap = {
      prompt: 'terminal-prompt',
      info: 'terminal-info',
      success: 'terminal-success',
      error: 'terminal-error',
      output: 'terminal-output'
    };
    if (cls === 'prompt') {
      line.innerHTML = '<span class="' + clsMap.prompt + '">$</span> <span>' + escapeHtml(text.replace(/^\$\s*/, '')) + '</span>';
    } else {
      line.innerHTML = '<span class="' + (clsMap[cls] || 'terminal-output') + '">' + escapeHtml(text) + '</span>';
    }
    body.appendChild(line);
    body.scrollTop = body.scrollHeight;
  }
};