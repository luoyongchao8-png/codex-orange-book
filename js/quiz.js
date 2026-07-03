/* ===========================================
   题目引擎 - 选择题 / 判断题
   =========================================== */

const Quiz = {
  // 渲染一组题目
  // questions: [{ q, options: [...], answer: 0|1|2|3, explain }]
  render(container, questions, onComplete) {
    container.innerHTML = '<div class="quiz" id="quiz-container"></div>';
    const root = container.querySelector('#quiz-container');
    const state = { answers: new Array(questions.length).fill(null) };
    const me = this;

    questions.forEach(function (item, idx) {
      const div = document.createElement('div');
      div.className = 'quiz-question';
      div.dataset.idx = idx;

      const opts = item.options.map(function (opt, i) {
        return '<li class="quiz-option" data-opt="' + i + '">' +
          '<span class="opt-letter">' + String.fromCharCode(65 + i) + '</span>' +
          '<span>' + escapeHtml(opt) + '</span>' +
          '</li>';
      }).join('');

      div.innerHTML =
        '<div class="quiz-q-title">第 ' + (idx + 1) + ' 题 / 共 ' + questions.length + ' 题 · ' +
        escapeHtml(item.q) + '</div>' +
        '<ul class="quiz-options">' + opts + '</ul>' +
        '<div class="quiz-feedback"></div>' +
        '<button class="btn-check" disabled>提交答案</button>';

      root.appendChild(div);

      const optLis = div.querySelectorAll('.quiz-option');
      const btn = div.querySelector('.btn-check');
      const fb = div.querySelector('.quiz-feedback');

      optLis.forEach(function (li) {
        li.addEventListener('click', function () {
          optLis.forEach(function (x) { x.classList.remove('selected'); });
          li.classList.add('selected');
          state.answers[idx] = parseInt(li.dataset.opt, 10);
          btn.disabled = false;
        });
      });

      btn.addEventListener('click', function () {
        const sel = state.answers[idx];
        if (sel === null) return;
        optLis.forEach(function (x) {
          x.style.pointerEvents = 'none';
          if (parseInt(x.dataset.opt, 10) === item.answer) {
            x.classList.add('correct');
          }
        });
        if (sel === item.answer) {
          fb.className = 'quiz-feedback show correct';
          fb.innerHTML = '✅ <strong>答对了！</strong> ' + escapeHtml(item.explain || '');
          state.answers[idx] = { correct: true, sel: sel };
        } else {
          optLis[sel].classList.add('wrong');
          fb.className = 'quiz-feedback show wrong';
          fb.innerHTML = '❌ <strong>答错了。</strong> 正确答案：' +
            String.fromCharCode(65 + item.answer) + '. ' + escapeHtml(item.options[item.answer]) +
            '<br><br>💡 ' + escapeHtml(item.explain || '');
          state.answers[idx] = { correct: false, sel: sel };
        }
        btn.disabled = true;
        btn.textContent = '已作答';

        // 全部答完回调
        if (state.answers.every(function (a) {
          return a && typeof a === 'object';
        })) {
          const correctCount = state.answers.filter(function (a) { return a.correct; }).length;
          setTimeout(function () {
            if (onComplete) onComplete({
              correct: correctCount,
              total: questions.length,
              pct: Math.round(correctCount / questions.length * 100)
            });
          }, 600);
        }
      });
    });

    return state;
  }
};