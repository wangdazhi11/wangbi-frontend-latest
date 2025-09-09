export default [
  { name:'登录', path: '/user', layout: false, routes: [{ path: '/user/login', component: './user/login' }] },
  { name:'欢迎页面',path: '/welcome', icon: 'smile', component: './Welcome' },
  {
    path: '/admin',
    icon: 'crown',
    access: 'canAdmin',
    routes: [
      { path: '/admin' , name: '管理员页面1',redirect: '/admin/sub-page' },
      { path: '/admin/sub-page', name: '管理员页面2',component: './Admin' },
    ],
  },
  { icon: 'table', path: '/list', component: './table-list', name:'表格页', },
  { path: '/', redirect: '/welcome' },
  { path: '*', layout: false, component: './404' },
];
