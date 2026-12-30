export const zh = {
  race: '比赛', placeholder: '输入比赛名称', venue: '赛场', surface: '场地',
  turf: '草地', dirt: '砂地', synthetic: '人工赛道', course: '赛道',
  auto: '自动', inner: '内回', outer: '外回', three: { auto: '随机', inner: '小圈', middle: '中圈', outer: '大圈' }, distance: '距离', official: '官方起点',
  opening: '序盘', middle: '中盘', final: '终盘', last: '后 40%',
  final_straight: '最终直线', home: '主直线', back_straight: '对面直线', false_straight: '假直线',
  turn: n => '第' + n + '弯道', straight: '直线', short: n => '弯' + n,
  start: '起点', finish: '终点', lap: '一圈', passes: n => '途经终点 ' + n + ' 次',
  corners: '弯道', highest: '最高', lowest: '最低', yes: '有官方起点', no: '无官方起点',
  flat: '平地赛场', height: '高低差', leg: '阶段', section: '区段', slope: '坡度',
  uphill: '上坡', downhill: '下坡', level: '平', run: '已跑', left: '剩余', sections: '区段列表', length: '长度',
  both: '不止一圈有这个起点，比赛时随机选一圈',
  credit: '赛道线形：© ', source: 'OpenStreetMap contributors', note: '（ODbL）；东京、札幌、函馆取自 CC0 地图。坡道为本模组设计。'
}

export const en = {
  race: 'Race', placeholder: 'Type a race name', venue: 'Venue', surface: 'Surface',
  turf: 'Turf', dirt: 'Dirt', synthetic: 'Synthetic', course: 'Course',
  auto: 'Auto', inner: 'Inner', outer: 'Outer', three: { auto: 'Any', inner: 'Small', middle: 'Middle', outer: 'Large' }, distance: 'Distance', official: 'Official starts',
  opening: 'Opening leg', middle: 'Middle leg', final: 'Final leg', last: 'Last 40%',
  final_straight: 'Final straight', home: 'Homestretch', back_straight: 'Backstretch', false_straight: 'False straight',
  turn: n => 'Turn ' + n, straight: 'Straight', short: n => 'T' + n,
  start: 'Start', finish: 'Finish', lap: 'Lap',
  passes: n => n === 1 ? 'Passes the finish once' : 'Passes the finish ' + n + ' times',
  corners: 'Corners', highest: 'Highest', lowest: 'Lowest', yes: 'Official start', no: 'No official start',
  flat: 'Level course', height: 'Height', leg: 'Leg', section: 'Section', slope: 'Slope',
  uphill: 'Uphill', downhill: 'Downhill', level: 'Level', run: 'Run', left: 'Left', sections: 'Sections', length: 'Length',
  both: 'More than one course has this start; the race picks one at random',
  credit: 'Course lines: © ', source: 'OpenStreetMap contributors', note: ' (ODbL); Tokyo, Sapporo, and Hakodate from CC0 maps. Slopes are designed for this mod.'
}
