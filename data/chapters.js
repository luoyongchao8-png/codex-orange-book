/* ===========================================
   5 大篇章元数据
   =========================================== */

window.CHAPTERS = [
  {
    id: 'part1',
    num: '01',
    title: '认识 Codex',
    subtitle: '搞懂 Codex 是什么、能做什么、和你熟悉的工具差在哪',
    color: 'orange',
    lessons: [
      { id: 'p1-l1', title: 'Codex 到底是什么', duration: '5 min', level: 1 },
      { id: 'p1-l2', title: 'AI 编程工具的四次进化', duration: '6 min', level: 1 },
      { id: 'p1-l3', title: 'Codex 能做什么 / 不适合做什么', duration: '7 min', level: 1 },
      { id: 'p1-l4', title: 'Codex vs ChatGPT vs Cursor vs Claude Code', duration: '8 min', level: 2 },
      { id: 'p1-l5', title: 'Codex 的使用入口怎么选', duration: '5 min', level: 1 },
      { id: 'p1-l6', title: '本章综合练习：从 0 介绍 Codex 给朋友', duration: '10 min', level: 2 }
    ]
  },
  {
    id: 'part2',
    num: '02',
    title: '安装与配置',
    subtitle: '4 个入口（App / CLI / IDE / Web）一次搞懂',
    color: 'orange-deep',
    lessons: [
      { id: 'p2-l1', title: '安装前要准备什么', duration: '6 min', level: 1 },
      { id: 'p2-l2', title: 'Codex App 安装与上手（新手首选）', duration: '10 min', level: 2 },
      { id: 'p2-l3', title: '理解 thread、review pane、diff', duration: '8 min', level: 2 },
      { id: 'p2-l4', title: '沙盒权限与安全设置', duration: '7 min', level: 2 },
      { id: 'p2-l5', title: 'Codex CLI 安装与登录', duration: '8 min', level: 2 },
      { id: 'p2-l6', title: 'CLI 基础命令大全', duration: '10 min', level: 2 },
      { id: 'p2-l7', title: '斜杠命令（/diff /plan /model 等）', duration: '8 min', level: 3 },
      { id: 'p2-l8', title: '本章综合练习：装好你的第一个 Codex', duration: '15 min', level: 3 }
    ]
  },
  {
    id: 'part3',
    num: '03',
    title: '核心功能',
    subtitle: '自动化 / 插件 / Skill / MCP / Git / 云端 / 记忆',
    color: 'c2410c',
    lessons: [
      { id: 'p3-l1', title: '自动化：让 Codex 跑重复任务', duration: '8 min', level: 3 },
      { id: 'p3-l2', title: '插件：扩展 Codex 能力', duration: '6 min', level: 3 },
      { id: 'p3-l3', title: 'Skill：让 Codex 学会做专项任务', duration: '8 min', level: 3 },
      { id: 'p3-l4', title: 'MCP：连接外部工具', duration: '7 min', level: 3 },
      { id: 'p3-l5', title: '代码管理：Git 与 GitHub 工作流', duration: '10 min', level: 3 },
      { id: 'p3-l6', title: '云端运行：Codex Cloud', duration: '6 min', level: 3 },
      { id: 'p3-l7', title: '记忆系统：让 Codex 记住你的偏好', duration: '6 min', level: 3 }
    ]
  },
  {
    id: 'part4',
    num: '04',
    title: '标准工作流',
    subtitle: '从需求到交付的完整链路',
    color: '9a3412',
    lessons: [
      { id: 'p4-l1', title: '需求拆解：把大任务变小', duration: '8 min', level: 2 },
      { id: 'p4-l2', title: '项目探索：先读懂再动手', duration: '7 min', level: 2 },
      { id: 'p4-l3', title: '方案评审：让 Codex 出计划', duration: '7 min', level: 3 },
      { id: 'p4-l4', title: '执行与验证：改完一定看 diff', duration: '8 min', level: 3 },
      { id: 'p4-l5', title: '任务模板库：复用你的高频任务', duration: '6 min', level: 3 },
      { id: 'p4-l6', title: '本章综合练习：完整跑一个开发任务', duration: '15 min', level: 4 }
    ]
  },
  {
    id: 'part5',
    num: '05',
    title: '实战案例库',
    subtitle: '从 0 做出宠物零食网站（前端 → 后台 → PPT → 视频）',
    color: '7c2d12',
    lessons: [
      { id: 'p5-l1', title: '案例 1：做一个宠物零食售卖前端页', duration: '20 min', level: 3 },
      { id: 'p5-l2', title: '案例 2：给网站加功能和优化页面', duration: '20 min', level: 3 },
      { id: 'p5-l3', title: '案例 3：制作管理后台', duration: '20 min', level: 4 },
      { id: 'p5-l4', title: '案例 4：制作品牌招商 PPT', duration: '15 min', level: 3 },
      { id: 'p5-l5', title: '案例 5：制作宣传视频', duration: '15 min', level: 3 }
    ]
  }
];

// 全局辅助：找章节
window.findChapter = function (id) {
  return window.CHAPTERS.find(function (c) { return c.id === id; });
};

window.findLesson = function (chapterId, lessonId) {
  const c = window.findChapter(chapterId);
  if (!c) return null;
  return c.lessons.find(function (l) { return l.id === lessonId; });
};

window.allLessons = function () {
  const out = [];
  window.CHAPTERS.forEach(function (c) {
    c.lessons.forEach(function (l) {
      out.push(Object.assign({ chapter: c.id, chapterTitle: c.title }, l));
    });
  });
  return out;
};