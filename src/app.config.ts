export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/message/index',
    'pages/treasury/index',
    'pages/release/index',
    'pages/my/index',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '校园助手',
    navigationBarTextStyle: 'black',
    navigationStyle: 'default',
    backgroundColor: '#f5f5f5',
    enablePullDownRefresh: true,
  },
  tabBar: {
    custom: true,
    color: '#999999',
    selectedColor: '#FF6B6B',
    backgroundColor: '#ffffff',
    borderStyle: 'black',
    list: [],
  },
})
