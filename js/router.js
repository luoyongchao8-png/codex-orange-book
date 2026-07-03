/* ===========================================
   简易 hash 路由
   #/home              -> 首页
   #/roadmap           -> 学习地图
   #/lesson/:ch/:id    -> 章节小节
   =========================================== */

const Router = {
  routes: [],
  current: null,

  on(pattern, handler) {
    // 把 :param 转成正则
    const re = new RegExp('^' + pattern.replace(/:[^/]+/g, '([^/]+)') + '$');
    this.routes.push({ re, handler });
  },

  go(path) {
    location.hash = '#' + path;
  },

  start() {
    const me = this;
    window.addEventListener('hashchange', function () { me.handle(); });
    me.handle();
  },

  handle() {
    const path = (location.hash || '#/home').slice(1);
    for (const r of this.routes) {
      const m = path.match(r.re);
      if (m) {
        this.current = path;
        document.getElementById('app').scrollTop = 0;
        window.scrollTo(0, 0);
        r.handler.apply(null, m.slice(1));
        return;
      }
    }
    // 没匹配到，回首页
    this.go('/home');
  }
};