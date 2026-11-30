/* 标点介绍库
   每个 key 对应一个介绍，支持 HTML 标签。
   video 可以是 YouTube 嵌入地址，也可以是本地 mp4 路径。
*/
window.DESCRIPTIONS = {

  /* ===== 变幻 Q：多条介绍 ===== */
  'alter-q': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/%E6%AD%A3%E6%96%B9%E5%BD%A2%E6%A5%BC1/1/1.mp4',
    title: '1楼快速到电梯楼顶',
    keybind: 'Q',
    html: `
      <p>快速从1楼到顶楼（电梯）</p>
      <ul>
        <li>持续时间：约 15 秒</li>
        <li>冷却：约 30 秒</li>
      </ul>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/%E6%AD%A3%E6%96%B9%E5%BD%A2%E6%A5%BC1/正方形楼1/1/alter-q-1.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/%E6%AD%A3%E6%96%B9%E5%BD%A2%E6%A5%BC1/正方形楼1/1/alter-q-2.png" alt="虚空枢纽示意图">
    `
  },
  'alter-q-tip': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/%E6%AD%A3%E6%96%B9%E5%BD%A2%E6%A5%BC1/正方形楼1/2/1.mp4',
    title: '外围一楼到顶楼',
    keybind: 'Q',
    html: `
      <p>快速从1楼到顶楼（外围）</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/%E6%AD%A3%E6%96%B9%E5%BD%A2%E6%A5%BC1/正方形楼1/2/alter-q-1.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/%E6%AD%A3%E6%96%B9%E5%BD%A2%E6%A5%BC1/正方形楼1/2/alter-q-2.png" alt="虚空枢纽示意图">
    `
  },
  'alter-q-advanced': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/%E6%AD%A3%E6%96%B9%E5%BD%A2%E6%A5%BC1/正方形楼1/3/1.mp4',
    title: '外围一楼快速上4楼',
    keybind: 'Q',
    html: `
      <p>一楼快速上4楼（外围）</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/%E6%AD%A3%E6%96%B9%E5%BD%A2%E6%A5%BC1/正方形楼1/3/alter-q-1.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/%E6%AD%A3%E6%96%B9%E5%BD%A2%E6%A5%BC1/正方形楼1/3/alter-q-2.png" alt="虚空枢纽示意图">
    `
  },
  'alter-q-2': {
    video: 'videos/每一层都有阳台的楼1/1/1.mp4',
    title: '1楼快速到空调上',
    keybind: 'Q',
    html: `
      <p>快速从1楼到空调上（楼梯-空调）</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/%E6%AD%A3%E6%96%B9%E5%BD%A2%E6%A5%BC1/每一层都有阳台的楼1/1/alter-q-1.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/%E6%AD%A3%E6%96%B9%E5%BD%A2%E6%A5%BC1/每一层都有阳台的楼1/1/alter-q-2.png" alt="虚空枢纽示意图">
    `
  },
/* ===== 变幻 Z ===== */
  'alter-z': {
    video: 'videos/alter-z.mp4',
    title: '虚空枢纽 · 基础',
    keybind: 'Z',
    html: `
      <p>放置一个可回收的虚空枢纽，队友可以传送到它的位置，适合快速转移或包夹。</p>
      <p><strong>提示：</strong>放置后可以再次按 Z 回收。</p>
    `
  },
  'alter-z-tip': {
    video: '',
    title: '虚空枢纽 · 技巧',
    keybind: 'Z',
    html: `
      <p>枢纽可以放在高点，队友传送过去后能直接架枪。</p>
      <p><strong>提示：</strong>放完记得回收，不然会被敌人利用。</p>
    `
  },
  'alter-z-advanced': {
    video: '',
    title: '虚空枢纽 · 进阶',
    keybind: 'Z',
    html: `
      <p>配合 Q 的虚空通道，可以让队友从两个方向同时进攻。</p>
      <p>适合决赛圈包夹。</p>
    `
  },

  /* ===== 跳伞塔 · 电力区 ===== */
  'jumptower-a': {
    video: 'videos/1.mp4',
    title: '落点标记 A',
    keybind: '',
    html: `
      <p>第一个落点。</p>
      <p>从这里落地可以快速到达<strong>吃水点</strong>和<strong>造船厂拱廊</strong>之间。</p>
    `
  },

  /* ===== 跳伞塔 · 残月 ===== */
  'brokenmoon-jt-a': {
    video: 'videos/1.mp4',
    title: '落点标记（残月 A）',
    keybind: '',
    html: `
      <p>残月跳伞塔的第一个落点。</p>
      <p>落点靠近<strong>核心</strong>，适合快速进入中央区域。</p>
    `
  },

  'brokenmoon-jt-b': {
    video: 'videos/1.mp4',
    title: '落点标记（残月 B）',
    keybind: '',
    html: `
      <p>残月跳伞塔的第二个落点。</p>
      <p>落点靠近<strong>隔离区</strong>，适合绕后或包夹。</p>
    `
  }

};