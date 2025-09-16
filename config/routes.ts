export default [
  { name:'登录', path: '/user', layout: false, routes: [{ path: '/user/login', component: './user/login' }] },
  { path: '/', redirect:'/add_chart' },
  { name:'智能分析', path:'/add_chart', icon: 'smile', component: './AddChart'},
  { name:'智能分析-异步',path: '/add_chart_async', icon: 'smile', component: './AddChartAsync' },
  { name:'我的图表',path: '/my_chart', icon: 'smile', component: './MyChart' },
  {
    path: '/admin',
    icon: 'crown',
    access: 'canAdmin',
    routes: [
      { path: '/admin' , name: '管理员页面1',redirect: '/admin/sub-page' },
      { path: '/admin/sub-page', name: '管理员页面2',component: './Admin' },
    ],
  },
  { path: '/', redirect: '/welcome' },
  { path: '*', layout: false, component: './404' },
];
