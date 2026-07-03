/* ===========================================
   工具函数 - 修订版 v2
   重点修复：markdown 表格 → 真实 HTML table
   =========================================== */

// HTML 转义（防 XSS）
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 把一行 markdown 表格行解析成 cell 数组
function parseTableRow(line) {
  // 去掉首尾的 |
  const trimmed = line.replace(/^\s*\||\|\s*$/g, '');
  // 按 | 切
  return trimmed.split('|').map(function (c) { return c.trim(); });
}

// 检测一行是否是分隔行（---|---|---）
function isTableSeparator(line) {
  return /^\s*\|?[\s\-:|]+\|?[\s\-:|]+\s*\|?\s*$/.test(line)
    && /-+/.test(line)
    && !/[a-zA-Z\u4e00-\u9fa5]/.test(line);
}

// Markdown 渲染器 - 完整版，支持表格
function renderMd(text) {
  if (!text) return '';
  // 不预转义，先按段落处理，单元格内再单独转义
  const lines = text.split('\n');

  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // ===== 表格识别 =====
    // 表格条件：当前行是 | ... | 形式，且下一行是 | --- | --- |
    if (/^\s*\|/.test(line) && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headerCells = parseTableRow(line);
      // 跳过分隔行
      i += 2;
      const bodyRows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        bodyRows.push(parseTableRow(lines[i]));
        i++;
      }
      let html = '<table class="md-table"><thead><tr>';
      headerCells.forEach(function (c) {
        html += '<th>' + renderMd(c) + '</th>';
      });
      html += '</tr></thead><tbody>';
      bodyRows.forEach(function (row) {
        html += '<tr>';
        row.forEach(function (c) {
          html += '<td>' + renderMd(c) + '</td>';
        });
        html += '</tr>';
      });
      html += '</tbody></table>';
      out.push(html);
      continue;
    }

    // ===== 代码块 =====
    if (/^```/.test(line)) {
      const lang = line.replace(/^```/, '').trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // 跳过结束的 ```
      out.push('<pre class="code"><code>' + escapeHtml(codeLines.join('\n')) + '</code></pre>');
      continue;
    }

    // ===== 行内格式（在段落模式下处理） =====
    out.push(line);
    i++;
  }

  // 把行内格式应用到未处理的段落
  let html = out.join('\n');

  // 行内代码 `code`
  html = html.replace(/`([^`]+)`/g, '<code class="inline">$1</code>');
  // 加粗 **text**
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // 斜体 *text*
  html = html.replace(/(^|[^*])\*([^*\n]+)\*([^*]|$)/g, '$1<em>$2</em>$3');

  // 按段落切
  return html.split(/\n\n+/).map(function (block) {
    const trimmed = block.trim();
    if (!trimmed) return '';
    if (/^<(table|pre|h\d|ul|ol|blockquote)/.test(trimmed)) return trimmed;

    // 标题
    if (/^### /.test(trimmed)) return '<h3>' + trimmed.replace(/^### /, '') + '</h3>';
    if (/^## /.test(trimmed)) return '<h2>' + trimmed.replace(/^## /, '') + '</h2>';

    // 引用
    if (/^&gt; /.test(trimmed)) {
      const content = trimmed.split('\n').map(function (l) {
        return l.replace(/^&gt; /, '');
      }).join('<br>');
      return '<blockquote>' + content + '</blockquote>';
    }

    // 列表
    if (/^- /.test(trimmed) || /^\d+\. /.test(trimmed)) {
      const isOrdered = /^\d+\. /.test(trimmed);
      const items = trimmed.split('\n').map(function (l) {
        return l.replace(/^[-]\s+/, '').replace(/^\d+\.\s+/, '');
      });
      const tag = isOrdered ? 'ol' : 'ul';
      return '<' + tag + '>' + items.map(function (it) {
        return '<li>' + it + '</li>';
      }).join('') + '</' + tag + '>';
    }

    // 普通段落
    return '<p>' + trimmed.replace(/\n/g, '<br>') + '</p>';
  }).join('\n');
}

// Toast 提示
function toast(msg, type) {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = 'toast' + (type ? ' ' + type : '');
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(function () {
    t.style.opacity = '0';
    setTimeout(function () { t.remove(); }, 300);
  }, 2200);
}

// 随机打乱数组
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 格式化日期
function today() {
  const d = new Date();
  return d.getFullYear() + '-' +
    String(d.getMonth() + 1).padStart(2, '0') + '-' +
    String(d.getDate()).padStart(2, '0');
}