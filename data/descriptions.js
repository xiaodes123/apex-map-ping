/* 标点介绍库
   每个 key 对应一个介绍，支持 HTML 标签。
   video 可以是 YouTube 嵌入地址，也可以是本地 mp4 路径。
*/
window.DESCRIPTIONS = {

  /* ===== 变幻 Q：多条介绍 ===== */
  'alter-q': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/1/1.mp4',
    title: '1楼快速到电梯楼顶',
    keybind: 'Q',
    html: `
      <p>快速从1楼到顶楼（电梯）</p>
      <ul>
        <li>持续时间：约 15 秒</li>
        <li>冷却：约 30 秒</li>
      </ul>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/1/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/1/3.png" alt="虚空枢纽示意图">
    `
  },
  'alter-q-tip': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/2/1.mp4',
    title: '外围一楼到顶楼',
    keybind: 'Q',
    html: `
      <p>快速从1楼到顶楼（外围）</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/2/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/2/3.png" alt="虚空枢纽示意图">
    `
  },

  'alter-q-advanced': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/3/1.mp4',
    title: '外围一楼快速上4楼',
    keybind: 'Q',
    html: `
      <p>一楼快速上4楼（外围）</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/3/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/3/3.png" alt="虚空枢纽示意图">
    `
  },

  'alter-q-cd': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/4/1.mp4',
    title: '一楼快速上顶楼标准29m',
    keybind: 'Q',
    html: `
      <p>一楼电梯位快速上4楼标准29m</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/4/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/zfxl1/4/3.png" alt="虚空枢纽示意图">
    `
  },

  'alter-q-2': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/youyantai1/1/1.mp4',
    title: '1楼快速到空调上',
    keybind: 'Q',
    html: `
      <p>快速从1楼到空调上（楼梯-空调）</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/youyantai1/1/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/youyantai1/1/3.png" alt="虚空枢纽示意图">
    `
  },

  'alter-q-tip-2': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/youyantai1/2/1.mp4',
    title: '1楼电梯快速到楼顶',
    keybind: 'Q',
    html: `
      <p>快速从1楼电梯到楼顶（电梯）</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/youyantai1/2/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/youyantai1/2/3.png" alt="虚空枢纽示意图">
    `
  },

  'alter-q-3': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/ydb1/1/1.mp4',
    title: '1楼快速到楼顶',
    keybind: 'Q',
    html: `
      <p>快速从1楼到楼顶</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/ydb1/1/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/ydb1/1/3.png" alt="虚空枢纽示意图">
    `
  },

  'alter-q-tip-3': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/ydb1/2/1.mp4',
    title: '1楼快速到4楼（可让敌人踩空）',
    keybind: 'Q',
    html: `
      <p>快速从1楼到4楼</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/ydb1/2/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/ydb1/2/3.png" alt="虚空枢纽示意图">
    `
  },

  'alter-q-ad-3': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/ydb1/3/1.mp4',
    title: '1楼快速到4楼柱子上面（有电网屁罐用）',
    keybind: 'Q',
    html: `
      <p>快速从1楼到4楼，4楼有屁罐和电网可以传送到柱子上</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/ydb1/3/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/ydb1/3/3.png" alt="虚空枢纽示意图">
    `
  },

  'alter-q-4': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/csdsx1/1/1.mp4',
    title: '水下快速到顶楼（左边房）',
    keybind: 'Q',
    html: `
      <p>水下快速到顶楼，左边房</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/csdsx1/1/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/csdsx1/1/3.png" alt="虚空枢纽示意图">
    `
  },

  'alter-q-tip-4': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/csdsx1/2/1.mp4',
    title: '水下快速到顶楼（右边房）',
    keybind: 'Q',
    html: `
      <p>水下快速到顶楼，右边房</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/csdsx1/2/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/csdsx1/2/3.png" alt="虚空枢纽示意图">
    `
  },

  'alter-q-5': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/syq1/1/1.mp4',
    title: '商业区快速从地面到负2层（电力区）',
    keybind: 'Q',
    html: `
      <p>快速从地面到负2层</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/syq1/1/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/syq1/1/3.png" alt="虚空枢纽示意图">
    `
  },

  'alter-q-6': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/nlyh1/1/1.mp4',
    title: '从负1层传到顶层，难度高',
    keybind: 'Q',
    html: `
      <p>从负1层传到顶层，需要27m才能到最顶层，贴墙后往后走一步然后再8.86和22.18找感觉就成功27.22了</p>
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/nlyh1/1/2.png" alt="虚空通道示意图">
      <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/nlyh1/1/3.png" alt="虚空枢纽示意图">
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
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/tst1dlq/1/1.mp4',
    title: '落点标记',
    keybind: '',
    html: `
      <p>用于对手开团劝架，在顶上读秒等待和队友一起落下打个措手不及</p>
   <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/dlq/tst1dlq/1/2.png" alt="跳伞塔放置示意图">
    `
  },

  /* ===== 跳伞塔 · 残月 ===== */
  'brokenmoon-jt-a': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/cy/tst1cy/1/1.mp4',
    title: '落点标记1',
    keybind: '',
    html: `
      <p>残月跳伞塔的第一个落点。</p>
   <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/cy/tst1cy/1/2.png" alt="跳伞塔放置示意图">

    `
  },

  'brokenmoon-jt-b': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/cy/tst1cy/2/1.mp4',
    title: '落点标记2',
    keybind: '',
    html: `
      <p>残月跳伞塔的第二个落点。</p>
   <img class="desc-img" src="https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/cy/videos/tst1cy/2/2.png" alt="跳伞塔放置示意图">
    `
  },

  /* ===== 跳伞塔 · 风暴点 ===== */
  'stormpoint-jt-a': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/fbd/tst1/1/1.mp4',
    title: '从指挥中心上面野区到北部附近',
    keybind: '',
    html: `
      <p>从指挥中心上面野区到北部附近,远距离</p>
    `

  },
  'stormpoint-jt1-a': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/fbd/tst2/1/1.mp4',
    title: '从指挥中心上面内部到塔',
    keybind: '',
    html: `
      <p>从指挥中心上面内部到塔，远距离</p>
    `
  },

  'stormpoint-jt1-b': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/fbd/tst2/2/1.mp4',
    title: '从指挥中心上面内部到刻托站',
    keybind: '',
    html: `
      <p>从指挥中心上面内部到刻托站，远距离</p>
    `
  },
  'stormpoint-jt1-c': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/fbd/tst2/3/1.mp4',
    title: '从指挥中心上面内部到毁灭海岸上面的大炮',
    keybind: '',
    html: `
      <p>从指挥中心上面内部到毁灭海岸上面的大炮，远距离</p>
    `
  },
  'stormpoint-jt2-a': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/fbd/tst3/1/1.mp4',
    title: '从高墙野区到宙斯站',
    keybind: '',
    html: `
      <p>从高墙野区到宙斯站，适合劝架和打出其不意</p>
    `
  },
  'stormpoint-jt3-a': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/fbd/tst4/1/1.mp4',
    title: '从避雷针野区到宙斯',
    keybind: '',
    html: `
      <p>从避雷针野区到宙斯，适合劝架和打出其不意</p>
    `
  },
  'stormpoint-jt4-a': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/fbd/tst5/1/1.mp4',
    title: '从避雷针右边野区到毁灭海岸上边海',
    keybind: '',
    html: `
      <p>从避雷针右边野区到毁灭海岸上边海，远距离</p>
    `
  },
  'stormpoint-jt5-a': {
    video: 'https://apex-map-ping.oss-cn-shenzhen.aliyuncs.com/videos/fbd/tst6/1/1.mp4',
    title: '从高墙到北部附近',
    keybind: '',
    html: `
      <p>从高墙到北部附近,远距离</p>
    `
  },

};