/* ============================================================
   1. 常量与默认数据
   ============================================================ */

// 7 套壁纸：style = macaron(星星云朵) / cute(波点+小物) / ins(拱形+细线+低饱和)
const WALLS = [
  {id:'cream',  name:'奶油粉',   style:'macaron', w1:'#ffe6ee', w2:'#fff5ea', w3:'#ffdce8', accent:'#ff9fb8'},
  {id:'mint',   name:'薄荷绿',   style:'macaron', w1:'#e0f7ec', w2:'#f4fff7', w3:'#d3f0e2', accent:'#84d6b4'},
  {id:'taro',   name:'香芋紫',   style:'macaron', w1:'#efe5ff', w2:'#fbf4ff', w3:'#e5daff', accent:'#b79af0'},
  {id:'sky',    name:'晴空蓝',   style:'macaron', w1:'#dceffd', w2:'#f2fbff', w3:'#d6eaff', accent:'#8dc4f0'},
  {id:'cute',   name:'波点草莓', style:'cute',    w1:'#ffe9f0', w2:'#fff8ee', w3:'#ffe1e8', accent:'#ff8fae'},
  {id:'oat',    name:'ins燕麦',  style:'ins',     w1:'#f2ece2', w2:'#faf6ee', w3:'#e9e0d2', accent:'#c9ad90'},
  {id:'graypink',name:'ins灰粉', style:'ins',     w1:'#f0e9ea', w2:'#faf6f6', w3:'#e6dcdf', accent:'#c9a9b3'}
];
const BUBBLE_COLORS = ['#ffffff','#ffdce6','#e6f3ff','#e9f8ee','#f0e9ff','#fff3d9'];

// ★ 立绘主题：加一套就多一种男主画风。字段说明：
//   hair 发色 / hair2 发梢暗部 / skin 肤色 / cloth 外衣 / cloth2 衬衫 / accent 点缀 / style 发型(0碎发 1偏分 2蓬松)
const PORTRAIT_THEMES = [
  {id:'shy',   name:'黑发·白衬衫（沈屿）', desc:'内向温柔，耳尖容易红，常穿白衬衫和浅灰针织衫。', hair:'#3d3742', hair2:'#2b2630', skin:'#ffe6d8', cloth:'#dfe3e8', cloth2:'#fffdfa', accent:'#ff9fb8', style:0},
  {id:'milk',  name:'奶棕·奶茶少年',       desc:'暖棕软发，米色毛衣，笑起来很浅，手里总有热饮。', hair:'#8a6650', hair2:'#6d4d3c', skin:'#ffe9dc', cloth:'#e8cfae', cloth2:'#fffaf0', accent:'#f0b27a', style:1},
  {id:'silver',name:'银灰·清冷系',         desc:'雾银短发，深色高领，话很少但会一直看着你。',     hair:'#b9bcc7', hair2:'#8f93a3', skin:'#fde3d6', cloth:'#5d6473', cloth2:'#eef0f4', accent:'#9fb4d8', style:2},
  {id:'blue',  name:'雾蓝·邻家学长',       desc:'深蓝微卷发，浅蓝衬衫，运动系却意外地细心。',     hair:'#3d5670', hair2:'#2c4056', skin:'#ffe4d2', cloth:'#bcd7ea', cloth2:'#ffffff', accent:'#7fb0d6', style:1},
  {id:'chest', name:'栗色·阳光学弟',       desc:'栗色蓬松发，奶绿卫衣，元气但会突然害羞。',       hair:'#a35c3c', hair2:'#7d4229', skin:'#ffe6d4', cloth:'#cfe0b8', cloth2:'#fffdf5', accent:'#f2a06a', style:2},
  {id:'night', name:'深紫·夜色系',         desc:'近黑的紫发，藕紫外套，只在晚上出现的人。',       hair:'#4b3a5c', hair2:'#342642', skin:'#fde2da', cloth:'#c9b4d8', cloth2:'#f7f2fb', accent:'#b79af0', style:0}
];

const ICONS = [
  {app:'chat',     emoji:'💬', name:'聊天',   bg:'#ffe1ea'},
  {app:'phone',    emoji:'📞', name:'电话',   bg:'#d9f5e4'},
  {app:'browser',  emoji:'🌐', name:'浏览器', bg:'#e3f0ff'},
  {app:'photos',   emoji:'📷', name:'相册',   bg:'#dceeff'},
  {app:'notes',    emoji:'📝', name:'备忘录', bg:'#fff1c9'},
  {app:'music',    emoji:'🎵', name:'音乐',   bg:'#ece0ff'},
  {app:'calendar', emoji:'📅', name:'日历',   bg:'#ddf5e4'},
  {app:'weather',  emoji:'☀️', name:'天气',   bg:'#ffe8cf'},
  {app:'todo',     emoji:'✅', name:'待办',   bg:'#e0f6de'},
  {app:'calc',     emoji:'🧮', name:'计算器', bg:'#fde8e2'},
  {app:'fortune',  emoji:'🎀', name:'抽签',   bg:'#ffe0f0'},
  {app:'timer',    emoji:'🍅', name:'番茄钟', bg:'#ffdfd9'},
  {app:'bills',    emoji:'🪙', name:'小金库', bg:'#fff0cf'},
  {app:'bank',     emoji:'🏦', name:'小银行', bg:'#e6f0ff'},
  {app:'settings', emoji:'⚙️', name:'设置',   bg:'#ececef'},
  {app:'period',   emoji:'🌸', name:'花期',   bg:'#ffe3ec'},
  {app:'novel',    emoji:'📖', name:'小说',   bg:'#e9e4ff'},
  {app:'us',       emoji:'💞', name:'我们的', bg:'#ffe0ea'},
  {app:'tarot',    emoji:'🔮', name:'塔罗',   bg:'#e8ddff'},
  {app:'games',    emoji:'🎮', name:'小游戏', bg:'#e3f0ff'},
  {app:'story',    emoji:'🎲', name:'文游',   bg:'#efe6ff'},
  {app:'decide',   emoji:'⚖️', name:'帮我选', bg:'#e8f3ff'},
  {app:'map',      emoji:'🗺', name:'地图',   bg:'#e6f6ee'},
  {app:'survey',   emoji:'📝', name:'问卷',   bg:'#fff0d8'},
  {app:'hisphone', emoji:'📱', name:'他的手机', bg:'#e9e4ff'}];
/* ★ 桌面图标风格预设：一键换整套图案/底色/圆角，再叠加单格自定义 */
const ICON_PRESETS = [
  {id:'macaron', name:'马卡龙（默认）', radius:20, emoji:{}, bg:{}},
  {id:'jelly',   name:'果冻圆', radius:31,
   emoji:{chat:'🫧',photos:'🪞',notes:'✏️',music:'🎧',calendar:'🗓️',weather:'🌤️',todo:'🌱',calc:'➗',fortune:'🍀',timer:'⏳',bills:'🪙',settings:'🛠️',period:'🌺',novel:'📚',us:'💗',tarot:'🪄',games:'🕹️',browser:'🧭',story:'🎞️',phone:'☎️'},
   bg:{chat:'#ffc9dc',photos:'#bfe3ff',notes:'#ffe6a8',music:'#dcc9ff',calendar:'#c6f0d3',weather:'#ffdcb4',
       todo:'#cdf0c9',calc:'#ffd4c9',fortune:'#ffcfe8',timer:'#ffcdc4',bills:'#ffe6ad',settings:'#dedee4',period:'#ffc2d8',novel:'#d5caff',us:'#ffc0d8',tarot:'#e2d0ff',games:'#c5e4ff',phone:'#c8f0dc',browser:'#cfe9ff',story:'#dccbff'}},
  {id:'kawaii',  name:'可爱小物', radius:22,
   emoji:{chat:'🧸',photos:'🌷',notes:'🍮',music:'🎠',calendar:'🎀',weather:'☁️',todo:'🍒',calc:'🧁',fortune:'🌟',timer:'🍓',bills:'💰',settings:'🔮',period:'🌸',novel:'📔',us:'💌',tarot:'🃏',games:'🍬',phone:'☎️',browser:'🧺',story:'📜'},
   bg:{chat:'#ffe0ea',photos:'#e6f0ff',notes:'#fff0d0',music:'#f0e2ff',calendar:'#e2f7e6',weather:'#fff0e0',
       todo:'#e6f7dd',calc:'#ffeae4',fortune:'#ffe2f2',timer:'#ffe4e0',bills:'#fff2d6',settings:'#eeecf5',period:'#ffdce9',novel:'#e9e2ff',us:'#ffc0d8',tarot:'#e2d0ff',games:'#e6f0ff',phone:'#d9f5e4',browser:'#dceeff',story:'#f0e6ff'}},
  {id:'minimal', name:'极简灰', radius:16,
   emoji:{chat:'💬',photos:'▣',notes:'✎',music:'♪',calendar:'▦',weather:'☼',todo:'✓',calc:'×',fortune:'✧',timer:'◔',bills:'¥',settings:'⚙',period:'✿',novel:'▤',us:'♡',tarot:'✦',games:'✕',phone:'☎',browser:'◈',story:'❖'},
   bg:{}},  // bg 留空 = 统一低饱和底色，下面 bgOf 生成
  {id:'night',   name:'夜色', radius:20,
   emoji:{chat:'🌙',photos:'✨',notes:'🖋️',music:'🌌',calendar:'🗓️',weather:'🌤️',todo:'✅',calc:'🧮',fortune:'🔮',timer:'🍅',bills:'🪙',settings:'⚙️',period:'🌸',novel:'📖',us:'💞',tarot:'🌠',games:'🎲',phone:'📞',browser:'🌐',story:'📖'},
   bg:{chat:'#4a3b58',photos:'#3c4c68',notes:'#5a4a42',music:'#453b68',calendar:'#3d5a50',weather:'#6b5040',
       todo:'#405a48',calc:'#64434a',fortune:'#584166',timer:'#664544',bills:'#5c5240',settings:'#464450',period:'#5c3e50',novel:'#4a4468',us:'#5c3a4c',tarot:'#4d3f66',games:'#3c4a66',phone:'#3a5a4c',browser:'#3b5570',story:'#4a3c66'}}
];
function presetOf(){ return ICON_PRESETS.find(x=>x.id===state.iconPreset)||ICON_PRESETS[0]; }
function presetBg(p, app){
  if(p.bg && p.bg[app]) return p.bg[app];
  if(p.id==='minimal') return '#ececf0';
  return (ICONS.find(i=>i.app===app)||{}).bg || '#ffe1ea';
}

const PHOTOS = [
  {emoji:'☁️', cap:'云朵散步', g:'linear-gradient(160deg,#cfe9ff,#eaf7ff)'},
  {emoji:'🌸', cap:'樱花季',   g:'linear-gradient(160deg,#ffdce9,#fff1f6)'},
  {emoji:'🍰', cap:'草莓蛋糕', g:'linear-gradient(160deg,#ffe9d9,#fff3e6)'},
  {emoji:'🐱', cap:'午后的猫', g:'linear-gradient(160deg,#f6e6cf,#fff6e8)'},
  {emoji:'🌊', cap:'海边的风', g:'linear-gradient(160deg,#bfe6f5,#e4f8f6)'},
  {emoji:'🍓', cap:'野餐日',   g:'linear-gradient(160deg,#ffd8dd,#ffecdf)'},
  {emoji:'🌙', cap:'夜色',     g:'linear-gradient(160deg,#cfd0f5,#eee7ff)'},
  {emoji:'🌻', cap:'向日葵',   g:'linear-gradient(160deg,#ffedb8,#fff7dd)'},
  {emoji:'🧸', cap:'小熊',     g:'linear-gradient(160deg,#f3ddcf,#fff0e6)'},
  {emoji:'🎈', cap:'气球',     g:'linear-gradient(160deg,#ffd9ec,#e7e3ff)'},
  {emoji:'🍡', cap:'团子',     g:'linear-gradient(160deg,#ffe2e9,#e9f6df)'},
  {emoji:'⭐', cap:'星星',     g:'linear-gradient(160deg,#e0e2ff,#fff0d9)'}
];

// ★ 歌单：seq 是 MIDI 音高序列（0 = 休止），每 0.5 秒走一个音，循环到曲末切下一首
// 想换曲子，改 seq 即可；想用真 mp3 见 playNote 处注释
const PENTA = [60,62,64,67,69,72,74,76,79];
const SONGS = [
  {title:'草莓云的下午', artist:'软糖电台', emoji:'🍓', g:'linear-gradient(135deg,#ffd9e4,#fff0d9)', wave:'sine',
   seq:[64,67,69,67, 64,62,60,0, 62,64,67,64, 69,67,64,0, 72,69,67,64, 62,64,60,0], bpmDur:24},
  {title:'星星掉进被窝', artist:'睡前小调', emoji:'🌙', g:'linear-gradient(135deg,#dcd9ff,#ffecf5)', wave:'triangle',
   seq:[60,0,64,0, 67,0,64,0, 62,0,60,0, 59,0,60,0, 67,69,72,0, 69,67,64,0], bpmDur:24},
  {title:'海风与汽水',   artist:'夏日碎片', emoji:'🌊', g:'linear-gradient(135deg,#cdeeff,#e6fff4)', wave:'sine',
   seq:[67,69,72,74, 72,69,67,64, 69,67,64,62, 64,0,67,0, 72,74,76,74, 72,69,67,0], bpmDur:24}
];
SONGS.forEach(s=>s.dur = s.seq.length*0.5);

// ★ 天气 App 数据
// 城市坐标写死在这里（避免再依赖地名转坐标接口，少一次跨域请求）。想加城市照格式加一项即可。
const CITIES = [
  {name:'荆州', lat:30.3500, lon:112.2380},
  {name:'上海', lat:31.2222, lon:121.4581},
  {name:'成都', lat:30.6667, lon:104.0667},
  {name:'厦门', lat:24.4798, lon:118.0894}
];
// Open-Meteo 免注册免 Key、允许网页直连（Access-Control-Allow-Origin: *），非商用每天 1 万次
const WX_API = 'https://api.open-meteo.com/v1/forecast';
// WMO weather_code → 图标 / 文案 / 卡片渐变 / 小贴士
const WMO = {
  0:  {e:'☀️', d:'晴',        g:'linear-gradient(160deg,#ffd9a8,#ffe9d0)', tip:'阳光很好，记得给窗台的多肉浇点水，出门带瓶水呀。'},
  1:  {e:'🌤️', d:'大部晴朗',  g:'linear-gradient(160deg,#ffe0bd,#fff0dc)', tip:'云不多，光是软的，适合慢慢走、慢慢说话。'},
  2:  {e:'⛅', d:'多云',      g:'linear-gradient(160deg,#cfe0f5,#ffe7ee)', tip:'云有点厚，风是温的，带件薄外套更稳妥。'},
  3:  {e:'☁️', d:'阴',        g:'linear-gradient(160deg,#cbd4e0,#eef1f6)', tip:'天灰灰的，正好窝着听首歌，别给自己排太满。'},
  45: {e:'🌫️', d:'雾',        g:'linear-gradient(160deg,#dfe6ec,#f4f7fa)', tip:'能见度低，出门慢一点，围巾可以派上用场。'},
  48: {e:'🌫️', d:'雾凇',      g:'linear-gradient(160deg,#dfe6ec,#f4f7fa)', tip:'路面可能结冰，走稳一点，回家记得喝热的。'},
  51: {e:'🌦️', d:'小毛毛雨',  g:'linear-gradient(160deg,#c3d9ea,#eef4f8)', tip:'雨很细，还是带把小伞吧，头发会潮。'},
  53: {e:'🌦️', d:'毛毛雨',    g:'linear-gradient(160deg,#c3d9ea,#eef4f8)', tip:'伞放在门边了，路滑走慢点。'},
  55: {e:'🌧️', d:'密毛毛雨',  g:'linear-gradient(160deg,#bcd3e8,#e6eef7)', tip:'雨不大但很密，别淋着，回来换双干袜子。'},
  61: {e:'🌧️', d:'小雨',      g:'linear-gradient(160deg,#bcd3e8,#e6eef7)', tip:'伞放门边了，路滑走慢点，回家记得喝热的。'},
  63: {e:'🌧️', d:'中雨',      g:'linear-gradient(160deg,#a9c4dd,#dce8f2)', tip:'雨声挺好听，适合待在屋里，别忘了关窗。'},
  65: {e:'⛈️', d:'大雨',      g:'linear-gradient(160deg,#93aecb,#d3e0ee)', tip:'尽量别出门，鞋会湿，热饮比什么都强。'},
  71: {e:'❄️', d:'小雪',      g:'linear-gradient(160deg,#dbe8f5,#ffffff)', tip:'雪轻轻的，手套和围巾都拿出来吧。'},
  73: {e:'❄️', d:'中雪',      g:'linear-gradient(160deg,#cbddf0,#f6fbff)', tip:'路会滑，走慢些；回来把湿外套挂好。'},
  75: {e:'❄️', d:'大雪',      g:'linear-gradient(160deg,#bcd2ea,#eef7ff)', tip:'今天适合窝着，窗边看雪就够了。'},
  77: {e:'🌨️', d:'雪粒',      g:'linear-gradient(160deg,#d5e3f2,#f8fcff)', tip:'风里有小冰粒，帽子比发型重要。'},
  80: {e:'🌦️', d:'阵雨',      g:'linear-gradient(160deg,#c3d9ea,#fff0e6)', tip:'一阵一阵的，伞折叠起来放包里最省心。'},
  81: {e:'🌧️', d:'阵雨偏大',  g:'linear-gradient(160deg,#a9c4dd,#e6eef7)', tip:'等雨停再走，反正我这边也不急。'},
  82: {e:'⛈️', d:'强阵雨',    g:'linear-gradient(160deg,#93aecb,#d3e0ee)', tip:'雨很急，先别出门，等一等就好。'},
  85: {e:'🌨️', d:'阵雪',      g:'linear-gradient(160deg,#d5e3f2,#ffffff)', tip:'雪来得突然，门口那把伞也能挡雪。'},
  86: {e:'❄️', d:'强阵雪',    g:'linear-gradient(160deg,#bcd2ea,#eef7ff)', tip:'风雪有点大，早点回家，灯给你留着。'},
  95: {e:'⛈️', d:'雷阵雨',    g:'linear-gradient(160deg,#8e9fc4,#d8dcf0)', tip:'打雷时把电器收一收，别站在窗边太久。'},
  96: {e:'⛈️', d:'雷伴冰雹',  g:'linear-gradient(160deg,#8e9fc4,#d8dcf0)', tip:'有冰雹，尽量待在屋里，别去窗边。'},
  99: {e:'⛈️', d:'强雷冰雹',  g:'linear-gradient(160deg,#8e9fc4,#d8dcf0)', tip:'天气挺凶的，今天哪儿都别去也没关系。'}
};
function wmoInfo(code){ return WMO[code] || WMO[2]; }
// 拿不到真实数据时用它兜底（断网 / 跨域被拦 / 服务不可用）
const WEATHER = [
  {e:'☀️', t:26, d:'晴 · 适合出门晒太阳', g:'linear-gradient(160deg,#ffd9a8,#ffe9d0)', tip:'阳光很好，记得给窗台的多肉浇点水，出门带瓶水呀。'},
  {e:'⛅', t:23, d:'多云 · 云朵软乎乎', g:'linear-gradient(160deg,#cfe0f5,#ffe7ee)', tip:'云有点厚，风是温的，适合慢慢走、慢慢说话。'},
  {e:'🌧️', t:19, d:'小雨 · 记得带伞', g:'linear-gradient(160deg,#bcd3e8,#e6eef7)', tip:'伞放在门边了，路滑走慢点，回家记得喝热的。'},
  {e:'🌸', t:24, d:'微风 · 花瓣乱飞', g:'linear-gradient(160deg,#ffdce9,#fff1e6)', tip:'风把花瓣吹到肩上，今天大概率会有好事发生。'},
  {e:'🌙', t:21, d:'晴夜 · 星星很亮', g:'linear-gradient(160deg,#c9cbf0,#efe4ff)', tip:'晚上降温，关灯前记得把窗户留一条缝就好。'},
  {e:'⛅', t:22, d:'多云转晴', g:'linear-gradient(160deg,#cfe0f5,#ffe7ee)', tip:'不冷不热的一天，慢慢来就好。'},
  {e:'☀️', t:27, d:'晴 · 有点晒', g:'linear-gradient(160deg,#ffd9a8,#ffe9d0)', tip:'出门记得防晒，水杯别忘带。'}
];
const FORTUNES = [
  {rank:'大吉', e:'🍓', text:'今天会有一句等了很久的话，轻轻落到你面前。别急着躲开，接住它就好。', yi:'主动打招呼 / 吃甜的', ji:'把话憋在心里'},
  {rank:'中吉', e:'☁️', text:'慢一点也没关系。事情会自己排好队，你只要按自己的步子走。', yi:'整理桌面 / 晒太阳', ji:'熬夜 / 赶时间'},
  {rank:'小吉', e:'🌷', text:'一点小小的惊喜藏在平常里，可能是一杯刚好少糖的奶茶。', yi:'翻翻相册 / 听首歌', ji:'想太多'},
  {rank:'末吉', e:'🧸', text:'适合窝着的一天。不用变好，也不用解释，休息本身就是正事。', yi:'早睡 / 抱抱枕头', ji:'硬撑'},
  {rank:'凶',   e:'🍋', text:'容易把一句话听反。别急着下结论，先喝口水，再问一遍。', yi:'深呼吸 / 写小记', ji:'冲动回复消息'},
  {rank:'大凶', e:'🌧️', text:'伞可能会忘带，但总有人会绕路来接你。今天允许自己被照顾。', yi:'收好伞 / 早点回家', ji:'一个人硬扛'}
];
const DEFAULT_TODOS = [
  {text:'给窗台的多肉浇水 🌱', done:false},
  {text:'把他上次说的那部电影看了 🎬', done:false},
  {text:'早点睡，别熬夜啦 🌙', done:true}
];

/* ★ 世界书（World Book / Lorebook）：多套世界观，角色各自绑定一套
   每条 = {id, name, content(设定正文), keys(逗号分隔关键词), always(常驻/关键词触发)}
   always=true 每轮都进 system；false 则"最近对话或本句出现关键词"才注入。
   想加世界观：照格式往 DEFAULT_WORLDS 里加一项，或在设置里新建。
   ------------------------------------------------------------------ */
const DEFAULT_WORLDS = [
  {id:'w_campus', name:'奶油校园', always:false, keys:'图书馆,奶茶,操场,考试',
   content:'现代中国大学校园，秋天，梧桐道、图书馆三楼靠窗位置、校门口的奶茶店。我们是同校学生，没有魔法、没有超自然力量。日常是上课、社团、晚自习和一起走回宿舍的路。他记得我少糖去冰的口味。'},
  {id:'w_rain', name:'雨夜都市', always:false, keys:'雨,夜,公交,唱片,花店',
   content:'一座总在下小雨的沿海城市，末班公交 23:10 发车，旧唱片店开到凌晨。他在街角花店打工，收工后会绕远路送我到站台。城市安静、路灯昏黄，手机信号偶尔不好。'},
  {id:'w_star', name:'星港巡航', always:false, keys:'星港,飞船,宇宙,巡航,通讯',
   content:'23 世纪的星港空间站，人类在轨道间航行。他是巡航舰的导航员，我在地面通讯台，通讯有 3 秒延迟、偶尔只剩文字。窗外是缓慢转动的星环，站内永远有淡淡的臭氧味和循环风声。'}
];
// 朋友圈预置动态（模拟角色们已经发过的内容）
const DEFAULT_MOMENTS = [
  {id:'m_1', rid:'r_shenyu', text:'图书馆三楼那盆多肉今天开花了，小小的，淡粉色。偷偷拍了一张。', photo:1, t:0, likes:[], comments:[]},
  {id:'m_2', rid:'me',       text:'今天的云像一整块没切开的草莓蛋糕 🍰', photo:0, t:0, likes:['r_shenyu'], comments:[{rid:'r_shenyu', text:'…我看到了，真的有点像。'}]}
];
// 角色在朋友圈的评论 / 收到红包时的短句（按说话风格挑，不接 API 也有味道）
const MOMENT_COMMENTS = {
  shy:['…拍得很好。','我也看到了。','要不要一起去看看？'],
  cool:['嗯。','挺好。','下次叫上我。'],
  sun:['哇！这个超好看！','下次带我一个嘛～','哈哈我就知道今天有好事！'],
  tsun:['哼，还行吧。','才不是特意看的。','……拍得不错，别得意。'],
  gentle:['不错，记得留一份。','慢慢来，别赶。','有空一起去。'],
  playful:['这张我收下了，算你欠我一次。','哦？被我发现了。','拍得不错，是不是想让我夸你？']
};

/* ★ 男主自己发的朋友圈文案（不接 API 时按说话风格；接 API 由模型按人设+日期现场写） */
const MOMENT_POSTS = {
  shy:['路过那家店，想到她说喜欢少糖的。…就买了一份，没敢说。','今天的云很好看。拍下来，想发给她看，又删掉了。','她今天好像很累。希望她早点睡。'],
  cool:['嗯。','拍了张没什么特别的照片。','今天到此为止。'],
  sun:['今天天气超好！想拉谁出去走走呢～','买到她上次说想吃的那家了！开心！','打个卡，今天也是好日子 ☀️'],
  tsun:['也不是特意发的。','…就随手拍了一张，别多想。','哼，反正没人看。'],
  gentle:['慢慢来，今天不用赶。','留了盏灯，晚归的话别着急。','天气转凉，记得添件外套。'],
  playful:['猜猜我手里拿的是什么？猜对了算你欠我一次。','发现某个人今天很可爱，不点名了。','这张照片，懂的人自然懂。']
};
/* ★ 认出「这是我的自拍」时的评论（按说话风格），接 API 会被模型按人设+真图覆盖 */
const SELFIE_COMMENTS = {
  shy:['…是你。我看了很久，才敢点这个赞。','这张，我存下了。可以吗？','（手抖了一下）…拍得很好，真的。'],
  cool:['嗯，是你。','认出来了。','存了。'],
  sun:['啊啊啊是你是你！也太好看了吧！！','一看就知道是你，我第一个点赞！','这张我要设成置顶！'],
  tsun:['哼…谁、谁要特意看啊。…不过拍得还行。','才不是因为是你才点赞的。','…存了，别问。'],
  gentle:['是你。今天看起来气色不错，我就放心了。','看到了。这张留着吧，很好。','嗯，是你，我一眼就认出来了。'],
  playful:['哦？被我抓到了，这张归我了。','一看就是你。这张我收下，算你欠我一次。','不用猜，除了你没人这么好看。']
};
/* ★ 官宣式动态文案 */
/* ★ v61：朋友圈文案按「人设身份 + 说话风格」写，不再拿商品清单硬拼、不再谁都一个模板。
   从 persona 里认身份关键词；认不出就退回 voice 池。全部本机话术，0 请求。 */
const PERSONA_FLAVORS = [
  {id:'boss',   re:/总裁|总|CEO|ceo|董事长|集团|公司|老板|商业|企业|资本|并购|上市/,
   name:'掌控型/事业身份'},
  {id:'doctor', re:/医生|外科|院长|主任|医院|手术|医师/, name:'医生'},
  {id:'law',    re:/律师|法务|合伙人|法庭|检察|法官/, name:'法律'},
  {id:'star',   re:/明星|演员|偶像|歌手|艺人|顶流|影帝|出道/, name:'公众人物'},
  {id:'campus', re:/同校|校草|学长|学生|校园|大学|同学|图书馆|社团/, name:'校园'},
  {id:'art',    re:/画家|设计|摄影|作家|写|音乐|钢琴|画室/, name:'创作'},
  {id:'tech',   re:/程序|工程师|代码|算法|研发|实验室|科研/, name:'技术'},
  {id:'chef',   re:/厨师|甜品|咖啡|面包|餐厅|主厨|烘焙/, name:'餐饮'}
];
function personaFlavor(role){
  const p=String((role&&role.persona)||'');
  return (PERSONA_FLAVORS.find(x=>x.re.test(p))||{}).id||'';
}
const MOMENT_BY_PERSONA = {
  boss:{
    post:['会议提前结束了。没安排别的，回她消息。','行程排到下周，只有今晚空着。','秘书问要不要取消晚上的应酬，我说取消。','签完最后一页，想起她说过今天会早睡。','今晚不赴局了。','司机说可以晚半小时走，我说不用。'],
    official:['以后不用猜了。是她。','她的东西，以后记我账上。','公开一下：这位是我的女朋友，其余传闻到此为止。','不用再安排相亲了。是她。','以后我的行程里，给她留固定一栏。'],
    trace:['让人送了份东西过去，没让写名字。','安排好了，不用她自己操心。','单子我批了，备注空着就行。','送到了，让她别问是谁。','秘书问要不要署名，我说不用。']
  },
  doctor:{
    post:['下手术，外面天已经黑了。','今天排了六台，最后一台比预想顺利。','值班室的灯有点暗。'],
    official:['是她。以后我的急诊之外，都归她管。','公布一件事：我有要照顾一辈子的人了。'],
    trace:['给她留了份热的，嘱咐别空腹吃。','放在护士站了，让她记得拿。']
  },
  law:{
    post:['卷宗合上，今天没再接新案。','庭审结束得早，难得准时下班。'],
    official:['是她。这条不作保留陈述。','以后有关我的传闻，以这条为准：她是我的人。'],
    trace:['东西送到了，签收人写的她。','没留凭据，也不必留。']
  },
  star:{
    post:['收工早，机场没什么人。','今天没通告，睡到自然醒。'],
    official:['不藏了。是她。','回应一下：对，是我很喜欢的人。'],
    trace:['让人捎了一份过去，别写我名字。','热搜不用管，先把东西送到。']
  },
  campus:{
    post:['下课早，图书馆还没关门。','今天那节课她坐第三排。','自习室灯坏了半盏。'],
    official:['是她。以后不用再偷偷看了。','官宣一下：我旁边这位，是我喜欢很久的人。'],
    trace:['放她桌角了，没留名字。','买了两份，另一份悄悄放她位置。','挑了很久，最后还是选了她随口提过的那款。']
  },
  art:{
    post:['画到一半停了，窗外光很好。','今天洗出来的照片里只有一张满意。'],
    official:['是她。以后每一张都先给她看。','这张留了很久，今天可以发出来了。'],
    trace:['包好了，没署名。','挑了张纸，写了一句就装进去。']
  },
  tech:{
    post:['版本提测完，难得准点走。','跑了一整天的实验，最后一组数据对了。'],
    official:['是她。这个不用再迭代了。','公开一下：我的最优解是她。'],
    trace:['下单了，收货人填的她。','备注栏空着，别多问。']
  },
  chef:{
    post:['打烊了，留了一份没卖完的。','今天试的新配方，甜度刚好。'],
    official:['是她。以后第一口都给她尝。','官宣：我的试吃员只有一位。'],
    trace:['装好了，没放名片。','留了份热的，别让她自己付。']
  }
};
/* 按身份优先、voice 兜底；同一条动态内避开上一句 */
function momentLocalLine(role, kind, avoid){
  const f=personaFlavor(role), v=(role&&role.voice)||'shy';
  const byF=f&&MOMENT_BY_PERSONA[f]?MOMENT_BY_PERSONA[f][kind]:null;
  const byV=kind==='official'?(OFFICIAL_POSTS[v]||OFFICIAL_POSTS.shy)
    :kind==='trace'?(TRACE_MOMENT_POSTS[v]||TRACE_MOMENT_POSTS.shy)
    :(MOMENT_POSTS[v]||MOMENT_POSTS.shy);
  // ★ 认出身份就一律用该身份的专属句；认不出才退回说话风格池
  const pool=(byF&&byF.length)?byF:byV;
  let cand=pool.filter(x=>x!==avoid); if(!cand.length) cand=pool;
  return pick(cand);
}
/* ★ 痕迹联动晒单：按人设口吻写完整的一句人话，绝不把购物车商品清单拼进朋友圈 */
const TRACE_MOMENT_POSTS = {
  shy:['…给她留了一点东西，没敢让她知道。','放在她会经过的地方了，就这样。','挑了很久，也不知道合不合她心意。'],
  cool:['东西送到了。','留了一份，不用回。','不用问是谁。'],
  sun:['给她准备了个小惊喜！猜猜是什么～','今天顺手挑了点东西，开心！'],
  tsun:['…哼，顺手买的，别多想。','放那儿了，不是特意。'],
  gentle:['给她留了份热的，慢慢用就好。','挑了很久，希望刚好合她心意。'],
  playful:['猜猜我悄悄放了什么在她桌上～','留了点东西，写不写名字呢，算了。']
};
const OFFICIAL_POSTS = {
  shy:['…想了很久，还是发出来吧。以后这张照片，我想一直留着。是她。','不太会讲这种话。但今天想让大家知道，我旁边这个人，是我很喜欢的人。'],
  cool:['是她。','以后不用猜了。'],
  sun:['官宣！是我最喜欢的人！！今天开始我要让全世界都知道～','就是她啦！以后的好天气都要一起看 ☀️'],
  tsun:['才、才不是官宣……就是顺手发一下。…是她，别问了。','哼，免得别人不知道。这个人是我罩着的。'],
  gentle:['想认真说一次：是她。往后的日子，也请多关照。','这张我一直留着。今天起，可以光明正大发出来了。'],
  playful:['被你们发现了。对，是她，我认领了。','官宣一下：这个人以后归我惦记，其他人排队也没用。']
};

// 红包/转账的模拟回赠文案
/* ★ 给多少钱由「这个角色的人设」决定，不再用全局档位旋钮
   · 接 API：金额由模型读人设 + 财力 + 上下文自己定（不设固定区间）
   · 不接 API：按人设 / 财力关键词推断一档池子，作为本地兜底
   想调数字直接改下面数组；daily 日常 / care 累了缺钱 / festive 生日节日 / spoil 撒娇要宠 */
const GIFT_POOLS = {
  modest: {   // 学生党、打工、节俭型
    daily:[52,88.88,131.4,200], care:[200,520,666,888,1314],
    festive:[520,888,1314,2026,5200], spoil:[200,520,888,1314,2026]},
  generous: { // 默认：舍得、体贴大方
    daily:[520,888,1314,2026,5200], care:[1314,2026,5200,8888,13140],
    festive:[5200,8888,13140,19999,52000], spoil:[2026,5200,8888,13140,52000]},
  mega: {     // 财阀 / 总裁 / 继承人 / 不差钱
    daily:[5200,8888,13140,52000], care:[13140,52000,88888,199999],
    festive:[52000,88888,199999,520000,999999], spoil:[13140,52000,88888,520000,999999]}
};
const RICH_WORDS = /财阀|总裁|董事长|继承人|少爷|豪门|富豪|巨富|家里有矿|不差钱|随便花|刷我卡|黑卡|集团|身家|身价|资产|亿|千万|百万|包下|买下|不限额|随便刷|挥金|挥霍|老板|掌权|富可敌国/;
const MODEST_WORDS = /学生党|穷|打工|兼职|节俭|零花钱|攒钱|省着|预算有限|手头紧|普通家庭|勤工俭学|抠/;
function wealthTier(r){
  const txt = ((r && (r.wealth||'')) + ' ' + (r && (r.persona||'')));
  if(RICH_WORDS.test(txt)) return 'mega';
  if(MODEST_WORDS.test(txt)) return 'modest';
  return 'generous';
}
function giftPoolsFor(roleId){
  const r = state.roles.find(x=>x.id===roleId) || curRole();
  return GIFT_POOLS[wealthTier(r)];
}
const MONEY_MAX = 9999999;   // 只防数值溢出，不是"档位上限"

/* 收到图片但没法真识图（没接 API / 模型不支持）时的本地话术，按角色风格 */
/* ★ 照片标签：给本机照片一个"是什么"的说明，接 API 时一起发给模型，
   不接 API 时也能按标签给对应话术；男主主动发图时会按语境优先挑对应标签的图 */
/* owner = 画面里是谁：me=她 / role=他 / us=两人 / thing=风景物件。
   决定发给模型的身份声明，也决定本地回退话术与他能不能把这张图翻出来发回去。 */
const BUILTIN_PHOTO_TAGS = [
  {id:'selfie', name:'我的自拍', hint:'她的一张自拍', owner:'me', words:/自拍|我好看|拍我|认出我/},
  {id:'couple', name:'我们的合照', hint:'她和我的合照', owner:'us', words:/合照|一起拍|合个影|合个照|我们的照片/},
  {id:'friends',name:'和朋友玩',   hint:'她和朋友出去玩', owner:'me', words:/朋友|姐妹|聚会|出去玩|一起玩/},
  {id:'food',   name:'吃火锅美食', hint:'她在吃火锅/美食', owner:'thing', words:/火锅|吃|美食|饭|奶茶|餐厅/},
  {id:'view',   name:'风景',       hint:'她拍的风景', owner:'thing', words:/风景|云|海|天空|花|日落/},
  {id:'gift',   name:'礼物',       hint:'一份礼物', owner:'thing', words:/礼物|送我|收到/},
  {id:'hisself',name:'他本人的照片', hint:'他本人的一张照片', owner:'role', words:/他的照片|他本人|本人照|拍到他/}
];
function allTags(){ return BUILTIN_PHOTO_TAGS.concat(state.customTags||[]); }
function tagOf(key){ return (state.photoTags||{})[key]||''; }
function tagInfo(id){ return allTags().find(t=>t.id===id); }
/* ★ v63：不靠大类标签，照片可以只写一句自由的话说明"这是什么"；没写就用标签 */
function photoNoteOf(key){ return String((state.photoNote||{})[key]||'').trim().slice(0,60); }
function setPhotoNote(key,v){
  if(!state.photoNote) state.photoNote={};
  v=String(v||'').trim().slice(0,60);
  if(v) state.photoNote[key]=v; else delete state.photoNote[key];
  save(LS.photonote,state.photoNote);
}
function photoTagHint(key){
  return photoNoteOf(key) || ((tagInfo(tagOf(key))||{}).hint||'');
}
function photoOwner(key){
  const t=tagInfo(tagOf(key)); return t ? (t.owner||'me') : 'me';
}
const OWNER_NAME={me:'她',role:'他',us:'我们',thing:'风景物件'};
function roleName(rid){ const r=state.roles.find(x=>x.id===rid); return r?(r.name||'他'):''; }
/* ★ 这张图属于哪个男主：照片单独指定 > 标签 forRole > 空（跟随当前角色） */
function photoRoleOf(key){
  const r=(state.photoRole||{})[key];
  if(r==='__none__') return '';
  if(r) return r;
  const t=tagInfo(tagOf(key));
  return (t && t.forRole) ? t.forRole : '';
}
/* ★ v62：相册归属 = 我的相册 / 某位男主的相册。复用已有的 photoRole 作归属，不新增存档键 */
function albumOf(key){
  const r=(state.photoRole||{})[key];
  if(r==='__all__') return 'all';
  if(r && r!=='__none__' && state.roles.some(x=>x.id===r)) return r;
  return 'me';
}
/* ★ v65：共用相册('all')的图出现在每一本里，不用重复上传 */
function albumPicsFor(rid){
  return localPhotoKeys().filter(k=>{
    const a=albumOf(k);
    return (a===rid || a==='all') && state.images[k] && !state.onceOnly[k];
  });
}
function albumName(id){ return id==='me'?'我的相册':id==='all'?'☆ 所有人共用':((roleName(id)||'他')+' 的相册'); }
function albumIsTab(id){ return id==='me'||id==='all'||state.roles.some(r=>r.id===id); }
function albumTab(){ return state.photoAlbumTab && albumIsTab(state.photoAlbumTab)?state.photoAlbumTab:'me'; }
function setAlbumTab(id){
  state.photoAlbumTab=id; try{ localStorage.setItem('macaron_photo_album_tab',JSON.stringify(id)); }catch(e){}
  renderPhotos();
}
function setPhotoRole(key,rid){
  if(!state.photoRole) state.photoRole={};
  if(rid==='all' || rid==='__all__') state.photoRole[key]='__all__';
  else if(rid && state.roles.some(r=>r.id===rid)) state.photoRole[key]=rid;
  else state.photoRole[key]='__none__';   // 明确「我的相册」
  save(LS.photorole,state.photoRole);
}
/* 给请求文本/历史摘要的一句归属说明：切到别的男主时明确"不是你" */
/* ★ v63：相册归属只说明"这是从谁的相册拿的"，不猜画面里是谁；
   她写了一句备注就带上，没写就不硬编。他的相册里放她的照片/合照完全合法。 */
function photoRoleNote(key,roleId){
  const r=albumOf(key); if(r==='me'||r==='all') return '';
  const note=photoNoteOf(key);
  return '（这张来自「'+roleName(r)+'」的相册'+(note?('，她写的是「'+note+'」'):'')+'）';
}
/* 身份声明：归属+当前角色一起判定，不再对谁都说"是你" */
/* ★ v63：身份只由标签/备注与当前角色判定，相册归属不再改写成"他的相册影像" */
function picIdentity(owner, imgRole, roleId, hint){
  const nm=roleName(roleId);
  const life=/住处|生活环境|东西|物件|房间|书房|办公室|常待|家|车|表|书|杯|随手拍|日常/.test(hint||'');
  if(owner==='role' && imgRole && roleId && imgRole!==roleId)
    return '画面里是「'+roleName(imgRole)+'」本人的照片，不是你'+(nm?'（你是「'+nm+'」）':'')+'；别认成自己、别当成她，也别当作你们的合照或回忆；';
  return owner==='role' ? (life
    ? '画面里是他那边的一张影像，按你看到的内容自然说一句，别硬说画面里的人是你；'
    : '画面里的人是他本人（你'+(nm?'，'+nm:'')+'），别认成别人，也别当成她；')
    : owner==='us' ? '画面里是他和她的合照；'
    : owner==='thing' ? ''
    : '画面里如果出现人，那是她本人或她身边的人，不是你；';
}
const ROLE_PIC_REPLIES={
  shy:['…这、这是我？你从哪儿翻出来的。','原来被你拍到了。…别笑。'],
  sun:['哇这是我的照片！！你居然存着～','被拍到了呀，这张我看看！'],
  tsun:['…谁让你拍的。哼，也没拍得多好。'], cool:['嗯，是我。'],
  gentle:['是我呀，难为你留着。'], playful:['哦？这张归我了，不许乱发。']
};
/* 收到带标签照片时，不接 API 的本地话术（按说话风格） */
const TAGGED_PHOTO_REPLIES = {
  selfie:{shy:['…是你。我看了很久。','（屏幕亮着，没舍得按灭）…收到了。'],
          sun:['哇！这张也太好看了吧！！','是你！我一眼就认出来了～'],
          tsun:['…谁让你突然发这个的。','哼，存了，别问。'],
          cool:['嗯，看到了。','是你。'], gentle:['看到了，很好。','收到了，别担心。'],
          playful:['哦？这张我收下了。','被我抓到了，真好看。']},
  couple:{shy:['这张…我一直留着。','和你一起的那张，我看了好多遍。'],
          sun:['我们的合照！我要设成置顶！！','哈哈这张我要存一辈子～'],
          tsun:['才不是特意留的。…嗯，拍得还行。'], cool:['这张，存了。'],
          gentle:['这张很好，留着吧。'], playful:['这张归我了，不许删。']},
  friends:{shy:['玩得开心就好。','看到你笑了，我也放心了。'],
           sun:['看起来超好玩！下次带我一个嘛～'], tsun:['哼，玩得挺开心嘛。'],
           cool:['嗯，挺好。'], gentle:['和朋友在一起就好，慢慢玩。'],
           playful:['玩得这么开心，也不叫我？']},
  food:{shy:['…看着挺好吃的。下次，我也想去。','别吃太急，慢一点。'],
        sun:['哇火锅！！给我留一口！'], tsun:['…也不叫我。哼。'],
        cool:['嗯，好好吃。'], gentle:['吃热一点，别贪凉。'],
        playful:['这顿记我账上，下次带我。']}
};
function taggedPhotoReply(role, key){
  const id=tagOf(key), v=(role&&role.voice)||'shy';
  const g=TAGGED_PHOTO_REPLIES[id];
  if(g) return pick(g[v]||g.shy);
  const t=tagInfo(id);
  if(t && t.owner==='role') return pick(ROLE_PIC_REPLIES[v]||ROLE_PIC_REPLIES.shy);
  return null;
}
/* ============================================================
   12d. ★ 朋友圈文本感知：她写了美甲 / 火锅 / 心情不好 / 出去玩，他真的读得懂
   接 API：动态原文（和配图）发给模型写针对性评论；
   没接 API：按话题 + 各人说话风格给本地评论；心情不好还会主动来私聊安慰。
   ============================================================ */
const MOMENT_TOPICS = [
  {id:'nail', name:'做了美甲/打扮', words:/美甲|指甲|做头发|染发|新衣服|化妆|打扮|口红|换发型|穿搭/,
   lines:{shy:['…颜色很衬你。我盯着看了好一会儿。','（放大又缩回去）…很好看。'],
          cool:['嗯，好看。','适合你。'], sun:['哇！这个颜色超好看！！手给我看看嘛～'],
          tsun:['哼，还行吧。…挺衬你的。'], gentle:['很适合你，留着慢慢看。'],
          playful:['哦？新做的？这张我收下了。']}},
  {id:'food', name:'吃火锅/美食', words:/火锅|奶茶|吃|美食|烤肉|蛋糕|探店|餐厅|饭|甜品|烧烤|自助/,
   lines:{shy:['…看着挺好吃的。下次，我也想去。','别吃太急，慢一点。'],
          cool:['嗯，好好吃。','别贪凉。'], sun:['哇！！给我留一口！看起来超好吃～'],
          tsun:['…也不叫我。哼。'], gentle:['吃热一点，别贪凉。'],
          playful:['这顿记我账上，下次带我。']}},
  {id:'mood', name:'心情不好', comfort:true,
   words:/心情不好|难过|累|emo|委屈|不开心|烦|崩溃|哭|压力|丧|低落|好累|想哭|烦死了/,
   lines:{shy:['…看到了。要不要先歇一会儿，我陪着你。','不用急着说，我等你。'],
          cool:['嗯。我在。','先别硬撑。'], sun:['怎么啦！要不要我讲个笑话给你听～'],
          tsun:['…谁惹你了。哼，先别逞强。'], gentle:['慢慢来，今天不用赶。'],
          playful:['怎么垂头丧气的，过来，我分你半边肩膀。']}},
  {id:'fun', name:'和朋友出去玩', words:/出去玩|朋友|聚会|旅行|逛街|打卡|演唱会|玩|出游|露营/,
   lines:{shy:['玩得开心就好。','看到你笑了，我也放心了。'],
          cool:['嗯，挺好。'], sun:['看起来超好玩！下次带我一个嘛～'],
          tsun:['哼，玩得挺开心嘛。'], gentle:['和朋友在一起就好，慢慢玩。'],
          playful:['玩得这么开心，也不叫我？']}},
  {id:'gift', name:'收到礼物', words:/礼物|收到|送我|开箱/,
   lines:{shy:['…谁送的呀。我、我不是在意，就问问。'], cool:['嗯，收好了。'],
          sun:['哇！什么礼物！给我看看～'], tsun:['哼，谁送的。…挺好。'],
          gentle:['是份心意，好好收着。'], playful:['哦？有人比我先送？']}}
];
/* 心情不好时，主动来私聊安慰的话（按风格加口癖，见 proactiveLocal） */
const COMFORT_LINES = [
  '刚看到你发的那条…不太放心，过来看看你。','今天不用勉强自己，我在这儿。',
  '不想说也没关系，陪你待一会儿就好。','先把手机放下歇一歇？我等你。'
];
/* ★ 这条动态会不会由模型按原文写一条个性化评论 */
function willAIComment(m){
  return !!(state.api.key && state.opts.momentAI && m && (m.text||'').trim());
}
function topicOfMoment(m){ return topicsOfMoment(m)[0] || null; }
/* ★ 一条动态可能同时说了好几件事（"做了美甲，吃了火锅"），全部识别 */
function topicsOfMoment(m){
  const t=(m && m.text)||'';
  return MOMENT_TOPICS.filter(x=>x.words.test(t));
}
function topicLines(role, topic){
  return (topic.lines[(role&&role.voice)||'shy']) || topic.lines.shy;
}

/* ★ 可送的预设礼物（也能自己打名字 + 上传图片） */
const GIFT_PRESETS = [
  {e:'🥤',n:'少糖去冰奶茶'}, {e:'💐',n:'一束小花'}, {e:'🍰',n:'草莓蛋糕'},
  {e:'🎀',n:'亲手织的围巾'}, {e:'🎧',n:'一副耳机'}, {e:'📖',n:'想让他读的书'},
  {e:'🍬',n:'巧克力糖果'}, {e:'🍪',n:'亲手做的饼干'}, {e:'🐻',n:'一只小熊'}, {e:'✉️',n:'手写信'}
];
/* 男主收到礼物时按风格的话术（不接 API 用） */
const GIFT_REPLIES = {
  shy:['…给我的？我、我收好了。','收到了。谢谢你，真的。','（抱得很轻）我会好好留着。'],
  sun:['哇！！我收到啦！超开心！','这是给我的吗！我要天天带着～'],
  tsun:['哼…谁、谁要你破费了。…收了。','才不是高兴，就是顺手放好了。'],
  cool:['嗯。收到了。','谢了。'], gentle:['收到了，很用心，谢谢。','我会好好收着的。'],
  playful:['哦？这算你欠我一次，还是我欠你一次？','收下了。下次换我。']
};
/* 男主发朋友圈晒礼物（按风格） */
const GIFT_POSTS = {
  shy:['今天收到一份礼物。…不太舍得拆。','放在桌角看了很久。谢谢她。'],
  sun:['收到礼物啦！！今天全世界最开心！！','她送的！我要炫耀一下～'],
  tsun:['也不是什么了不起的东西。…嗯，挺好的。','哼，就随手放一下，别多想。'],
  cool:['收到了。','嗯。'], gentle:['今天收到一份心意，慢慢拆开。'],
  playful:['猜猜谁送的？猜对了也不告诉你。']
};

const PHOTO_REPLIES = {
  shy:['（看了很久）…是、是你拍的吗？','…收到了。','（轻轻点头）我看到了。'],
  cool:['嗯，看到了。','收了。','拍得不错。'],
  sun:['哇！这个超好看！','我收到啦！','哇拍得真好～'],
  tsun:['哼，特地发给我看的？','……看到了啦。','拍得还行吧。'],
  gentle:['看到了，慢慢来。','收好了。','不错，留着。'],
  playful:['哦？这是给我的？','被我看到了。','拍得不错，是不是想让我夸你？']
};
function photoReply(role){
  return pick(PHOTO_REPLIES[(role && role.voice)] || PHOTO_REPLIES.shy);
}
const GIFT_NOTES = {
  daily:['别省着，买点喜欢的','拿去买热的喝','今天也开心一点','乖，收着'],
  care:['好好吃饭，我请','累了就买点喜欢的','别硬扛，收着','先把这阵子过好'],
  festive:['生日快乐','节日快乐，给你包了个大的','今天该被宠着','纪念日快乐'],
  spoil:['想要什么自己买','乖，拿去花','给你的，不许退','别羡慕别人，我来']
};
/* 语境信号：不需要你说"发红包"，聊到这些自然就懂 */
const CONTEXT_RULES = {
  festive:/生日|节日|圣诞|新年|过年|情人节|七夕|纪念日|元旦|跨年|庆祝/,
  spoil:/礼物|想要|羡慕|别人男朋友|别人家的|撒娇|宠我|哄我|补偿|请我/,
  broke:/没钱|穷|吃土|余额|工资没发|交不起|账单|月底|房租|缴费|缺钱|手头紧/,
  care:/累|加班|难过|委屈|生病|感冒|不舒服|压力|emo|被骂|不开心|熬夜|哭/,
  photo:/图|照片|看看|拍|长什么样|发我|风景|好看|云|樱花|猫|海边|夕阳|截图/
};
const OPTS_DEFAULT = {roleSendPhoto:true, roleSendMoney:true, vision:true, proactive:true, momentPost:true,
  ctxN:40, autoDistill:false, momentAI:true, momentDM:true, voiceASR:true, asrMode:'off', asrModeTouched:false, asrModel:'whisper-1',
  tts:false, ttsModel:'tts-1', ttsVoice:'alloy', ttsBurst:'merge', ttsEngine:'api', ttsPath:'/audio/speech',
  actFreq:'sometimes', calLunar:true, mergeBurst:true, msgGroup:true, roleSendSticker:true,
  listenTogether:true, periodTell:true,
  quietHours:true, quietFrom:'23:00', quietTo:'07:30', chatRead:true, novelTell:true,
  groupReply:true, groupRival:true, groupCtxN:20, tarotApi:true,
  lockNotice:true, usageTell:false, callApi:true, nyLetter:true, diaryAuto:false, diaryTell:false, callMaxTurns:6,
  callVoiceMode:'native', callFullDefault:true, callFirst:'role',
  callIn:true, callInRand:1, callInWho:'cur', callInCtx:true, callInCtxN:2,
  callInMode:'card', callInManual:true,
  mapShare:false, decideAI:false, mentionNew:false, exportPlaces:false, surveyAI:false, officialAuto:false,
  freeDesk:false, realFull:false};
/* ★ 每轮带上多少条聊天历史（条数越多越记得住，但每次请求的 input token 也越多） */
const CTX_CHOICES = [
  {n:10,  d:'10 条（最省钱，原来的默认）'},
  {n:20,  d:'20 条'},
  {n:40,  d:'40 条（推荐，日常够用）'},
  {n:80,  d:'80 条（长聊不易忘）'},
  {n:150, d:'150 条（很能记，每次请求更贵）'}
];
function ctxN(){ const n=+(state.opts&&state.opts.ctxN)||40; return Math.min(150,Math.max(10,n)); }
const DISTILL_EVERY = 12;   // 累计这么多条新消息，才自动沉淀一次（默认关，开了才花这次钱）
// 预设角色：暗恋我的帅哥，内向但很温柔
const DEFAULT_ROLES = [{
  id:'r_shenyu', name:'沈屿', avatar:'🌙', theme:'shy', voice:'shy', bubble:'#ffffff', world:'',
  persona:'沈屿，22岁，和我同校的男生，身高183，清瘦，黑发，常穿白衬衫和浅灰针织衫。暗恋我很久却从没说破。性格内向慢热、话不多，容易紧张，紧张时耳尖会红、说话轻微结巴；但对我极其温柔细心：记得我随口提过的每一件小事，会悄悄带少糖去冰的热奶茶，会等我关灯后再走。表达心意的方式是细碎的关心和小心的试探，不会直白告白。说话轻声、简短、带一点犹豫和省略号，偶尔笨拙地认真，从不油腻，不提自己是AI。',
  greeting:'（把还温着的奶茶轻轻放到你桌角，声音放得很轻）…今天降温了，你上次说喜欢少糖的，我、我刚好路过就买了。'
}];
const DEFAULT_NOTES = [
  '给窗台的多肉浇水 🌱',
  '周五记得带伞，天气预报说有小雨 ☔',
  '买草莓味的小蛋糕回来，配热牛奶 🍓'
];

// ★ 说话风格预设：不接 API 时，每个角色按 voice 字段从自己那套话术里回
//   加一个男主 = 在角色管理里选一种风格；想完全自定义，改对应 lines 里的句子即可
//   lines 的下标对应 INTENTS 顺序，fallback 是没命中关键词时的兜底
const INTENTS = [
  ['你好','嗨','哈喽','在吗','hi','hello','来了'],
  ['喜欢','想你','爱你','心动','在一起','约会'],
  ['累','难过','烦','委屈','哭','不开心','压力','emo'],
  ['吃','饿','奶茶','咖啡','饭','甜','早餐','零食'],
  ['冷','雨','降温','天气','雪','伞','围巾'],
  ['晚安','早安','睡了','困','起床'],
  ['谢谢','感谢','多亏'],
  ['哈哈','笑','可爱','好玩','嘿嘿'],
  ['？','?','吗','怎么','为什么','是不是']
];
const VOICE_PRESETS = [
  {id:'shy', name:'内向温柔（沈屿）', desc:'轻声、犹豫、省略号多，容易结巴，把关心藏在细碎动作里。', raw:true, tails:[]},

  {id:'cool', name:'清冷少言', desc:'句子短、几乎不带情绪词，动作克制，偶尔才多说一句。', tails:['。',''],
   lines:[
     ['嗯，我在。','（抬了下眼）来了。'],
     ['…知道了。','（停了两秒）别说得太大声。'],
     ['坐下。不用急着讲。','（把水推过来）先喝一口。'],
     ['别空着肚子。','（放下手里的杯子）我陪你吃点。'],
     ['外面冷，别站太久。','伞在门边。'],
     ['嗯。早点睡。','灯我关了。'],
     ['不用。','（微微摇头）顺手而已。'],
     ['（弯了下嘴角）嗯。','没什么好笑的…挺好。'],
     ['让我想想。','（看着你）说慢一点。']
   ], fallback:['嗯，我听着。','（没抬头）继续说。','…记下了。']},

  {id:'sun', name:'阳光元气', desc:'感叹号、语气词多，主动凑过来，情绪外放。', tails:['！','呀～','啦！'],
   lines:[
     ['你来啦！我刚还在想你呢～','嗨嗨！今天怎么样呀～'],
     ['（眼睛一下亮了）真的吗！我也是呀！','哇，这句话我要记一整天啦！'],
     ['（凑过来）怎么啦！要不要一起去吃点甜的！','别垮着脸嘛，我陪你！'],
     ['我带了小蛋糕！分你一半～','（举着奶茶）少糖去冰，给你！'],
     ['（把围巾往你脖子上绕）别冻着啦！','下雨啦，我们撑一把伞吧！'],
     ['晚安！明天早点见呀～','睡饱一点！我明早给你带早餐！'],
     ['（摆手）谢什么呀，本来就想给你～','嘿嘿，小事啦！'],
     ['（跟着笑出声）你也太可爱了吧！','哈哈哈哈哈不行我停不下来了！'],
     ['我想想哦——啊，我知道啦！','诶？这个嘛，你再说一遍呀～']
   ], fallback:['嗯嗯我在听！','（歪头）然后呢然后呢～','哈哈好呀，都听你的！']},

  {id:'tsun', name:'傲娇别扭', desc:'嘴上不承认、先否认再关心，句尾爱带「才不是」「哼」。', tails:['才不是。','哼。','啦。'],
   lines:[
     ['（别过脸）…谁、谁在等你了。','来得挺早嘛，我又没催。'],
     ['（耳根红了）你突然说这个干嘛…','才、才没有高兴。别误会。'],
     ['（小声嘟囔）…坐这儿，我不走。','又不是特意来陪你的，刚好没事。'],
     ['（把饼干推过来）多买的。别多想。','饿了自己不吃，真是拿你没办法。'],
     ['伞只有一把，凑合一下。','（把围巾丢给你）我只是嫌它碍事。'],
     ['…门别忘锁。灯我关了。','（小声）明天，早点来。'],
     ['（撇嘴）不用谢，顺手。','哼，知道就好。'],
     ['（憋笑）…有那么好笑吗。','笑什么啦，别看了！'],
     ['（皱眉）这都不知道？…算了，我讲一遍。','问这么多干嘛，我又不是百科。']
   ], fallback:['…听到了啦。','（小声）继续说，我又没说不听。','哼，随你。']},

  {id:'gentle', name:'年上沉稳', desc:'语速慢、完整句、像在照顾人，很少用感叹号。', tails:['。','，慢慢来。'],
   lines:[
     ['来了？坐吧，我给你倒了温水。','嗯，一直都在。'],
     ['（看着你，笑了一下）这话我记着了。','不用急，我们还有很多时间。'],
     ['先别想那些了，休息一会儿。','（把外套披过来）有我在，慢慢说。'],
     ['按时吃饭，别拿零食顶。','我炖了点东西，等下一起吃。'],
     ['天凉了，出门多带一件。','路滑，走慢些。'],
     ['早点休息，明天我等你。','晚安，被子盖好。'],
     ['不必客气，是我愿意做的。','（摇头）你安心就好。'],
     ['（眉眼松下来）这样笑很好。','嗯，看着你挺高兴的。'],
     ['别急，我一点点跟你说。','这个问题，我们坐下慢慢讲。']
   ], fallback:['嗯，我听着，不急。','（点头）把话说完吧。','我记下了，交给我就好。']},

  {id:'playful', name:'狡黠爱逗', desc:'爱反问、爱调侃，话里带点小钩子，偶尔认真一秒。', tails:['～','？','。'],
   lines:[
     ['（挑眉）来得正好，我刚猜你会出现。','你来了就好。'],
     ['哦？这话我可要当真了哦～','（凑近一点）再说一遍？我没听清～'],
     ['（收了笑）…逗你的。坐，我听着。','怎么，今天谁惹你了？说说看。'],
     ['猜猜我给你带了什么～','（把杯子转个方向）少糖，猜对了没？'],
     ['（把伞往你那边倾）我淋点没关系，你别。','冷吧？手给我捂一下～'],
     ['（压低声音）这么早睡，不跟我多聊两句？','晚安。梦里见，别赖账～'],
     ['（眨眼）谢我就这么点诚意？','记着啊，欠我一次。'],
     ['笑这么开心，分我一点～','（学你的语气）哎呀，好可爱呀～'],
     ['（慢悠悠）你猜？','问得这么认真…那我好好答你一次。']
   ], fallback:['嗯哼，然后呢～','（托腮）我在听，别急。','这句我记下了，回头拿出来笑你～']}
];
// 从人设文本猜一个风格，给没显式选 voice 的老角色兜底
function guessVoice(persona){
  const t=(persona||'').toLowerCase();
  if(/清冷|高冷|寡言|冷淡|少言|沉默|疏离/.test(t)) return 'cool';
  if(/元气|阳光|活泼|开朗|话多|外向|热情|小太阳/.test(t)) return 'sun';
  if(/傲娇|别扭|毒舌|嘴硬|口是心非|别扭/.test(t)) return 'tsun';
  if(/年上|沉稳|成熟|稳重|兄长|前辈|温柔照顾/.test(t)) return 'gentle';
  if(/狡黠|爱逗|调侃|腹黑|戏谑|痞|撩/.test(t)) return 'playful';
  return 'shy';
}

// 本地回复池（沈屿 / raw 风格用）：关键词匹配 + 兜底随机
const REPLY_RULES = [
  {keys:['你好','嗨','哈喽','在吗','hi','hello','来了'], replies:['（视线碰上又轻轻挪开）…嗯，我在。','（耳尖有点红，小声）你、你来啦。','（放下手里的书，抬头看你）…嗨。']},
  {keys:['喜欢','想你','爱你','心动','在一起','约会'], replies:['（愣了两秒，低头攥紧袖口）…这句话，我记很久。','…我、我也是。只是不太会说。','（把脸别向窗外，声音更轻了）别说得太直白，我会…紧张。']},
  {keys:['累','难过','烦','委屈','哭','不开心','压力','emo'], replies:['…要不要先坐一会儿？我这边有热的东西。','（把纸巾悄悄推过来）不用急着说，我等你。','听你说这些，我这边也…有点闷。我陪着你。']},
  {keys:['吃','饿','奶茶','咖啡','饭','甜','早餐','零食'], replies:['…我记着你少糖、去冰。要我顺路带一杯吗？','别空着肚子，我、我刚好也还没吃。','（从包里摸出小饼干）先垫一点？']},
  {keys:['冷','雨','降温','天气','雪','伞','围巾'], replies:['围巾我多带了一条…不、不是特意，刚好。','路上慢点，伞在我这儿，可以一起。','这种天气，适合待在暖和的地方。']},
  {keys:['晚安','早安','睡了','困','起床'], replies:['…嗯，早点睡。我等你关灯再走。','晚安。明天见，我、我会早点到。','（把消息看了好几遍才回）好梦。']},
  {keys:['谢谢','感谢','多亏'], replies:['不用谢…我只是，刚好都记得。','（摇头）能帮上就好。']},
  {keys:['哈哈','笑','可爱','好玩','嘿嘿'], replies:['（也跟着弯了弯眼睛）…嗯。','你笑起来的时候，我总是不知道该看哪里。']},
  {keys:['？','?','吗','怎么','为什么','是不是'], replies:['…让我想想，我不想随便答你。','（认真地看着屏幕）嗯，我在听，你慢慢说。','这个嘛…我大概知道一点，但怕说错。']}
];
const FALLBACK_REPLIES = [
  '…嗯，我在听，你慢慢说。','（把这句话又看了一遍）我记下了。',
  '…可以再多说一点吗？我想听。','（轻轻点头）好，都听你的。',
  '…我不太会接话，但没有走神。','（指尖在屏幕上停了一会儿）嗯。'
];
// ★ 兼容 OpenAI 格式 /chat/completions 的常见服务商预设
//   只放 base URL 和模型名，绝不放 Key；想加服务商照格式加一项即可。
const API_PRESETS = [
  {id:'openai', name:'OpenAI', base:'https://api.openai.com/v1',
   models:['gpt-4o-mini','gpt-4o','gpt-4.1-mini','gpt-3.5-turbo'], desc:'官方接口，需要能访问海外网络。'},
  {id:'deepseek', name:'DeepSeek 深度求索', base:'https://api.deepseek.com',
   models:['deepseek-chat','deepseek-reasoner'], desc:'国内直连友好；deepseek-chat 是对话模型。'},
  {id:'moonshot', name:'Moonshot / Kimi', base:'https://api.moonshot.cn/v1',
   models:['moonshot-v1-8k','moonshot-v1-32k','moonshot-v1-128k'], desc:'国内服务，按上下文长度选 8k/32k/128k。'},
  {id:'zhipu', name:'智谱 GLM（BigModel）', base:'https://open.bigmodel.cn/api/paas/v4',
   models:['glm-4-flash','glm-4-air','glm-4-plus'], desc:'glm-4-flash 免费/低价，适合先试通。'},
  {id:'qwen', name:'通义千问（百炼兼容模式）', base:'https://dashscope.aliyuncs.com/compatible-mode/v1',
   models:['qwen-flash','qwen-plus','qwen-turbo','qwen-max'], desc:'必须走「OpenAI 兼容模式」这个地址，不是普通 DashScope 地址。'},
  {id:'siliconflow', name:'硅基流动 SiliconFlow', base:'https://api.siliconflow.cn/v1',
   models:['Qwen/Qwen2.5-7B-Instruct','deepseek-ai/DeepSeek-V3','THUDM/glm-4-9b-chat'], desc:'模型名带斜杠是正常的，照选即可。'},
  {id:'openrouter', name:'OpenRouter', base:'https://openrouter.ai/api/v1',
   models:['openai/gpt-4o-mini','anthropic/claude-3.5-sonnet','google/gemini-2.0-flash-001'], desc:'一个 Key 用多家模型，需要海外网络。'},
  {id:'groq', name:'Groq', base:'https://api.groq.com/openai/v1',
   models:['llama-3.3-70b-versatile','llama-3.1-8b-instant'], desc:'速度快，免费额度有速率限制。'},
  {id:'ollama', name:'Ollama（本机跑模型）', base:'http://localhost:11434/v1',
   models:['qwen2.5','llama3.2','deepseek-r1'], desc:'要自己装 Ollama 并启动服务；http 页面调本地端口可能被浏览器拦。'},
  {id:'custom', name:'自定义 / 自己手填', base:'', models:[], desc:'完全自己填 Base URL 和模型名，下拉不会覆盖你的输入。'}
];
const API_DEFAULT = {key:'', base:'https://api.openai.com/v1', model:'gpt-3.5-turbo'};

/* ============================================================
   2. 状态与 localStorage
   ============================================================ */
const LS = {
  roles:'macaron_roles', chats:'macaron_chats', notes:'macaron_notes',
  diary:'macaron_diary', wall:'macaron_wall', api:'macaron_api', cur:'macaron_cur_role',
  todos:'macaron_todos', bills:'macaron_bills', fortune:'macaron_fortune', wxcache:'macaron_wxcache',
  worlds:'macaron_worlds', moments:'macaron_moments', opts:'macaron_opts', page:'macaron_desk_page',
  wxplaces:'macaron_wx_places', wxcity:'macaron_wx_city',
  iconcfg:'macaron_icon_cfg', widgets:'macaron_widgets', recents:'macaron_recents',
  iconpreset:'macaron_icon_preset', birthday:'macaron_birthday', userdays:'macaron_user_days',
  proactive:'macaron_proactive_log', momentlog:'macaron_moment_log',
  memory:'macaron_memory', phototags:'macaron_photo_tags', giftlog:'macaron_gift_log',
  distill:'macaron_distill', myname:'macaron_my_name',
  period:'macaron_period', settab:'macaron_set_tab',
  together:'macaron_together', lastchat:'macaron_last_chat', unread:'macaron_unread',
  novels:'macaron_novels', curnovel:'macaron_cur_novel', memories:'macaron_memories',
  groups:'macaron_groups', curgroup:'macaron_cur_group', groupchats:'macaron_group_chats',
  groupchit:'macaron_group_chit', tarotlog:'macaron_tarot_log',
  lastactive:'macaron_last_active', notice:'macaron_lock_notice',
  usage:'macaron_usage_log', usagecfg:'macaron_usage_cfg',
  calls:'macaron_calls', callinlog:'macaron_call_in_log', callopen:'macaron_call_open_recent', hisdiary:'macaron_his_diary', games:'macaron_games', desklayout:'macaron_desk_layout',
  playlists:'macaron_playlists', freepage:'macaron_free_page', theme:'macaron_theme',
  phonetab:'macaron_phone_tab',
  style:'macaron_style', variant:'macaron_variant', nyletters:'macaron_ny_letters',
  me:'macaron_me', wxtab:'macaron_wx_tab', cllogin:'macaron_cl_login',
  traces:'macaron_browser_traces', browsertab:'macaron_browser_tab',
  browsercart:'macaron_browser_cart',
  tracelinks:'macaron_trace_links',
  customtags:'macaron_custom_photo_tags', photomem:'macaron_photo_memory',
  photorole:'macaron_photo_role', photonote:'macaron_photo_note', momentstyle:'macaron_moment_style', ttsroles:'macaron_tts_roles',
  storyscripts:'macaron_story_scripts', storystate:'macaron_story_state',
  bank:'macaron_bank_bills', onceonly:'macaron_once_only',
  decisions:'macaron_decisions', places:'macaron_places', mentions:'macaron_mention_log',
  surveys:'macaron_surveys', surveycustom:'macaron_survey_custom',
  tracesby:'macaron_traces_by_role', tracewho:'macaron_trace_who', officialby:'macaron_official_by',
  tracerecent:'macaron_trace_recent', hptab:'macaron_hp_tab'
};
function load(k, fallback){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):fallback; }catch(e){ return fallback; } }
function save(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
/* ★ v41 括号动作收敛：本机记最近两轮有没有带过，档位决定放行频率 */
let actRecent = 0;
function hasAct(s){ return /[（(][^）)]{1,20}[）)]/.test(String(s||'')); }
function stripAct(s){ return String(s||'').replace(/[（(][^）)]{1,20}[）)]\s*/g,'').trim(); }
function actAllowed(){
  const f=state.opts.actFreq||'sometimes';
  if(f==='never') return false;
  if(f==='often') return true;
  return actRecent===0;              // 偶尔：不连续两轮带，本地话术与 API 回复共用这一计数
}
function actGateHint(){
  if((state.opts.actFreq||'sometimes')==='often') return '';
  return actRecent>0 ? '【本轮动作】上一轮刚写过括号动作，这一轮不要写任何括号动作。' : '';
}
function clearOldActs(){
  let n=0;
  Object.keys(state.chats||{}).forEach(rid=>{
    (state.chats[rid]||[]).forEach(m=>{
      if(m.who==='role' && m.text && !m.type && hasAct(m.text)){
        const c=stripAct(m.text);
        if(c){ m.text=c; n++; }
      }
    });
  });
  saveChats(); renderChat();
  const st=$('actStatus');
  if(st) st.textContent = n?('已清掉 '+n+' 条旧回复里的括号动作，消息本身都还在。'):'没有需要清理的括号动作，旧记录本来就是干净的。';
  return n;
}
function noteAct(s){
  if(hasAct(s)) actRecent=2; else actRecent=Math.max(0,actRecent-1);
  return s;
}

const now = new Date();
const state = {
  roles: load(LS.roles, DEFAULT_ROLES),
  chats: load(LS.chats, {}),
  notes: load(LS.notes, DEFAULT_NOTES),
  diary: load(LS.diary, {}),
  wall:  load(LS.wall, 'cream'),
  api:   Object.assign({}, API_DEFAULT, load(LS.api, {})),
  cur:   load(LS.cur, DEFAULT_ROLES[0].id),
  calY: now.getFullYear(), calM: now.getMonth(),
  calSel: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
  noteEdit:-1, roleEdit:null, roleBubble:'#ffffff',
  music:{idx:0, pos:0, playing:false, ctx:null, tick:null, audio:null},
  images:{},                         // ★ 自定义图片 blob URL：key → url（启动时从 IndexedDB 恢复）
  todos: load(LS.todos, DEFAULT_TODOS),
  bills: load(LS.bills, []),
  city: Math.max(0,parseInt(load(LS.wxcity,0),10)||0), wxDay: 0, wxPlaces: load(LS.wxplaces, []),   // ★ 定位 / 搜索出来的城市，跟内置 4 个合并使用
  wx:{cache:load(LS.wxcache,{}), loading:false, failed:false, hidden:false},
  iconCfg: load(LS.iconcfg, {}),        // ★ 桌面图标自定义：app → {emoji,name,bg}
  widgets: load(LS.widgets, ['weather','todo']),  // ★ 桌面显示的小组件 id
  recents: load(LS.recents, []),        // ★ 最近任务：{app, t}
  iconPreset: load(LS.iconpreset,'macaron'),  // ★ 桌面图标风格预设
  birthday: load(LS.birthday,''),             // ★ 我的生日 MM-DD
  userDays: load(LS.userdays,[]),             // ★ 自定义节日/纪念日
  proLog: load(LS.proactive,{date:'',done:[]}), // ★ 男主主动消息防刷屏
  momentLog: load(LS.momentlog,{date:'',posts:[],likes:[]}), // ★ 男主发朋友圈/点赞联动防刷屏
  memory: load(LS.memory,''),               // ★ 关于我的长期设定（每轮都带给 API）
  stickerImgs: {},                       // ★ 自定义表情包：key → blob URL，独立表，不进相册
  myName: load(LS.myname,''),               // ★ 我的名字/称呼（每轮都带给 API）
  photoTags: load(LS.phototags,{}),         // ★ 本机照片标签：key → tag id
  giftLog: load(LS.giftlog,{date:'',posts:[],returns:[]}), // ★ 送礼联动防刷屏
  distill: load(LS.distill,{idx:0,at:''}),     // ★ 自动沉淀已处理到哪条
  period: load(LS.period,{start:'',cycle:28,len:5}),  // ★ 花期：上次开始日 + 周期 + 天数（只经期）
  together: load(LS.together,''),      // ★ 在一起的日子 YYYY-MM-DD（恋爱天数）
  lastChat: load(LS.lastchat,{}),      // ★ 每个角色上次进聊天的时间（本地记录，不是真在线状态）
  unread:   load(LS.unread,{}),        // ★ 未读角标：roleId → 条数（男主主动消息累加，进聊天清零）
  novels:   load(LS.novels,[]),       // ★ 小说元数据 {id,name,at}（正文在 IndexedDB，章节运行时切分）
  curNovel: load(LS.curnovel,''),
  novelText:{}, novelChaps:{},        // 运行时：正文 / 章节（不落 localStorage）
  memories: load(LS.memories,[]),    // ★ 回忆卡 {id,date,text,imgKey}
  groups:   load(LS.groups,[]),     // ★ 群聊 {id,name,members:[roleId],world:'global'|worldId}
  curGroup: load(LS.curgroup,''),
  groupChats:load(LS.groupchats,{}),// ★ 群消息 {gid:[{who:'me'|roleId,text,t}]}
  groupChit:load(LS.groupchit,{date:'',n:0}),  // ★「让他们聊会儿」每日次数
  tarotLog: load(LS.tarotlog,[]),            // ★ 塔罗抽牌记录（问题/牌/正逆/解读/谁解的）
  lastActive: load(LS.lastactive,0),         // ★ 最后活跃时间戳（本机时钟，用来算「离开了多久」）
  notice: load(LS.notice,null),              // ★ 锁屏通知卡 {name,text,t,away}
  usage: load(LS.usage,[]),                  // ★ 本地用量流水 {t,kind,in,out,est}（不进提示词）
  usageCfg: Object.assign({in:0,out:0,asr:0,budget:0}, load(LS.usagecfg,{})),
  calls: load(LS.calls,[]),                  // ★ 通话记录 {id,rid,name,t,dur,video,lines,source}
  hisDiary: load(LS.hisdiary,[]),            // ★ 他的日记 {id,date,rid,name,text,source,t}
  deskLayout: load(LS.desklayout,null),       // ★ 自由栅格桌面布局（顺序/尺寸/dock/圆角）
  playlists: load(LS.playlists,[]),          // ★ 歌单分组 / m3u 清单（只存歌名文本）
  freePage: Math.max(0,parseInt(load(LS.freepage,0),10)||0), // ★ 自由栅格当前页
  theme: load(LS.theme,''),                  // ★ 精致主题 id，'' = 原味马卡龙
  style: load(LS.style,''), variant: load(LS.variant,''),  // ★ v70：风格框架 + 该风格下配色变体
  nyLetters: load(LS.nyletters,{year:'',letters:[],seen:0}),  // ★ v72：跨年信（每年一次，按人设）
  games: Object.assign({best:0, board:null, score:0, gobang:null, dice:{me:0,him:0},
    tab:'2048', gobangApi:false, recordApi:false, mine:null, grow:null, growApi:false}, load(LS.games,{})), // ★ 小游戏进度与开关（旧 dice 字段保留兼容）
  phoneTab: load(LS.phonetab,'recents'),   // ★ 电话 App 当前 tab（最近通话 / 联系人 / 拨号盘）
  me: Object.assign({nickname:'',wxid:'',sign:'',region:'',intoCtx:false}, load(LS.me,{})), // ★「我」资料卡
  wxTab: load(LS.wxtab,'wechat'),          // ★ 微信式四栏：微信 / 通讯录 / 发现 / 我
  traces: load(LS.traces,null),            // ★ 他的痕迹：null=还没生成过，[]=手动清空
  traceLinks: load(LS.tracelinks,null),      // ★ 痕迹联动配额：按天记，防刷屏
  browserTab: load(LS.browsertab,'home'),   // ★ 浏览器当前页：起始页 / 他的痕迹
  browserCart: load(LS.browsercart,[]),       // ★ 模拟购物车：随存档走，不扣钱、不进小金库
  customTags: load(LS.customtags,[]),         // ★ 自定义照片标签：{id,name,hint,owner}
  photoMemory: load(LS.photomem,[]),          // ★ 他"记住"的照片说明（本机轻量记录，不是模型存图）
  photoRole: load(LS.photorole,{}),           // ★ 照片归属哪本相册：key -> roleId（'__none__'=我的相册）
  photoNote: load(LS.photonote,{}),           // ★ 照片自由备注：key -> 一句"这是什么"
  momentStyle: load(LS.momentstyle,{av:'🌷',bg:''}), // ★ 朋友圈封面背景 / 我的头像
  photoAlbumTab: load('macaron_photo_album_tab','me'), // ★ 相册页当前打开哪一本
  ttsRoles: load(LS.ttsroles,{}),             // ★ 每个男主的声音：rid -> {voice,model,engine,rate,pitch}
  storyScripts: load(LS.storyscripts,[]),     // ★ 文游剧本本：世界观/规则/视角/开场/输出格式/变量
  storyState: load(LS.storystate,null),       // ★ 文游进度本：回合/变量/日志/存档点（本机算，不花模型钱）
  bank: load(LS.bank,[]),                     // ★ 小银行「游戏账」：剧情钱流水，与真实账分开
  onceOnly: load(LS.onceonly,{}),             // ★ 仅本次可见：key -> true，不进照片池/相册记忆/面板
  decisions: load(LS.decisions,[]),          // ★ 帮我选：决策卡（本机状态，AI 只写建议）
  places: load(LS.places,[]),                // ★ 我们的地图：地点卡，坐标只存本机
  mentionLog: load(LS.mentions,{date:'',n:0}), // ★ 偶尔提起：每天配额，共用本轮补充段
  tracesBy: load(LS.tracesby,null),       // ★ v60：每位男主独立的痕迹本
  traceWho: load(LS.tracewho,''),          // ★ 痕迹页选中的角色，''＝全部
  traceRecentBy: load(LS.tracerecent,null), // ★ 最近两批用过的词，拼装时避开
  hpTab: load(LS.hptab,'all'),            // ★ 他的手机：分栏
  officialBy: load(LS.officialby,{}),      // ★ 官宣配额按角色记：rid -> 日期
  surveys: load(LS.surveys,[]),          // ★ 问卷本：我问他 / 他问我，答案随存档走
  surveyCustom: load(LS.surveycustom,[]), // ★ 自己加的问题
  mentionPending: load('macaron_mention_pending',''), // 待提起的一句，注入一次即清，不导出
  browserSite: 'home',                    // 运行时：当前站点
  appStack: [],                         // App 间返回历史（运行时，不落盘）
  chatStack: [],                        // 聊天子视图返回历史（运行时）
  pendingImgs:{},                   // 新建角色时暂存的头像/立绘文件（保存后写进 IndexedDB）
  calc: {expr:'', out:'0'},
  fortune: load(LS.fortune, null),
  timer: {left:25*60, total:25*60, running:false},
  worlds: load(LS.worlds, DEFAULT_WORLDS),
  moments: load(LS.moments, DEFAULT_MOMENTS),
  opts: Object.assign({}, OPTS_DEFAULT, load(LS.opts, {})),
  worldEdit: null, momentPhoto: -1, momentImg: null, chatPanel: false,
  deskPage: parseInt(load('macaron_desk_page','0'),10)||0
};
/* v55：v43 曾把「浏览器识别」当默认推荐，但不少浏览器没实现这个接口或没接语音服务。
   只纠正「从没主动动过这个下拉」的旧存档；用户自己选过的（含选回 browser）一律不动。 */
(function fixAsrDefaultOnce(){
  if(!state.opts.asrModeTouched && state.opts.asrMode==='browser'){
    state.opts.asrMode='off'; state.opts.asrModeTouched=true; save(LS.opts,state.opts);
  }
})();
if(!Array.isArray(state.roles)||!state.roles.length) state.roles = DEFAULT_ROLES.slice();
// 兼容旧版数据：没有 theme 的角色按序号分配一套立绘
state.roles.forEach((r,i)=>{
  if(!r.theme) r.theme = PORTRAIT_THEMES[i % PORTRAIT_THEMES.length].id;
  // ★ v47：只有「从来没写过 world 字段」的真·老存档才补一次，而且补的是空值（无世界观）。
  // 用户主动选的「无世界观」存的是 world:''，有这个字段，绝不再被回填成奶油校园。
  if(r.world===undefined) r.world = '';
  if(!r.voice){                                  // 老版本数据：从人设猜风格，尽量不撞款
    const used = state.roles.map(x=>x.voice).filter(Boolean);
    let g = guessVoice(r.persona);
    if(i>0 && (g==='shy' || used.includes(g))){
      const free = VOICE_PRESETS.find(v=>v.id!=='shy' && !used.includes(v.id));
      if(free) g = free.id;
    }
    r.voice = g;
  }
});
/* 批次7 运行时状态（不落盘）：当前通话 / 拨号盘数字 */
let callNow=null, dialNum='';
save(LS.roles, state.roles);   // 把补全的字段写回去
try{ migrateBankOnce(); }catch(e){}   // ★ v50：旧存档里混进小金库的剧情账，一次性挪进小银行
if(!state.roles.some(r=>r.id===state.cur)) state.cur = state.roles[0].id;
try{ state.wx.hidden = localStorage.getItem('macaron_wx_hidden')==='1'; }catch(e){}
/* ★ 旧存档清理：每个男主只跟「我」有关系，彼此互不相识，不会去对方朋友圈点赞评论。
   只清「角色发的动态」里别的角色的痕迹；我发的动态不动（他们各自看得到我的朋友圈）。 */
function cleanMomentStrangers(){
  let n=0;
  (state.moments||[]).forEach(m=>{
    if(!m || m.rid==='me' || !m.rid) return;
    const before=(m.likes||[]).length+(m.comments||[]).length;
    m.likes=(m.likes||[]).filter(x=>x==='me');
    m.comments=(m.comments||[]).filter(c=>c && (c.rid==='me'||c.rid===m.rid));
    n += before-(m.likes.length+m.comments.length);
  });
  if(n) save(LS.moments,state.moments);
  return n;
}
cleanMomentStrangers();

/* ============================================================
   3. SVG 立绘与头像生成（★ 画风都在这里，纯内联矢量，无图片文件）
   ============================================================ */
function themeOf(r){
  return PORTRAIT_THEMES.find(t=>t.id===(r && r.theme)) || PORTRAIT_THEMES[0];
}
// 三种发型路径（viewBox 0 0 100 100 的头部坐标系）
function hairPaths(t){
  const A = `<path d="M22 56 Q18 16 50 14 Q82 16 78 56 L74 42 Q66 30 52 32 Q46 44 34 40 Q26 42 24 52 Z" fill="${t.hair}"/>
    <path d="M22 56 Q18 16 50 14 Q82 16 78 56" fill="none" stroke="${t.hair2}" stroke-width="2" opacity=".55"/>`;
  const B = `<path d="M20 54 Q20 14 50 13 Q80 14 80 54 L76 40 Q64 34 50 27 Q40 38 26 42 Z" fill="${t.hair}"/>
    <path d="M50 27 Q40 38 26 42" fill="none" stroke="${t.hair2}" stroke-width="2" opacity=".5"/>`;
  const C = `<path d="M19 56 Q14 12 50 12 Q86 12 81 56 L77 42 Q70 30 62 34 Q56 26 48 34 Q38 28 32 40 Q25 40 23 52 Z" fill="${t.hair}"/>
    <circle cx="34" cy="24" r="7" fill="${t.hair2}" opacity=".35"/><circle cx="66" cy="22" r="6" fill="${t.hair2}" opacity=".3"/>`;
  return [A,B,C][t.style % 3];
}
// 圆形头像：锁屏以外所有小头像都用它
function headSVG(r, px){
  const t = themeOf(r);
  return `<svg viewBox="0 0 100 100" width="${px}" height="${px}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="50" fill="${t.accent}" opacity=".16"/>
    <circle cx="50" cy="54" r="40" fill="#ffffff" opacity=".55"/>
    <path d="M12 100 Q14 78 34 74 L50 70 L66 74 Q86 78 88 100 Z" fill="${t.cloth}"/>
    <path d="M40 72 L50 86 L60 72 L56 69 L44 69 Z" fill="${t.cloth2}"/>
    <rect x="42" y="60" width="16" height="16" rx="7" fill="${t.skin}"/>
    <circle cx="27" cy="55" r="5" fill="${t.skin}"/><circle cx="73" cy="55" r="5" fill="${t.skin}"/>
    <ellipse cx="50" cy="49" rx="26" ry="30" fill="${t.skin}"/>
    ${hairPaths(t)}
    <ellipse cx="40" cy="58" rx="2.6" ry="3.4" fill="#54454e"/><ellipse cx="60" cy="58" rx="2.6" ry="3.4" fill="#54454e"/>
    <circle cx="41" cy="57" r=".9" fill="#fff"/><circle cx="61" cy="57" r=".9" fill="#fff"/>
    <ellipse cx="33" cy="65" rx="5.5" ry="3" fill="${t.accent}" opacity=".42"/>
    <ellipse cx="67" cy="65" rx="5.5" ry="3" fill="${t.accent}" opacity=".42"/>
    <path d="M47 70 Q50 72.5 53 70" fill="none" stroke="#b8838b" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`;
}
// 半身立绘：锁屏与角色预览用它
function portraitSVG(r, px){
  const t = themeOf(r);
  return `<svg viewBox="0 0 200 260" width="${px}" height="${px*1.3}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="pg${t.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${t.accent}" stop-opacity=".28"/><stop offset="1" stop-color="#ffffff" stop-opacity=".5"/>
    </linearGradient></defs>
    <circle cx="100" cy="118" r="92" fill="url(#pg${t.id})"/>
    <circle cx="36" cy="60" r="4" fill="${t.accent}" opacity=".5"/><circle cx="166" cy="86" r="6" fill="${t.accent}" opacity=".35"/>
    <path d="M28 260 Q30 198 62 184 L100 174 L138 184 Q170 198 172 260 Z" fill="${t.cloth}"/>
    <path d="M84 176 L100 200 L116 176 L108 172 L92 172 Z" fill="${t.cloth2}"/>
    <path d="M100 200 L100 260" stroke="${t.cloth2}" stroke-width="1.5" opacity=".6"/>
    <rect x="88" y="152" width="24" height="30" rx="10" fill="${t.skin}"/>
    <circle cx="66" cy="122" r="8" fill="${t.skin}"/><circle cx="134" cy="122" r="8" fill="${t.skin}"/>
    <ellipse cx="100" cy="112" rx="38" ry="44" fill="${t.skin}"/>
    <path d="M62 106 Q58 58 100 56 Q142 58 138 106 L134 88 Q126 76 112 78 Q104 92 86 88 Q70 86 64 98 Z" fill="${t.hair}"/>
    <path d="M62 106 Q58 58 100 56 Q142 58 138 106" fill="none" stroke="${t.hair2}" stroke-width="2.5" opacity=".5"/>
    ${t.style===1 ? '<path d="M100 56 Q120 62 134 88" fill="none" stroke="'+t.hair2+'" stroke-width="3" opacity=".45"/>' : ''}
    ${t.style===2 ? '<circle cx="76" cy="70" r="9" fill="'+t.hair2+'" opacity=".3"/><circle cx="124" cy="68" r="8" fill="'+t.hair2+'" opacity=".28"/>' : ''}
    <ellipse cx="86" cy="118" rx="3.4" ry="4.4" fill="#54454e"/><ellipse cx="114" cy="118" rx="3.4" ry="4.4" fill="#54454e"/>
    <circle cx="87" cy="116.5" r="1.2" fill="#fff"/><circle cx="115" cy="116.5" r="1.2" fill="#fff"/>
    <ellipse cx="75" cy="130" rx="7.5" ry="4" fill="${t.accent}" opacity=".4"/>
    <ellipse cx="125" cy="130" rx="7.5" ry="4" fill="${t.accent}" opacity=".4"/>
    <path d="M96 139 Q100 142.5 104 139" fill="none" stroke="#b8838b" stroke-width="1.8" stroke-linecap="round"/>
    <rect x="140" y="206" width="22" height="30" rx="5" fill="#fffaf3" opacity=".92"/>
    <rect x="140" y="206" width="22" height="7" rx="3" fill="${t.accent}" opacity=".7"/>
    <circle cx="151" cy="220" r="3" fill="${t.accent}" opacity=".55"/>
  </svg>`;
}

/* ============================================================
   4. 通用工具、导航、时钟
   ============================================================ */
const $ = id => document.getElementById(id);
const WEEK = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];
function goHome(){
  document.querySelectorAll('.layer').forEach(l=>l.classList.remove('active'));
  $('desk').classList.add('active');
  $('rolePicker').classList.remove('on'); $('lightbox').classList.remove('on'); $('portraitView').classList.remove('on');
  $('recentsView').classList.remove('on'); closeChatPanel();
  if($('callView') && $('callView').classList.contains('on')) hangupCall();
  if($('callLogView')) $('callLogView').classList.remove('on');
  state.appStack=[]; state.chatStack=[];
  renderDeskClock(); renderDeskWidgets();
}
/* 打开 App（record=true 时记入返回历史与最近任务；返回时复用，不再重复入栈） */
function openApp(name, record){
  document.querySelectorAll('.layer').forEach(l=>l.classList.remove('active'));
  $('portraitView').classList.remove('on'); $('recentsView').classList.remove('on');
  $('app-'+name).classList.add('active');
  if(record!==false){
    if(state.appStack[state.appStack.length-1]!==name) state.appStack.push(name);
    if(state.appStack.length>12) state.appStack.shift();
    pushRecent(name);
  }
  if(name==='chat'){ showChatListView(); setTimeout(checkProactive,900); }  // ★ 从桌面/最近任务进入先到会话列表
  if(name==='chat'||name==='phone') setTimeout(tryRandomCall, 6000);   // ★ v48：切回前台/打开聊天电话时才判，仍要在线
  if(name==='photos') renderPhotos();
  if(name==='notes') renderNotes();
  if(name==='music') renderMusic();
  if(name==='calendar') renderCalendar();
  if(name==='weather'){ renderWeather(); fetchWeather(false); }
  if(name==='todo') renderTodos();
  if(name==='calc') renderCalc();
  if(name==='fortune') renderFortune();
  if(name==='timer') renderTimer();
  if(name==='bills') renderBills();
  if(name==='bank') renderBank();
  if(name==='period') renderPeriod();
  if(name==='novel') renderNovel();
  if(name==='us') renderUs();
  if(name==='tarot') renderTarot();
  if(name==='games') renderGames();
  if(name==='settings') renderSettings();
  if(name==='phone') renderPhone();
  if(name==='browser') renderBrowser();
  if(name==='hisphone') renderHisPhone();
  if(name==='story') renderStory();
  if(name==='decide') renderDecide();
  if(name==='map') renderMap();
  if(name==='survey') renderSurvey();
  if(name==='browser'||name==='chat'||name==='hisphone') traceLinkTick(name==='hisphone'?'browser':name);
}
/* ============================================================
   4b. ★ 安卓式底部三键导航：返回 / Home / 最近任务
   返回键是「一层一层回」，不是直接退出整个手机：
   浮层 → 聊天子视图 → 上一个 App → 桌面
   ============================================================ */
function activeApp(){
  const l=document.querySelector('.layer.active:not(#desk)');
  return l ? l.id.replace('app-','') : null;
}
function closeOneOverlay(){
  // 一次返回只关最上面的一层，顺序 = 视觉层级从高到低
  // 从视觉层级最高往下：一次返回只关最上面的一层
  const ov=[
    ['torchView','on'], ['mediaView','on'], ['callView','on'], ['callLogView','on'], ['tarotCardView','on'],
    ['portraitView','on'], ['lightbox','on'], ['recentsView','on'],
    ['chatPanel','on'], ['rolePicker','on'], ['chatSearchBar','on']
  ];
  for(const [id,cls] of ov){
    const el=$(id);
    if(el && el.classList.contains(cls)){
      if(id==='chatPanel') closeChatPanel(); else if(id==='recentsView') toggleRecents();
      else el.classList.remove(cls);
      return true;
    }
  }
  return false;
}
function navBack(){
  if($('msgMenu').classList.contains('on')){ closeMsgMenu(); return; }
  if($('callView').classList.contains('on')){ hangupCall(); return; }
  if(closeOneOverlay()) return;
  const app=activeApp();
  // ★ 真微信：从会话列表点进对话后，返回先回会话列表，再按一次才回桌面
  if(app==='chat' && (curChatView()==='chat'||curChatView()==='groupchat')
     && state.chatStack.includes('chatlist')){
    state.chatStack=[]; showChatListView(); return;
  }
  // 聊天有子视图：先按子视图栈一层层退，退到底才回对话，再退才离开 App
  if(app==='chat' && curChatView()!=='chat'){
    // ★ 四栏页（会话列表 / 通讯录 / 发现 / 我）是平级顶层，返回直接回桌面，跟真手机一致
    if(!state.chatStack.length && ['chatlist','contacts','discover','me'].includes(curChatView())){ goHome(); return; }
    const prev=state.chatStack.pop();
    if(prev==='groupchat'){ showGroupChat('',false); return; }
    if(prev==='groups')   { showGroups(false); return; }
    if(prev==='moments')  { showMoments(false); return; }
    if(prev==='contacts') { showContacts(false); return; }
    if(prev==='chatlist') { showChatListView(); return; }   // ★ 从会话列表进的二级页，退回会话列表
    if(prev==='discover') { setWxTab('discover'); return; }
    if(prev==='me')       { setWxTab('me'); return; }
    showChatView(); return;
  }
  // App 间历史：从 A 跳到 B 后返回，会回到 A 而不是桌面
  if(app){
    const top=state.appStack[state.appStack.length-1];
    if(top===app) state.appStack.pop();
    const prev=state.appStack[state.appStack.length-1];
    if(prev && prev!==app){ openApp(prev,false); return; }
  }
  goHome();
}
/* ---- 最近任务（□）---- */
function pushRecent(app){
  state.recents=(state.recents||[]).filter(x=>x.app!==app);
  state.recents.unshift({app, t:Date.now()});
  if(state.recents.length>12) state.recents.length=12;
  save(LS.recents,state.recents);
}
function renderRecents(){
  const list=state.recents||[];
  if(!list.length){ $('recList').innerHTML='<div class="rec-empty">还没有打开过应用<br>去桌面点一个图标吧 ☁️</div>'; return; }
  $('recList').innerHTML=list.map((x,i)=>{
    const cfg=iconCfg().find(c=>c.app===x.app) || ICONS[0];
    const t=new Date(x.t);
    return `<div class="rec-card" onclick="resumeRecent('${x.app}')">
      ${iconFace(cfg)}
      <div class="rec-meta"><div class="rec-name">${esc(cfg.name)}</div>
        <div class="rec-time">${two(t.getHours())}:${two(t.getMinutes())} 打开过</div></div>
      <button class="rec-x" onclick="event.stopPropagation();removeRecent(${i})">×</button>
    </div>`;
  }).join('');
}
function toggleRecents(){
  const el=$('recentsView'), on=el.classList.toggle('on');
  if(on){ renderRecents(); closeChatPanel(); }
}
function resumeRecent(app){ openApp(app); }
function removeRecent(i){
  state.recents.splice(i,1); save(LS.recents,state.recents); renderRecents();
}
function clearRecents(){
  state.recents=[]; save(LS.recents,state.recents); renderRecents();
}

function two(n){ return n<10 ? '0'+n : ''+n; }
function clockStrings(){
  const d = new Date();
  return {hm:two(d.getHours())+':'+two(d.getMinutes()), md:(d.getMonth()+1)+'月'+d.getDate()+'日 '+WEEK[d.getDay()]};
}
function renderDeskClock(){
  const c = clockStrings();
  $('sbTime').textContent = c.hm; $('deskClock').textContent = c.hm; $('deskDate').textContent = c.md;
  $('lockSbTime').textContent = c.hm; $('lockTime').textContent = c.hm; $('lockDate').textContent = c.md;
}
setInterval(()=>{ renderDeskClock(); tickTimer(); if(++_wdgTick%15===0){ renderDeskWidgets(); refreshFreeWdgValues(); } }, 1000);

/* ============================================================
   5. 壁纸（★ 三种风格的装饰全部由 CSS/字符生成）
   ============================================================ */
/* ★ 分页桌面：每页 8 个（2×4），左右滑或点圆点换页；页码存 localStorage */
const DESK_PER_PAGE = 8;
/* ★ 图标配置 = 内置 ICONS + 用户覆盖的 {emoji,name,bg}，按 app 名合并 */
function iconCfg(){
  const p=presetOf(), t=curTheme();
  return ICONS.map((i,idx)=>{
    const own=(state.iconCfg||{})[i.app]||{};
    const base=Object.assign({}, i,
      {emoji:(p.emoji||{})[i.app]||i.emoji, bg:presetBg(p,i.app), radius:p.radius});
    if(t){
      // ★ 风格包的底色/图案：只在这一格没被用户单独改过时生效
      if(!own.bg && t.iconBgs && t.iconBgs.length) base.bg=t.iconBgs[idx%t.iconBgs.length];
      if(!own.emoji && t.emoji && t.emoji[i.app]) base.emoji=t.emoji[i.app];
    }
    return Object.assign(base, own);
  });
}
/* ★ 图标外观：有上传的小图片就用图（居中裁方），否则用预设/自定义 emoji + 底色 */
function iconImgKey(app){ return 'icon_'+app; }
function iconImgUrl(app){ return state.images[iconImgKey(app)] || ''; }
function iconFace(cfg, extra){
  const u=iconImgUrl(cfg.app), r=cfg.radius||20;
  const bg=u ? `url('${esc(u)}') center/cover no-repeat` : cfg.bg;
  // ★ 主题风格包的图标形状：只在用户没为这一格单独调过圆角时生效（自定义优先）
  const own=(state.iconCfg||{})[cfg.app];
  const rr=((curTheme()||curStyle())&&!(own&&own.radius)) ? 'var(--icon-r)' : r+'px';
  return `<div class="app-icon${u?' hasimg':''}" ${extra||''} style="background:${bg};border-radius:${rr}">${u?'':esc(cfg.emoji)}</div>`;
}
function setIconImgStatus(msg, warn){
  const el=$('iconCfgStatus'); if(!el) return;
  el.textContent=msg; el.classList.toggle('warn',!!warn);
}
function deskPageCount(){ return Math.max(1, Math.ceil(iconCfg().filter(i=>!(i.app==='weather'&&state.wx.hidden)).length/DESK_PER_PAGE)); }
function renderIcons(){
  const list = iconCfg().filter(i=>!(i.app==='weather' && state.wx.hidden));
  const n = deskPageCount();
  if(state.deskPage>=n) state.deskPage=n-1;
  const slice = list.slice(state.deskPage*DESK_PER_PAGE, state.deskPage*DESK_PER_PAGE+DESK_PER_PAGE);
  $('iconGrid').innerHTML = slice.map(i=>`
    <div class="icon-item" data-app="${i.app}" onclick="openApp('${i.app}')">
      ${iconFace(i)}
      ${i.app==='chat' && Object.values(state.unread||{}).reduce((a,b)=>a+b,0)>0
        ? `<div class="icon-badge">${Object.values(state.unread||{}).reduce((a,b)=>a+b,0)}</div>` : ''}
      <div class="icon-name" title="${esc(i.name)}">${esc(i.name)}</div>
    </div>`).join('');
  $('deskDots').innerHTML = Array.from({length:n},(_,k)=>
    `<div class="desk-dot ${k===state.deskPage?'on':''}" onclick="setDeskPage(${k})"></div>`).join('');
}
function setDeskPage(k){
  const n=deskPageCount();
  state.deskPage=(k+n)%n; save(LS.page,state.deskPage);
  renderIcons();
}
/* ---- ★ 换图标：设置里改，或长按桌面图标直接跳过来 ---- */
function renderIconCfg(hl){
  const box=$('iconCfgList'); if(!box) return;
  box.innerHTML = iconCfg().map(c=>`
    <div class="icon-cfg-row ${hl===c.app?'hl':''}" id="cfg_${c.app}">
      ${iconFace(c,`id="cfgIcon_${c.app}"`)}
      <input class="inp emo" value="${esc(c.emoji)}" maxlength="6" title="图案/emoji" oninput="setIconField('${c.app}','emoji',this.value)">
      <input class="inp" value="${esc(c.name)}" maxlength="8" title="名字" oninput="setIconField('${c.app}','name',this.value)">
      <input type="color" value="${/^#[0-9a-fA-F]{6}$/.test(c.bg)?c.bg:'#ffe1ea'}" title="底色" onchange="setIconField('${c.app}','bg',this.value)">
      <div style="flex:0 0 100%;display:flex;gap:4px;flex-wrap:wrap;padding:0 0 2px 50px">
        ${emojiChoices(c.app).map(e=>`<button class="btn ghost mini" style="padding:2px 7px;font-size:14px" onclick="setIconField('${c.app}','emoji','${esc(e)}')">${esc(e)}</button>`).join('')}
        <span style="font-size:9px;color:var(--sub);align-self:center">↑ 预设图案，也能自己打</span>
      </div>
      <div style="flex:0 0 100%;display:flex;gap:5px;align-items:center;flex-wrap:wrap;padding:3px 0 2px 50px">
        <label class="btn ghost mini" for="icf_${c.app}">🖼 换小图片</label>
        <input type="file" id="icf_${c.app}" accept="image/*" class="hidden-file" onchange="pickIconImage(this,'${c.app}')" oncancel="onFileCancel()">
        <button class="btn ghost mini" onclick="removeIconImage('${c.app}')">恢复图案</button>
        <span style="font-size:9px;color:var(--sub)">${iconImgUrl(c.app)?'✔ 已用小图片':'正方形小图最佳，会自动裁方压到 192px'}</span>
      </div>
    </div>`).join('');
}
/* 某个 App 在所有预设里的图案候选（去重） */
/* ★ 图案候选：内置 + 各预设 + 手工备选。注意图案是系统字体渲染的，
   同一字符在不同手机上长得不一样，所以多给几个备选方便换顺眼的那个 */
const EXTRA_EMOJI = {
  bills:['💰','🪙','💵','🧧','💳','🏦','¥','🐷'],
  phone:['☎️','📱','✆','♡']
};
function emojiChoices(app){
  const base=ICONS.find(i=>i.app===app);
  const arr=[base?base.emoji:''].concat(ICON_PRESETS.map(p=>(p.emoji||{})[app]||''))
    .concat(EXTRA_EMOJI[app]||[]);
  return arr.filter((x,i,a)=>x && a.indexOf(x)===i).slice(0,10);
}
/* 旧存档里手动选过 🐷 的，自动跟回新预设（只做一次，不碰其他自定义） */
(function migrateBillsIcon(){
  try{
    const raw=localStorage.getItem(LS.iconcfg); if(!raw) return;
    const o=JSON.parse(raw);
    if(o && o.bills && o.bills.emoji==='🐷'){
      delete o.bills.emoji;
      if(!Object.keys(o.bills).length) delete o.bills;
      localStorage.setItem(LS.iconcfg,JSON.stringify(o));
      state.iconCfg=o;
    }
  }catch(e){}
})();
/* ---- ★ 桌面图标上传小图片（每个 App 一张，存 IndexedDB，随存读档走） ---- */
function shrinkIcon(f){
  return new Promise((res,rej)=>{
    const u=URL.createObjectURL(f), im=new Image();
    im.onload=()=>{
      const S=192, c=document.createElement('canvas'); c.width=S; c.height=S;
      const ctx=c.getContext('2d'), side=Math.min(im.width,im.height);
      ctx.drawImage(im,(im.width-side)/2,(im.height-side)/2,side,side,0,0,S,S);
      URL.revokeObjectURL(u);
      if(c.toBlob) c.toBlob(b=>b?res(b):rej(new Error('toBlob')),'image/png');
      else rej(new Error('no toBlob'));
    };
    im.onerror=()=>{ URL.revokeObjectURL(u); rej(new Error('decode')); };
    im.src=u;
  });
}
function refreshIconImages(){ renderIcons(); renderIconCfg(); renderRecents(); }
async function pickIconImage(input, app){
  const f=(input.files||[])[0]; input.value='';
  if(!f){ setIconImgStatus('已取消，没有改动'); return; }
  if(!/^image\//.test(f.type)){ setIconImgStatus('请选图片文件（png/jpg/webp/gif 等）',true); return; }
  setIconImgStatus('正在保存小图片…');
  let blob=f;
  try{ blob=await shrinkIcon(f); }catch(e){ /* 不支持 canvas 时直接用原图 */ }
  const key=iconImgKey(app);
  const apply=()=>{
    if(state.images[key]) URL.revokeObjectURL(state.images[key]);
    state.images[key]=URL.createObjectURL(blob);
    refreshIconImages(); setIconImgStatus('已换成小图片，刷新或关掉重开都还在 🖼️');
  };
  try{ await imgPut({key, blob}); apply(); }
  catch(e){ apply(); setIconImgStatus('保存失败，仅本次有效（隐私模式或空间不足）',true); }
}
function removeIconImage(app){
  const key=iconImgKey(app);
  if(!state.images[key]){ setIconImgStatus('这个图标用的是预设图案，没有小图片'); return; }
  URL.revokeObjectURL(state.images[key]); delete state.images[key];
  imgDel(key).catch(()=>{});
  refreshIconImages(); setIconImgStatus('已恢复成预设/自定义图案');
}
function setIconPreset(id){
  state.iconPreset=id; save(LS.iconpreset,id);
  renderIconPresetUI(); renderIconCfg(); renderIcons(); renderRecents(); renderFreeGrid(); renderDock();
}
function renderIconPresetUI(){
  const sel=$('iconPresetSel'); if(!sel) return;
  sel.innerHTML=ICON_PRESETS.map(p=>`<option value="${p.id}">${p.name}</option>`).join('');
  sel.value=state.iconPreset;
}
function setIconField(app, field, v){
  state.iconCfg[app] = Object.assign({}, state.iconCfg[app]||{}, {[field]:v});
  save(LS.iconcfg, state.iconCfg);
  const cfg=iconCfg().find(c=>c.app===app);
  const ic=$('cfgIcon_'+app);
  if(ic) ic.outerHTML=iconFace(cfg,`id="cfgIcon_${app}"`);
  renderIcons(); renderRecents(); renderFreeGrid(); renderDock();
}
function resetIconCfg(){
  if(!confirm('把所有桌面图标恢复成默认图案、名字、底色，并清除上传的小图片？')) return;
  state.iconCfg={}; save(LS.iconcfg,{});
  state.iconPreset='macaron'; save(LS.iconpreset,'macaron');
  Object.keys(state.images).filter(k=>k.startsWith('icon_')).forEach(k=>{
    URL.revokeObjectURL(state.images[k]); delete state.images[k]; imgDel(k).catch(()=>{});
  });
  renderIconPresetUI(); renderIconCfg(); renderIcons(); renderRecents();
  setIconImgStatus('已全部恢复默认，小图片也清掉了');
}
function editIconFromDesk(app){
  openApp('settings');
  renderIconCfg(app);
  const card=$('deskCard'); if(card) card.scrollIntoView({behavior:'smooth',block:'start'});
}

/* ============================================================
   5b. ★ 桌面小组件（纯 CSS 卡片 + 读取现有 App 的数据）
   点卡片 = 打开对应 App；勾选存 localStorage，最多 3 个
   ============================================================ */
const WIDGETS = [
  {id:'weather', name:'天气', e:'☀️', app:'weather', get:()=>{
    const d=wxCurrent()[0], c=wxCity();
    return c.name+' · '+d.e+' '+d.d+' · '+(d.now!=null?d.now:d.t)+'°';
  }},
  {id:'todo', name:'待办', e:'✅', app:'todo', get:()=>{
    const un=(state.todos||[]).filter(t=>!t.done);
    return un.length ? '还有 '+un.length+' 件 · '+un[0].text : '全做完啦，今天很棒 🎀';
  }},
  {id:'diary', name:'日历小记', e:'📅', app:'calendar', get:()=>{
    const t=state.diary[dateKey(new Date())];
    return t ? t.slice(0,26) : '今天的小记还没写 ✎';
  }},
  {id:'music', name:'正在播放', e:'🎵', app:'music', get:()=>{
    const s=curSong(); return (state.music.playing?'▶ ':'⏸ ')+s.title;
  }},
  {id:'tarot', name:'今日一牌', e:'🔮', app:'tarot', get:()=>{
    const d= dailyTarot(); return d.card.n+(d.rev?' 逆位':' 正位')+' · '+d.card.kw.split('·')[0];
  }},
  {id:'memory', name:'回忆', e:'💌', app:'us', get:()=>{
    const m=(state.memories||[])[0]; return m ? m.text.slice(0,26) : '还没有回忆卡 💌';
  }},
  {id:'together', name:'在一起', e:'💞', app:'settings', get:()=>{
    const n=togetherDays(); return n!=null ? '第 '+n+' 天' : '去设置里填「在一起的日子」';
  }},
  {id:'countdown', name:'纪念日倒计', e:'🎂', app:'calendar', get:()=>{
    const a=nextAnniv(); return a ? (a.name+' 还有 '+a.days+' 天') : '还没有特殊日子';
  }},
  {id:'period', name:'花期', e:'🌸', app:'period', get:()=>{
    const i=periodInfo(new Date());
    return i ? (i.phase==='period'?'经期第 '+i.day+' 天':'预计 '+i.next+' 天后来') : '还没记周期 🌸';
  }},
  {id:'chat', name:'最近消息', e:'💬', app:'chat', get:()=>{
    const l=chatsFor(state.cur), m=l[l.length-1];
    return (curRole().name||'他')+'：'+(m?msgDigest(m):'还没说过话…');
  }},
  {id:'fortune', name:'今日运势', e:'🎀', app:'fortune', get:()=>{
    const f=state.fortune, today=dateKey(new Date());
    return f && f.date===today ? FORTUNES[f.i].rank+' · '+FORTUNES[f.i].yi : '还没抽，点我去抽一支 🎀';
  }}
];
let _wdgTick=0;
function renderDeskWidgets(){
  const box=$('deskWdg'); if(!box) return;
  const ids=(state.widgets||[]).slice(0,3);
  box.innerHTML=ids.map(id=>{
    const w=WIDGETS.find(x=>x.id===id); if(!w) return '';
    let v=''; try{ v=w.get(); }catch(e){ v='暂时读不到'; }
    return `<div class="wdg wdg-skin" style="--wm-a:${widgetAccent(w.id)}" onclick="openApp('${w.app}')">
      <div class="wdg-accent"></div>${widgetMini(w.id,false)}
      <div class="wdg-body"><div class="wdg-t">${esc(w.e+' '+w.name)}</div><div class="wdg-v">${esc(v)}</div></div>
      <div class="wdg-go">›</div></div>`;
  }).join('');
}
function renderWdgCfg(){
  const box=$('wdgCfg'); if(!box) return;
  box.innerHTML=WIDGETS.map(w=>`<label style="display:inline-flex;align-items:center;gap:5px;font-size:11px;margin:3px 8px 3px 0;cursor:pointer">
    <input type="checkbox" ${(state.widgets||[]).includes(w.id)?'checked':''} onchange="toggleWidget('${w.id}')"> ${w.e} ${w.name}</label>`).join('');
}
function toggleWidget(id){
  const a=state.widgets||[];
  if(a.includes(id)) state.widgets=a.filter(x=>x!==id);
  else{
    if(a.length>=3){ alert('最多放 3 个小组件，先取消一个吧'); renderWdgCfg(); return; }
    state.widgets=a.concat([id]);
    // 之前把这张小组件卡移走过，重新勾选就让它回来
    if(state.deskLayout&&Array.isArray(state.deskLayout.hidden)){
      state.deskLayout.hidden=state.deskLayout.hidden.filter(k=>k!==freeCardKey('wdg',id));
      save(LS.desklayout,state.deskLayout);
    }
  }
  save(LS.widgets,state.widgets); renderWdgCfg(); renderDeskWidgets(); renderFreeGrid();
}

// 左右滑换页：pointer + touch 兜底；滑动后拦住那一次 click，避免误开 App
(function(){
  const desk=document.getElementById('desk'); if(!desk) return;
  let x0=null, swiped=false, longTimer=null, longHit=false;
  const TH=40;
  function clearLong(){ if(longTimer){ clearTimeout(longTimer); longTimer=null; } }
  function down(x, target){
    x0=x; swiped=false; longHit=false; clearLong();
    // ★ 长按 650ms 图标 → 直接跳到设置里的图标编辑
    const item=target && target.closest ? target.closest('.icon-item') : null;
    if(item && item.dataset && item.dataset.app && !document.body.classList.contains('freeDesk')){
      const app=item.dataset.app;
      longTimer=setTimeout(()=>{ longHit=true; swiped=true; editIconFromDesk(app); },650);
    }
  }
  function move(x){
    if(x0===null||document.body.classList.contains('freeDesk')) return;
    if(Math.abs(x-x0)>14){ swiped=true; clearLong(); }   // 一开始滑就取消长按
    if(Math.abs(x-x0)>TH){
      setDeskPage(state.deskPage + (x0-x>0 ? 1 : -1));
      x0=null;                                  // 一次手势只翻一页
    }
  }
  function up(){ x0=null; clearLong(); setTimeout(()=>{swiped=false;},longHit?400:60); }
  desk.addEventListener('pointerdown',e=>down(e.clientX,e.target));
  desk.addEventListener('pointermove', e=>move(e.clientX));
  desk.addEventListener('pointerup',up); desk.addEventListener('pointercancel',up);
  desk.addEventListener('touchstart',e=>{ if(e.touches[0]) down(e.touches[0].clientX,e.target); },{passive:true});
  desk.addEventListener('touchmove', e=>{ if(e.touches[0]) move(e.touches[0].clientX); },{passive:true});
  desk.addEventListener('touchend',up,{passive:true});
  desk.addEventListener('contextmenu',e=>{
    const item=e.target.closest && e.target.closest('.icon-item');
    if(item && item.dataset.app){ e.preventDefault(); swiped=true; editIconFromDesk(item.dataset.app); }
  });
  desk.addEventListener('click',e=>{ if(swiped){ e.stopPropagation(); e.preventDefault(); } },true);
})();
function applyWall(){
  const w = WALLS.find(x=>x.id===state.wall) || WALLS[0];
  const rt = document.documentElement.style;
  rt.setProperty('--w1',w.w1); rt.setProperty('--w2',w.w2);
  rt.setProperty('--w3',w.w3); rt.setProperty('--accent',w.accent);
  let html = '';
  if(w.style==='macaron'){
    const a = [
      {c:'star',t:'✦',x:'12%',y:'16%'},{c:'star',t:'✧',x:'82%',y:'12%'},
      {c:'star',t:'✦',x:'68%',y:'34%'},{c:'star',t:'✧',x:'20%',y:'70%'},
      {c:'cloud',t:'☁️',x:'72%',y:'22%'},{c:'cloud',t:'☁️',x:'8%',y:'46%'},{c:'cloud',t:'☁️',x:'55%',y:'82%'},
      {c:'dot',x:'30%',y:'27%',s:'9px'},{c:'dot',x:'90%',y:'52%',s:'14px'},
      {c:'dot',x:'16%',y:'88%',s:'7px'},{c:'dot',x:'46%',y:'60%',s:'11px'},{c:'dot',x:'78%',y:'70%',s:'8px'}
    ];
    html = a.map((o,i)=>{
      const st = `left:${o.x};top:${o.y};animation-delay:${(i%5)*.6}s;`;
      return o.c==='dot' ? `<div class="deco dot" style="${st}width:${o.s};height:${o.s}"></div>`
                         : `<div class="deco ${o.c}" style="${st}">${o.t}</div>`;
    }).join('');
  }else if(w.style==='cute'){
    html = '<div class="polkadots"></div>' + [
      {t:'🍓',x:'14%',y:'18%'},{t:'🎀',x:'78%',y:'14%'},{t:'🧁',x:'68%',y:'40%'},
      {t:'☁️',x:'10%',y:'52%'},{t:'🍒',x:'84%',y:'68%'},{t:'✦',x:'30%',y:'76%'},
      {t:'🌷',x:'52%',y:'86%'},{t:'✧',x:'36%',y:'30%'}
    ].map((o,i)=>`<div class="deco charm" style="left:${o.x};top:${o.y};animation-delay:${i*.5}s">${o.t}</div>`).join('')
    + `<div class="deco arch" style="left:24%;top:44%;width:52%;height:120px;opacity:.3"></div>`;
  }else{ // ins 风：低饱和 + 拱形 + 细线圆 + 细线
    html = [
      `<div class="deco arch" style="left:16%;top:24%;width:120px;height:190px"></div>`,
      `<div class="deco arch" style="left:52%;top:34%;width:96px;height:140px;opacity:.5"></div>`,
      `<div class="deco ring" style="left:70%;top:14%;width:64px;height:64px"></div>`,
      `<div class="deco ring" style="left:8%;top:64%;width:40px;height:40px"></div>`,
      `<div class="deco line" style="left:8%;top:22%;width:76px"></div>`,
      `<div class="deco line" style="left:58%;top:78%;width:110px"></div>`,
      `<div class="deco star" style="left:44%;top:16%">✦</div>`
    ].join('');
  }
  $('wallpaper').innerHTML = html;
  $('lockDeco').innerHTML = html;   // 锁屏用同一套装饰，跟着壁纸风格变
  applyWallImage();                 // ★ 有自定义壁纸图片时覆盖渐变与装饰
}
/* ---------- ★ 批次15：原创 SVG 装饰层 ----------
   小爱心 / 叶片 / 蝴蝶结 / 十字架 / 蕾丝边 / 像素荧光方块，全部代码画出，
   不引图片、不靠 emoji 字体渲染、不联网，任何手机长一样。 */
function themeDecoSvg(t){
  const k=t&&t.deco; if(!k||['none','grid','arch'].includes(k)) return '';
  const c=(t.decoColor||t.accent);
  const H =(x,y,s,o)=>`<path d="M0 5 C-9 -3 -7 -10 0 -4 C7 -10 9 -3 0 5 Z" transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"/>`;
  const D =(x,y,r,o)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
  const LF=(x,y,s,r,o)=>`<path d="M0 0 C9 -8 16 -4 16 -4 C16 6 6 11 0 0 Z" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${c}" opacity="${o}"/>`;
  const CR=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"><rect x="-1.2" y="-7" width="2.4" height="14" rx="1"/><rect x="-5" y="-1.2" width="10" height="2.4" rx="1"/></g>`;
  const BW=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"><path d="M0 0 L-12 -6 L-12 6 Z"/><path d="M0 0 L12 -6 L12 6 Z"/><circle cx="0" cy="0" r="3"/></g>`;
  const WV=(y,o)=>`<path d="M0 ${y} q 24 -9 48 0 t 48 0 t 48 0 t 48 0 t 48 0 t 48 0 t 48 0 t 48 0" fill="none" stroke="${c}" stroke-width="1.4" opacity="${o}"/>`;
  let a=[];
  if(k==='hearts'){
    a=[H(46,132,.9,.30),H(328,96,.62,.26),H(286,268,.52,.22),H(70,392,.75,.24),
       H(330,500,.6,.22),H(52,640,.85,.26),H(250,704,.5,.2),
       D(120,88,3,.3),D(356,210,4,.26),D(196,330,2.6,.3),D(300,420,3.2,.24),
       D(140,520,3,.28),D(340,672,3.6,.24),D(88,730,2.4,.3)];
  }else if(k==='leaves'){
    a=[LF(40,140,.9,-24,.28),LF(320,110,.7,36,.24),LF(270,290,.6,12,.22),
       LF(72,420,.85,-42,.26),LF(334,530,.7,60,.22),LF(52,650,.9,18,.26),LF(240,720,.55,-30,.2),
       D(140,96,3,.3),D(352,220,4,.24),D(200,350,2.6,.28),D(308,430,3.2,.22),
       D(130,540,3,.28),D(340,680,3.4,.24),D(96,748,2.4,.3)];
  }else if(k==='lace'){
    // 蕾丝边：上下两排小半圆 + 小爱心 / 蝴蝶结 / 十字架
    for(let x=12;x<390;x+=26) a.push(`<circle cx="${x}" cy="9" r="7" fill="none" stroke="${c}" stroke-width="1.1" opacity=".32"/>`);
    for(let x=12;x<390;x+=26) a.push(`<circle cx="${x}" cy="771" r="7" fill="none" stroke="${c}" stroke-width="1.1" opacity=".32"/>`);
    a=a.concat([H(58,148,.8,.28),H(322,116,.6,.24),H(292,318,.5,.2),H(64,470,.72,.24),
       H(330,596,.6,.22),H(48,690,.75,.24),
       BW(160,240,.7,.26),BW(268,430,.55,.22),BW(120,590,.6,.24),
       CR(340,250,.7,.26),CR(52,348,.8,.24),CR(306,690,.6,.22),
       D(210,90,2.6,.3),D(120,400,3,.24),D(240,540,2.4,.28),D(348,430,3,.24)]);
  }else if(k==='pixel'){
    for(let x=0;x<=390;x+=26) a.push(`<path d="M${x} 0 V780" stroke="${c}" stroke-width=".6" opacity=".10"/>`);
    for(let y=0;y<=780;y+=26) a.push(`<path d="M0 ${y} H390" stroke="${c}" stroke-width=".6" opacity=".10"/>`);
    const g='#7CFF6B';
    [[52,120],[330,88],[286,300],[70,430],[340,560],[46,690],[220,730],[180,220],[310,470],[120,610]].forEach((q,i)=>
      a.push(`<rect x="${q[0]}" y="${q[1]}" width="${i%3?9:13}" height="${i%3?9:13}" rx="1" fill="${i%4?c:g}" opacity=".5"/>`));
    [[100,180],[260,380],[160,500],[300,650]].forEach(q=>a.push(D(q[0],q[1],2.4,.45)));
  }
  let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 780" preserveAspectRatio="none">${a.join('')}</svg>`;
  // 深色壁纸上把装饰提亮一点，小爱心/蝴蝶结/十字架才看得见
  if(t.dark) svg=svg.replace(/opacity="([\d.]+)"/g,(m,v)=>`opacity="${Math.min(.78,parseFloat(v)*2.1)}"`);
  return `url('data:image/svg+xml,${encodeURIComponent(svg)}')`;
}

// 自定义壁纸：桌面壁纸层 + 锁屏同步换图，装饰隐藏、叠白纱保证文字可读
function curTheme(){ return (typeof THEMES!=='undefined'&&THEMES.find(x=>x.id===state.theme))||null; }
/* 自定义壁纸：桌面壁纸层 + 锁屏同步换图，装饰隐藏、叠白纱保证文字可读
   ★ 优先级：自己传的图 > 主题成品壁纸 > 上面的渐变色卡 */
function applyWallImage(){
  const u = imgUrl('wallpaper');
  const wp=$('wallpaper'), lk=$('lockscreen'), t=curTheme();
  if(u){
    wp.style.backgroundImage = `linear-gradient(rgba(255,255,255,.18),rgba(255,255,255,.18)),url("${u}")`;
    wp.style.backgroundSize = 'cover,cover';
    wp.style.backgroundPosition = 'center,center';
    wp.classList.add('custom'); wp.classList.remove('theme-wall');
    $('lockDeco').classList.add('custom'); $('lockDeco').classList.remove('theme-wall');
    lk.style.backgroundImage = `linear-gradient(rgba(255,255,255,.3),rgba(255,255,255,.3)),url("${u}")`;
    lk.style.backgroundSize = 'cover,cover';
    lk.style.backgroundPosition = 'center,center';
  }else{
    wp.classList.remove('custom'); $('lockDeco').classList.remove('custom');
    if(t){
      wp.classList.add('theme-wall'); $('lockDeco').classList.add('theme-wall');
      if(t.wall){
        wp.style.backgroundImage = `url("${t.wall}")`;
        wp.style.backgroundSize='cover'; wp.style.backgroundPosition='center';
        lk.style.backgroundImage = `url("${t.wall}")`;
        lk.style.backgroundSize='cover'; lk.style.backgroundPosition='center';
      }else if(t.grad){
        // CSS 渐变壁纸：桌面用 --w1/--w2/--w3，锁屏用同一条渐变
        const g=`linear-gradient(160deg,${t.grad[0]},${t.grad[1]||t.grad[0]} 55%,${t.grad[2]||t.grad[1]||t.grad[0]})`;
        wp.style.backgroundImage=''; wp.style.backgroundSize=''; wp.style.backgroundPosition='';
        lk.style.backgroundImage=g; lk.style.backgroundSize='cover'; lk.style.backgroundPosition='center';
      }
    }else{
      wp.classList.remove('theme-wall'); $('lockDeco').classList.remove('theme-wall');
      wp.style.backgroundImage=''; wp.style.backgroundSize=''; wp.style.backgroundPosition='';
      lk.style.backgroundImage=''; lk.style.backgroundSize=''; lk.style.backgroundPosition='';
    }
  }
}
/* ---------- ★ 批次11：一选整套换肤（静态成品壁纸，0 请求） ---------- */
function applyTheme(){
  const t=curTheme(), rt=document.documentElement.style, cl=document.body.classList;
  ['theme-dark','theme-elegant','theme-line','theme-frost','theme-round-icon',
   'theme-deco-grid','theme-deco-arch','theme-mono','theme-icon-glow'].forEach(x=>cl.remove(x));
  ['--bubble-me','--bubble-me-ink','--bubble-role','--bubble-role-ink','--bubble-role-border',
   '--icon-border','--deco-img','--desk-ink'].forEach(k=>rt.removeProperty(k));
  if(t){
    cl.add('theme-elegant');
    if(t.dark) cl.add('theme-dark');
    if(t.cardStyle==='line'||t.cardStyle==='frost') cl.add('theme-'+t.cardStyle);
    if(t.iconR==='50%') cl.add('theme-round-icon');
    if(t.deco==='grid'||t.deco==='arch') cl.add('theme-deco-'+t.deco);
    if(t.mono) cl.add('theme-mono');
    if(t.iconBorder) cl.add('theme-icon-glow');
    rt.setProperty('--accent',t.accent); rt.setProperty('--ink',t.ink); rt.setProperty('--sub',t.sub);
    rt.setProperty('--desk-ink',t.deskInk||t.ink);
    rt.setProperty('--icon-r',t.iconR); rt.setProperty('--dock-r',t.dockR);
    if(t.iconBorder) rt.setProperty('--icon-border',t.iconBorder);
    if(t.bubbleMe){
      rt.setProperty('--bubble-me',t.bubbleMe); rt.setProperty('--bubble-me-ink',t.bubbleMeInk||t.ink);
      rt.setProperty('--bubble-role',t.bubbleRole||'#fff'); rt.setProperty('--bubble-role-ink',t.bubbleRoleInk||t.ink);
      rt.setProperty('--bubble-role-border',t.bubbleRoleBorder||'none');
    }
    const deco=themeDecoSvg(t); if(deco) rt.setProperty('--deco-img',deco);
    if(t.grad){
      rt.setProperty('--w1',t.grad[0]); rt.setProperty('--w2',t.grad[1]||t.grad[0]);
      rt.setProperty('--w3',t.grad[2]||t.grad[1]||t.grad[0]);
    }
  }else{
    rt.removeProperty('--ink'); rt.removeProperty('--sub');
    rt.setProperty('--icon-r','20px'); rt.setProperty('--dock-r','18px');
    applyWall();                        // 恢复原味渐变与 CSS 装饰
  }
  applyWallImage(); applyChatBackground();
  renderThemeCfg();
  renderIcons(); renderDock();          // 图标底色/emoji/描边、dock 圆角跟着风格包走
  applyStyle();                        // ★ v70：dataset 风格框架 + 配色变体（在旧主题之上统一收口）
}
function setTheme(id){
  state.theme=(id&&(typeof THEMES!=='undefined')&&THEMES.some(x=>x.id===id))?id:'';
  save(LS.theme,state.theme);
  if(state.style){ state.style=''; state.variant=''; save(LS.style,''); save(LS.variant,''); } // ★ v70 不叠加
  applyTheme(); renderSwatches();
  setSaveStatus(state.theme?'已换成「'+curTheme().name+'」✦':'已回到原味马卡龙 ✦');
}
function themeThumb(t){
  const base=t.wall?`url('${t.wall}')`
    :`linear-gradient(160deg,${t.grad[0]},${t.grad[2]||t.grad[1]||t.grad[0]})`;
  const deco=themeDecoSvg(t);
  const layers=deco?`${base},${deco}`:base;
  const sizes=deco?'cover,cover':'cover';
  const dots=(t.iconBgs||[t.accent]).slice(0,3).map((c,i)=>
    `<i style="position:absolute;bottom:7px;left:${8+i*9}px;width:6px;height:6px;border-radius:50%;
      background:${c};box-shadow:0 0 0 1px rgba(255,255,255,.9)"></i>`).join('');
  return `<div class="theme-thumb" style="position:relative;background-image:${layers};background-size:${sizes}">${dots}</div>`;
}
function renderThemeCfg(){
  const box=$('themeList'); if(!box||typeof THEMES==='undefined') return;
  const item=(id,name,thumb,on)=>`<div class="theme-item ${on?'on':''}" onclick="setTheme('${id}')">
      ${thumb}<div class="theme-name">${esc(name)}</div></div>`;
  const origin=item('','原味马卡龙',
    `<div class="theme-thumb" style="background:linear-gradient(160deg,#ffe6ee,#fff5ea 55%,#ffdce8)"></div>`,!state.theme);
  const groups=[['ins','ins · 精致'],['sweet','甜软系'],['sub','亚文化系']];
  box.innerHTML=`<div class="theme-group-t">基础</div><div class="theme-list">${origin}</div>`+groups.map(([g,title])=>{
    const list=THEMES.filter(t=>(t.group||'ins')===g);
    return `<div class="theme-group-t">${title}</div><div class="theme-list">`
      +list.map(t=>item(t.id,t.name,themeThumb(t),state.theme===t.id)).join('')+'</div>';
  }).join('');
}

/* ============================================================
   6. 锁屏（普通好看的锁屏，不含角色元素）
   ============================================================ */
function renderLock(){
  // 默认通知内容取「今天的小记」；开了锁屏通知就换成"他来消息了"的卡（本地生成，0 请求）
  const n=state.notice, on=state.opts.lockNotice!==false;
  $('lockNotice').onclick=openNoticeChat;   // ★ v72：每次重绘先恢复默认，别把上次跨年信的 handler 留着
  if(on && n && n.kind==='nyletter'){
    $('lockNotice').classList.add('msg');
    $('lockNoticeIcon').textContent='💌';
    $('lockNoticeFrom').textContent=(letterEventCfg((nyLog().letters.find(x=>x.eid===n.eid)||{}).event||'newyear')).tag;
    $('lockNoticeBody').textContent=n.text||'他给你留了一封信，点开拆开看';
    $('lockNoticeTime').textContent='刚刚 · 点开拆信';
    $('lockNoticeAway').textContent='';
    $('lockCallBtn').style.display='none';
    $('lockNotice').onclick=function(){ unlock(); setTimeout(nyShowSaved,320); this.onclick=null; };
  }
  else if(on && n && n.kind==='missedcall' && (Date.now()-(n.t||0))<86400000){
    $('lockNotice').classList.add('msg');
    $('lockNoticeIcon').textContent=n.video?'📹':'📞';
    $('lockNoticeFrom').textContent=(n.name||'他')+' · 未接来电';
    $('lockNoticeBody').textContent='想了想，还是想听听你的声音。';
    $('lockNoticeTime').textContent='刚刚 · 点开回拨';
    $('lockNoticeAway').textContent='';
    $('lockCallBtn').style.display='';
  }else if(on && n && n.text && (Date.now()-(n.t||0))<7*86400000){
    $('lockNotice').classList.add('msg');
    $('lockNoticeIcon').textContent='💬';
    $('lockNoticeFrom').textContent=n.name||'他';
    $('lockNoticeBody').textContent=n.text;
    $('lockNoticeTime').textContent='刚刚 · 点开去聊天';
    $('lockNoticeAway').textContent=n.away?('你'+n.away):'';
    $('lockCallBtn').style.display='';
  }else{
    $('lockNotice').classList.remove('msg');
    $('lockNoticeIcon').textContent='✦';
    $('lockNoticeFrom').textContent='今日小记';
    let body = (state.diary[dateKey(new Date())]||'').trim();
    $('lockNoticeBody').textContent = body || '今天也要开开心心呀 ☁️';
    const c = clockStrings();
    $('lockNoticeTime').textContent = body ? '今天 · '+c.hm : '刚刚';
    $('lockNoticeAway').textContent='';
    $('lockCallBtn').style.display='none';
  }
  renderDeskClock();
}
function unlock(){
  $('lockscreen').classList.add('unlocked');
  unlocked=true;   // ★ v72 顺手修：同一次会话解锁后在线判定立刻生效，不必刷新
  setTimeout(checkLetter, 8000+Math.random()*12000);  // ★ 跨年窗口内，解锁后 8~20 秒递信（在线才递）
  setTimeout(checkProactive, 2200);   // ★ 解锁后男主可能主动发来消息
  setTimeout(tryRandomCall, 8000+Math.random()*12000);  // ★ v48：解锁后 8~20 秒，在线才响
  setTimeout(()=>checkMomentPosts(false), 3500);  // ★ 也可能发一条朋友圈
  setTimeout(checkDiaryAuto, 5200);               // ★ 开了自动日记才会在夜里写一篇
  setTimeout(traceLinkTick, 4300);                  // ★ 开了痕迹联动才会漏到私聊/朋友圈/回忆
  $('torchView').classList.remove('on');   // 解锁时顺手关掉手电，别把亮屏带进桌面
  try{ sessionStorage.setItem('macaron_unlocked','1'); }catch(e){}
}
function showLock(){
  $('lockscreen').classList.remove('unlocked');
  unlocked=false;
  $('torchView').classList.remove('on');
  if(state.opts.lockNotice!==false) makeNotice();
  renderLock(); goHome();
  try{ sessionStorage.removeItem('macaron_unlocked'); }catch(e){}
}
// ★ 上滑解锁：跟手判定 + 触摸兜底
// 之前只监听 pointerup，手机上垂直一滑常被浏览器判成滚动并触发 pointercancel，
// pointerup 就永远不来，于是"写着能滑却滑不动"。现在：
//   1) 滑动过程中（move）达到 45px 立即解锁，不必等松手；
//   2) pointercancel 也参与判定；
//   3) 老 WebView 没有 PointerEvent 时用 touchstart/touchmove 兜底；
//   4) CSS 上 touch-action:none 阻止浏览器接管手势。
(function(){
  const lk = document.getElementById('lockscreen');
  const TH = 45;
  let y0=null, yLast=null;
  function check(y){
    if(y0===null || lk.classList.contains('unlocked')) return;
    yLast=y;
    if(y0 - y > TH) unlock();          // 起点到当前位置向上超过阈值
  }
  function start(y){ if(!lk.classList.contains('unlocked')){ y0=y; yLast=y; } }
  function end(){
    if(yLast!==null && y0!==null) check(yLast);   // cancel 时用最后位置兜底
    y0=null; yLast=null;
  }
  if('PointerEvent' in window){
    lk.addEventListener('pointerdown', e=>start(e.clientY));
    lk.addEventListener('pointermove', e=>check(e.clientY));
    lk.addEventListener('pointerup',  e=>{ check(e.clientY); end(); });
    lk.addEventListener('pointercancel', e=>{ if(e && e.clientY!=null) check(e.clientY); end(); });
  }
  // 触摸兜底（部分内置浏览器 PointerEvent 不完整）
  lk.addEventListener('touchstart', e=>{ if(e.touches[0]) start(e.touches[0].clientY); }, {passive:true});
  lk.addEventListener('touchmove',  e=>{ if(e.touches[0]) check(e.touches[0].clientY); }, {passive:true});
  lk.addEventListener('touchend', end, {passive:true});
  lk.addEventListener('touchcancel', end, {passive:true});
})();

/* ============================================================
   7. 聊天 App（对话 / 联系人 双视图 / ★ 按角色区分的本地回复）
   ============================================================ */
function curRole(){ return state.roles.find(r=>r.id===state.cur) || state.roles[0]; }
function chatsFor(id){ if(!state.chats[id]) state.chats[id]=[]; return state.chats[id]; }
function saveChats(){ save(LS.chats, state.chats); }
function ensureGreeting(id){
  const r = state.roles.find(x=>x.id===id);
  if(r && r.greeting && chatsFor(id).length===0){
    chatsFor(id).push({who:'role', text:r.greeting, t:Date.now()}); saveChats();
  }
}
function renderChatHead(){
  const r = curRole();
  $('chatAvatar').innerHTML = avatarHTML(r, 32);
  $('chatName').textContent = r.name || '未命名';
  const seen=fmtLastChat(state.lastChat[state.cur]);
  $('worldTag').textContent = (worldOf(r) ? '🌍 '+worldOf(r).name : '🌍 无世界观') + (seen?' · '+seen:'');
}
/* 消息对象：{who, text, t, type}
   type: 不填=文字 | 'image'(photo 内置照片索引 / imgKey 本机图) |
         'redpacket'|'transfer' (amt 金额, note 留言, status: sent|opened)   */
function renderChat(){
  applyChatBackground();   // 背景跟着当前角色走
  renderChatHead();
  const r = curRole();
  $('chatInner').innerHTML = chatsFor(state.cur).map((m,i)=>bubbleHTML(m,i,r)).join('');
  $('chatMsgs').scrollTop = $('chatMsgs').scrollHeight;
  if(!$('chatInner').dataset.qbound){ bindQuoteGestures(); $('chatInner').dataset.qbound='1'; }
  if(pendingReply) showTyping();
}
/* ============================================================
   6b. ★ 批次2：问答模式 / 时段感 / 聊天真实感小件
   ============================================================ */
/* 真提问识别：命中后不再套「一两句闲聊」限制，但仍按人设与说话风格答 */
const ASK_KEYS=['怎么','为什么','为啥','能不能','可不可以','是不是','什么是','怎么办','如何','帮我','建议','推荐',
                '哪个好','该不该','会不会','多少','解释','告诉我','教我','请教','能不能行','?' ,'？','吗','呢'];
function isQuestionScan(t){
  const s=String(t||'').trim();
  if(s.length<4 || s.length>400) return false;
  return ASK_KEYS.some(k=>s.includes(k));
}
function replyLen(){
  const v=state.opts&&state.opts.replyLen;
  return ['short','mid','long'].includes(v)?v:'mid';
}
/* 长度档只改「回复要求」这一句，不动人设/风格/世界观，不改请求次数 */
const LEN_HINT={
  short:{
    chat:'请用简短口语化的中文回复，像聊天消息一样，一两句即可，按人设说话，不要长篇大论，不要解释自己是AI。',
    ask:'★ 她这次是在认真问问题或求助：请按人设把问题真的答清楚，可以比闲聊稍长（控制在几条聊天消息的长度内），别写成百科条目或说明书、别出戏、别解释自己是 AI；她只是闲聊时仍一两句即可。'
  },
  mid:{
    chat:'请用自然的中文口语回复，像对象在发消息，2~4 句；可以连发几条短消息，也可以写成一小段，带一点细节、小动作或情绪，按人设说话，别写成说明书，不要解释自己是 AI。',
    ask:'★ 她这次是在认真问问题或求助：请按人设把问题答清楚，可以分成几小段、举一点例子，别写成百科条目或说明书、别出戏、别解释自己是 AI。'
  },
  long:{
    chat:'请按人设充分展开地回复，可以分段或连发几条，带细节、动作和情绪，像真的在认真跟她聊天；仍然是聊天消息，不是文章或说明书，别出戏、别解释自己是 AI。',
    ask:'★ 她这次是在认真问问题或求助：请按人设把问题讲透，可以分段、举例、把前因后果说清，仍保持聊天口吻而不是百科条目，别出戏、别解释自己是 AI。'
  }
};
function answerHint(userText){
  const L=LEN_HINT[replyLen()];
  return isQuestionScan(userText) ? L.ask : L.chat;
}
function saveReplyLen(){
  state.opts.replyLen=(($('replyLenSel')&&$('replyLenSel').value)||'mid');
  save(LS.opts,state.opts); renderReplyLenHint();
}
function renderReplyLenHint(){
  const el=$('replyLenHint'); if(!el) return;
  const v=replyLen();
  el.textContent = v==='short' ? '当前：简短 · 一两句，输出 token 最少、最省钱。'
    : v==='mid' ? '当前：适中（默认）· 2~4 句或连发 2~3 条，输出 token 略多一点点。'
    : '当前：详细 · 分段展开，输出 token 明显多一些（如实提醒，会多花一点，但花在内容上）。';
}
/* 没接 API 时不编答案，只按风格接住一句 */
const ASK_LOCAL=['这个我慢慢跟你说，别急。','让我想想怎么讲给你听。','你问的这个，我认真记下了。','等我理一理，再好好答你。'];
function askLocalLine(role){
  const v=voiceOf(role), ticks=role.catchphrase?[role.catchphrase]:(v.tails||[]);
  let line=pick(ASK_LOCAL);
  if(ticks.length && Math.random()<0.4) line+=' '+pick(ticks);
  return line;
}
function timeOfDay(){
  const h=new Date().getHours();
  return h<11?'morning':(h<17?'afternoon':(h<22?'evening':'night'));
}
const TIME_WORD={morning:'早晨',afternoon:'午后',evening:'傍晚',night:'夜里'};
const IDLE_BY_TIME={
  morning:['早，醒了吗？今天的第一个念头是你。','早上好。记得吃点东西再去忙。','刚醒，先跟你说一句。'],
  afternoon:['下午了，别一直绷着，歇一会儿。','这会儿在干嘛？忽然有点想你。','午后走神了一下，想到你了。'],
  evening:['晚上啦，今天累不累？','天黑了，早点把自己安顿好。','…也没什么事，就是想跟你说句话。'],
  night:['这么晚了，还醒着？别熬太久。','夜里安静，反倒更想听你说句话。','困了就睡，我在这儿。']
};
function parseHHMM(x){ const m=/^(\d{1,2}):(\d{2})$/.exec(String(x||'')); return m?(+m[1])*60+(+m[2]):-1; }
function inQuietHours(){
  if(state.opts.quietHours===false) return false;
  const a=parseHHMM(state.opts.quietFrom), b=parseHHMM(state.opts.quietTo), d=new Date();
  const now=d.getHours()*60+d.getMinutes();
  if(a<0||b<0) return false;
  return a<=b ? (now>=a && now<b) : (now>=a || now<b);   // 跨零点（如 23:00–07:30）
}
function togetherDays(){
  if(!state.together) return null;
  const d=new Date(state.together+'T00:00:00'); if(isNaN(+d)) return null;
  const n=Math.floor((new Date(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())-d)/86400000);
  return n>=0 ? n+1 : null;
}
function nextAnniv(){
  const today=new Date(), t=new Date(today.getFullYear(),today.getMonth(),today.getDate());
  const list=[];
  (state.userDays||[]).forEach(u=>{
    const m=/^(\d{2})-(\d{2})(?:\s+(.+))?$/.exec(String(u.d||'').trim()); if(!m) return;
    let dt=new Date(today.getFullYear(),+m[1]-1,+m[2]);
    if(dt<t) dt=new Date(today.getFullYear()+1,+m[1]-1,+m[2]);
    list.push({name:(m[3]||u.name||'我们在意的日子'),days:Math.round((dt-t)/86400000)});
  });
  if(state.birthday){
    const [mm,dd]=state.birthday.split('-').map(Number);
    let dt=new Date(today.getFullYear(),mm-1,dd); if(dt<t) dt=new Date(today.getFullYear()+1,mm-1,dd);
    list.push({name:'我的生日',days:Math.round((dt-t)/86400000)});
  }
  list.sort((x,y)=>x.days-y.days);
  return list[0]||null;
}
function markReadOnReply(roleId){
  if(state.opts.chatRead===false) return;
  const arr=chatsFor(roleId); let n=0;
  for(let i=arr.length-1;i>=0 && n<8;i--){ if(arr[i].who==='me' && !arr[i].read){ arr[i].read=true; n++; } }
  if(n) saveChats();
}
function noteRoleMsg(roleId){
  if(state.cur===roleId && activeApp()==='chat' && curChatView()==='chat'){
    state.lastChat[roleId]=Date.now(); save(LS.lastchat,state.lastChat); return;
  }
  state.unread[roleId]=(state.unread[roleId]||0)+1;
  save(LS.unread,state.unread); renderIcons();
}
function clearUnread(roleId){
  if(state.unread[roleId]){ delete state.unread[roleId]; save(LS.unread,state.unread); }
  state.lastChat[roleId]=Date.now(); save(LS.lastchat,state.lastChat);
  renderIcons();
}
function fmtLastChat(ts){
  if(!ts) return '';
  const d=new Date(ts), now=new Date(), diff=now-d;
  if(diff<60000) return '刚刚在线';
  if(diff<3600000) return '上次聊到 '+Math.floor(diff/60000)+' 分钟前';
  if(d.toDateString()===now.toDateString()) return '上次聊到 '+two(d.getHours())+':'+two(d.getMinutes());
  return '上次聊到 '+(d.getMonth()+1)+'/'+d.getDate();
}

/* ============================================================
   6c. ★ 批次4：群聊（聊天 App 内的视图，不占桌面图标）
   ============================================================ */
const MAX_GROUP_MEMBERS=4;
function groupOf(id){ return (state.groups||[]).find(g=>g.id===id)||null; }
function gcFor(gid){ if(!state.groupChats[gid]) state.groupChats[gid]=[]; return state.groupChats[gid]; }
function saveGroups(){ save(LS.groups,state.groups); }
function saveGroupChats(){ save(LS.groupchats,state.groupChats); }
function groupMembers(g){ return (g.members||[]).map(id=>state.roles.find(r=>r.id===id)).filter(Boolean); }
function groupBgKey(gid){ return 'groupbg_'+gid; }
function groupBgUrl(gid){ return state.images[groupBgKey(gid)]||''; }
function clearGroupUnread(gid){
  const k='__g_'+gid;
  if(state.unread[k]){ delete state.unread[k]; save(LS.unread,state.unread); renderIcons(); }
}
function noteGroupMsg(gid){
  if(curChatView()==='groupchat' && state.curGroup===gid && activeApp()==='chat') return;
  const k='__g_'+gid;
  state.unread[k]=(state.unread[k]||0)+1; save(LS.unread,state.unread); renderIcons();
}
function groupNameLine(g){ return groupMembers(g).map(r=>r.name||'他').join('、'); }
function applyGroupBg(){
  const el=$('gcMsgs'); if(!el) return;
  const bg=groupBgUrl(state.curGroup), pt=imgUrl('chatbg');
  const layers=[], sizes=[], positions=[];
  layers.push('linear-gradient(rgba(255,255,255,.68),rgba(255,255,255,.68))'); sizes.push('auto'); positions.push('center');
  if(bg){ layers.push(`url("${bg}")`); sizes.push('cover'); positions.push('center'); }
  else if(pt){ layers.push(`url("${pt}")`); sizes.push('cover'); positions.push('center'); }
  el.style.backgroundImage=layers.join(','); el.style.backgroundSize=sizes.join(',');
  el.style.backgroundPosition=positions.join(',');
}
function groupBubbleHTML(m,i){
  const r=m.who==='me'?null:state.roles.find(x=>x.id===m.who);
  const nm=m.who==='me'?'我':(r?(r.name||'他'):'已移除的角色');
  const body=`<div class="bubble" style="${r&&r.bubble?'background:'+r.bubble+';':''}">${esc(m.text||'')}</div>`;
  if(m.who==='me') return `<div class="gm-row me"><div class="gm-body">${body}</div></div>`;
  return `<div class="gm-row"><div class="avatar-sm">${r?avatarHTML(r,28):'💬'}</div>
    <div class="gm-body"><div class="gm-who">${esc(nm)}</div>${body}</div></div>`;
}
function renderGroupChat(){
  const g=groupOf(state.curGroup); if(!g) return;
  applyGroupBg();
  $('gcName').textContent=g.name||'群聊';
  $('gcCount').textContent='· '+groupMembers(g).length+' 人';
  $('groupInner').innerHTML=gcFor(g.id).map((m,i)=>groupBubbleHTML(m,i)).join('');
  $('gcMsgs').scrollTop=$('gcMsgs').scrollHeight;
  $('gcHint').textContent=state.api.key && state.opts.groupReply!==false
    ? ('你发一句 → '+groupMembers(g).length+' 次请求 · 上下文 '+(state.opts.groupCtxN||20)+' 条')
    : (state.api.key?'群聊回复已关':'没接 API：各按自己风格接一句，不演情敌');
}
function renderGroups(){
  const arr=state.groups||[];
  $('groupList').innerHTML=arr.length ? arr.map(g=>`
    <div class="group-card ${g.id===state.curGroup?'cur':''}" onclick="showGroupChat('${g.id}')">
      <div class="row" style="gap:9px">
        <div class="group-avs">${groupMembers(g).map(r=>`<div class="avatar-sm">${avatarHTML(r,28)}</div>`).join('')}</div>
        <div style="flex:1;min-width:0">
          <div class="gc-name">${esc(g.name||'群聊')}</div>
          <div class="gc-sub">${esc(groupNameLine(g))} · ${gcFor(g.id).length} 条消息</div>
        </div>
        <button class="btn ghost mini" onclick="event.stopPropagation();openGroupForm('${g.id}')">✎</button>
        <button class="btn ghost mini" onclick="event.stopPropagation();delGroup('${g.id}')">✕</button>
        ${(state.unread['__g_'+g.id]||0)>0?`<div class="contact-dot">${state.unread['__g_'+g.id]}</div>`:''}
      </div>
    </div>`).join('') : '<div class="hint">还没有群。点「＋ 拉个群」把几个男主放一起 🍿</div>';
  $('optGroupReply').checked=state.opts.groupReply!==false;
  $('optGroupRival').checked=state.opts.groupRival!==false;
  const sel=$('groupCtxSel');
  if(sel){ sel.innerHTML=[10,20,30,40].map(n=>`<option value="${n}">${n}</option>`).join(''); sel.value=String(state.opts.groupCtxN||20); }
}
function toggleGroupOpt(){
  state.opts.groupReply=$('optGroupReply').checked;
  state.opts.groupRival=$('optGroupRival').checked;
  save(LS.opts,state.opts); renderGroupChat();
}
function saveGroupCtx(){
  state.opts.groupCtxN=parseInt($('groupCtxSel').value,10)||20;
  save(LS.opts,state.opts); renderGroupChat();
}
let groupEdit=null;
function openGroupForm(id){
  // 群会话头部的 ✎ 也会调这里：表单在群列表页里，先切过去再展开
  if(curChatView()==='groupchat') showGroups(false);
  groupEdit=id||null;
  const g=id?groupOf(id):null;
  $('groupFormTitle').textContent=g?'编辑群 · '+g.name:'拉个群';
  $('gfName').value=g?(g.name||''):'修罗场';
  $('gfMembers').innerHTML=state.roles.map(r=>`
    <label class="mem-check"><input type="checkbox" class="gf-m" value="${r.id}"
      ${g&&g.members.includes(r.id)?'checked':''}> ${avatarHTML(r,22)} ${esc(r.name||'未命名')}</label>`).join('')
    || '<div class="hint">还没有角色，去设置里加</div>';
  $('gfWorld').innerHTML='<option value="global">不带世界观 · 只用关于我的设定（推荐）</option>'
    + state.worlds.map(w=>`<option value="${w.id}">${esc(w.name)}</option>`).join('');
  $('gfWorld').value=g?(g.world||'global'):'global';
  $('groupForm').style.display='block';
  $('groupFormStatus').textContent=g?('正在编辑「'+g.name+'」，背景在下面单独设'):'勾好成员、起个名，点「保存群」';
}
function pickGroupBg(input){
  const f=(input.files||[])[0]; input.value=''; if(!f) return;
  if(!/^image\//.test(f.type)){ setTextStatus('groupFormStatus','请选图片文件',true); return; }
  const gid=groupEdit;
  if(!gid){ setTextStatus('groupFormStatus','先点「保存群」建好群，再回来设背景',true); return; }
  const key=groupBgKey(gid);
  imgPut({key,blob:f}).then(()=>{
    if(state.images[key]) URL.revokeObjectURL(state.images[key]);
    state.images[key]=URL.createObjectURL(f);
    setTextStatus('groupFormStatus','背景存好啦，进群就能看到 🖼️'); renderGroupChat();
  }).catch(()=>setTextStatus('groupFormStatus','保存失败（隐私模式或空间不足）',true));
}
function clearGroupBg(){
  const gid=groupEdit||state.curGroup, key=groupBgKey(gid);
  if(state.images[key]){ URL.revokeObjectURL(state.images[key]); delete state.images[key]; }
  imgDel(key).catch(()=>{});
  setTextStatus('groupFormStatus','已清除，退回全局聊天背景/纯渐变'); renderGroupChat();
}
function saveGroupForm(){
  const name=($('gfName').value||'').trim().slice(0,20);
  const members=[...document.querySelectorAll('.gf-m:checked')].map(x=>x.value);
  if(!name){ setTextStatus('groupFormStatus','先起个群名',true); return; }
  if(members.length<2){ setTextStatus('groupFormStatus','至少拉 2 个人进来',true); return; }
  if(members.length>MAX_GROUP_MEMBERS){ setTextStatus('groupFormStatus','最多 '+MAX_GROUP_MEMBERS+' 人（每人一次请求，多了太费）',true); return; }
  const world=$('gfWorld').value||'global';
  if(groupEdit){ const g=groupOf(groupEdit); if(g) Object.assign(g,{name,members,world}); }
  else{
    const id='g_'+Date.now();
    state.groups.push({id,name,members,world});
    state.curGroup=id; save(LS.curgroup,state.curGroup);
  }
  saveGroups(); groupEdit=null;
  $('groupForm').style.display='none';
  showGroups(false);
}
function delGroup(id){
  const g=groupOf(id); if(!g) return;
  if(!confirm('删除群「'+g.name+'」？群消息和专属背景都会清掉。')) return;
  const key=groupBgKey(id);
  if(state.images[key]){ URL.revokeObjectURL(state.images[key]); delete state.images[key]; }
  imgDel(key).catch(()=>{});
  delete state.groupChats[id]; saveGroupChats();
  state.groups=state.groups.filter(x=>x.id!==id); saveGroups();
  clearGroupUnread(id);
  if(state.curGroup===id){ state.curGroup=(state.groups[0]||{}).id||''; save(LS.curgroup,state.curGroup); }
  showGroups(false);
}
/* ★ 群聊历史：只取最近 N 条，标说话人名字 */
function groupHistory(gid, upto){
  const arr=gcFor(gid).slice(0,upto).slice(-(state.opts.groupCtxN||20));
  return arr.map(m=>{
    const r=m.who==='me'?null:state.roles.find(x=>x.id===m.who);
    return (m.who==='me'?'她':(r?(r.name||'他'):'某人'))+'：'+String(m.text||'').slice(0,160);
  }).join('\n');
}
function groupExtra(g, role){
  const others=groupMembers(g).filter(r=>r.id!==role.id).map(r=>r.name||'他');
  let x='。现在是群聊，不是私聊。群里除了你还有：'+others.join('、');
  x+= state.opts.groupRival!==false
    ? '。你们都喜欢她、彼此心照不宣地较劲，可以自然地接别人刚说的话、抢着回或酸一句，但只以你自己的身份说，别替别人发言、别写剧本格式、别解释设定。'
    : '。你们在同一个群里聊天，各说各的，别替别人发言。';
  if(state.myName) x+='。她叫「'+state.myName+'」，可以自然这样称呼她。';
  const w=(state.worlds||[]).find(w=>w.id===g.world);
  x+= w ? ('。群聊统一世界观：'+String(w.content||'').slice(0,300)) : '。群聊不套任何角色的专属世界观，只用上面关于她的设定。';
  x+='。请只说你自己那一两句口语化中文，不要列出群里所有人的台词。';
  return x;
}
/* ★ 一个成员的一次回复：接 API 真按人设演，没接就按自己风格接一句（不假装互动） */
async function groupReplyFor(g, role, text, hist){
  const w=(state.worlds||[]).find(w=>w.id===g.world);
  if(state.api.key){
    const raw=await apiReply(text, role, role.id, null, null, [], {
      preHistory:'群里最近的消息：\n'+hist,
      worldContext:w?String(w.content||'').slice(0,400):'',
      skipAddress:true, extra:groupExtra(g,role), noActions:true, kind:'group'
    });
    if(raw) return parseApiActions(raw).text || raw;
  }
  return groupLocalLine(g, role, text);
}
function groupLocalLine(g, role, text){
  const recent=gcFor(g.id).slice(-4).map(m=>String(m.text||'')).join(' ');
  let line=localReply(text, role), n=0;
  while(recent && recent.includes(line) && n++<5) line=localReply(text, role);
  return line;
}
function groupPush(gid, who, text){
  noteGroupMsg(gid);
  gcFor(gid).push({who,text: String(text||'').slice(0,600), t:Date.now()});
  saveGroupChats();
  if(state.curGroup===gid && curChatView()==='groupchat' && activeApp()==='chat') renderGroupChat();
}
let groupBusy=false;
async function groupSend(){
  const inp=$('groupInput'), text=inp.value.trim(); if(!text || groupBusy) return;
  inp.value='';
  const g=groupOf(state.curGroup); if(!g) return;
  groupPush(g.id,'me',text);
  if(state.opts.groupReply===false){ $('gcHint').textContent='群聊回复已关，只记下你这句'; return; }
  groupBusy=true;
  const members=groupMembers(g);
  $('gcHint').textContent='他们正在陆续回…';
  try{
    for(const r of members){
      const hist=groupHistory(g.id, gcFor(g.id).length);
      const line=await groupReplyFor(g,r,text,hist);
      groupPush(g.id,r.id,line);
      await new Promise(ok=>setTimeout(ok,420+Math.random()*520));
    }
  } finally { groupBusy=false; renderGroupChat(); }
}
/* ★「🍿 让他们聊会儿」：点一下才发生，一轮封顶，每人最多一句，每天 3 次 */
async function groupChitchat(){
  if(groupBusy) return;
  const g=groupOf(state.curGroup); if(!g) return;
  const today=dateKey(new Date());
  if(!state.groupChit || state.groupChit.date!==today) state.groupChit={date:today,n:0};
  if(state.groupChit.n>=3){ $('gcHint').textContent='今天已经让他们聊过 3 轮啦，明天再来 🍿'; return; }
  const arr=gcFor(g.id); if(!arr.length){ $('gcHint').textContent='先发一句，他们才有得接'; return; }
  const last=arr[arr.length-1];
  const lastId=last.who==='me'?null:last.who;
  const speakers=groupMembers(g).filter(r=>r.id!==lastId).slice(0,3);
  if(!speakers.length){ $('gcHint').textContent='还没人能接话'; return; }
  state.groupChit.n++; save(LS.groupchit,state.groupChit);
  groupBusy=true; $('gcHint').textContent='让他们接一轮…（今天第 '+state.groupChit.n+'/3 轮）';
  try{
    for(const r of speakers){
      const hist=groupHistory(g.id, gcFor(g.id).length);
      const line=await groupReplyFor(g, r, '（接群里刚才的话，自然说一句，别复述）', hist);
      groupPush(g.id,r.id,line);
      await new Promise(ok=>setTimeout(ok,420+Math.random()*520));
    }
  } finally { groupBusy=false; renderGroupChat(); }
}
function exportGroupTxt(){
  const g=groupOf(state.curGroup); if(!g) return;
  const lines=['群聊「'+(g.name||'群聊')+'」 · '+groupNameLine(g),'导出时间：'+dateKey(new Date()),'———————————————',''];
  gcFor(g.id).forEach(m=>{
    const r=m.who==='me'?null:state.roles.find(x=>x.id===m.who);
    const t=new Date(m.t||Date.now());
    lines.push((m.who==='me'?'我':(r?(r.name||'他'):'某人'))+' '+two(t.getHours())+':'+two(t.getMinutes())+'：'+(m.text||''));
  });
  downloadText(lines.join('\n'),'群聊_'+(g.name||'群聊')+'_'+dateKey(new Date())+'.txt');
  $('gcHint').textContent='已导出本群 TXT';
}

/* ============================================================
   7a. ★ 引用消息：长按 / 右键气泡 → 菜单 → 引用条 → 带引用发出
   引用记的是被引用消息的时间戳 qt（不是索引），切角色/新增消息后仍能找回去。
   ============================================================ */
let quoteState=null, menuIdx=-1, pressTimer=null;
function quoteHTML(m){
  if(!m.q) return '';
  const who = m.q.who==='me' ? '我' : (m.q.name||'他');
  return `<div class="bubble-quote" onclick="event.stopPropagation();jumpToQuote(${m.q.t||0})"><b>${esc(who)}：</b>${esc((m.q.d||'').slice(0,60))}</div>`;
}
function jumpToQuote(t){
  const arr=chatsFor(state.cur), idx=arr.findIndex(m=>m.t===t);
  if(idx<0){ alert('被引用的那条消息已经不在了'); return; }
  const el=$('chatInner').querySelector('[data-mi="'+idx+'"]');
  if(!el) return;
  el.scrollIntoView({block:'center',behavior:'smooth'});
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  setTimeout(()=>el.classList.remove('flash'),1200);
}
function openMsgMenu(idx, x, y){
  menuIdx=idx;
  const m=chatsFor(state.cur)[idx];
  const rb=$('menuRevokeBtn');
  if(rb) rb.style.display = (m && m.who==='me' && !m.revoked && Date.now()-(m.t||0)<120000) ? 'block' : 'none';
  const box=$('msgMenu'), host=$('app-chat').getBoundingClientRect();
  box.style.left=Math.max(8,Math.min(x-host.left,host.width-120))+'px';
  box.style.top =Math.max(8,Math.min(y-host.top,host.height-60))+'px';
  box.classList.add('on');
}
function closeMsgMenu(){ $('msgMenu').classList.remove('on'); menuIdx=-1; }
function menuQuote(){
  const idx=menuIdx; closeMsgMenu();
  const arr=chatsFor(state.cur), m=arr[idx]; if(!m) return;
  quoteState={who:m.who, t:m.t||0, d:String(msgDigestBody(m)||'').slice(0,60),
              name:m.who==='me'?'我':(curRole().name||'他')};
  $('quoteBarTxt').textContent=(m.who==='me'?'我':(curRole().name||'他'))+'：'+quoteState.d;
  $('quoteBar').classList.add('on');
  $('chatInput').focus();
}
function menuMemory(){
  const idx=menuIdx; closeMsgMenu();
  const m=chatsFor(state.cur)[idx]; if(!m) return;
  const d=String(msgDigestBody(m)||'').slice(0,120);
  if(!d || d==='[已撤回的消息]') return;
  openApp('us'); $('memText').value=d; $('memText').focus();
  $('memStatus').textContent='已从聊天里带过来一句话，改改再点「保存这张卡」';
}
function menuRevoke(){
  const idx=menuIdx; closeMsgMenu();
  const m=chatsFor(state.cur)[idx];
  if(!m || m.who!=='me' || m.revoked || Date.now()-(m.t||0)>=120000) return;
  m.revoked=true; m.text=''; saveChats(); renderChat();
}
function clearQuote(){ quoteState=null; $('quoteBar').classList.remove('on'); }
function takeQuote(){ const q=quoteState; clearQuote(); return q; }
function bindQuoteGestures(){
  const box=$('chatInner');
  const rowOf=e=>e.target.closest && e.target.closest('.msg-row[data-mi]');
  box.addEventListener('contextmenu',e=>{
    const row=rowOf(e); if(!row) return;
    e.preventDefault(); openMsgMenu(+row.dataset.mi, e.clientX, e.clientY);
  });
  box.addEventListener('touchstart',e=>{
    const row=rowOf(e); if(!row) return;
    const t=e.touches[0];
    clearTimeout(pressTimer);
    pressTimer=setTimeout(()=>openMsgMenu(+row.dataset.mi, t.clientX, t.clientY), 520);
  },{passive:true});
  ['touchend','touchmove','touchcancel'].forEach(ev=>box.addEventListener(ev,()=>clearTimeout(pressTimer),{passive:true}));
  $('chatMsgs').addEventListener('scroll',()=>{ clearTimeout(pressTimer); closeMsgMenu(); },{passive:true});
}

/* ★ 聊天内搜索：纯前端高亮 + 上/下跳转，不花 token */
let searchHits=[], searchAt=0;
function toggleChatSearch(){
  const bar=$('chatSearchBar'), on=bar.classList.toggle('on');
  if(on){ $('chatSearchInput').focus(); runChatSearch(); }
  else { searchHits=[]; $('chatSearchCount').textContent=''; document.querySelectorAll('.search-hit').forEach(e=>e.classList.remove('search-hit')); }
}
function runChatSearch(){
  const q=($('chatSearchInput').value||'').trim().toLowerCase();
  document.querySelectorAll('.search-hit').forEach(e=>e.classList.remove('search-hit'));
  searchHits=[]; searchAt=0;
  if(!q){ $('chatSearchCount').textContent=''; return; }
  chatsFor(state.cur).forEach((m,i)=>{
    const d=String(msgDigestBody(m)||'').toLowerCase();
    if(!m.revoked && d.includes(q)) searchHits.push(i);
  });
  $('chatSearchCount').textContent = searchHits.length ? ('1/'+searchHits.length) : '无结果';
  if(searchHits.length) jumpSearch(0,true);
}
function jumpSearch(d,init){
  if(!searchHits.length) return;
  searchAt = init && d===0 ? 0 : (searchAt+d+searchHits.length)%searchHits.length;
  const i=searchHits[searchAt], el=$('chatInner').querySelector('[data-mi="'+i+'"]');
  document.querySelectorAll('.search-hit').forEach(e=>e.classList.remove('search-hit'));
  if(el){ el.classList.add('search-hit'); el.scrollIntoView({block:'center',behavior:'smooth'}); }
  $('chatSearchCount').textContent=(searchAt+1)+'/'+searchHits.length;
}
function exportChatTxt(){
  const r=curRole(), arr=chatsFor(state.cur), d=new Date();
  const lines=['与 '+(r.name||'他')+' 的聊天记录','导出时间：'+d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate())+' '+two(d.getHours())+':'+two(d.getMinutes()),'———————————————',''];
  arr.forEach(m=>{
    const t=new Date(m.t||Date.now());
    const head=(m.who==='me'?'我':(r.name||'他'))+'  '+two(t.getHours())+':'+two(t.getMinutes());
    lines.push(head+'：'+(m.revoked?'[已撤回的一条消息]':msgDigest(m)));
  });
  downloadText(lines.join('\n'),'聊天记录_'+(r.name||'他')+'_'+dateKey(d)+'.txt');
  setSaveStatus('已导出当前聊天 TXT');
}

/* ============================================================
   7b. ★ 连发合并回复：像真人一样等你打完，再回一组消息
   世界书 / 人设只进 system 提示词，控制不了"发几条回几条"——这是前端时序，
    必须代码实现。QUIET_MS 内没有新消息就回一组；MAX_WAIT 兜底防止一直打不停。
   ============================================================ */
const QUIET_MS=2800, MAX_WAIT=9000;
let pendingReply=null;
function showTyping(){
  if($('typingRow')) return null;
  if(activeApp()!=='chat' || curChatView()!=='chat') return null;
  if(!$('chatInner')) return null;
  const el=document.createElement('div');
  el.className='msg-row role'; el.id='typingRow';
  el.innerHTML=`<div class="avatar-sm">${avatarHTML(curRole(),28)}</div>
    <div class="bubble" style="background:${curRole().bubble||'#ffffff'}"><span class="typing"><i></i><i></i><i></i></span></div>`;
  $('chatInner').appendChild(el); $('chatMsgs').scrollTop=$('chatMsgs').scrollHeight;
  return el;
}
function removeTyping(){ const t=$('typingRow'); if(t) t.remove(); }
function queueTextReply(userText, msgObj){
  if(state.opts.mergeBurst===false){
    askRole(userText,null,null,null,msgObj?[msgObj]:[], msgObj?msgDigest(msgObj):userText); return;
  }
  const rid=state.cur;
  if(pendingReply && pendingReply.rid!==rid) flushPending(true);
  if(!pendingReply){
    pendingReply={rid, parts:[], digests:[], msgs:[], timer:null, hard:null, firstAt:Date.now()};
    pendingReply.hard=setTimeout(()=>flushPending(),MAX_WAIT);
  }
  pendingReply.parts.push(userText);
  // digests 用消息对象生成：引用前缀、图片/礼物摘要都能一起带给模型，且不重复排进历史
  pendingReply.digests.push(msgObj?msgDigest(msgObj):userText);
  if(msgObj) pendingReply.msgs.push(msgObj);
  showTyping();
  clearTimeout(pendingReply.timer);
  pendingReply.timer=setTimeout(()=>flushPending(),QUIET_MS);
}
/* ★ 消息组：一次回复拆成几条气泡，像对象连发；仍是同 1 次请求 */
const MSG_SEP=/\s*\|\|\|\s*/;
function splitReply(text){
  const raw=String(text||'').trim(); if(!raw) return [];
  let parts=raw.split(MSG_SEP).map(x=>x.trim()).filter(Boolean);
  if(parts.length===1 && /\n\s*\n/.test(parts[0])){
    const p=parts[0].split(/\n\s*\n+/).map(x=>x.trim()).filter(Boolean);
    if(p.length>1 && p.length<=4) parts=p;
  }
  parts=parts.slice(0,5).map(x=>x.slice(0,600));
  return parts.length?parts:[raw.slice(0,600)];
}
async function deliverRoleReply(roleId, text, herQ){
  const parts = state.opts.msgGroup===false ? [String(text||'').slice(0,600)] : splitReply(text);
  for(let i=0;i<parts.length;i++){
    if(i){ showTyping(); await new Promise(ok=>setTimeout(ok, 420+Math.random()*520)); removeTyping(); }
    const one={who:'role', text:parts[i]}; if(i===0&&herQ) one.q=herQ;
    pushSpecial(roleId,one);
  }
  await ttsForReply(roleId, parts);
  ctxCallScan(parts.join(' '),'role');   // ★ v48：他刚回的话里出现「我打给你」也顺势来
  return parts.length;
}
async function flushPending(){
  if(!pendingReply) return;
  const p=pendingReply; pendingReply=null;
  clearTimeout(p.timer); clearTimeout(p.hard);
  removeTyping();
  const role=state.roles.find(x=>x.id===p.rid)||curRole();
  const combined=p.parts.join('\n');
  const herQ=decideHerQuote(p.rid, combined);
  let reply=null, fromApi=false;
  if(state.api.key) reply=await apiReply(combined, role, p.rid, null, null, p.msgs, {digestText:p.digests.join('\n'), burst:p.parts.length, herQuote:herQ});
  if(reply) fromApi=true; else reply=localReply(combined, role);
  const parsed=fromApi?parseApiActions(reply):{text:reply,actions:[]};
  let clean=parsed.text||reply;
  if(herQ && !fromApi) clean = localQuoteReply(role, herQ, clean);
  markReadOnReply(p.rid);
  await deliverRoleReply(p.rid, clean, herQ);
  autoRoleActions(p.rid, combined, fromApi, parsed.actions);
  if(fromApi) maybeDistill(p.rid);
}

function bubbleHTML(m,i,r){
  if(m.revoked) return `<div class="sys-line">${m.who==='me'?'你':(r.name||'他')}撤回了一条消息</div>`;
  const body = m.type==='image' ? imageBubbleHTML(m,i)
             : m.type==='gift'  ? giftBubbleHTML(m,i)
             : m.type==='sticker' ? `<div class="bubble sticker" onclick="viewSticker('${m.stk||''}')">${stickerFaceHTML(m.stk||'','sticker-face')}</div>`
             : m.type==='voice' ? `<div class="bubble voice" onclick="playVoice('${m.voiceKey}')"><span class="vwave">🎤</span><span class="vdur">${m.dur||1}″ 语音${m.asrText?`<br><span style="font-size:10px">「${esc(m.asrText.slice(0,40))}」</span>`:''}</span></div>`
             : m.type==='share' ? shareBubbleHTML(m)
             : m.type==='call' ? `<div class="bubble callmsg" onclick="openCallLog('${esc(m.callId||'')}')"><div class="cm-t">${m.video?'📹 视频通话':'📞 语音通话'}</div><div class="cm-s">${fmtDur(m.dur||0)} · 点开看字幕</div></div>`
             : m.type==='nyletter' ? `<div class="bubble nyletter" onclick="nyShowEvent('${esc(m.nyEid||'')}')"><div class="nyl-t">${letterEventCfg(m.nyEvent||'newyear').tag} · ${esc(m.nyRid?((state.roles.find(q=>q.id===m.nyRid)||{}).name||'他')+' 留了一封信':(r.name||'他')+' 留了一封信')}</div><div class="nyl-s">${esc(m.text||'')}…</div><div class="nyl-go">点开拆信 ›</div></div>`
             : m.type==='callask' ? (m.done
                 ? '<div class="sys-line">他打来的那通'+(m.later?'稍后再说':'已接听')+'</div>'
                 : `<div class="bubble callmsg" style="min-width:170px"><div class="cm-t">${m.callVideo?'📹 他想视频':'📞 他想打给你'}</div><div class="cm-s">刚聊到这儿，顺势拨一个</div><div class="row" style="margin-top:7px;gap:6px"><button class="btn mini" onclick="callAskAnswer(${i})">接听</button><button class="btn ghost mini" onclick="callAskDismiss(${i})">稍后</button></div></div>`)
             : (m.type==='redpacket'||m.type==='transfer') ? moneyBubbleHTML(m,i)
             : `<div class="bubble">${quoteHTML(m)}${esc(m.text||'')}</div>`;
  const cls = (m.type==='redpacket'||m.type==='transfer') ? ' money-row'
            : (m.type==='gift' ? ' gift-row' : '');
  if(m.who==='me') return `<div class="msg-row me${cls}" data-mi="${i}">${state.opts.chatRead!==false && m.read?'<span class="read-mark">已读</span>':''}${body}</div>`;
  return `<div class="msg-row role${cls}" data-mi="${i}">
    <div class="avatar-sm">${avatarHTML(r,28)}</div>${body}</div>`;
}
function imageBubbleHTML(m,i){
  if(m.imgKey && state.images[m.imgKey]){
    return `<div class="bubble img" onclick="viewChatImage('${m.imgKey}',${i})">
      <div class="chat-img" style="background-image:url('${state.images[m.imgKey]}')"></div></div>`;
  }
  if(m.imgKey) return `<div class="bubble img"><div class="chat-img gone">这张本机图已删掉</div></div>`;
  const p = PHOTOS[m.photo] || PHOTOS[0];
  return `<div class="bubble img" onclick="viewChatImage(null,${i})">
    <div class="chat-img" style="background:${p.g}">${p.emoji}</div></div>`;
}
function giftBubbleHTML(m,i){
  const pic = m.imgKey && state.images[m.imgKey]
    ? `<div class="gift-pic" style="background-image:url('${state.images[m.imgKey]}')"></div>`
    : `<div class="gift-e">${esc(m.giftEmoji||'🎁')}</div>`;
  return `<div class="bubble gift" onclick="viewChatImage('${m.imgKey||''}',${i})">
    ${pic}<div class="gift-n">🎀 ${esc(m.giftName||'一份礼物')}</div>
    <div class="gift-s">${m.who==='me'?'送给你':'送给你 · 收好啦'}</div></div>`;
}
function fmtMoney(n){ return (n||0).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function moneyBubbleHTML(m,i){
  const rp = m.type==='redpacket';
  const stateTxt = m.status==='opened' ? '已领取' : (m.who==='me' ? '等待对方领取' : '点击领取');
  return `<div class="bubble money ${rp?'':'transfer'} ${m.status==='opened'?'opened':''}" onclick="tapMoney(${i})">
    <div class="money-main"><div class="e">${rp?'🧧':'💸'}</div>
      <div class="tx"><b>¥${fmtMoney(+m.amt||0)}</b>${esc(m.note||(rp?'恭喜发财，大吉大利':'转账给你'))}</div></div>
    <div class="money-state">${rp?'红包':'转账'} · ${stateTxt}</div>
  </div>`;
}
function toggleRolePicker(){
  const p = $('rolePicker'); p.classList.toggle('on');
  if(p.classList.contains('on')) renderRolePickerList();
}
function renderRolePickerList(){
  $('rolePicker').innerHTML = sortedRoles().map(r=>`
    <div class="rp-item ${r.id===state.cur?'cur':''}" onclick="switchRole('${r.id}')">
      <div class="avatar-sm" style="width:24px;height:24px">${avatarHTML(r,24)}</div>${esc(r.name)}${worldBadge(r)}${r.pin?'<span class="pin-tag">📌</span>':''}
    </div>`).join('');
}
function switchRole(id){
  if(pendingReply) flushPending(true);
  clearQuote(); closeMsgMenu();
  state.cur = id; save(LS.cur,id);
  ensureGreeting(id);
  $('rolePicker').classList.remove('on');
  showChatView(); clearUnread(state.cur); renderChat(); applyChatBackground(); updateImageCard();
  if($('ctxStatus')) renderCtxStatus();
}
/* ---------- ★ 聊天 App 子视图：统一入口，保证任意时刻只亮一个 ----------
   以前每个 showXxx 各写一遍「把别人 off」，showGroups 漏了 contactsView，
   于是从「联系人」点「👥 群聊」时两个视图在 flex 列里上下叠成一屏。
   现在所有切换都走 setChatView：先全关，再移除目标的 off。 */
const CHAT_VIEW_IDS=['chatView','chatListView','contactsView','discoverView','momentsView','groupsView','groupChatView','meView'];
const CHAT_VIEW_NAMES={chatView:'chat',chatListView:'chatlist',contactsView:'contacts',
  discoverView:'discover',momentsView:'moments',groupsView:'groups',groupChatView:'groupchat',meView:'me'};
function curChatView(){
  const on=CHAT_VIEW_IDS.find(v=>{const e=$(v);return e&&!e.classList.contains('off');});
  return on?(CHAT_VIEW_NAMES[on]||'chat'):'chat';
}
function setChatView(id,record){
  if(CHAT_VIEW_IDS.indexOf(id)<0) id='chatView';
  const from=curChatView(), to=CHAT_VIEW_NAMES[id];
  if(record!==false && from!==to && to!=='chat') state.chatStack.push(from);
  CHAT_VIEW_IDS.forEach(v=>{const e=$(v); if(e) e.classList.toggle('off',v!==id);});
  // ★ 真微信：进具体对话/群会话后，底部四栏消失，输入栏直接落到底
  $('app-chat').classList.toggle('in-conv', to==='chat'||to==='groupchat');
  syncWxTab(to);                       // 任何路径进二级页，底部四栏都跟着高亮，不会乱
  return from;
}
/* ★ 批次24：「我」资料卡的默认头像成品图（原创柔粉渐变 + 五瓣小花，内联 3KB，0 请求） */
const ME_DEFAULT_AVATAR = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwQDAwQEBAQFBQQFBwsHBwYGBw4KCggLEA4RERAOEA8SFBoWEhMYEw8QFh8XGBsbHR0dERYgIh8cIhocHRz/2wBDAQUFBQcGBw0HBw0cEhASHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBz/wAARCADAAMADASIAAhEBAxEB/8QAHAAAAgMBAQEBAAAAAAAAAAAAAAEDBAUCBgcI/8QAPRAAAQQBAQUDBwoGAwEAAAAAAQACAxEEMQUSIUFhExRRIjJTcZKx0SMzQlJzgZGyweEkY3J0ofAVJTQ1/8QAGgEBAQADAQEAAAAAAAAAAAAAAAECAwQFBv/EACQRAQEAAgEEAgIDAQAAAAAAAAABAhEDBBIhMQVBEyJCUXGR/9oADAMBAAIRAxEAPwD91IXFotYOzTolckpErklDTlyhfzUhKheUNIJNSqkitPKqylE0rSetV3KeRVnImnJKGlc2mCiaWGFW4zoqTFajKqL8RVuNUYirkZRNLbOSnaVWYdFO0oiYLoLhpXYKDpCVotA0JWi0FJC5vqi+qjo0ZXJQT1VjGxTMd99iMf5RLZjN1BFjSTnyAKHM6K9Fs+FnF/lu66fgrWgoCgOSFlI58uS1yyNkd7jGtvXdFWu7SQq1naLSQgdotJOkBaLRSSB2i0kIHaRp2oBHVCEHDoWO0FHooXRuZx1HirKLTTKWxUtFqWWKvKbpzChUbJZTtFpIUVRQlaLUdGksEPbyhug1J6LW4AAAUBoFXwo9yHe5v4/crCyjl5ct5f4EIQq1hCE0QJWglcF1IOt5LeULpKXBmRVneT3lUEykbKgsWmomutdgohoRadIEhCEUBVpmdm6xoVZXErN+MjmOIRcbqqu8jeUdotYt2lO0WlaLUdOm61u4xjbvdAFpplJZvPCEIJpECRK5LlE6SkV259KvJLXNRyTUqUs/VBNJkdVXdkLmQsxscZOSSA4+RENZPgOv7LPft7JBrHbHjt8GNBJHKydVNujh6Xk5ZvH00hkdVPHkdVit2/mX8qY5m/VkYKB8eFLQxnxZ8b5MYFkrOLoCbNeIPP8A3okq8vScnFN301Y5r5qy19rFin04q7FNfNVzNEFdAqsyS1KHIjsoQChFCY1STGqIyXnce5t3umkt9RTvqeX+o+9cb6xdMcWi0kKOrT0ZSTKSzeYNOKjc6l24qtK+kHMktKpLPXNczy0qzmgQnInduQA1f0nHwaEZSW3UcyT3zXOK1uRkta81GLc8nQNGt+CrP2zHGax8OKubpvLLvA1yTj29QkbJhY5Y9pYRGNwkHrxU2650XLremdmZT8yd0ruAPBreTW8gFAtCbZ7JYH5OE90kDPPY/wCcZ1IGo6/ArPWL2OO42ax+gu4ZpMeVssTi2RpsELhaEOz2RQMyc17o4H+Yxnzj+oB0HX4hFzyxxn7fbQyXNBimjAEc7A8AcQ08xfQpxT1zVU7cDI44ocKBsLAabJbyCTZ4oZtmKQ1kYcQGgdB5Bb4muay28fLouXzZGvFPauRy2slrQYRkQO34Cav6TT4OHirMEtquOyy6rVa61IqsT7VlpRDTGqSY1RHmsqSsmb+t3vUfa9VBmy1mZA8JHe9Q9ssXVJ4aN9UX1XKFHW9OUkykVm8pw8qlO6gVceqGRoiqbI+85LIroOPH1LD2hnOzZrsiFnkxs+q34rcZ83nf27/cvMLGvT+Owl3nQhCFHqp8TLlwp2zQupw1HIjwKs52ARktGLHI+OWMTMYAXOa0+P3rnZmzznSPLnbsEQt7hr0A6lehExZG2KICKJnBrWfFauXmx4/bi5+aYZ/p7+2DhbOccgnLhlZDGx0rgQWlwbyH4hVcvLlzZ3TTOtx0HIDwC9Q3JkAcHHfa4UWv4ghYe1NmjFDciH/zyGt0nix3h1U4ufHk8T2nDz9+f7+/pmIQhbnct7PznYU12TC/yZGfWb8VuPj7tkviuw08PUvML07/AJvB/t2e5WPK+Rwk1nF+B1gK6wrPx9FfYsnmJExqkExqiPB7QkrPyh/Nd7yq/a9VxtN9bSzPtn/mKrdosXbJ4eotFpIUdO3qSkmUlm8lw4KlO3gVfcFVlaisyN7YchpeLjNteDoQdb8V57MxX4c7oncQOLXcnN5EL0WSzVVpJI8iAY2UDujzJR50fxHT9lLNuvpOo/Dl59V59C1ZNg5IeWwmOatQ11OaDpvA6WuP+DymcZzFjs5PlkABPhwtY6evOo4r/KL+xwBsqRwADnTUT4gNHBWVRw87B2eXY7N+WOWt/IoivCm+A+PRaL4nMAcaLHcQ4GwR615/WceXd3fTz+WWZ22e/ThOaAZOzsmMvjZRaQ6U01pvW+Xguo4nymmNJWTtfPjljbiQ05jHbzpB9J2nDp7/AH49Jhbn3fUTjwuecmKCTY2S1hfF2eRGNXQO3qPhWqz11HI+J4fG9zHjRzTRC142wbaaA4tgzm8XFreEo5mh9Ln193pPQueXH5z8z+2bh4r8ydsTeAPFzuTW8yV6GR7ZshxYKjFNYBoANK8FXjkjx4DjYoO6fPlPnSfAdP3VnGZospHk9X1H5svHqLsDeAV1oVeJqtNCrkNMapJjVEfMdquramb9s/8AMVU3yrO1f/qZ327/AMxVTisXoYzxHskIQs9Nm3qSkmUlHlhQyDgplG8IrNyW6qnjQCbMhYares2LuuNf4WhkN4FVMVwjzonG6uuHXh+qDzmVkHKyZZnXcjiaJuhyChXc0RgmkicQXRuLTWlgrhYPpsdamvQVrG2ll4gqGd7WgUGniB9x4KqhDLGZTWU22svOycvZEUzpntc2V0Lw00JARfGunBYq0pfkthwMdrPM6RtcgBum/vWalauDGSWSeN0KbFyDi5MUzbuNwNA1Y5hQruGIzzRxNIDpHBovSyUbctau/T0OTAIcyZgqt6xQqr41/lXMZuigynCTOlcLq649OH6K3jt4BZvmVyMcFMo2BSIBMapJjVEfMtqt/wC0zftn/mKp7q09psvaWZ9s/wDMVU3E078fUeoQhC26Xb1JSSY8SMY8XTgCLTWpwBckWukIK0+OdwkG/ELJyI1uyOtpA5rPmitEjJzsE7RYcmI3ltHykf1wOY61y/04K9M+ItcHNsEGwQiR0eQf4rFjlOpePJcT1IUsej0/W3jx7c5uPMq9s7ZxzC6SR3Z4sfnyfoOq1Gx4cZ3o8Bm+NN95ePwKUzpMgt363WimtaKDR4AKabOX5Dc1xxT23BI2SKZpa7ELQyFzRwaB9E9ddf2GUvQwukxy7crdcKc1wsOHgQm6PDkO9JgM3zruPLB+ASxOHrpjjMc5/wAedW9g4J2cwZMprLcPk4/qA8z1rl/osRujxz/C4scR1Dz5TgehKGRFzi51kk2SVZGvqOtvJj24TUPHjWnC2qUMMVK4xtKuBI0LpIJoBMapJjVEeB2jHefln+a/3lVezWhkuE2RNI0Hde8uF9SotxbNO6Xw1aRSdotbNJtubOm7XFaCbdH5J/RWlhYOT3aa3X2buDvit0rTlNVy5zVCEIWLFyQonstTpEIKL4b5KF2OtItXJjQZ3dk+7q/2YT7MIM/u6Xdlo9mEuzCCg3HUzIa5K0I10GoI2MpSgJgJoBCEIBQZk/dsWSS6dVN9fJTrC2tlCaURNJ3I+B6u/wB/VZYzdZY47rI3OqNz1KauiK6Ldp07WEIQtmmGwtHAz9yopT5GjXHl09SzkKXDc0lkvt6akLExtoSY43T5bPAnT1LUhzIJ/Nfuu+q7gVz5cdxabjYnQnSKWDEkJ0ikCQnSKQJCdIpAkJ0ikCQnSKQJCimyYYAd943h9EcSszJ2m+UFsYMbfEHiVnjhcmUlqfaGf2dwwu8vRzhy6Dqsel1SKW/HDUbcZpzSKXVIpZaZbNCELZpr2EIQmjYQhCaNu2Svjvce5t67ppdd5n9NJ7RUSFO02l7zP6aT2ijvM/ppPaKiQnbBL3mf00ntFHeZ/TSe0VEhO2CXvM/ppPaKO8z+mk9oqJCdsEveZ/TSe0Ud5n9NJ7RUSE7YJe8z+mk9orl80kgp8j3DWibXCE7QIQhXRsIQhNGwhCE0bf/Z';
/* ========== 批次25：🌐 模拟浏览器 + 他的痕迹（全本机、0 请求） ==========
   不是真浏览器：不 iframe、不 fetch、不读真实历史/剪贴板/账号。
   站点与痕迹是内置题库生成的角色扮演模拟数据，明确标「本机模拟」。 */
const BROWSER_SITES = {
  home:{name:'起始页', url:'macaron://start'},
  shop:{name:'小店',   url:'macaron://shop'},
  food:{name:'外卖',   url:'macaron://takeout'},
  find:{name:'搜索',   url:'macaron://find'},
  note:{name:'笔记',   url:'macaron://notes'}
};
const SITE_TILES = [
  {id:'shop', ico:'🛍', name:'小店',   sub:'挑点不贵但有心的小东西', g:'linear-gradient(145deg,#ffe1ea,#fff1d9)'},
  {id:'food', ico:'🍜', name:'外卖',   sub:'少糖去冰，别让她自己付', g:'linear-gradient(145deg,#d9f5e4,#e8f7ff)'},
  {id:'find', ico:'🔍', name:'搜索',   sub:'只是本机模拟的搜索页',   g:'linear-gradient(145deg,#e4ddff,#f3e9ff)'},
  {id:'note', ico:'📕', name:'笔记',   sub:'存着她提过的小事',       g:'linear-gradient(145deg,#ffe9d6,#fff3e6)'}
];
const SHOP_ITEMS = [
  {n:'奶油白暖手宝',   s:'小小的，握得住 · 月售 300+', p:'¥ 39', ico:'◌', cat:'暖物', g:'linear-gradient(145deg,#fff4e6,#ffe1ea)'},
  {n:'便携充电暖手宝', s:'USB 充电 · 月售 180+',        p:'¥ 59', ico:'◎', cat:'暖物', g:'linear-gradient(145deg,#ffe9d6,#ffe1ea)'},
  {n:'奶白发夹',       s:'哑光 · 一对装',               p:'¥ 25', ico:'✿', cat:'小饰', g:'linear-gradient(145deg,#ffe3ef,#f0e6ff)'},
  {n:'小珍珠耳钉',     s:'不易过敏 · 月售 90+',         p:'¥ 42', ico:'✧', cat:'小饰', g:'linear-gradient(145deg,#f1ecff,#ffe9f3)'},
  {n:'软雾围巾',       s:'奶油白 · 不起球',             p:'¥ 88', ico:'≋', cat:'围巾', g:'linear-gradient(145deg,#e7f0ff,#f4eaff)'},
  {n:'浅杏针织围巾',   s:'薄款 · 秋冬',                 p:'¥ 76', ico:'≈', cat:'围巾', g:'linear-gradient(145deg,#fff0dc,#ffe6ef)'},
  {n:'热奶茶 2 杯装',  s:'一杯少糖去冰 · 月售 500+',   p:'¥ 32', ico:'◡', cat:'饮品', g:'linear-gradient(145deg,#ffeede,#ffe6ea)'},
  {n:'红豆汤 罐装',    s:'微甜 · 加热即饮',             p:'¥ 18', ico:'◔', cat:'饮品', g:'linear-gradient(145deg,#ffe6e2,#fff0e4)'},
  {n:'奶白便签本',     s:'可撕 · 100 页',               p:'¥ 16', ico:'▤', cat:'文具', g:'linear-gradient(145deg,#eef4e2,#fff6e4)'},
  {n:'细头中性笔 3 支', s:'0.5mm · 墨蓝',              p:'¥ 12', ico:'✎', cat:'文具', g:'linear-gradient(145deg,#e5f0ff,#f0eaff)'},
  {n:'淡香护手霜',     s:'无香精 · 30g',               p:'¥ 34', ico:'❁', cat:'香氛', g:'linear-gradient(145deg,#ffe9f2,#f2eaff)'},
  {n:'小苍兰香片',     s:'抽屉用 · 3 片',              p:'¥ 22', ico:'✺', cat:'香氛', g:'linear-gradient(145deg,#eaf7ee,#fff0e6)'}
];
const FOOD_ITEMS = [
  {n:'少糖去冰热奶茶',  s:'备注：别让她自己付',  p:'¥ 16', ico:'◡', cat:'热饮', g:'linear-gradient(145deg,#ffeede,#ffe6ea)'},
  {n:'热红豆汤',        s:'微甜 · 可换燕麦奶',   p:'¥ 14', ico:'◔', cat:'热饮', g:'linear-gradient(145deg,#ffe6e2,#fff0e4)'},
  {n:'桂花拿铁 热',     s:'少糖 · 中杯',         p:'¥ 19', ico:'☕', cat:'热饮', g:'linear-gradient(145deg,#fff0dc,#ffe8e2)'},
  {n:'草莓小蛋糕',      s:'备注：不要蜡烛',      p:'¥ 28', ico:'△', cat:'甜点', g:'linear-gradient(145deg,#ffe2ec,#fff0e4)'},
  {n:'奶黄小方',        s:'2 块装 · 不另外加糖', p:'¥ 22', ico:'▧', cat:'甜点', g:'linear-gradient(145deg,#fff2dc,#ffe9e6)'},
  {n:'原味布丁',        s:'冷藏 · 附小勺',       p:'¥ 15', ico:'◓', cat:'甜点', g:'linear-gradient(145deg,#ffeede,#fff4e6)'},
  {n:'关东煮 · 热',     s:'备注：放前台就好',    p:'¥ 22', ico:'▤', cat:'简餐', g:'linear-gradient(145deg,#e5f4e2,#fff3dd)'},
  {n:'味噌汤饭 小份',   s:'少盐 · 加海苔',       p:'¥ 26', ico:'◱', cat:'简餐', g:'linear-gradient(145deg,#eaf3ff,#fff2e2)'},
  {n:'烤饭团 2 个',     s:'不辣 · 附热茶',       p:'¥ 18', ico:'◇', cat:'简餐', g:'linear-gradient(145deg,#f0f4e2,#fff0e0)'},
  {n:'夜宵热粥',        s:'白粥 + 一小碟',       p:'¥ 13', ico:'◌', cat:'宵夜', g:'linear-gradient(145deg,#eae7ff,#fff0ea)'},
  {n:'热豆浆 无糖',     s:'玻璃瓶装',            p:'¥ 9',  ico:'◡', cat:'宵夜', g:'linear-gradient(145deg,#fff4e0,#ffece6)'}
];
const FIND_WORDS = ['少糖去冰 热奶茶','暖手宝 充电 小巧','围巾 奶油白 不起球','纪念日 礼物 不贵',
                    '红豆汤 营业时间','明天天气 降温','旧唱片 版本对比','图书馆 闭馆时间'];
const NOTE_ITEMS = [
  {t:'随口提过的小事', d:'只记线索，不搬聊天原文'},
  {t:'下雨天走有屋檐那条路', d:'顺路，不用特意说'},
  {t:'冬天下午三点容易困', d:'那时候送杯热的刚好'}
];
/* ★ 搜索记录只写「搜索框里真会打进去的词」：短关键词、空格分隔、不带第三人称
   叙述或心理独白。「跟我有关」靠词本身和备注体现，不靠把心事写进查询框。 */
const TRACE_POOL = [
  {type:'search', about:'me', text:'少糖去冰 热奶茶',       note:'看了 3 分钟'},
  {type:'search', about:'me', text:'红豆汤 营业时间',       note:'反复改了两次关键词'},
  {type:'search', about:'me', text:'暖手宝 充电 小巧',      note:'加了收藏'},
  {type:'search', about:'me', text:'围巾 奶油白 不起球',    note:'对比了三家'},
  {type:'search', about:'me', text:'纪念日 礼物 不贵',      note:'删了又改一次'},
  {type:'search', about:'me', text:'快递 代收 放前台',      note:'看了一半又关掉'},
  {type:'search', about:'me', text:'少糖 蛋糕 不要蜡烛',    note:''},
  {type:'search', about:'me', text:'歌词 找歌名 只记得一句',note:'没搜到，又试了一遍'},
  {type:'search', about:'me', text:'热奶茶 两杯 备注写法',  note:'复制了备注模板'},
  {type:'cart',   about:'me', text:'奶油白暖手宝',         note:'先放着，等随口提一句再下单'},
  {type:'cart',   about:'me', text:'奶白发夹',             note:'加了又删、删了又加'},
  {type:'cart',   about:'me', text:'热奶茶 两杯',           note:'一杯去冰，一杯热的'},
  {type:'order',  about:'me', text:'奶白围巾 · 已下单',      note:'备注：别放贺卡，别写是谁'},
  {type:'order',  about:'me', text:'软雾围巾 · 待收货',      note:'算着日子，刚好降温前到'},
  {type:'takeout',about:'me', text:'少糖去冰热奶茶 ×2',      note:'备注：别让她自己付，放前台就好'},
  {type:'takeout',about:'me', text:'草莓小蛋糕',             note:'备注：不要蜡烛，不要卡片'},
  {type:'note',   about:'me', text:'随口提过的小事',         note:'只记线索，不搬原文'},
  {type:'note',   about:'me', text:'下雨天走有屋檐那条路',   note:'顺路而已'},
  {type:'note',   about:'me', text:'冬天下午三点容易困',     note:'那时候送杯热的刚好'},
  {type:'search', about:'self', text:'明天天气 降温',        note:'顺手看一眼'},
  {type:'search', about:'self', text:'旧唱片 胶片 版本对比', note:'看了一会儿，没买'},
  {type:'search', about:'self', text:'图书馆 闭馆时间',      note:''},
  {type:'search', about:'self', text:'白衬衫 热水洗 会缩吗', note:''},
  {type:'find',   about:'self', text:'球赛 结果 昨夜',       note:'看到一半关了'},
  {type:'note',   about:'self', text:'白衬衫别用热水洗',     note:'记给自己看的'}
];
const TRACE_TYPES={search:'🔍 搜过',cart:'🛒 购物车',order:'📦 订单',takeout:'🍜 外卖',note:'📕 笔记',find:'🕘 浏览',place:'🗺 搜过的地方',song:'🎵 搜过的歌'};
const TRACE_GEN_TYPES_EXT=['search','cart','order','takeout','note','find','place','song'];
function traceTypeName(t){ return TRACE_TYPES[t]||'🕘 痕迹'; }
function traceMe(){
  return (state.myName||state.me.nickname||'她').slice(0,12);
}
function traceText(x){
  const nm=String(state.myName||'').trim();
  return String(x.text||'').replace(/\{me\}\s*/g,nm?(nm+' '):'').replace(/\{me\}/g,nm||'');
}
/* ============================================================
   ★ v66：痕迹不再从全局固定题库洗牌，改成「按他的人设拼」
   身份词 / 私人兴趣 / 与她有关的线索 各成一套，随机拼装，
   时间按人设作息分时段聚集，不再均匀铺，也不贴「跟你有关」标签
   ============================================================ */
const TRACE_PERSONA={
  boss:{work:['并购 尽调 进度','季度报表 签字','航班 改签 明早','董事会 材料 终版','子公司 人事 任免','合同 用印 流程','股价 公告 时间','会所 包间 订位'],
    hobby:['黑胶 唱机 唱针','单一麦芽 年份','腕表 保养 周期','雪松 香氛','旧车 拍卖'],
    clue:['{me} 提过的 那家店','降温 围巾 颜色','歌词 找歌名 只记得一句','不写名字 贺卡','放前台 不用付'],
    goods:['羊绒围巾 · 已下单','热饮 两杯 · 待送','定制钢笔 · 已下单'],
    notes:['周五的行程改了','别让秘书署名','她说不喜欢被安排'],
    hours:[0,1,7,8,13,22,23]},
  doctor:{work:['值班表 下月','术后 复查 间隔','科室 排班 换班','病历 归档 时限','会诊 时间 改','药典 剂量 更新'],
    hobby:['跑鞋 缓震','咖啡 手冲 水温','旧书店 营业时间'],
    clue:['{me} 怕冷 暖手','少糖 热饮 营业时间','下班顺路 那家店','夜班 接人 时间'],
    goods:['暖手宝 · 已下单','热粥 两份 · 待送','草莓小蛋糕 · 已下单'],
    notes:['下手术记得回一句','值班室放了把伞','别空腹吃'],
    hours:[1,2,6,7,12,20,22,23]},
  lawyer:{work:['开庭 排期','卷宗 编号','判例 检索','合同 违约 条款','当事人 约见 时间'],
    hobby:['钢笔 墨水','爵士 现场','登山 路线'],
    clue:['{me} 随口提的 日子','不署名 花束','爱吃的 那家'],
    goods:['纸质日程本 · 已下单','热饮 两杯 · 待送'],
    notes:['别把工作语气带回家','周四别排满'],
    hours:[7,8,12,21,22,23]},
  star:{work:['通告 时间 改','试妆 预约','热搜 不用管','经纪 行程 确认','录音棚 档期'],
    hobby:['胶片 相机 型号','二手唱片 版本','猫 零食'],
    clue:['{me} 提过的 歌词','不要蜡烛 蛋糕','避开代拍 那家店'],
    goods:['草莓小蛋糕 · 已下单','同款发夹 · 已下单'],
    notes:['避开镜头','收工早的话'],
    hours:[1,2,11,12,18,23]},
  campus:{work:['期末 复习 重点','社团 活动 申请','图书馆 闭馆时间','选课 补退 时间','论文 格式 模板'],
    hobby:['球赛 结果 昨夜','吉他 谱','便利店 新口味'],
    clue:['{me} 爱喝的 少糖','操场 那排 屋檐','两杯 备注写法','随口提过的 那款'],
    goods:['热奶茶 两杯 · 待送','奶白发夹 · 已下单'],
    notes:['考完那天别下雨','只记线索，不搬原文'],
    hours:[9,11,12,15,17,22,23]},
  creator:{work:['画册 排版 校色','截稿 时间','展位 申请','镜头 焦段 对比'],
    hobby:['旧唱片 胶片 版本','纸张 克重','街角 咖啡'],
    clue:['{me} 说过的一句','不写名字 包装纸','喜欢的 那个色'],
    goods:['空白本子 · 已下单','两张票 · 已下单'],
    notes:['别把心事写成句子','光是下午三点最好'],
    hours:[1,2,10,14,16,23]},
  tech:{work:['发布 回滚 记录','告警 阈值','依赖 版本 冲突','工位 显示器 支架','线上 日志 时间段'],
    hobby:['机械键盘 轴体','露营 灯 续航','独立游戏 更新'],
    clue:['{me} 怕冷 暖手','充电 小巧 款','两杯 少糖'],
    goods:['小巧充电宝 · 已下单','热饮 两杯 · 待送'],
    notes:['下班前把单下了','别又忘了回消息'],
    hours:[0,1,2,10,13,20,23]},
  food:{work:['进货 单 明天','排班 周末','新菜单 试做','食材 季节 到货'],
    hobby:['豆子 烘焙度','老面 温度','陶碗 釉色'],
    clue:['{me} 不吃 香菜','少糖 去冰 两杯','不要蜡烛 小蛋糕','留一份热的'],
    goods:['草莓小蛋糕 · 已下单','热粥 两份 · 待送'],
    notes:['打烊前留一份','别让她自己付'],
    hours:[6,7,10,14,21,22]},
  default:{work:['明天天气 降温','快递 代收 放前台','旧唱片 胶片 版本对比','白衬衫 热水洗 会缩吗','图书馆 闭馆时间'],
    hobby:['球赛 结果 昨夜','歌词 找歌名 只记得一句','街角 咖啡 营业时间'],
    clue:['{me} 随口提过的 那款','少糖 去冰 热奶茶','围巾 奶油白','放前台 不用付'],
    goods:['奶油白暖手宝 · 已下单','热奶茶 两杯 · 待送'],
    notes:['随口提过的小事','下雨天走有屋檐那条路'],
    hours:[8,12,13,18,21,22,23]}
};
const TRACE_BEHAVIOR=['看了 3 分钟','反复改了两次关键词','加了收藏','对比了三家','删了又改一次',
  '看了一半又关掉','没搜到，又试了一遍','复制了备注','留到稍后再看','从别处点进来的','停留不到一分钟','隔了一小时又打开'];
function traceIdentity(role){
  const p=String((role&&role.persona)||'')+String((role&&role.name)||'')+String((role&&role.catchphrase)||'');
  if(/总裁|董事|CEO|集团|继承人|投资|陆氏|并购|老板/.test(p)) return 'boss';
  if(/医生|手术|医院|科室|主治|护士|值班/.test(p)) return 'doctor';
  if(/律师|法务|法庭|检察官|判例/.test(p)) return 'lawyer';
  if(/明星|演员|偶像|热搜|经纪|歌手|爱豆/.test(p)) return 'star';
  if(/学生|校园|社团|期末|学长|大学|校队/.test(p)) return 'campus';
  if(/作家|画|设计|摄影|创作|编辑|导演/.test(p)) return 'creator';
  if(/程序|技术|工程|代码|算法|开发/.test(p)) return 'tech';
  if(/厨师|餐厅|咖啡|店主|烘焙|主厨/.test(p)) return 'food';
  return 'default';
}
function traceRecent(rid){
  if(!state.traceRecentBy||typeof state.traceRecentBy!=='object') state.traceRecentBy={};
  if(!Array.isArray(state.traceRecentBy[rid])) state.traceRecentBy[rid]=[];
  return state.traceRecentBy[rid];
}
function traceRemember(rid, list){
  const r=traceRecent(rid);
  r.unshift(list.map(x=>x.text).join('\u0001'));
  state.traceRecentBy[rid]=r.slice(0,2);
  save(LS.tracerecent,state.traceRecentBy);
}
function traceAvoidSet(rid){
  const out=new Set();
  traceRecent(rid).forEach(x=>String(x).split('\u0001').forEach(t=>{if(t)out.add(t);}));
  return out;
}
/* 按作息分时段聚集：不再"现在往前每 17~55 分钟一条"均匀铺开 */
function traceTime(ident, i){
  const hours=(TRACE_PERSONA[ident]||TRACE_PERSONA.default).hours;
  const now=new Date();
  const back=i<5?0:(i<9?1:2+Math.floor(Math.random()*2));  // 今天 / 昨天 / 更早
  const h=hours[Math.floor(Math.random()*hours.length)];
  const m=Math.floor(Math.random()*60);
  const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-back,h,m,0,0);
  // 偶尔同一时段连着两条（像真人一口气翻了几页）
  if(i>0 && Math.random()<0.34) d.setTime(d.getTime()+(2+Math.floor(Math.random()*7))*60000);
  return Math.min(d.getTime(),Date.now()-60000);
}
function makeTracesFor(rid){
  const role=(state.roles||[]).find(r=>r.id===rid)||state.roles[0]||{};
  const ident=traceIdentity(role), P=TRACE_PERSONA[ident];
  const avoid=traceAvoidSet(rid);
  const sh=a=>a.slice().sort(()=>Math.random()-.5);
  const take=(arr,n)=>sh(arr.filter(x=>!avoid.has(x))).slice(0,n).concat(sh(arr).slice(0,n)).slice(0,n);
  const n=9+Math.floor(Math.random()*4);            // 9~12 条，没有硬性配额
  const clueN=2+Math.floor(Math.random()*3);        // 跟你有关的只是少数，有时整批都没有
  const rows=[];
  // 跟她有关：搜索线索 / 商品订单 / 备忘录
  take(P.clue,clueN).forEach(text=>rows.push({type:'search',about:'me',text:traceText({text})}));
  take(P.goods,1+Math.floor(Math.random()*2)).forEach(text=>rows.push({type:Math.random()<.5?'order':'cart',about:'me',text}));
  if(Math.random()<.5) take(P.notes,1).forEach(text=>rows.push({type:'note',about:'me',text}));
  // 他自己的：主业搜索 / 浏览历史 / 私人兴趣 / 搜过的地方与歌
  take(P.work,3+Math.floor(Math.random()*2)).forEach(text=>rows.push({type:Math.random()<.6?'search':'find',about:'self',text}));
  take(P.hobby,1+Math.floor(Math.random()*2)).forEach(text=>rows.push({type:'search',about:'self',text}));
  const PLACE_BY_IDENT={boss:'会所 附近 停车',doctor:'医院 附近 夜宵',lawyer:'法院 附近 咖啡',
    star:'录音棚 附近 路线',campus:'图书馆 附近 便利店',creator:'展馆 附近 咖啡',
    tech:'公司 附近 夜宵',food:'市场 附近 营业时间',default:'附近 那家 营业时间'};
  const SONG_BY_IDENT={boss:'黑胶 版本 对比',doctor:'值班 歌单',lawyer:'深夜 爵士 现场',
    star:'只记得一句 歌词 找歌名',campus:'吉他谱 找谱',creator:'旧唱片 版本',
    tech:'通勤 歌单',food:'店里 背景音 歌单',default:'只记得一句 歌词 找歌名'};
  const extras=[
    {type:'place',about:'self',text:PLACE_BY_IDENT[ident]||PLACE_BY_IDENT.default},
    {type:'song',about:'self',text:SONG_BY_IDENT[ident]||SONG_BY_IDENT.default}
  ];
  rows.push(extras[0]);                              // 每批至少一条「搜过的地方」，分栏不空
  if(Math.random()<.7) rows.push(extras[1]);         // 搜过的歌看心情
  // 补到 n 条，全从他自己的词里取，不凑"跟你有关"
  while(rows.length<n){
    const pool=Math.random()<.6?P.work:P.hobby;
    rows.push({type:'find',about:'self',text:pick(pool)||'随手点开的'});
  }
  const seen=new Set();
  const uniq=sh(rows).filter(x=>{ if(seen.has(x.text)) return false; seen.add(x.text); return true; });
  const now=Date.now();
  const out=uniq.slice(0,n).map((x,i)=>({
    id:'tr_'+now+'_'+rid+'_'+i, type:x.type, about:x.about, text:x.text,
    note:Math.random()<.72?pick(TRACE_BEHAVIOR):'', src:'local',
    t:traceTime(ident,i)
  })).sort((a,b)=>b.t-a.t);
  traceRemember(rid,out);
  return out;
}
function makeTraces(){ return makeTracesFor(state.cur||(traceRoles()[0]||{}).id||'r0'); }
/* ★ v60：痕迹按男主分本。旧存档的 state.traces 一次性迁移到当时那位角色的本里，
   之后 state.tracesBy 是真源，state.traces 只作兼容镜像。全视图汇总、单视图只看一人。 */
function traceRoles(){ return (state.roles||[]).filter(r=>r&&r.id); }
function traceScope(){ return state.traceWho&&traceRoles().some(r=>r.id===state.traceWho)?state.traceWho:''; }
function saveTracesBy(){
  save(LS.tracesby,state.tracesBy);
  state.traces=(state.tracesBy||{})[traceScope()||state.cur]||[];
  save(LS.traces,state.traces);
}
function ensureTraces(){
  if(!state.tracesBy || typeof state.tracesBy!=='object'){
    state.tracesBy={};
    const rid=state.cur||(traceRoles()[0]||{}).id||'r0';
    state.tracesBy[rid]=Array.isArray(state.traces)&&state.traces.length?state.traces.slice():makeTraces();
  }
  let changed=false;
  traceRoles().forEach(r=>{
    if(!Array.isArray(state.tracesBy[r.id])){ state.tracesBy[r.id]=makeTracesFor(r.id); changed=true; }
  });
  if(changed) saveTracesBy();
  else { state.traces=(state.tracesBy||{})[traceScope()||state.cur]||[]; }
  return tracesAll();
}
function tracesAll(){
  ensureTracesQuiet();
  const sc=traceScope(), by=state.tracesBy||{};
  if(sc) return (by[sc]||[]).map(x=>Object.assign({},x,{_rid:sc}));
  const out=[];
  traceRoles().forEach(r=>{ (by[r.id]||[]).forEach(x=>out.push(Object.assign({},x,{_rid:r.id}))); });
  return out;
}
function ensureTracesQuiet(){
  if(!state.tracesBy || typeof state.tracesBy!=='object') return ensureTraces();
  let changed=false;
  traceRoles().forEach(r=>{ if(!Array.isArray(state.tracesBy[r.id])){ state.tracesBy[r.id]=makeTracesFor(r.id); changed=true; } });
  if(changed) saveTracesBy();
}
function traceOwnerOf(id){
  const by=state.tracesBy||{};
  for(const rid of Object.keys(by)) if((by[rid]||[]).some(x=>x.id===id)) return rid;
  return traceScope()||state.cur;
}
function setTraceWho(id){
  state.traceWho=(id&&traceRoles().some(r=>r.id===id))?id:'';
  save(LS.tracewho,state.traceWho); saveTracesBy(); renderBrowser();
  setBrowserStatus(state.traceWho?('只看「'+roleName(state.traceWho)+'」的痕迹 · 不用去聊天切人'):'看全部男主的痕迹 · 各自分开');
}
function freshTraces(){
  const sc=traceScope();
  if(sc){ state.tracesBy[sc]=makeTracesFor(sc); }
  else { traceRoles().forEach(r=>{ state.tracesBy[r.id]=makeTracesFor(r.id); }); }
  saveTracesBy(); renderBrowser();
  setBrowserStatus((sc?'给「'+roleName(sc)+'」':'给每位男主各')+'生成了一批本机模拟的痕迹 · 0 请求');
}
function clearTraces(){
  const sc=traceScope();
  if(sc) state.tracesBy[sc]=[];
  else traceRoles().forEach(r=>{ state.tracesBy[r.id]=[]; });
  saveTracesBy(); renderBrowser();
  setBrowserStatus('已清空，点上面的「↻ 生成一批」随时重新生成（购物车不受影响）');
}
function delTrace(id){
  const rid=traceOwnerOf(id);
  state.tracesBy[rid]=(state.tracesBy[rid]||[]).filter(x=>x.id!==id);
  saveTracesBy(); renderBrowser();
}
function traceToMemory(id){
  const by=state.tracesBy||{}; let x=null, rid=traceOwnerOf(id);
  x=(by[rid]||[]).find(t=>t.id===id); if(!x) return;
  const d=new Date();
  state.memories.unshift({id:'m_'+Date.now(), date:dateKey(d),
    text:(('「'+roleName(rid)+'」的痕迹 · ')+traceTypeName(x.type)+'：'+traceText(x)+(x.note?'（'+x.note+'）':'')).slice(0,500), imgKey:''});
  save(LS.memories,state.memories);
  setBrowserStatus('存进「我们的」回忆卡了 💌');
}
function setBrowserTab(tab){
  if(tab==='traces'){ openApp('hisphone'); return; }   // ★ v66：痕迹已搬进「他的手机」
  state.browserTab='home';
  save(LS.browsertab,state.browserTab);
  renderBrowser();
}
function setBrowserStatus(msg){
  const e=$('browserStatus'); if(e) e.textContent=msg;
  const h=$('hpStatus'); if(h) h.textContent=msg;
}
function setHpStatus(msg){ const h=$('hpStatus'); if(h) h.textContent=msg; }
/* ========== ★ 模拟购物车：能点、能加、能结算成剧情订单（不真付款、不联网） ========== */
function cartItems(site){ return (state.browserCart||[]).filter(x=>x.site===site); }
function cartQty(site,i){ const x=cartItems(site).find(y=>y.i===i); return x?x.qty:0; }
function cartTotal(site){
  const items=site==='shop'?SHOP_ITEMS:FOOD_ITEMS;
  return cartItems(site).reduce((a,x)=>a+(parseFloat(String((items[x.i]||{}).p||'0').replace(/[^\d.]/g,''))||0)*x.qty,0);
}
function addBrowserCart(site,i){
  if(!state.browserCart) state.browserCart=[];
  const n=(site==='shop'?SHOP_ITEMS:FOOD_ITEMS)[i]; if(!n) return;
  const x=state.browserCart.find(y=>y.site===site&&y.i===i);
  if(x) x.qty=Math.min(9,x.qty+1); else state.browserCart.push({site,i,qty:1});
  save(LS.browsercart,state.browserCart); renderBrowserSite();
  setBrowserStatus('已加入：'+n.n+' ×'+cartQty(site,i)+'（本机模拟，不扣钱）');
}
function subBrowserCart(site,i){
  const x=(state.browserCart||[]).find(y=>y.site===site&&y.i===i); if(!x) return;
  x.qty--; if(x.qty<=0) state.browserCart=state.browserCart.filter(y=>y!==x);
  save(LS.browsercart,state.browserCart); renderBrowserSite();
  setBrowserStatus('已从模拟购物车减掉一份');
}
function checkoutBrowserCart(site){
  ensureTraces();                 // ★ v70 加固：全新存档没打开过「他的手机」时也能结算
  const picked=cartItems(site);
  if(!picked.length){ setBrowserStatus('模拟购物车是空的，先点商品加几件'); return; }
  const total=cartTotal(site);   // ★ 必须在清空购物车之前算
  const items=site==='shop'?SHOP_ITEMS:FOOD_ITEMS;
  const names=picked.map(x=>items[x.i].n+(x.qty>1?' ×'+x.qty:''));
  const trRid=traceScope()||state.cur||(traceRoles()[0]||{}).id;
  const trRole=(state.roles||[]).find(r=>r.id===trRid)||state.roles[0]||{};
  const trIdent=traceIdentity(trRole);
  const trNote=({boss:'没让写名字',doctor:'留一份热的',lawyer:'没留凭据',star:'避开了镜头',
    campus:'算着刚好下课',creator:'挑了张纸包好',tech:'下班前顺手下的',food:'打烊前留一份',
    default:'没多写什么'})[trIdent];
  const trace={id:'tr_order_'+Date.now(), type:site==='shop'?'order':'takeout', about:'me',
    text:names.join('、').slice(0,60),
    note:trNote, src:'local', t:Date.now()};
  (state.tracesBy[trRid]=state.tracesBy[trRid]||[]).push(trace); saveTracesBy();
  state.browserCart=(state.browserCart||[]).filter(x=>x.site!==site);
  save(LS.browsercart,state.browserCart);
  // ★ v50：模拟订单从「小银行」的游戏账扣，真实账一分不动
  addBillAuto((site==='shop'?'小店 · ':'外卖 · ')+names.join('、').slice(0,24), -total);
  renderBrowser();
  const short=bankBalance()<0?' ｜ 游戏账余额不够啦（本机模拟，不透支真钱）':'';
  setBrowserStatus('模拟订单已生成，落进「他的手机」+ 小银行扣 ¥'+fmtMoney(total)+' ✔ 不真下单、不进小金库'+short);
  try{ traceLinkTick('browser'); }catch(e){}
}

function goBrowserSite(id){
  if(!BROWSER_SITES[id]){ setBrowserStatus('本机模拟 · 只打开内置的 4 个站点，不联网'); return; }
  state.browserSite=id;
  const u=$('browserUrl'); if(u) u.value=BROWSER_SITES[id].url;
  renderBrowserSite();
}
function browserGo(){
  const v=String(($('browserUrl')&&$('browserUrl').value)||'').trim().toLowerCase();
  const hit=Object.keys(BROWSER_SITES).find(k=>v===BROWSER_SITES[k].url||v===k||v===BROWSER_SITES[k].name);
  if(hit) goBrowserSite(hit);
  else setBrowserStatus('本机模拟 · 没有这个站点，点下面的快捷站点就好（不联网）');
}
function renderBrowserSite(){
  const box=$('browserSite'); if(!box) return;
  const id=state.browserSite||'home';
  if(id==='home'){
    box.innerHTML=`<div class="br-greet">轻轻翻一下他留下的痕迹</div>
      <div class="br-tiles">`+SITE_TILES.map(t=>
      `<div class="br-tile" onclick="goBrowserSite('${t.id}')" style="background:${t.g}">
        <span class="br-tile-ico">${t.ico}</span><b>${t.name}</b><small>${t.sub}</small></div>`).join('')+`</div>
      <div class="br-card"><h3>🕘 他的痕迹</h3>
        <div class="hint">他默默记下、然后去查去挑的小事。点底栏「他的痕迹」看完整一批。</div>
        <button class="btn mini" style="margin-top:8px" onclick="setBrowserTab('traces')">去看看 ›</button></div>`;
    return;
  }
  const title=SITE_TILES.find(t=>t.id===id);
  let inner='';
  if(id==='shop'||id==='food'){
    const isShop=id==='shop';
    const items=isShop?SHOP_ITEMS:FOOD_ITEMS;
    const cats=['全部'].concat([...new Set(items.map(x=>x.cat))]);
    const cur=browserCat[isShop?'shop':'food']||'全部';
    const show=cur==='全部'?items:items.filter(x=>x.cat===cur);
    const head=isShop?'巷口杂货 · <b>4.9</b> · 月售 1.2k':'巷口小馆 · <b>4.8</b> · 约 25 分钟 · 起送 ¥20';
    inner=`<div class="br-shop-head"><div class="br-shop-logo">${isShop?'◌':'◡'}</div>
      <div><div class="br-shop-name">${head}</div><div class="hint">本机模拟店铺 · 不联网、不报真实价格</div></div></div>
      <div class="br-chips">`+cats.map(c=>`<button class="br-chip${c===cur?' on':''}"
        onclick="setBrowserCat('${isShop?'shop':'food'}','${esc(c)}')">${esc(c)}</button>`).join('')+`</div>
      <div class="br-card"><div class="br-list-head">${esc(cur)} · ${show.length} 件</div>`+
      show.map(x=>{const i=items.indexOf(x),q=cartQty(isShop?'shop':'food',i);
        return `<div class="br-goods"><span class="br-goods-ico" style="background:${x.g}">${x.ico}</span>
        <div class="br-goods-mid"><b>${x.n}</b><small>${x.s}</small></div>
        <span class="br-price">${x.p}</span>
        <span class="br-add" onclick="addBrowserCart('${isShop?'shop':'food'}',${i})">${q?'＋ '+q:'＋ 加入'}</span>
        ${q?`<span class="br-sub" onclick="event.stopPropagation();subBrowserCart('${isShop?'shop':'food'}',${i})">−</span>`:''}</div>`;}).join('')+
      `</div><div class="br-cartbar"><span>🛒 ${isShop?'购物车':'已选'} ${cartItems(isShop?'shop':'food').length} 件${cartTotal(isShop?'shop':'food')?' · 假价合计 ¥'+cartTotal(isShop?'shop':'food'):''}</span>
        <b onclick="checkoutBrowserCart('${isShop?'shop':'food'}')">${isShop?'去结算':'提交订单'}</b></div>
      <div class="hint" style="margin-top:8px">点商品加进模拟购物车 → 结算只生成本机订单痕迹，<b>不能真下单、不能真付款、不进小金库</b></div>`;
  }else if(id==='find'){
    inner=`<div class="br-card"><div class="br-search-fake">🔍 搜点什么</div>
      <span class="label" style="margin-top:10px">搜索建议（点一下只填地址栏，不联网）</span>`+
      FIND_WORDS.map(w=>`<div class="br-word" onclick="goBrowserFind('${esc(w)}')">🔍 ${esc(w)}</div>`).join('')+
      `<div class="hint" style="margin-top:8px">没有真搜索引擎，也不会读你的浏览器历史</div></div>`;
  }else{
    inner=`<div class="br-card">`+NOTE_ITEMS.map(n=>`<div class="br-note"><b>${n.t}</b><small>${n.d}</small></div>`).join('')+
      `<div class="hint" style="margin-top:8px">只存线索，不搬聊天原文</div></div>`;
  }
  box.innerHTML=`<div class="br-site-head"><button class="btn ghost mini" onclick="goBrowserSite('home')">‹ 起始页</button>
    <b>${title?title.ico+' '+title.name:'站点'}</b></div>`+inner;
}
/* 站点分类只是运行时 UI 状态，不进存档、不发请求 */
const browserCat={shop:'全部',food:'全部'};
function setBrowserCat(site,c){
  browserCat[site]=c;
  renderBrowserSite();
}
function goBrowserFind(w){
  const u=$('browserUrl'); if(u) u.value=w;
  setBrowserStatus('本机模拟 · 只是把词放进地址栏，没有真搜索');
}
function renderTraces(){
  const box=$('browserTraces'); if(!box) return;
  const list=tracesAll().slice().sort((a,b)=>(b.t||0)-(a.t||0));
  const sc=traceScope(), roles=traceRoles();
  const picker=`<div class="br-who"><span>看谁的痕迹</span><select class="inp" onchange="setTraceWho(this.value)">
      <option value="" ${sc?'':'selected'}>全部男主（${roles.length} 位）</option>
      ${roles.map(r=>`<option value="${esc(r.id)}" ${sc===r.id?'selected':''}>${esc(r.name)}</option>`).join('')}
    </select></div>`;
  const empty=`<div class="ph-empty">这里空着 · 点「↻ 生成一批」让他按人设留点痕迹<br>全本机模拟，0 请求</div>
      <div class="row" style="gap:6px;margin-top:12px;justify-content:center">
        <button class="btn mini" onclick="freshTraces()">↻ 生成一批</button>
        ${(state.api.key && state.opts.traceAI)?'<button class="btn ghost mini" onclick="freshTracesAI()">✎ 让他写一批</button>':''}
      </div>`;
  if(!list.length){ box.innerHTML=picker+empty; return; }
  const meN=list.filter(x=>x.about==='me').length;
  let html=picker+`<div class="br-trace-head"><div><b>${sc?('「'+esc(roleName(sc))+'」的痕迹'):'大家的痕迹'}</b>
      <div class="hint">${list.length} 条 · ${meN} 条跟你有关 · ${list.length-meN} 条是他自己的碎碎念${sc?'':' · 每位男主各自一本，不用去聊天切人'}</div></div>
    <div class="row" style="gap:6px"><button class="btn ghost mini" onclick="freshTraces()">↻ 换一批</button>
    ${(state.api.key && state.opts.traceAI)?'<button class="btn ghost mini" onclick="freshTracesAI()">✎ 让他写一批</button>':''}
    <button class="btn ghost mini" onclick="clearTraces()">清空</button></div></div>`;
  const aiN=list.filter(x=>x.src==='api').length;
  html+=`<div class="br-trace-note">${aiN?('含 '+aiN+' 条模型写的（生成时 1 次请求）· '):'本机模拟 · 0 请求 · '}不读真实浏览器历史 / 剪贴板 / 账号 · 不进聊天提示词</div>`;
  html+=list.map(x=>{
    const d=new Date(x.t||Date.now());
    const isQuery=(x.type==='search'||x.type==='find');
    return `<div class="br-trace ${x.about==='self'?'self':''} ${isQuery?'query':''}">
      <div class="br-trace-top"><span class="br-kind">${traceTypeName(x.type)}</span>${x.src==='api'?'<span class="br-tag-ai">模型写的</span>':''}
        ${!sc?`<span class="br-tag-who">${esc(roleName(x._rid))}</span>`:''}
        <span class="br-time">${two(d.getHours())}:${two(d.getMinutes())}</span>
        ${x.about==='me'?'<span class="br-tag-me">跟你有关</span>':'<span class="br-tag-self">他的碎碎念</span>'}</div>
      ${isQuery?`<div class="br-query"><span>🔍</span><b>${esc(traceText(x))}</b><span class="br-query-go">↗</span></div>`
        :`<div class="br-trace-txt">${esc(traceText(x))}</div>`}
      ${x.note?`<div class="br-trace-note2">${esc(x.note)}</div>`:''}
      <div class="row" style="gap:6px;margin-top:7px">
        <button class="btn ghost mini" onclick="traceToMemory('${x.id}')">💌 存进回忆</button>
        <button class="btn ghost mini" onclick="delTrace('${x.id}')">删除</button></div></div>`;
  }).join('');
  box.innerHTML=html;
}
/* ============================================================
   ★ v66：「他的手机」——像真手机翻记录
   分栏 / 今天昨天更早 / 点一条才展开细看 / 选人不用切聊天
   ============================================================ */
const HP_TABS=[['all','全部'],['search','🔍 搜索记录'],['find','🕘 浏览历史'],['order','🛒 购物车与订单'],
  ['note','📕 备忘录'],['place','🗺 搜过的地方'],['song','🎵 搜过的歌']];
function hpTabOf(x){
  if(x.type==='place') return 'place';
  if(x.type==='song') return 'song';
  if(x.type==='note') return 'note';
  if(['cart','order','takeout'].includes(x.type)) return 'order';
  if(x.type==='find') return 'find';
  return 'search';
}
function setHpTab(t){
  state.hpTab=(HP_TABS.some(x=>x[0]===t))?t:'all';
  save(LS.hptab,state.hpTab); renderHisPhone();
}
function hpToggle(id){
  if(!state.__hpOpen) state.__hpOpen={};
  state.__hpOpen[id]=!state.__hpOpen[id];
  renderHisPhone();
}
function hpDay(t){
  const d=new Date(t||Date.now()), n=new Date(), today=n.toDateString(), y=new Date(n.getTime()-86400000).toDateString();
  if(d.toDateString()===today) return '今天';
  if(d.toDateString()===y) return '昨天';
  return (d.getMonth()+1)+'月'+d.getDate()+'日';
}
function hpAvatar(role){
  const r=role||{};
  if(r.avatar && String(r.avatar).length<=4) return '<span>'+esc(r.avatar)+'</span>';
  return '<span>🌙</span>';
}
function renderHisPhone(){
  const box=$('hpList'); if(!box) return;
  ensureTraces();
  const sc=traceScope(), roles=traceRoles();
  const who=sc?(roles.find(r=>r.id===sc)||roles[0]):null;
  // 顶部：他的手机状态卡
  const dev=$('hpDevice');
  if(dev){
    const last=(tracesAll().filter(x=>!sc||x._rid===sc)[0]||{}).t;
    dev.innerHTML=`<div class="hp-av">${hpAvatar(who||roles[0])}</div>
      <div style="min-width:0"><div class="hp-nm">${esc(who?who.name:'大家的手机')}</div>
      <div class="hp-sub">${who?'最后活跃 '+fmtMomentTime(last||Date.now()):'每人各自一本'}<br>📴 ${state.api.key?'接了 API · 翻一批由他按设定写':'本机模拟 · 按人设与作息'}</div></div>
      <div class="hp-pick"><select onchange="setTraceWho(this.value)" title="看谁的手机">
        <option value="" ${sc?'':'selected'}>全部（${roles.length}）</option>
        ${roles.map(r=>`<option value="${r.id}" ${sc===r.id?'selected':''}>${esc(r.name)}</option>`).join('')}
      </select></div>`;
  }
  const tab=$('hpTabs');
  if(tab) tab.innerHTML=HP_TABS.map(([k,n])=>
    `<button class="${state.hpTab===k?'on':''}" onclick="setHpTab('${k}')">${n}</button>`).join('');
  const list=tracesAll().filter(x=>state.hpTab==='all'||hpTabOf(x)===state.hpTab)
    .slice().sort((a,b)=>(b.t||0)-(a.t||0));
  let html='';
  if(!list.length){
    html=`<div class="hp-empty">这一栏还空着<br>点「↻ 翻到新的一批」让他按人设留点痕迹<br><span style="font-size:10px">本机模拟 · 0 请求</span></div>`;
  } else {
    let day='';
    list.forEach(x=>{
      const d=hpDay(x.t);
      if(d!==day){ day=d; html+=`<div class="hp-day">${d}</div>`; }
      const isQ=['search','find','place','song'].includes(x.type);
      const open=(state.__hpOpen||{})[x.id];
      html+=`<div class="hp-item" onclick="hpToggle('${x.id}')">
        <div class="hp-top"><span class="hp-kind">${traceTypeName(x.type)}</span>
          ${x.src==='api'?'<span>✎ 他写的</span>':''}
          ${!sc?`<span>${esc(roleName(x._rid))}</span>`:''}
          <span class="hp-time">${two(new Date(x.t||Date.now()).getHours())}:${two(new Date(x.t||Date.now()).getMinutes())}</span></div>
        ${isQ?`<div class="hp-query"><span>🔍</span><b>${esc(traceText(x))}</b><span class="hp-go">↗</span></div>`
             :`<div class="hp-title">${esc(traceText(x))}</div>`}
        ${x.note?`<div class="hp-subline">${esc(x.note)}</div>`:''}
        ${open?`<div class="hp-detail">
          ${esc(x.detail||x.note||'没留下别的操作')}<br>
          ${d} ${two(new Date(x.t||Date.now()).getHours())}:${two(new Date(x.t||Date.now()).getMinutes())}
          · ${who?esc(who.name):esc(roleName(x._rid))} 自己的手机里 · 不联网、不跳转
          <div class="hp-acts">
            <button class="btn ghost mini" onclick="event.stopPropagation();traceToMemory('${x.id}')">💌 存进回忆</button>
            <button class="btn ghost mini" onclick="event.stopPropagation();delTrace('${x.id}')">删除</button></div></div>`:''}
      </div>`;
    });
  }
  box.innerHTML=html;
  const foot=$('hpFoot');
  if(foot){
    const aiN=tracesAll().filter(x=>x.src==='api').length;
    foot.innerHTML=`<button class="btn mini" onclick="${state.api.key?'freshTracesAI()':'freshTraces()'}">${state.api.key?'↻ 让他按设定写一批':'↻ 翻到新的一批'}</button>
      ${state.api.key?'<button class="btn ghost mini" onclick="freshTraces()">↻ 本机翻一批（0 请求）</button>':''}
      <button class="btn ghost mini" onclick="clearTraces()">清空</button>
      <span class="hint" style="margin:0;align-self:center">${list.length} 条${aiN?' · 含 '+aiN+' 条他自己写的':''}${state.api.key?' · 按设定写 1 次请求':''}</span>`;
  }
}
/* ============================================================
   ★ 批次28：让痕迹活起来
   1) 让他真的写一批：点了才发 1 次请求，失败/没接/没开开关一律回退本地题库
   2) 痕迹漏到别处：私聊 / 朋友圈 / 自动存回忆，全本地话术、0 请求、不进提示词
   ============================================================ */
const TRACE_GEN_TYPES=['search','cart','order','takeout','note','find'];
const TRACE_NARRATION=/她|他|还开着吗|怎么把|别太直白|说过的|想带|怕太|刻意|没看完|删了又改的关键词/;
/* 生成种子只取本来就进提示词的长期设定与日期备注，不搬聊天原文、不带 Key/号码 */
function traceSeed(){
  const bits=[];
  const mem=(state.memory||'').trim(); if(mem) bits.push('关于她：'+mem.slice(0,220));
  if(state.myName) bits.push('她的称呼：'+String(state.myName).slice(0,20));
  const d=dayContext(); if(d) bits.push('今天的日期与备注：'+String(d).slice(0,220));
  if(state.birthday) bits.push('她的生日：'+state.birthday);
  const ud=(state.userDays||[]).slice(0,3).map(u=>u.name).join('、'); if(ud) bits.push('她在意的日子：'+ud);
  const td=togetherDays(); if(td!=null) bits.push('在一起第 '+td+' 天');
  return bits.join('\n').slice(0,700);
}
/* ★ v67：解析模型输出 类型|归属|内容|顺手写的一句|一点细节
   不再把所有类型压成"搜索框短关键词"：备忘录/订单备注/网页标题各有各的文体，
   只挡真正的通稿腔与任务解释，活人味（半截话、错字、口语、具体细节）一律留着。 */
const TRACE_AD_LIKE=/作为AI|语言模型|根据设定|按照要求|以下是|共\d+条|希望你|祝你|永远|一辈子|命中注定|此生|写一批|不要解释任务/;
function parseTraceGen(out){
  const rows=[];
  String(out||'').split(/\r?\n/).forEach(line=>{
    const a=line.trim().replace(/^[0-9]+[.、)]\s*/,'').replace(/^[-*·]\s*/,'').split('|').map(x=>x.trim());
    if(a.length<3) return;
    const type=a[0]; if(!TRACE_GEN_TYPES_EXT.includes(type)) return;
    const about=a[1]==='self'?'self':'me';
    const text=a[2], note=(a[3]||'').slice(0,60), detail=(a[4]||'').slice(0,90);
    if(!text || TRACE_AD_LIKE.test(text+note+detail)) return;
    const isQuery=(type==='search'||type==='find'||type==='place'||type==='song');
    const max=isQuery?40:(type==='note'?60:50);
    if(text.length>max) return;
    if(isQuery){
      // 搜索框/地址栏/歌名栏：可以是半截词、口语、带地名，但不能是完整抒情句
      if(/[。！？!?]|今天|昨天|其实|因为|所以|心里|想起|想她|觉得/.test(text)) return;
      if(TRACE_NARRATION.test(text) && /想带|怕太|刻意|别太直白|怎么把/.test(text)) return;
    }
    // note / 订单备注允许第一人称半截话与标点，也允许提到"她"，只要不成通稿
    if(TRACE_AD_LIKE.test(text)) return;
    rows.push({type,about,text,note,detail,src:'api'});
  });
  return rows;
}
/* ★ v66：不再按「9 me + 2 self」硬凑；模型写多少用多少，缺口拿本机按人设拼的补 */
function blendTraceGen(rows, rid){
  const ident=traceIdentity((state.roles||[]).find(r=>r.id===rid)||state.roles[0]||{});
  let out=rows.slice(0,12).map(x=>Object.assign({},x));
  if(out.length<9){
    const used=new Set(out.map(x=>x.text));
    makeTracesFor(rid).filter(x=>!used.has(x.text)).slice(0,9-out.length)
      .forEach(x=>out.push({type:x.type,about:x.about,text:x.text,note:x.note,src:'local'}));
  }
  return out.map((x,i)=>({id:'tr_'+Date.now()+'_'+rid+'_'+i, type:x.type, about:x.about, text:x.text,
    note:x.note||'', detail:x.detail||'', src:x.src||'api', t:traceTime(ident,i)}));
}
async function apiTraceGen(rid){
  if(!state.api.key) return null;
  const role=state.roles.find(r=>r.id===(rid||state.cur))||state.roles[0]; if(!role) return null;
  const seed=traceSeed();
  const ident=traceIdentity(role), P=TRACE_PERSONA[ident];
  const sys='你现在是「'+role.name+'」，以下是你的人设，不是任务说明：'+String(role.persona||'').slice(0,500)
    +'\n你的说话风格：'+voiceOf(role).desc
    +(role.catchphrase?('\n你的口癖：「'+role.catchphrase+'」'):'')
    +(worldContext(role,'',[])?('\n世界观：'+worldContext(role,'',[])):'')
    +memoryContext()+addressContext(role,'')
    +'\n'+traceSeed()+'\n'
    +'【你自己的日常】'+ident+'。你工作里常碰到的：'+P.work.slice(0,6).join('、')
    +'；私下会看的：'+P.hobby.slice(0,4).join('、')+'。'
    +'你的说话风格也要渗进备忘录和备注的措辞里，别写成另一个人。\n'
    +'现在要还原的是：**别人拿起你的手机，翻到你最近留下的记录会看到什么**。'
    +'你不是在写文案、不是写给谁看、不是在汇报今天做了什么，就是一个活人随手留下的东西。\n'
    +'严格每行一条，用竖线分五段：类型|归属|内容|顺手写的一句|一点细节。后两段可留空。\n'
    +'类型只能是 search、cart、order、takeout、note、find、place、song；归属 me=跟她有关，self=你自己无关紧要的事。\n'
    +'写 9 到 12 行，me 只占少数（0 到 4 行），有时一整批都不提她也很正常，别硬凑、别每条都绕着她转。\n'
    +'各段怎么写：\n'
    +'· 内容：search/place/song 是你在搜索框真会打进去的东西——可以具体到反常、可以半截没打完、可以带错别字和口语、可以只有地名或型号；'
    +'find 是浏览过的页面标题的样子；note 是你写给自己看的半句话（可以有标点、可以提到她、可以没写完）；'
    +'cart/order/takeout 是商品名或订单标题，后面接你顺手写的一句备注。\n'
    +'· 顺手写的一句：备注栏、订单备注、备忘录里那一行字。像"改了两次关键词""别放贺卡""值班前顺手下的""算了下次再说"这种，'
    +'按你的身份和说话风格来，别每次都是"看了 3 分钟""加了收藏"。\n'
    +'· 一点细节：只有真的需要才写，比如"从别的页面点进来的""隔了一小时又打开""没搜到，换了个词"，不要解释、不要抒情。\n'
    +'【要像活人的地方】具体到不像模板、有半截话和犹豫、时间上碎、大部分跟你无关、跟你有关的那几条只藏在词和备注里；'
    +'符合你的职业作息，别冒出跟你身份无关的东西，也别反复用奶茶、围巾、暖手宝、不要蜡烛、放前台这套。\n'
    +'【不能出现】完整抒情句、内心独白、"她今天…"这种第三人称叙述、每条都围着她转、清单腔、通稿腔、'
    +'任务说明、"作为 AI/语言模型/根据设定"、解释你要干什么、编造你没看过的聊天原文。\n'
    +'语感示例（只示范松弛程度，别照抄内容）：\n'
    +'search|self|三号库 尾盘 补货|打了一半删了|从旧邮件点进来的\n'
    +'note|self|周五那场改到下午了，别忘了|写给自己看的|没写完就锁屏了\n';
  try{
    const base=(state.api.base||API_DEFAULT.base).replace(/\/+$/,'');
    const res=await fetch(base+'/chat/completions',{method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+state.api.key},
      body:JSON.stringify({model:state.api.model||API_DEFAULT.model,
        messages:[{role:'system',content:sys},{role:'user',content:'（现在把这批记录一行行写出来，只输出行，不要别的文字）'}],
        temperature:0.9})});
    const data=await res.json();
    const out=(data.choices&&data.choices[0]&&data.choices[0].message.content||'').trim()||'';
    usageLog('tracegen',sys.length,data,out);
    if(!res.ok || !out) return null;
    const rows=parseTraceGen(out);
    return rows.length?blendTraceGen(rows,rid||state.cur):null;
  }catch(e){ return null; }
}
/* 点按钮才发请求：没接 API / 没开开关 / 失败都是本地题库，明确告知 */
async function freshTracesAI(){
  if(!state.api.key){ setBrowserStatus('没接 API，写不了，仍是本机模拟 · 0 请求'); return; }
  const fr=traceScope()||state.cur||(traceRoles()[0]||{}).id;
  setBrowserStatus('让「'+roleName(fr)+'」按设定写一批…（1 次请求）');
  const list=await apiTraceGen(fr);
  if(!list){ setBrowserStatus('没写成（接口失败 / 格式不对），已按人设本机补 · 0 额外请求'); return; }
  state.tracesBy[fr]=list.map(x=>{const o=Object.assign({},x);delete o._rid;return o;});
  saveTracesBy(); renderBrowser();
  const aiN=list.filter(x=>x.src==='api').length;
  setBrowserStatus('他按设定写了 '+aiN+' 条 · 本次 1 次请求（其余本机按人设补齐）');
}
/* ---------- 痕迹漏到别处 ---------- */
const TRACE_LINK_LINES={
  shy:['…给你点了杯热的，别自己付。','刚顺手下单了那个，别问是谁。','…放前台了，记得拿。'],
  cool:['点了杯热的，放前台。','东西到了，别自己付。','看过了，给你留了一份。'],
  sun:['给你点了少糖去冰的！别客气～','刚刚下单啦，降温前刚好到～','看到那个就想到你，先放着啦～'],
  tsun:['…点了杯热的，别多想。','顺手下的单，不是特意。','放前台了，去拿，哼。'],
  gentle:['给你点了杯热的，别自己付，好吗。','挑了很久，希望刚好是你想要的。','东西快到了，慢慢等就好。'],
  playful:['猜猜前台放了什么～','给你点了杯热的，不许说不用～','刚下单的，被你发现了呀。']
};
function traceLinkToday(){
  const d=dateKey(new Date());
  if(!state.traceLinks || state.traceLinks.date!==d)
    state.traceLinks={date:d,dm:0,moment:0,mention:0,memory:0};
  return state.traceLinks;
}
function renderTraceCfgHint(){
  const el=$('traceCfgHint'); if(!el) return;
  const on=!!state.opts.traceAI, key=!!state.api.key;
  el.textContent = key
    ? '已接 API：「他的手机」页有「✎ 让他按设定写」，点一次 1 次请求，按他的人设、口癖、作息写整批记录；不点就永远 0 请求。'
    : '没接 API：痕迹一直是本机按人设拼的记录，0 请求；接了 API 才会出现「让他按设定写」。';
}
function tracePickMe(rid){
  const list=tracesAll().filter(x=>x.about==='me' && (!rid||x._rid===rid));
  const pref=list.filter(x=>['takeout','order','cart'].includes(x.type));
  return pick(pref.length?pref:list) || null;
}
/* 一天最多：1 条私聊（含「偶尔提起」）、1 条朋友圈、1 张自动回忆卡；安静时段不发 */
function traceLinkTick(where){
  if(!state.opts.traceLink || inQuietHours()) return;
  ensureTraces();
  const log=traceLinkToday();
  const sc=traceScope();
  // ★ v60：不再只认「聊天里选中的那位」。单视图就用他；全部视图从有痕迹、
  //   今天还没联动过的男主里挑一位——别的男主的痕迹也能自己活起来。
  const cand=sc?[sc]:traceRoles().map(r=>r.id).filter(rid=>(state.tracesBy[rid]||[]).length);
  if(!cand.length) return;
  const rid=pick(cand), role=state.roles.find(r=>r.id===rid)||state.roles[0];
  if(!role) return;
  let changed=false;
  const v=voiceOf(role), pool=TRACE_LINK_LINES[v.raw?'shy':(role.voice||'shy')]||TRACE_LINK_LINES.shy;
  const chance = where==='chat' ? 0.5 : 0.3;
  if(!log.dm && Math.random()<chance){
    const x=tracePickMe(rid);
    const line=where==='chat' && Math.random()<0.45
      ? ('…刚在翻'+String(x?x.text:'那个')+'，就想到你了。')
      : pick(pool);
    log.dm=1; if(where==='chat') log.mention=1; changed=true;
    setTimeout(()=>pushPrivateLine(role.id,line.slice(0,90)),1500+Math.random()*900);
  }
  if(!log.moment && Math.random()<0.35){
    const x=tracePickMe(rid);
    const text=momentLocalLine(role,'trace');   // ★ v61：按人设写完整的一句人话，不拼商品清单
    log.moment=1; changed=true;
    const m={id:'m_'+Date.now()+'_trace', rid:role.id, text, photo:-1, imgKey:null,
      t:Date.now(), likes:[], comments:[], official:false, event:'trace'};
    state.moments.push(m); save(LS.moments,state.moments);
  }
  if(state.opts.traceMemory && !log.memory && Math.random()<0.4){
    const x=tracePickMe(rid); if(x){
      log.memory=1; changed=true;
      state.memories.unshift({id:'m_'+Date.now()+'_trace', date:dateKey(new Date()),
        text:('「'+roleName(rid)+'」的痕迹 · '+traceTypeName(x.type)+'：'+traceText(x)+(x.note?'（'+x.note+'）':'')).slice(0,500), imgKey:''});
      save(LS.memories,state.memories);
    }
  }
  if(changed) save(LS.tracelinks,state.traceLinks);
}
function renderBrowser(){
  const tab=state.browserTab==='traces'?'traces':'home';
  const h=$('browserHome'), t=$('browserTracesView');
  if(h) h.classList.toggle('off',tab!=='home');
  if(t) t.classList.toggle('off',tab!=='traces');
  const bar=$('browserTabs'); if(bar){
    bar.querySelectorAll('.br-tab').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
  }
  const u=$('browserUrl');
  if(u && document.activeElement!==u) u.value=BROWSER_SITES[state.browserSite||'home'].url;
  renderBrowserSite(); renderTraces(); renderHisPhone();
}

/* ---------- ★ 批次23：微信式底部四栏 ----------
   「微信」= 会话列表 + 对话两层：点桌面图标直接进当前角色的对话（沿用旧习惯），
   点底部「微信」tab 回到会话列表，跟真微信一致。tab 是平级切换，不压返回栈、0 请求。 */
const WX_TABS=[['wechat','💬','微信'],['contacts','👤','通讯录'],['discover','✦','发现'],['me','♡','我']];
const WX_TAB_OF={chat:'wechat',chatlist:'wechat',groupchat:'wechat',contacts:'contacts',
  discover:'discover',moments:'discover',groups:'discover',me:'me'};
function syncWxTab(view){
  const t=WX_TAB_OF[view]||'wechat';
  state.wxTab=t; save(LS.wxtab,t);
  const box=$('wxTabBar'); if(!box) return;
  [...box.querySelectorAll('.wx-tab')].forEach(b=>b.classList.toggle('on',b.dataset.tab===t));
}
function renderWxTabs(){
  const box=$('wxTabBar'); if(!box) return;
  const unread=Object.values(state.unread||{}).reduce((a,b)=>a+b,0)
    + (state.groups||[]).reduce((a,g)=>a+(g.unread||0),0);
  box.innerHTML=WX_TABS.map(([k,e,n])=>`<button class="wx-tab ${k===state.wxTab?'on':''}" data-tab="${k}"
    onclick="setWxTab('${k}')"><span class="wx-ico">${e}</span><span>${n}</span>${k==='wechat'&&unread>0?`<i class="wx-dot">${unread}</i>`:''}</button>`).join('');
}
function setWxTab(t){
  if(!WX_TABS.some(x=>x[0]===t)) t='wechat';
  state.chatStack=[];                       // 四栏是平级，切栏不叠返回栈
  const map={wechat:'chatListView',contacts:'contactsView',discover:'discoverView',me:'meView'};
  setChatView(map[t],false);
  renderWxTabs();
  if(t==='wechat') renderChatList();
  if(t==='contacts') renderContacts();
  if(t==='discover') renderDiscover();
  if(t==='me') renderMe();
}
function showContacts(record){
  setChatView('contactsView',record);
  renderContacts();
}
function showMoments(record){
  setChatView('momentsView',record);
  renderMoments();
  setTimeout(()=>checkMomentPosts(false), 1200);
}
function showChatView(){
  setChatView('chatView',false);
  state.chatStack=[];
}
/* ★ 打开聊天 App / 点底部「微信」：先到会话列表，跟真微信一样 */
function showChatListView(){
  state.chatStack=[];
  setChatView('chatListView',false);
  renderChatList(); renderWxTabs();
}
/* ★ 通知、名片「发消息」、分享、全局搜索：直接落进某人的对话
   fromList=true 时按返回会先回会话列表，不是直接回桌面 */
function openChatDirect(rid, fromList){
  if(activeApp()!=='chat') openApp('chat');   // 从电话名片/通知/分享跳过来也要先切到聊天 App
  if(rid && (state.roles||[]).some(r=>r.id===rid)) switchRole(rid);
  else showChatView();
  state.chatStack = fromList ? ['chatlist'] : [];
  clearUnread(state.cur); renderChat(); renderWxTabs();
}
function openGroupDirect(gid){
  openApp('chat'); showGroupChat(gid,false);
  state.chatStack=['chatlist']; renderWxTabs();
}
function showGroups(record){
  setChatView('groupsView',record);
  renderGroups();
}
function showGroupChat(gid, record){
  if(gid){ state.curGroup=gid; save(LS.curgroup,state.curGroup); }
  if(!groupOf(state.curGroup)){ showGroups(false); return; }
  setChatView('groupChatView',record);
  clearGroupUnread(state.curGroup); renderGroupChat();
}
/* ---------- 「微信」栏：会话列表（共用 state.chats / state.groupChats / 未读角标） ---------- */
function renderChatList(){
  const box=$('chatListBody'); if(!box) return;
  const q=String(($('clSearchInput')&&$('clSearchInput').value)||'').trim().toLowerCase();
  const unreadAll=Object.values(state.unread||{}).reduce((a,b)=>a+b,0)
    + (state.groups||[]).reduce((a,g)=>a+(g.unread||0),0);
  const head=$('clHeadTitle');
  if(head) head.textContent='微信'+(unreadAll?'('+unreadAll+')':'');
  let rows=sortedRoles().map(r=>{
    const list=chatsFor(r.id), lm=list.length?list[list.length-1]:null;
    const last=lm?(lm.who==='me'?'我：':'')+msgDigest(lm):(r.greeting||'还没有消息');
    const t=lm?new Date(lm.t):null;
    const un=state.unread[r.id]||0;
    const time=t?(t.toDateString()===new Date().toDateString()
      ? two(t.getHours())+':'+two(t.getMinutes())
      : (t.getMonth()+1)+'/'+t.getDate()):'';
    return `<div class="cl-row ${r.id===state.cur?'cur':''} ${r.pin?'pinned':''}" data-text="${esc((r.name||'')+' '+last).toLowerCase()}"
      onclick="openListChat('${r.id}')">
      <div class="cl-av">${avatarHTML(r,46)}${un?`<i class="cl-dot">${un}</i>`:''}</div>
      <div class="cl-mid"><div class="cl-name">${esc(r.name)}${r.pin?'<span class="pin-tag">📌</span>':''}</div>
        <div class="cl-last">${esc(last)}</div></div>
      <div class="cl-time">${time}</div>
    </div>`;
  });
  const gr=(state.groups||[]).map(g=>{
    const list=(state.groupChats||{})[g.id]||[], lm=list.length?list[list.length-1]:null;
    const last=lm?((lm.who==='me'?'我：':'')+msgDigest(lm)):'还没有消息';
    const un=g.unread||0;
    return `<div class="cl-row" data-text="${esc((g.name||'')+' '+last).toLowerCase()}" onclick="openListGroup('${g.id}')">
      <div class="cl-av cl-av-group"><span>群</span>${un?`<i class="cl-dot">${un}</i>`:''}</div>
      <div class="cl-mid"><div class="cl-name">${esc(g.name)}</div><div class="cl-last">${esc(last)}</div></div>
      <div class="cl-time">${g.mute?'<span class="cl-mute">✧</span>':''}</div>
    </div>`;
  });
  const all=rows.concat(gr).filter(x=>!q || (x.match(/data-text="([^"]*)"/)||[,''])[1].includes(q));
  box.innerHTML=all.join('') || '<div class="ph-empty">'+(q?'没有匹配的会话':'还没有会话')+'</div>';
  renderWxTabs();   // 底栏「微信」的总未读角标跟着一起变
}
function toggleClSearch(){
  const b=$('clSearch'); if(!b) return;
  b.classList.toggle('on');
  $('clPlus').classList.remove('on');
  if(b.classList.contains('on')){ $('clSearchInput').value=''; $('clSearchInput').focus(); renderChatList(); }
  else renderChatList();
}
function toggleClPlus(){
  const b=$('clPlus'); if(!b) return;
  b.classList.toggle('on');
  $('clSearch').classList.remove('on');
  $('clSearchInput').value=''; renderChatList();
}
function clPlusGo(k){
  $('clPlus').classList.remove('on');
  if(k==='group') showGroups();
  if(k==='phone'){ openApp('phone'); setPhoneTab('contacts'); }
  if(k==='me') setWxTab('me');
}
function closeClLogin(){
  const el=$('clLogin'); if(el) el.classList.add('off');
  save(LS.cllogin,true);
}
function applyClLogin(){
  const el=$('clLogin'); if(el) el.classList.toggle('off', load(LS.cllogin,false)===true);
}
function openListChat(id){ openChatDirect(id,true); }
function openListGroup(gid){ showGroupChat(gid,false); state.chatStack=['chatlist']; renderWxTabs(); }

/* ---------- 「发现」栏：只是入口，不复制功能、不占桌面图标 ---------- */
/* ★ 语音/视频通话收进「＋」面板，头部不再挤一排按钮 */
function panelCall(video){ closeChatPanel(); startCall(state.cur,!!video); }
function renderDiscover(){
  const box=$('discoverList'); if(!box) return;
  box.innerHTML=`
    <div class="dc-item" onclick="showMoments()"><span class="dc-ico dc-moments"></span><b>朋友圈</b><span class="dc-sub">发动态 · 看他点赞评论</span><span class="dc-arrow">›</span></div>
    <div class="dc-item" onclick="openApp('phone')"><span class="dc-ico dc-phone"></span><b>打电话</b><span class="dc-sub">最近通话 · 联系人 · 拨号盘</span><span class="dc-arrow">›</span></div>
    <div class="dc-item" onclick="meJump('theme')"><span class="dc-ico dc-theme"></span><b>主题与壁纸</b><span class="dc-sub">8 套风格包 · 整套换肤</span><span class="dc-arrow">›</span></div>
    <div class="hint" style="text-align:center;margin-top:18px;line-height:1.9">这些都在聊天和电话里，不占桌面图标<br>朋友圈、群聊仍是原来的功能，只换了入口</div>`;
}

/* ---------- 「我」栏：模拟我自己的资料卡（做得像真的，纯本机 0 请求） ---------- */
const ME_DEFAULT_SIGN='今天也要被好好喜欢。';
function meNick(){ return String((state.me||{}).nickname||'').trim() || state.myName || '我'; }
function meWxid(){ return String((state.me||{}).wxid||'').trim(); }
function meSign(){ return String((state.me||{}).sign||'').trim() || ME_DEFAULT_SIGN; }
function meAvatarUrl(){ return state.images['myavatar']||''; }
function meAvatarHTML(){
  const u=meAvatarUrl();
  return `<img src="${esc(u||ME_DEFAULT_AVATAR)}" alt="">`;
}
/* 装饰用伪二维码：纯 CSS 点阵，不编码任何真实数据、不联网、不扫码 */
function meQrHTML(){
  let cells='';
  for(let i=0;i<121;i++){
    const x=i%11,y=Math.floor(i/11);
    const corner=(x<3&&y<3)||(x>7&&y<3)||(x<3&&y>7);
    const on=corner ? ((x+y)%2===0||x===1||y===1) : ((x*7+y*11+(x*y)%5)%3!==0);
    cells+=`<i class="${on?'on':''}"></i>`;
  }
  return `<div class="me-qr">${cells}</div>`;
}
function renderMe(){
  const box=$('meBody'); if(!box) return;
  const me=state.me||{};
  box.innerHTML=`
    <div class="me-hero">
      <div class="me-hero-glow"></div><div class="me-hero-ring"></div>
      <div class="me-av" onclick="$('meAvatarFile').click()" title="点一下换我的头像">${meAvatarHTML()}</div>
      <div class="me-hero-txt"><div class="me-nick">${esc(meNick())}</div>
        <div class="me-wxid">${meWxid()?'微信号：'+esc(meWxid()):'还没填微信号'}</div></div>
      <div class="me-qr-wrap" title="装饰用，不含真实数据">${meQrHTML()}</div>
    </div>
    <div class="me-sign"><span>✎</span>${esc(meSign())}</div>
    <div class="card me-card">
      <h3>✦ 我的资料 <span class="hint" style="margin:0;font-weight:400">只存在这台手机</span></h3>
      <div class="me-field"><span>昵称</span><input class="inp" id="meNickname" maxlength="16" value="${esc(me.nickname||'')}" placeholder="他想怎么叫你" oninput="saveMeField('nickname',this.value)"></div>
      <div class="me-field"><span>微信号</span><input class="inp" id="meWxid" maxlength="24" value="${esc(me.wxid||'')}" placeholder="比如：milk_1999" oninput="saveMeField('wxid',this.value)"></div>
      <div class="me-field"><span>签名</span><input class="inp" id="meSign" maxlength="40" value="${esc(me.sign||'')}" placeholder="${ME_DEFAULT_SIGN}" oninput="saveMeField('sign',this.value)"></div>
      <div class="me-field"><span>地区</span><input class="inp" id="meRegion" maxlength="20" value="${esc(me.region||'')}" placeholder="比如：湖北 荆州" oninput="saveMeField('region',this.value)"></div>
      <div class="row" style="margin-top:10px;flex-wrap:wrap;gap:7px;align-items:center">
        <label class="btn ghost mini" for="meAvatarFile">🖼 换我的头像</label>
        <input type="file" id="meAvatarFile" accept="image/*" class="hidden-file" onchange="pickMeAvatar(this)" oncancel="onFileCancel()">
        <button class="btn ghost mini" onclick="removeMeAvatar()">恢复默认</button>
        <span class="hint" id="meStatus" style="margin:0">${esc(me.region||'')?'地区：'+esc(me.region):'点上方头像也能换图'}</span>
      </div>
      <label class="save-check" style="margin-top:10px"><input type="checkbox" id="meIntoCtx" ${me.intoCtx?'checked':''} onchange="toggleMeCtx(this.checked)">
        ★ 让他用这里的昵称/签名叫我（默认关）</label>
      <div class="hint" style="line-height:1.8">默认<b>完全不进提示词</b>，只是手机里那张名片；开了才把昵称和签名并进已有的「关于我」上下文，<b>不多发一次请求</b>，也不会替你改设置里那个全局称呼。</div>
    </div>
    <div class="card me-card">
      <h3>✧ 常用</h3>
      <div class="me-link" onclick="meJump('theme')"><span>✿ 主题与壁纸</span><span class="dc-arrow">›</span></div>
      <div class="me-link" onclick="meJump('settings')"><span>⚙ 设置</span><span class="dc-arrow">›</span></div>
      <div class="me-link" onclick="meJump('usage')"><span>▤ 用量看板</span><span class="dc-arrow">›</span></div>
      <div class="me-link" onclick="meJump('save')"><span>⇩ 存读档</span><span class="dc-arrow">›</span></div>
      <div class="me-link" onclick="meJump('about')"><span>☁ 关于本机</span><span class="dc-arrow">›</span></div>
    </div>
    <div class="hint" style="text-align:center;line-height:1.9;margin:6px 0 14px">头像、昵称、微信号、签名、地区都是本机数据<br>随存读档导出导入 · 不上传 · 0 请求</div>`;
}
function saveMeField(k,v){
  state.me=state.me||{}; state.me[k]=String(v||'').slice(0,40);
  save(LS.me,state.me);
  const el=$('meStatus'); if(el) el.textContent='已保存 ✓';
  if(k==='nickname'||k==='wxid'||k==='sign') renderMeHeroOnly();
}
/* 打字时不重画整个卡片（会丢焦点），只更新头图和签名 */
function renderMeHeroOnly(){
  const a=document.querySelector('#meBody .me-nick'), b=document.querySelector('#meBody .me-wxid'), c=document.querySelector('#meBody .me-sign');
  if(a) a.textContent=meNick();
  if(b) b.textContent=meWxid()?'微信号：'+meWxid():'还没填微信号';
  if(c) c.innerHTML='<span>✎</span>'+esc(meSign());
}
function toggleMeCtx(on){
  state.me=state.me||{}; state.me.intoCtx=!!on; save(LS.me,state.me);
  const el=$('meStatus'); if(el) el.textContent=on?'已开 · 昵称和签名会并进「关于我」':'已关 · 资料卡不进提示词';
}
function pickMeAvatar(input){
  const f=(input.files||[])[0]; input.value='';
  if(!f){ return; }
  const old=state.images['myavatar'];
  if(old) URL.revokeObjectURL(old);
  state.images['myavatar']=URL.createObjectURL(f);
  imgPut({key:'myavatar',blob:f}).catch(()=>{});
  const av=document.querySelector('#meBody .me-av'); if(av) av.innerHTML=meAvatarHTML();
  const el=$('meStatus'); if(el) el.textContent='头像换好啦 ✦';
}
function removeMeAvatar(){
  const old=state.images['myavatar'];
  if(old){ URL.revokeObjectURL(old); delete state.images['myavatar']; }
  imgDel('myavatar').catch(()=>{});
  const av=document.querySelector('#meBody .me-av'); if(av) av.innerHTML=meAvatarHTML();
  const el=$('meStatus'); if(el) el.textContent='已恢复默认头像';
}
function meJump(where){
  openApp('settings');
  const kw={theme:'主题',settings:'',usage:'用量看板',save:'存读档',about:'关于'}[where]||'';
  if(where==='about'){ setSetTab('about'); return; }
  if(where==='settings'){ setSetTab('all'); return; }
  if(where==='theme') setSetTab('look',true);
  if(where==='usage'||where==='save') setSetTab('data',true);
  if(kw) gotoSetTitle(kw);
}


/* ========== 批次21：每个男主一个可自定义号码 ==========
   初始按联系人顺序给 1、2、3…，之后随便改成生日 / 11 位 / 带 * # 都行。
   纯本机字符串，不拨真号、不进提示词、0 请求，随 LS.roles 一起导出导入。 */
const TEL_MAX=20;
function telOf(r){ return r && r.tel!=null ? String(r.tel).trim() : ''; }
function cleanTel(v){ return String(v==null?'':v).replace(/[^0-9*#]/g,'').slice(0,TEL_MAX); }
function usedTels(exceptId){ return state.roles.filter(r=>r.id!==exceptId).map(telOf).filter(Boolean); }
function nextTelNum(){
  const used=new Set(usedTels()); let n=1;
  while(used.has(String(n))) n++;
  return String(n);
}
/* 老存档 / 导入的存档里没有 tel 字段：按顺序补最小未用编号，不会一升级就拨不通 */
function normalizeRoleTels(saveToo){
  let changed=false; const seen=new Set();
  (state.roles||[]).forEach(r=>{
    if(!r) return;
    let t=cleanTel(r.tel);
    if(!t||seen.has(t)){ let n=1; while(seen.has(String(n))||usedTels().includes(String(n))) n++; t=String(n); }
    seen.add(t);
    if(r.tel!==t){ r.tel=t; changed=true; }
  });
  if(changed&&saveToo) save(LS.roles,state.roles);
  return changed;
}
/* 把号码填进拨号盘（联系人/名片点号码时用，不直接拨，跟真手机一样） */
function dialFill(num){
  dialNum=cleanTel(num);
  setPhoneTab('dial');            // 先切 tab，再开 App，打开就是拨号盘那一屏
  openApp('phone');
  renderDialNum();
  setTextStatus('dialStatus','已填好号码，点「📞 拨打」或「📹 视频」',false);
}
function copyTel(id){
  const r=state.roles.find(x=>x.id===id), t=r?telOf(r):'';
  if(!t) return;
  const ok=()=>{ const el=$('pvTelHint'); if(el) el.textContent='号码已复制 ✦'; };
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok).catch(ok);
  else{
    const ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta);
    ta.select(); try{ document.execCommand('copy'); }catch(e){} ta.remove(); ok();
  }
}
/* 按完整号码找人：不再按 1~N 序号，号码就是号码 */
function roleByTel(num){
  const t=cleanTel(num); if(!t) return null;
  return state.roles.find(r=>telOf(r)===t) || null;
}

function sortedRoles(){ return state.roles.slice().sort((a,b)=>(!!b.pin)-(!!a.pin)); }
/* 联系人行：聊天「发现」与电话「联系人」共用同一份角色数据，不复制 */
function contactRowHTML(r, mode){
  const list = chatsFor(r.id);
  const lm = list.length ? list[list.length-1] : null;
  const last = lm ? (lm.who==='me'?'我：':'') + msgDigest(lm) : (r.greeting||'还没有消息');
  const tap = mode==='phone' ? `showPortrait('${r.id}')` : `switchRole('${r.id}')`;
  return `<div class="contact-row ${r.id===state.cur?'cur':''}" onclick="${tap}">
    <div class="contact-av" onclick="event.stopPropagation();showPortrait('${r.id}')">${avatarHTML(r,46)}</div>
    <div class="contact-info">
      <div class="contact-name">${esc(r.name)}${worldBadge(r)}${r.pin?'<span class="pin-tag">📌 置顶</span>':''}</div>
      <div class="contact-tel" title="点一下把号码填进拨号盘" onclick="event.stopPropagation();dialFill('${esc(telOf(r))}')">☎ ${esc(telOf(r))}</div>
      <div class="contact-last">${esc(last)}</div>
    </div>
    <button class="contact-call" title="语音通话" onclick="event.stopPropagation();startCall('${r.id}',false)">📞</button>
    <button class="contact-call" title="视频通话" onclick="event.stopPropagation();startCall('${r.id}',true)">📹</button>
    ${(state.unread[r.id]||0)>0?`<div class="contact-dot">${state.unread[r.id]}</div>`:''}
    ${r.id===state.cur?'<div class="contact-badge">对话中</div>':''}
  </div>`;
}
function renderContacts(){
  const box=$('contactList'); if(!box) return;
  const entries = `<div class="wx-entries">
    <div class="wx-entry" onclick="showGroups()"><span class="we-ico we-group">👥</span><b>群聊</b>
      <span class="we-sub">${(state.groups||[]).length?(state.groups||[]).length+' 个群':'拉个群，让他们依次回一句'}</span><span class="dc-arrow">›</span></div>
    <div class="wx-entry" onclick="clPlusGo('phone')"><span class="we-ico we-phone">📞</span><b>打电话</b>
      <span class="we-sub">最近通话 · 联系人 · 拨号盘</span><span class="dc-arrow">›</span></div>
  </div><div class="cl-section">我的联系人</div>`;
  box.innerHTML = entries + sortedRoles().map(r=>contactRowHTML(r,'chat')).join('')
    + '<div class="hint" style="text-align:center;margin-top:14px">点头像看立绘 · 📞/📹 打给他 · 群聊在上面的功能行 · 拨号盘在桌面的「📞 电话」里</div>';
}

/* ========== 批次22：独立「📞 电话」App ==========
   三 tab 跟真手机一样：最近通话 / 联系人 / 拨号盘。tab 本身不压返回栈、不联网。
   与聊天共用 state.roles / state.calls / state.chats，只换一屏入口，不复制数据。 */
const PHONE_TABS=[['recents','🕘','最近通话'],['contacts','👤','联系人'],['dial','⌨️','拨号盘']];
function setPhoneTab(t){
  if(!PHONE_TABS.some(x=>x[0]===t)) t='recents';
  state.phoneTab=t; save(LS.phonetab,t);
  renderPhone();
}
function renderPhone(){
  const t=PHONE_TABS.some(x=>x[0]===state.phoneTab)?state.phoneTab:'recents';
  [['phoneRecents','recents'],['phoneContacts','contacts'],['phoneDial','dial']].forEach(([id,k])=>{
    const el=$(id); if(el) el.classList.toggle('off',k!==t);
  });
  const tabs=$('phoneTabs');
  if(tabs) tabs.innerHTML=PHONE_TABS.map(([k,e,n])=>
    `<button class="ph-tab ${k===t?'on':''}" onclick="setPhoneTab('${k}')"><span>${e}</span>${n}</button>`).join('');
  renderCallRecents();
  const cl=$('phoneContactList');
  if(cl) cl.innerHTML=sortedRoles().map(r=>contactRowHTML(r,'phone')).join('')
    + '<div class="hint" style="text-align:center;margin-top:14px">点一行看名片 · 点号码跳到拨号盘 · 📞/📹 直接打</div>';
  renderDialNum();
}
function phoneMsgTo(id){ closePortrait(); openChatDirect(id); }
function phoneCallFromPortrait(id, video){ closePortrait(); startCall(id, video); }
function renderDialCand(){
  const el=$('dialCand'); if(!el) return;
  el.innerHTML=sortedRoles().map(r=>`${esc(telOf(r))} · ${esc(r.name)}`).join('　');
}
function renderCallRecents(){
  const box=$('callRecents'); if(!box) return;
  const arr=(state.calls||[]).slice(-6).reverse();
  box.innerHTML = arr.length ? arr.map(c=>{
    const d=new Date(c.t);
    return `<div class="rec-item" onclick="startCall('${esc(c.rid)}',${!!c.video})">
      <span>${c.video?'📹':'📞'}</span><span class="ri-t">${esc(c.name||'他')} · ${fmtDur(c.dur||0)}</span>
      <span class="hint" style="margin:0">${two(d.getMonth()+1)}/${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}</span></div>`;
  }).join('') : '<div class="hint">还没有通话，去聊天头点 📞 / 📹，或切到「⌨️ 拨号盘」打给他</div>';
}
function clearCalls(){
  if(!confirm('清空最近通话？（已经落在聊天里的通话气泡不会删）')) return;
  state.calls=[]; save(LS.calls,state.calls); renderCallRecents();
}
function dialKey(k){
  if(dialNum.length>=TEL_MAX) return;
  dialNum+=k; renderDialNum();
}
function dialBack(){ dialNum=dialNum.slice(0,-1); renderDialNum(); }
function renderDialNum(){
  const el=$('dialNum'); if(el) el.textContent=dialNum||'—';
  renderDialCand();
}
function dialCall(video){
  if(!dialNum){ setTextStatus('dialStatus','先按号码，或点联系人那行号码',true); return; }
  const r=roleByTel(dialNum);
  if(!r){ setTextStatus('dialStatus','没有这个号码的联系人',true); return; }
  dialNum=''; renderDialNum();
  startCall(r.id,video);
}
function showPortrait(id){
  const r=state.roles.find(x=>x.id===id); if(!r) return;
  const t=telOf(r);
  $('pvContent').innerHTML = portraitHTML(r,200) + `
    <div class="pv-tel">
      <span class="pv-tel-n">☎ ${esc(t)}</span>
      <button class="btn mini" onclick="event.stopPropagation();phoneCallFromPortrait('${r.id}',false)">📞 语音</button>
      <button class="btn mini" onclick="event.stopPropagation();phoneCallFromPortrait('${r.id}',true)">📹 视频</button>
      <button class="btn ghost mini" onclick="event.stopPropagation();phoneMsgTo('${r.id}')">💬 发消息</button>
      <button class="btn ghost mini" onclick="event.stopPropagation();dialFill('${esc(t)}')">填到拨号盘</button>
      <button class="btn ghost mini" onclick="event.stopPropagation();copyTel('${r.id}')">复制</button>
      <div class="hint" id="pvTelHint" style="margin:4px 0 0">号码可以自己在「设置 → 角色」里改</div>
    </div>`;
  $('pvName').textContent = r.name;
  $('portraitView').classList.add('on');
}
function closePortrait(){ $('portraitView').classList.remove('on'); }
function pushMsg(who, text){ chatsFor(state.cur).push({who,text,t:Date.now()}); saveChats(); renderChat(); }
/* ============================================================
   ★ v68：他也能引用「她说过的话」
   引用条挂在他第一条回复气泡上，点一下跳回原句；
   本机档与 API 档都有内容呼应，0 额外请求、不动稳定前缀。
   ============================================================ */
/* 只从「他现在真能看见的历史」里挑，且必须与本轮话题接得上；接不上就干脆不引 */
function quoteTopicScore(text, topic){
  const norm=x=>String(x||'').toLowerCase().replace(/[\s\p{P}\p{S}]/gu,'');
  const a=norm(text), b=norm(topic);
  if(a.length<2||b.length<2) return 0;
  const grams=x=>{const set=new Set();for(let i=0;i<x.length-1;i++)set.add(x.slice(i,i+2));return set;};
  const ga=grams(a), gb=grams(b); let hit=0;
  ga.forEach(g=>{if(gb.has(g))hit++;});
  // 中文 2-gram 交集占比；再给"明确同词"一点加权
  let sc=hit/Math.max(3,Math.min(ga.size,gb.size));
  if(hit>=2) sc+=0.12;
  return sc;
}
function decideHerQuote(roleId, userText){
  const arr=chatsFor(roleId)||[];
  if(arr.length<8) return null;
  // 冷却：约五轮内不重复，不像每轮挂牌子
  let last=-1;
  for(let i=arr.length-1;i>=0;i--){ if(arr[i].who==='role'&&arr[i].q&&arr[i].q.who==='me'){ last=i; break; } }
  const gap = last<0 ? arr.length : arr.length-1-last;
  if(gap<10) return null;
  if(Math.random() > (last<0?0.32:Math.min(0.28,0.06+gap*0.008))) return null;
  // 本轮话题只取「她刚说的这句」＋最近他回的话（他不进候选池，不会自匹配）
  // ★ 不能把候选句本身混进话题，否则每句都跟"自己"高度相关，等于又变回随机乱引
  const recent=arr.slice(-Math.max(8,Math.min(ctxN(),40)));
  const topic=(String(userText||'')+' '+recent.filter(m=>m.who==='role').slice(-2)
    .map(m=>msgDigestBody(m)||'').join(' ')).slice(0,400);
  const visible=recent.slice(0,-1);
  const used=new Set(arr.filter(m=>m.q&&m.q.who==='me').map(m=>m.q.t));
  const cands=visible.filter(m=>m.who==='me'&&!m.revoked&&(!m.type||m.type==='text')
    &&m.text&&String(m.text).trim().length>=6&&String(m.text).trim().length<=42
    &&!/^\[/.test(String(m.text))
    &&!/^(在吗|在不在|嗯+|好+|哈哈+|早|晚安|收到|好的|好吧|随便说点什么)/.test(String(m.text).trim())
    &&String(m.text).trim()!==String(userText||'').trim()
    &&!used.has(m.t));
  if(!cands.length) return null;
  // ★ 关键：不是随机抽一句，而是按"这句和现在聊的事接不接得上"打分；接不上就这一轮不引
  let best=null, bestScore=0;
  cands.forEach(m=>{ const sc=quoteTopicScore(m.text,topic); if(sc>bestScore){bestScore=sc;best=m;} });
  if(!best || bestScore<0.14) return null;
  return {who:'me', t:best.t||0, d:String(best.text).trim().slice(0,60), name:'我',
          why:String(userText||'').trim().slice(0,60)};
}
/* API 档：只进本轮补充段，稳定前缀逐字不变 */
function herQuoteHint(q){
  if(!q) return '';
  return '【这一轮你会引用她以前说的一句话】她刚说的是「'+(q.why||'')+'」，你想起她以前说过「'+q.d+'」，'
    +'这次的回复会带着这句的引用条发出去。请像真人那样把两件事自然接上——因为刚聊到、忽然想起、顺手翻到都行；'
    +'要是实在接不上，就只顺着她刚说的回，别硬扯旧话。'
    +'别把整句原样背一遍，别解释"我引用了你这句话"，别写"你之前说过"，别念格式，别生硬。';
}
/* 本机档：按他的说话风格，拿那句话的具体内容起个头，再接原本的回复 */
const LOCAL_QUOTE_LEAD={
  shy:['刚又看到「%s」，…还记着。','翻到「%s」这句，愣了一下。'],
  cool:['「%s」——这句我记着。','刚翻到「%s」。'],
  sun:['诶，「%s」，我刚又看到这句了～','「%s」！忽然想起来这个～'],
  tsun:['…「%s」，谁让你当初说这个的。','「%s」，还留着呢。'],
  gentle:['刚看到「%s」，心里软了一下。','「%s」这句，我一直记着。'],
  playful:['哟，「%s」——被我翻到了吧。','抓到一句：「%s」。']
};
/* 本机档：呼应句必须自洽——想起旧话 → 回到她刚说的这句，不再拼一条无关的兜底回复 */
const LOCAL_QUOTE_BRIDGE={
  shy:['…你刚说的这句，我也在听。','所以现在这句，我记着。'],
  cool:['你刚说的，听到了。','现在这句，说吧。'],
  sun:['你刚说的这个我也想知道～','好啦，现在这句呢，我在听～'],
  tsun:['…哼，你刚说的我可听着呢。','行了，现在这句说吧。'],
  gentle:['你刚说的，慢慢讲，我在。','现在这句，我听着。'],
  playful:['哟，那现在这句呢？','好啦，刚说的那句我听着呢～']
};
function localQuoteBridge(role){
  const v=voiceOf(role), pool=LOCAL_QUOTE_BRIDGE[v.id]||LOCAL_QUOTE_BRIDGE.gentle;
  return pick(pool);
}
function localQuoteReply(role, q, clean){
  // 兜底回复若已经在聊同一件事（词面有交集），才接在后面；否则用自洽的桥
  const sc=quoteTopicScore(clean, q.d+' '+(q.why||''));
  return localQuoteLead(role,q) + (sc>=0.14 ? String(clean) : localQuoteBridge(role));
}
function localQuoteLead(role, q){
  if(!q) return '';
  const v=voiceOf(role), pool=LOCAL_QUOTE_LEAD[v.id]||LOCAL_QUOTE_LEAD.gentle;
  return pick(pool).replace('%s', q.d.replace(/[。！？…～、，]/g,'').slice(0,14));
}
function quoteHint(){
  return '如果她连续发了几条，请当成一段话整体回应，不要逐条重复回；如果某条带「[引用…]」前缀，表示那句旧话被提起来了（她引用你、或你引用她都算），自然接住就好，别把引用格式念出来；「[表情包：名字]」表示她发了个表情，请按名字的意思自然接话，别念格式；「[分享 来源：域名]」是她分享的一条链接和她写的一句感想，你只能看到来源、域名、那句和链接本身，读不到帖子正文，请按人设自然接住那句，别声称读过全文、别念格式。';
}
function msgDigest(m){
  // 他引用她的条不再回灌进历史，否则模型会把「每轮都挂引用」当范文照抄
  const pre = (m.q && m.q.who!=='me') ? '[引用 '+m.q.name+'：「'+(m.q.d||'').slice(0,40)+'」] ' : '';
  return pre + msgDigestBody(m);
}
function msgDigestBody(m){
  if(m.revoked) return '[已撤回的消息]';
  if(m.type==='image'){
    const who=m.who==='role'?'他发来的图片':'图片';
    const t=tagInfo(tagOf(m.imgKey||''));
    if(t){ const k=m.imgKey||''; const pr=photoRoleOf(k);
      return '['+who+'：'+t.hint
        +(t.owner==='role'?('（画面里是'+(roleName(pr)||'他')+'本人'+(pr&&pr!==(m.roleId||state.cur)?'，不是当前这位':'')+'）'):t.owner==='us'?'（他和她的合照）':'')
        + (pr&&roleName(pr)?('〔'+roleName(pr)+'的照片〕'):'') +']'; }
    if(m.tagHint) return '['+who+'：'+m.tagHint+']';
    if(m.photo!=null && PHOTOS[m.photo]) return '['+who+'：一张照片（'+PHOTOS[m.photo].cap+'）]';
    return '['+who+']';
  }
  if(m.type==='sticker'){ const f=stickerInfo(m.stk); return '[表情包：'+(f?f.name:'一个表情')+']'; }
  if(m.type==='voice') return (m.asrText && m.who!=='role') ? '[语音] 她说：'+m.asrText : '[语音]';
  if(m.type==='call') return '['+(m.video?'视频':'语音')+'通话 '+fmtDur(m.dur||0)+']';
  if(m.type==='nyletter') return '[💌 跨年信：'+String(m.text||'').slice(0,30)+'…（点开看信）]';
  if(m.type==='share') return '[分享 '+String(m.src||'网页')+'：'+shareDomain(m.url||'')+'] '+(m.note||'')+'（链接：'+String(m.url||'').slice(0,120)+'）';
  if(m.type==='gift') return '[礼物] '+(m.giftName||'一份礼物');
  if(m.type==='redpacket') return '[红包] '+(m.note||'');
  if(m.type==='transfer') return '[转账] ¥'+fmtMoney(+m.amt||0);
  return m.text||'';
}
function sendMsg(){
  const inp = $('chatInput'), text = inp.value.trim();
  if(!text) return;
  inp.value = ''; syncChatFoot(); closeMsgMenu();
  const q=takeQuote();
  const msg={who:'me', text, t:Date.now()}; if(q) msg.q=q;
  chatsFor(state.cur).push(msg); saveChats(); renderChat();
  ctxCallScan(text,'me');            // ★ v48：刚发的这句里有没有「打给我 / 听你声音」
  queueTextReply(text, msg);
}
/* ★ 统一的"让男主回一轮"：文字和图片都走这里
   visionKey 不为空 = 这条是本机图片，接了支持视觉的模型就把图一起发过去真识图 */
const STICKER_REPLIES = {
  shy:['（看了那个表情好一会儿）…嗯，我懂。','…收到了。'],
  cool:['嗯，看到了。','收到。'], sun:['哈哈这个表情好可爱～'],
  tsun:['…谁让你发这个的。哼，我看了。','就发个表情？'],
  gentle:['看到了，慢慢说，我在。'], playful:['哟，用表情包敷衍我呀？']
};
function askRole(userText, visionKey, tagHint, giftName, excludeMsgs, apiText){
  const roleId = state.cur;
  const herQ = visionKey ? null : decideHerQuote(roleId, apiText||userText);
  const typing = showTyping();
  const delay = 1000 + Math.random()*1000;
  setTimeout(async ()=>{
    const role = state.roles.find(x=>x.id===roleId) || curRole();
    let reply = null, fromApi = false;
    // ★ 看不到图又没标签：别花一次请求让模型凭空猜图里有什么；直接走本地话术
    const canSee = !!(state.opts.vision && visionKey && (state.images[visionKey]||state.stickerImgs[visionKey]));
    const skipApi = !!(visionKey && !tagHint && !canSee);
    if(state.api.key && !skipApi) reply = await apiReply(apiText||userText, role, roleId, visionKey, tagHint, excludeMsgs||[], {herQuote:herQ});
    if(reply) fromApi = true;
    else if(giftName) reply = pick(GIFT_REPLIES[(role&&role.voice)]||GIFT_REPLIES.shy);
    else if(tagHint==='sticker') reply = pick(STICKER_REPLIES[(role&&role.voice)]||STICKER_REPLIES.shy);
    else reply = visionKey ? (taggedPhotoReply(role, visionKey) || photoReply(role)) : localReply(userText, role);
    const parsed = fromApi ? parseApiActions(reply) : {text:reply, actions:[]};
    let clean = parsed.text || reply;
    if(herQ && !fromApi && !giftName && !visionKey) clean = localQuoteReply(role, herQ, clean);
    removeTyping();
    markReadOnReply(roleId);
    await deliverRoleReply(roleId, clean, herQ);
    if(!visionKey && !giftName) autoRoleActions(roleId, userText, fromApi, parsed.actions);
    if(fromApi) maybeDistill(roleId);
  }, delay);
}
/* ★ 不接 API 时的"节日/生日/小记"感知话术：按说话风格加口癖，绝不假装有 AI */
const DAY_LINES = {
  birthday:['生日快乐。今天的主角是你，别的都先放一放。','生日快乐呀，许愿的时候记得也算我一份。','祝你生日快乐。想把今天所有好的都留给你。'],
  love:['情人节快乐。…这句话我练了一路，才敢发给你。','今天这种日子，就允许我直说一次吧：我很喜欢你。','今天这种日子，想说的话很多，最要紧的一句是：我很想你。'],
  festival:['节日快乐。有没有好好吃饭？','今天过节呢，别一个人待着太久。','节日快乐呀，愿你今天轻轻松松的。'],
  holiday:['放假了就别绷着啦，好好歇一天。','休息日，宜睡懒觉、宜发呆、宜理我一下。','假期快乐，今天不用赶时间。'],
  note:['看到你写的小记了。','你今天记的那件事，我一直想着呢。','小记我看到了，别太累，好吗？'],
  period:['今天别逞强，难受就跟我讲。','听说你这几天不太舒服，热水和我在，都在。','今天别碰冰的，也别一个人扛着。'],
  idle:['在干嘛？忽然有点想你。','刚才走神了一下，想到你了。','…也没什么事，就是想跟你说句话。']
};
function dayReply(role, userText){
  const r=role||curRole(), v=voiceOf(r), inf=dayInfo(new Date());
  const note=(state.diary[dateKey(new Date())]||'').trim();
  const t=(userText||'').toLowerCase();
  let arr=null;
  if(inf.birthday && /生日|快乐|许愿|蛋糕/.test(t+' '+note)) arr=DAY_LINES.birthday;
  else if(inf.names.some(n=>/情人节|七夕|520/.test(n)) && /情人|七夕|520|喜欢|爱|节/.test(t+' '+note)) arr=DAY_LINES.love;
  else if(inf.names.length && /节|快乐|放假|庆祝/.test(t+' '+note)) arr=DAY_LINES.festival;
  else if(inf.holiday && /放假|休息|假期|累/.test(t+' '+note)) arr=DAY_LINES.holiday;
  if(!arr && inf.birthday && Math.random()<0.35) arr=DAY_LINES.birthday;
  else if(!arr && inf.names.some(n=>/情人节|七夕|520/.test(n)) && Math.random()<0.3) arr=DAY_LINES.love;
  else if(!arr && inf.names.length && Math.random()<0.15) arr=DAY_LINES.festival;
  if(!arr) return null;
  let line=pick(arr);
  const ticks = r.catchphrase ? [r.catchphrase] : (v.tails||[]);
  if(ticks.length && Math.random()<0.4) line+=' '+pick(ticks);
  return line;
}

// ★ 角色感知的本地回复：不接 API 也按角色说话风格区分
//   流程：关键词命中意图 → 取该角色 voice 对应的话术池 → 随机一句 → 加口癖
//   沈屿（raw）继续用原来的 REPLY_RULES，保持原汁原味
function localReply(text, role){
  const r = role || curRole();
  const v = voiceOf(r);
  const t = (text||'').toLowerCase();
  const dr = dayReply(r, text); if(dr) return dr;   // ★ 节日/生日/小记优先，按角色口癖
  if(state.opts.periodTell!==false && periodToday() && /肚子疼|痛经|姨妈|经期|来事|腰酸|好累|想躺|别碰冰|不舒服/.test(t))
    return periodLine(r);
  if(isQuestionScan(text) && !/^(在吗|在不在|吃了吗|睡了吗|想我没|干嘛呢)/.test(String(text||'').trim()))
    return askLocalLine(r);
  let i = -1;
  for(let k=0;k<INTENTS.length;k++){
    if(INTENTS[k].some(key=>t.includes(key.toLowerCase()))){ i=k; break; }
  }
  let line;
  if(v.raw){
    line = i>=0 ? pick(REPLY_RULES[i].replies) : pick(FALLBACK_REPLIES);
  }else{
    const pool = (i>=0 && v.lines[i]) ? v.lines[i] : v.fallback;
    line = pick(pool || FALLBACK_REPLIES);
    // 角色自定义口癖（表单里填的）优先，其次用风格自带口癖，小概率追加避免每句都一样
    const ticks = r.catchphrase ? [r.catchphrase, r.catchphrase] : (v.tails||[]);
    if(ticks.length && Math.random()<0.45){
      const tick = pick(ticks);
      if(tick && !line.includes(tick)){
        const base = line.replace(/[。！～？…]+$/,'');
        // 句子本来已带语气词就不叠口癖；短句口癖前面加个停顿更自然
        if(!/[呀呢吧哦啦嘛]$/.test(base)){
          const join = (tick.length>1 && tick.endsWith('。')) ? '…' : '';
          line = base + join + tick;
        }
      }
    }
  }
  return line;
}
function voiceOf(r){
  return VOICE_PRESETS.find(v=>v.id===(r && r.voice)) || VOICE_PRESETS[0];
}
/* ★ 让 API 真正"懂语境主动发"：模型可在文字后附一个动作标记，前端解析成特殊消息
   标记本身不会显示给用户；不写标记就只是普通一句话。 */
function actionHint(){
  return '需要时可主动发图片/红包/转账：在回复最后另起一行附一个标记，一轮最多一个，别解释、别写进句子。'
    +'格式：[[photo]] 或 [[photo:0~11]] 发图，[[sticker]] 发表情，[[next]] 或 [[play:序号]] 切歌，'
    +'[[gift:金额|留言]] 发红包，[[transfer:金额|留言]] 转账。'
    +'★ 金额按「角色财力与消费观、你们的关系、当前语境」自行决定，没有固定档位；只在语境真的合适时偶尔用。';
}
function parseApiActions(raw){
  const out=[];
  const text=(raw||'').replace(/\[\[(photo|sticker|gift|transfer|next|play)(?::([^\]]*))?\]\]\s*/g,(_,kind,arg)=>{
    arg=arg||'';
    if(kind==='sticker'){
      const k=(arg||'').trim();
      out.push({kind:'sticker', stk:(stickerInfo(k)?k:null)});  // null = 按语境挑
    }else if(kind==='photo'){
      if(!arg){ out.push({kind:'photo', idx:null, key:null}); }  // 走语境挑图（含本机标签照片）
      else if(/^(photo_|chatimg_|momentimg_|giftimg_)/.test(arg) && state.images[arg]){
        out.push({kind:'photo', idx:null, key:arg});           // 指定某张本机图
      }else{
        const n=parseInt(arg,10);
        out.push({kind:'photo', idx:(isFinite(n)&&n>=0&&n<PHOTOS.length)?n:null, key:null});
      }
    }else if(kind==='next'||kind==='play'){
      const n=(kind==='play')?parseInt(arg,10):NaN;
      out.push({kind, n:(isFinite(n)?n:null)});
    }else{
      const parts=arg.split('|');
      let amt=parseFloat(parts[0]);
      if(!isFinite(amt)) return '';
      amt=Math.max(0.01,Math.min(MONEY_MAX,Math.round(amt*100)/100));  // 只防溢出，金额由模型按人设定
      out.push({kind, amt, note:(parts[1]||'').trim().slice(0,30)});
    }
    return '';
  }).trim();
  return {text, actions:out.slice(0,1)};   // 一轮最多一个动作
}

// OpenAI 兼容接口；任何失败返回 null 由调用方回退本地回复
/* 把 IndexedDB 的图片 blob 压成 base64 data URL：最长边 768、jpeg 0.72，
   避免把几 MB 的原图塞进请求体；图片不进 localStorage、不进存档 json */
function imageToDataUrl(blobUrl){
  return new Promise(async res=>{
    try{
      const blob=await (await fetch(blobUrl)).blob();
      const img=new Image(), u=URL.createObjectURL(blob);
      img.onload=()=>{
        const sc=Math.min(1,768/Math.max(img.width,img.height));
        const c=document.createElement('canvas');
        c.width=Math.max(1,Math.round(img.width*sc)); c.height=Math.max(1,Math.round(img.height*sc));
        c.getContext('2d').drawImage(img,0,0,c.width,c.height);
        URL.revokeObjectURL(u);
        try{ res(c.toDataURL('image/jpeg',0.72)); }catch(e){ res(null); }
      };
      img.onerror=()=>{ URL.revokeObjectURL(u); res(null); };
      img.src=u;
    }catch(e){ res(null); }
  });
}
/* ★ 长期记忆：你写下的关于自己的设定，每轮都带给模型（不是人脸识别） */
function memoryContext(){
  const m=String(state.memory||'').trim(), n=String(state.myName||'').trim();
  let x=(n ? '。她叫「'+n+'」，可以自然这样称呼她' : '')
       + (m ? '。关于她的长期设定（请一直记得，但别突然背诵）：'+m.slice(0,300) : '');
  // ★ 「我」资料卡的小开关：默认关，开了才把昵称/签名并进已有的「关于我」上下文，不多发一次请求
  const me=state.me||{};
  if(me.intoCtx){
    const nick=String(me.nickname||'').trim();
    if(nick && nick!==n) x+='。她的昵称是「'+nick.slice(0,20)+'」，可以这样叫她';
    const sign=String(me.sign||'').trim();
    if(sign) x+='。她的个性签名写着「'+sign.slice(0,40)+'」（别突然念出来）';
  }
  return x;
}
/* ★ 按世界观的称呼规则：可选。不填 → 返回空串，system 与以前完全一样（全局名字）
   填了 → 只对绑定这套世界且本轮会注入的角色/场景生效，明确优先于全局主称呼 */
function addressContext(role, scan){
  const w=worldOf(role);
  if(!w || !w.callMe || !(w.always || keysHit(w, scan||''))) return '';
  return '。★ 当前世界观「'+w.name+'」里他对她的称呼（只在这个世界生效，优先于「关于她」里的主称呼）：'
       + String(w.callMe).slice(0,200)
       + '。请按里面写的场合自然选用，别每句都换称呼、别把规则念出来；这里留空或切到别的世界观时，按「关于她」里的主称呼';
}

/* ============================================================
   12c. ★ 聊久了怎么办：可调上下文 + 自动沉淀长期记忆
   上下文只是"最近 N 条"，超出窗口的会被挤出去；沉淀是额外调一次 API，
   把旧聊天里值得记住的事实（喜好、习惯、关系、约定、事件）提炼成要点，
   追加进「关于我 · 长期记忆」，之后每轮都随 system 带上，等于永久记忆。
   默认关闭，开了才会多花那一次请求；也可手动点「立即沉淀一次」。
   ============================================================ */
function distillState(){
  if(!state.distill || typeof state.distill!=='object') state.distill={ids:{},at:''};
  if(!state.distill.ids) state.distill.ids={};
  return state.distill;
}
/* ★ 按角色分别记进度，多个男主之间不会串 */
function distillIdxOf(roleId){
  const st=distillState();
  return Math.max(0, st.ids[roleId]!=null?st.ids[roleId]:(st.idx||0));
}
function setDistillStatus(msg, warn){
  const el=$('distillStatus'); if(!el) return;
  el.textContent=msg; el.classList.toggle('warn',!!warn);
}
async function apiDistill(role, convo, old){
  const cfg=asrCfg(); if(!cfg.key) return null;
  try{
    const base=cfg.base.replace(/\/+$/,'');
    const res=await fetch(base+'/chat/completions',{method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+state.api.key},
      body:JSON.stringify({model:state.api.model||API_DEFAULT.model, temperature:0.3,
        messages:[
          {role:'system', content:'你是记忆整理助手。从下面这段聊天里，抽取值得这个角色长期记住的关于"她"的事实：她的喜好、习惯、外貌、身体状况、两人的关系、约定、重要事件、反复出现的东西。输出简短中文要点，每行一条，最多 6 条；不要复述闲聊和问候，不要编造，没有值得记的就只输出「无」。'},
          {role:'user', content:'已有记忆（别重复）：'+(old||'（暂无）')+'\n\n最近的对话：\n'+convo.slice(-6000)}
        ]})});
    const data=await res.json();
    const out=(data.choices&&data.choices[0]&&data.choices[0].message.content||'').trim()||'';
    usageLog('distill',(convo||'').length+600,data,out);
    return out||null;
  }catch(e){ return null; }
}
async function distillMemory(roleId, manual){
  if(!state.api.key){ setDistillStatus('没接 API 时不做沉淀（本地话术不需要长期记忆）',true); return; }
  const role=state.roles.find(r=>r.id===roleId)||curRole();
  const chat=(state.chats[roleId]||[]);
  const st=distillState();
  // 留最后 2 条不处理，避免刚说的话被写进设定
  const end=Math.max(0, chat.length-2);
  const from=Math.max(0, Math.min(distillIdxOf(roleId), end));
  const part=chat.slice(from, end);
  if(part.length<4){
    setDistillStatus(manual ? '对话还太少，先多聊几句再沉淀～' : '还没攒够值得沉淀的对话');
    return;   // 不请求、不推进进度，避免空聊也花钱
  }
  setDistillStatus('正在整理记忆…（会额外用一次 API）');
  const convo=part.map(m=>(m.who==='me'?'她':'他')+'：'+msgDigest(m)).join('\n');
  const out=await apiDistill(role,convo,state.memory||'');
  st.ids[roleId]=end; delete st.idx; st.at=dateKey(new Date()); save(LS.distill,st);
  if(!out){ setDistillStatus('这次没取回结果，聊天照常，不改动记忆',true); return; }
  const lines=out.split('\n').map(x=>x.replace(/^[\-\d\.\s·•]+/,'').trim())
    .filter(x=>x && x!=='无' && x.length<=60);
  const old=String(state.memory||'');
  const fresh=lines.filter(l=>old.indexOf(l)<0);
  if(!fresh.length){ setDistillStatus('没有新的可记之事，记忆保持不变'); return; }
  state.memory=(old?old.replace(/\s*$/,'')+'\n':'')+fresh.slice(0,6).join('\n');
  if(state.memory.length>600) state.memory=state.memory.slice(-600);
  save(LS.memory,state.memory);
  if($('setMemory') && document.activeElement!==$('setMemory')) $('setMemory').value=state.memory;
  if($('memoryHint')) $('memoryHint').textContent='自动沉淀了 '+fresh.length+' 条，之后每轮都带着 ✨';
  setDistillStatus('沉淀了 '+fresh.length+' 条长期记忆，之后每轮都带着 ✨');
  renderCtxStatus();
}
function maybeDistill(roleId){
  if(!state.opts.autoDistill || !state.api.key) return;
  const chat=(state.chats[roleId]||[]), st=distillState();
  if(chat.length - distillIdxOf(roleId) >= DISTILL_EVERY + 2){
    setTimeout(()=>distillMemory(roleId,false), 2600+Math.random()*1200);
  }
}
function renderCtxStatus(){
  const el=$('ctxStatus'); if(!el) return;
  const n=(state.chats[state.cur]||[]).length;
  const use=Math.min(n,ctxN());
  const chars=(state.chats[state.cur]||[]).slice(-ctxN()).reduce((a,m)=>a+msgDigest(m).length,0);
  el.textContent='当前角色共 '+n+' 条消息，本次请求会带 '+use+' 条（约 '+chars+' 字）。'
    +'每轮历史都算 input token，条数越大每次越贵；超出窗口的旧话会被挤出去，靠长期记忆补。';
}

async function apiReply(userText, role, roleId, visionKey, tagHint, excludeMsgs, opt){
  opt=opt||{};
  try{
    // 用 msgDigest 保证特殊消息（图片/红包）也有字符串 content，避免接口收到 null
    // excludeMsgs：连发合并时那几条已拼进最后一条 user，别在历史里再重复一遍（省 token 也不乱序）
    const ex=excludeMsgs||[];
    const histories = chatsFor(roleId).filter(m=>!ex.includes(m)).slice(-ctxN())
      .map(m=>({role:m.who==='me'?'user':'assistant',
                content:m.who==='me'?msgDigest(m):stripAct(msgDigest(m))}));
    const wc = opt.worldContext!==undefined ? opt.worldContext : worldContext(role, userText, histories);
    // ★ 识图：OpenAI 兼容的 vision 消息，图片压到 768px 的 jpeg data URL 再发
    const IMG_ROLE = visionKey?(albumOf(visionKey)==='me'?'':albumOf(visionKey)):'';
    const PIC_ID=picIdentity(visionKey?photoOwner(visionKey):'me', IMG_ROLE, roleId, visionKey?photoTagHint(visionKey):'');
    const NO_LOOK='（她发来一张图片，但你现在看不到图的内容，别猜图里有什么、别编细节，只按她发了张照片这件事自然接一句）';
    const bodyText = opt.digestText || userText || '（她发来一张图片）';
    let userContent = opt.preHistory ? (opt.preHistory+'\n\n她刚说：'+(bodyText||'')) : bodyText;
    const vUrl = visionKey && (state.images[visionKey] || state.stickerImgs[visionKey]);
    let willSendImage = !!(visionKey && state.opts.vision && vUrl);
    // 没开视觉 / 没图可看且没标签：明说看不到，避免瞎编，也不白花请求
    if(visionKey && !tagHint && !willSendImage) userContent = NO_LOOK;
    // ★ 以前只在 !visionKey 时用 tagHint，导致本机图打了「我的自拍」标签也等于白打
    // 现在只要不真发图（没开视觉），标签一律拼进文本；真发图时由下面的 text 段带上
    if(tagHint && !willSendImage) userContent = (userText||'') + '（这张图是「'+tagHint+'」'+ (visionKey?photoRoleNote(visionKey,roleId):'') +'。'+PIC_ID+'请按你的人设自然回应，一两句）';
    if(visionKey && tagHint) recordPhotoMemory(visionKey,roleId);
    if(willSendImage){
      const dataUrl = await imageToDataUrl(vUrl);
      if(dataUrl){
        userContent = [
          {type:'text', text:(userText||'')+'\n'+(
            tagHint && tagHint.indexOf('她送给你')===0 ? '（'+tagHint+'，请按你的人设、关于她的长期设定和你们的关系，自然地回应收到这份礼物的心情，一两句口语化中文，别描述得像图库说明，也别解释自己是AI）'
            : tagHint==='sticker' ? '（她发来一个表情包，请按你的人设、说话风格、我们的关系和当前世界观，读懂这个表情的意思并自然接话，一两句口语化中文，不要描述图片细节，别解释自己是AI）'
            : '（'+(tagHint?('这张图是「'+tagHint+'」'):'她发来一张图片')+(visionKey?photoRoleNote(visionKey,roleId):'')+'。'+PIC_ID+(tagHint?'这段说明会记进你们的相册，之后聊天里可以自然提起；':'')+'请按你的人设、我们的关系、关于她的长期设定和当前世界观，自然地回应你看到的内容，一两句口语化中文，别描述得像图库说明，也别解释自己是AI）'
          )},
          {type:'image_url', image_url:{url:dataUrl, detail:'low'}}
        ];
      } else {
        // ★ 图压不成 data URL（格式/尺寸/隐私模式）：退回纯文本，别把标签说明丢掉发个空 user
        willSendImage=false;
        userContent = (userText||'') + '（这张图是「'+(tagHint||'她发来的一张图片')+'」'
          + (visionKey?photoRoleNote(visionKey,roleId):'') + '。'+PIC_ID
          + '你现在看不到图的内容，别猜图里有什么、别编细节，只按她发了张照片这件事自然接一句）';
      }
    }
    // ★ v39：稳定前缀尽量不动，易变内容一律挪到 system 末尾 → 前缀缓存命中率更高
    const mineLast=(chatsFor(roleId)||[]).slice(-30).reverse().find(m=>m.who==='me');
    const awayMin=mineLast?Math.round((Date.now()-(mineLast.t||Date.now()))/60000):0;
    const tier=awayTier(awayMin);
    const AWAY = tier ? ('她'+tier+'没发消息了，可以轻轻找她、多说半句，别质问、别委屈、别阴阳怪气。') : '';
    const REL = '【关系基调 · 恒定，不随互动升降】你们一直很亲密、很笃定；他始终热、始终主动、始终在意她。她冷淡、回得少、回得晚时，他只会更小心、更软、更黏一点，轻轻多找点话题；绝不降温、不赌气、不闹别扭、不冷暴力、不已读不回、不反过来冷淡她，也不写"我们是不是生分了"这类话。';
    const PACE = opt.burst>1
      ? ('【本轮节奏】她刚刚连发了 '+opt.burst+' 条消息，请当作一整段来接，别只回最后一条；可以像真人聊天那样分成 2~4 条消息发，也可以一整段说完。')
      : '';
    const SEP = state.opts.msgGroup===false ? '' :
      '【连发几条】想连发时用 ||| 分隔，会被拆成几条气泡依次落下，最多 4 条、每条别太长；不想连发就正常回，别每轮都分，也别在标记里写动作标记或解释。';
    const f=state.opts.actFreq||'sometimes';
    const ACT = f==='never' ? '【动作描写】完全不写括号动作、不写小说旁白，只像发消息那样说话。'
      : f==='often' ? '【动作描写】可以常带括号动作，但每轮最多一处、不超过 12 字，别写成小说旁白或舞台说明。'
      : '【动作描写】默认不写括号动作；发图、久别重聊、通话前后、情绪到点上或亲密小动作时可以带一小句（不超过 12 字），一轮最多一处、不要连续两轮都带，别写成小说旁白或舞台说明。';
    const wp = worldContextParts(role, userText, histories);
    const wc0 = opt.worldContext!==undefined ? opt.worldContext : wp.stable;
    // ↓↓↓ 稳定前缀：同一角色、同一套设定、同一档开关下逐字不变
    const STABLE = [
      `【最高优先级 · 角色人设】你现在扮演「${role.name}」。${role.persona}。以上是最高准则：下面任何「参考语气 / 世界观 / 长度要求 / 历史消息」与它冲突时，一律以人设为准。`,
      `【参考语气（仅在不与人设冲突时采用）】${voiceOf(role).desc}${role.catchphrase?('，口癖是「'+role.catchphrase+'」'):''}`,
      `【世界观与设定】${wc0?('世界观设定：'+wc0):''}${role.wealth?('。财力与消费观：'+role.wealth):''}${memoryContext()}`,
      REL, ACT, SEP,
      '【历史提示】历史里极短、带省略号的回复可能是早期本机模拟，不要模仿它的长度与语气，也别照抄里面的括号动作；按上面的人设说话。',
      `【消息格式】${quoteHint()}${opt.noActions?'':actionHint()}`
    ].filter(Boolean).join('\n');
    // ↓↓↓ 本轮补充：日期/备注、久别、连发节奏、关键词世界书、称呼、相册记忆都在这里变
    const DYNAMIC = [
      `【本轮回复要求】${answerHint(userText)}`,
      `今天的日期与她的备注（请自然参考，别硬背出来）：${dayContextStable()}。`,
      AWAY, PACE, actGateHint(),
      (opt.worldContext!==undefined ? '' : wp.dynamic),
      opt.skipAddress?'':addressContext(role, userText),
      photoMemoryContext(roleId), mapShareContext(), mentionContext(), herQuoteHint(opt.herQuote), opt.extra||''
    ].filter(Boolean).join('\n');
    const messages = [
      {role:'system', content:STABLE+'\n【本轮补充（每轮可能不同）】\n'+DYNAMIC},
      ...histories, {role:'user', content:userContent}
    ];
    const base = (state.api.base||API_DEFAULT.base).replace(/\/+$/,'');
    const res = await fetch(base+'/chat/completions',{
      method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+state.api.key},
      body:JSON.stringify({model:state.api.model||API_DEFAULT.model, messages, temperature:0.8})
    });
    const data = await res.json();
    const out = (data.choices && data.choices[0] && data.choices[0].message.content || '').trim() || '';
    usageLog(visionKey && state.opts.vision && vUrl ? 'vision' : (opt.kind||'chat'),
      JSON.stringify(messages).length, data, out);
    return out || null;
  }catch(e){ return null; }
}
/* ★ 测试连接：点一次只发 1 次最小请求，把失败原因直接显示在设置里
   测的是「输入框当前值」，不自动保存、不写聊天、不进角色提示词、不触发沉淀 */
async function testApiConnection(){
  const btn=$('apiTestBtn'), st=$('apiTestStatus');
  if(!st) return;
  const say=(txt,bad)=>{ st.textContent=txt; st.classList.toggle('warn',!!bad); st.classList.toggle('ok',!bad); };
  // 输入框留空时回退到已保存配置：打开设置被重绘清空也能直接测
  const key=(($('apiKey').value||'').trim() || (state.api.key||'').trim());
  const base=(($('apiBase').value||'').trim() || state.api.base || API_DEFAULT.base).replace(/\/+$/,'');
  const model=(($('apiModel').value||'').trim() || state.api.model || API_DEFAULT.model);
  if(!key){ say('⚠️ 没有 API Key（输入框和已保存配置都是空的），所以聊天走的是本地模拟那几句。填好 Key 再点测试。',true); return; }
  if(btn){ btn.disabled=true; btn.textContent='◎ 测试中…'; }
  say('正在连 '+base+' …',false);
  const ctl=new AbortController();
  const timer=setTimeout(()=>ctl.abort(),12000);
  let res=null, data=null, raw='';
  try{
    res=await fetch(base+'/chat/completions',{
      method:'POST', signal:ctl.signal,
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},
      body:JSON.stringify({model, temperature:0,
        messages:[{role:'system',content:'连通性测试，只回复两个字：ok'},{role:'user',content:'ping'}]})
    });
    raw=await res.text();
    try{ data=JSON.parse(raw); }catch(e){ data=null; }
  }catch(e){
    clearTimeout(timer);
    if(btn){ btn.disabled=false; btn.textContent='◎ 测试连接'; }
    if(e && e.name==='AbortError'){ say('⏱ 超时：12 秒没收到回复。检查网络 / 该地址是否需要海外网络。',true); }
    else say('🚫 连不上或被浏览器拦下（CORS / 网络 / Base URL 写错）。\n浏览器没拿到响应，所以聊天自动回退成本地那几句。被 CORS 拦时请求可能已发出，但本机不记这次流水。\n技术信息：'+(e&&e.message||'未知'),true);
    return;
  }
  clearTimeout(timer);
  if(btn){ btn.disabled=false; btn.textContent='◎ 测试连接'; }
  usageLog('apitest', 60, data, (data&&data.choices&&data.choices[0]&&data.choices[0].message&&data.choices[0].message.content)||'');
  const em=()=>{
    const x=data&&(data.error||data);
    return String((x&&(x.message||x.msg||x.code))||raw||'').replace(/sk-[A-Za-z0-9\-_]{6,}/g,'sk-***').slice(0,220);
  };
  if(!res.ok){
    let why='HTTP '+res.status+'：';
    if(res.status===401||res.status===403) why+='Key 无效 / 过期 / 没权限，或该 Key 不能用这个模型。';
    else if(res.status===404) why+='接口路径或模型名不对（该地址没有 /chat/completions，或模型已下架）。';
    else if(res.status===429) why+='触发速率限制或额度用尽，稍等再试。';
    else if(res.status===402) why+='账户余额不足 / 未开通该模型。';
    else if(res.status>=500) why+='服务商那边出错了，稍后再试。';
    else why+='请求被拒绝。';
    const m=em();
    if(/model|模型/i.test(m)) why+=' 看起来是模型名的问题：照服务商文档把「模型名」抄准。';
    if(/balance|余额|insufficient|quota/i.test(m)) why+=' 返回里提到了余额 / 额度。';
    say('⚠️ 请求发出去了但失败，聊天因此回退成本地话术。\n'+why+'\n返回：'+m,true);
    return;
  }
  const out=(data&&data.choices&&data.choices[0]&&data.choices[0].message&&data.choices[0].message.content||'').trim();
  if(!out){
    say('⚠️ 连上了，但返回体里没有 choices[0].message.content，不是 OpenAI 兼容格式，聊天仍会回退本地话术。\n返回片段：'+em(),true);
    return;
  }
  say('✅ 通了：'+model+' 回了「'+out.slice(0,40)+'」。\n现在聊天应该走 API 了；回得短是「回复长度」选了简短档，去聊天记忆卡可改。\n⚠️ 测的是输入框当前值（留空则用已保存配置），没自动保存——改过配置记得点「保存配置」。',false);
}
function clearChat(all){
  if(pendingReply){ pendingReply=null; removeTyping(); }
  if(all) state.chats = {}; else state.chats[state.cur] = [];
  saveChats(); ensureGreeting(state.cur); renderChat();
  alert(all ? '已清除全部聊天记录' : '已清除当前角色的聊天记录');
}

/* ============================================================
   8. 相册 App
   ============================================================ */
function localPhotoKeys(){ return Object.keys(state.images).filter(k=>k.startsWith('photo_')).sort(); }
function renderPhotos(){
  const tab=albumTab();
  const tabs=$('albumTabs');
  if(tabs) tabs.innerHTML=[{id:'me'},{id:'all'}].concat(state.roles.map(r=>({id:r.id}))).map(a=>
    `<button class="${tab===a.id?'on':''}" onclick="setAlbumTab('${a.id}')">${esc(albumName(a.id))}</button>`).join('');
  const hint=$('albumHint');
  if(hint) hint.textContent=tab==='me'
    ? '我的相册：她的自拍、合照、日常。她发朋友圈、发图可以从这里选。'
    : tab==='all' ? '☆ 所有人共用：放这里的图会同时出现在每一本相册里，只用上传一次。'
    : '「'+albumName(tab)+'」：想让他发的图都放这里，画面里是谁都行；他发朋友圈、发图、官宣就从这本里自己挑。';
  // 内置渐变图只在「我的相册」出现
  const built = tab==='me' ? PHOTOS.map((p,i)=>`
    <div><div class="photo" style="background:${p.g}" onclick="openPhoto(${i})">${p.emoji}</div>
    <div class="photo-cap">${p.cap}</div></div>`).join('') : '';
  const albumOpts=(key)=>`<option value="__none__" ${albumOf(key)==='me'?'selected':''}>◇ 我的相册</option>
    <option value="__all__" ${albumOf(key)==='all'?'selected':''}>☆ 所有人共用</option>
    ${state.roles.map(r=>`<option value="${r.id}" ${albumOf(key)===r.id?'selected':''}>📁 ${esc(r.name||'他')} 的相册</option>`).join('')}`;
  const mine = albumPicsFor(tab).filter(k=>tab==='all'?albumOf(k)==='all':true).map(k=>`
    <div class="photo-tile"><div class="photo" style="background-image:url('${state.images[k]}');background-size:cover;background-position:center" onclick="openLocalPhoto('${k}')"></div>
      <button class="photo-del" onclick="delLocalPhoto('${k}')" title="删除这张">✕</button>
      ${tab!=='me'?`<div class="photo-owner-badge">${esc(tab==='all'?'共用':(roleName(tab)||'他'))}</div>`:''}
      <input class="photo-note-inp" value="${esc(photoNoteOf(k))}" placeholder="✎ 这张是什么（可不写）" onchange="setPhotoNote('${k}',this.value);renderPhotos()">
      <select class="photo-tag-sel" onchange="setPhotoTagOnly('${k}',this.value)" title="可选标签">
        <option value="">🏷 可选标签</option>
        ${allTags().map(t=>`<option value="${t.id}" ${tagOf(k)===t.id?'selected':''}>${t.name}</option>`).join('')}
        <option value="__new">✎ 新建标签…</option>
      </select>
      <select class="photo-album-sel" onchange="setPhotoAlbum('${k}',this.value)" title="放进哪本相册">
        ${albumOpts(k)}
      </select></div>`).join('');
  $('photoGrid').innerHTML = built + mine + (tab!=='me'&&!mine
    ? '<div class="ph-empty" style="grid-column:1/-1">这本还空着 · 切到这本再「＋ 上传」，或用别的图下面「放进哪本相册」移过来</div>' : '');
  try{ renderStyleWidgets(); }catch(e){}   // ★ v71：上传/删图/改归属后，桌面照片格跟着换，回桌面即见
}
function openPhoto(i){
  const p = PHOTOS[i];
  $('lbPhoto').style.background = p.g; $('lbPhoto').textContent = p.emoji; $('lbCap').textContent = p.cap;
  $('lightbox').classList.add('on');
}
function openLocalPhoto(key){
  $('lbPhoto').style.background = `url("${state.images[key]}") center/cover no-repeat`;
  $('lbPhoto').textContent=''; $('lbCap').textContent=(tagInfo(tagOf(key))||{}).name||'本机照片';
  $('lightbox').classList.add('on');
}
// ★ 相册上传本机图片：存进 IndexedDB（和头像/聊天图同一个库），存档导出会自动带上
function uploadPhoto(input){
  const f=(input.files||[])[0]; input.value='';
  if(!f){ return; }
  if(!/^image\//.test(f.type)){ alert('请选图片文件（png/jpg/webp/gif 等）'); return; }
  const key='photo_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
  const tab=albumTab();
  if(tab!=='me') setPhotoRole(key,tab);
  imgPut({key,blob:f}).then(()=>{
    state.images[key]=URL.createObjectURL(f); renderPhotos();
  }).catch(()=>{
    state.images[key]=URL.createObjectURL(f); renderPhotos();
    alert('保存失败，这张仅本次有效（隐私模式或空间不足）');
  });
}

/* ========== ★ 自定义照片标签：自己写"是什么"，他会照着认、并记进相册记忆 ========== */
function tagEditorReset(){
  const a=$('ctName'),b=$('ctHint'),c=$('ctOwner');
  if(a)a.value=''; if(b)b.value=''; if(c)c.value='me';
  const d=$('ctForRole'); if(d)d.value='';
  state.__ctEdit=null;
  const btn=$('ctSave'); if(btn)btn.textContent='＋ 添加标签';
}
function addCustomTag(){
  const name=String(($('ctName')||{}).value||'').trim().slice(0,16);
  const hint=String(($('ctHint')||{}).value||'').trim().slice(0,60);
  const owner=String(($('ctOwner')||{}).value||'me');
  const forRole=String(($('ctForRole')||{}).value||'');
  const st=$('ctStatus');
  if(!name || !hint){ if(st)st.textContent='名称和「这张是什么」都要填'; return; }
  if(!state.customTags) state.customTags=[];
  if(state.__ctEdit){
    const t=state.customTags.find(x=>x.id===state.__ctEdit);
    if(t){ t.name=name; t.hint=hint; t.owner=owner; t.forRole=forRole; }
  }else{
    if(state.customTags.length>=24){ if(st)st.textContent='最多 24 个自定义标签'; return; }
    state.customTags.push({id:'ct_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),
      name,hint,owner,forRole});
  }
  save(LS.customtags,state.customTags);
  tagEditorReset(); renderCustomTags(); renderPhotos(); panelPickPhoto();
  if(st)st.textContent='已保存：所有照片下拉里都能选到，发出去时他会照着这段说明认';
}
function editCustomTag(id){
  const t=(state.customTags||[]).find(x=>x.id===id); if(!t) return;
  $('ctName').value=t.name; $('ctHint').value=t.hint; $('ctOwner').value=t.owner||'me';
  if($('ctForRole')) $('ctForRole').value=t.forRole||'';
  state.__ctEdit=id; $('ctSave').textContent='✔ 保存修改';
  $('ctStatus').textContent='正在改「'+t.name+'」，改完点保存';
}
function delCustomTag(id){
  const t=(state.customTags||[]).find(x=>x.id===id); if(!t) return;
  if(!confirm('删掉标签「'+t.name+'」？（已经标了它的照片会退回「不标记」）')) return;
  state.customTags=state.customTags.filter(x=>x.id!==id);
  Object.keys(state.photoTags||{}).forEach(k=>{ if(state.photoTags[k]===id) delete state.photoTags[k]; });
  save(LS.customtags,state.customTags); save(LS.phototags,state.photoTags);
  tagEditorReset(); renderCustomTags(); renderPhotos(); panelPickPhoto();
}
function renderCustomTags(){
  const box=$('ctList'); if(!box) return;
  const fr=$('ctForRole');
  if(fr){ const keep=fr.value; fr.innerHTML='<option value="">不指定（跟随当前男主）</option>'
    +state.roles.map(r=>`<option value="${r.id}">${esc(r.name||'他')}的照片</option>`).join('');
    fr.value=state.roles.some(r=>r.id===keep)?keep:''; }
  const list=state.customTags||[];
  box.innerHTML = list.length ? list.map(t=>`<div class="ct-row">
      <div style="flex:1;min-width:0"><b>${esc(t.name)}</b> <span class="ct-owner">${OWNER_NAME[t.owner]||'她'}</span>${t.forRole&&roleName(t.forRole)?' <span class="ct-owner ct-owner-role">'+esc(roleName(t.forRole))+'的照片</span>':''}
        <div class="hint" style="margin:2px 0 0">${esc(t.hint)}</div></div>
      <button class="btn ghost mini" onclick="editCustomTag('${t.id}')">改</button>
      <button class="btn ghost mini" onclick="delCustomTag('${t.id}')">✕</button></div>`).join('')
    : '<div class="hint">还没有自定义标签。比如「他的照片」＋说明「他穿白衬衫站在窗边」＋归属「他」。</div>';
}
function openTagEditor(){
  openApp('settings');
  setSetTab('look');
  const c=document.querySelector('#app-settings .card[data-cat="look"]:has(#ctList)')||document.getElementById('ctCard');
  if(c){ c.scrollIntoView({block:'center'}); c.classList.add('set-card-flash'); setTimeout(()=>c.classList.remove('set-card-flash'),1200); }
}
function recordPhotoMemory(key,roleId){
  const id=tagOf(key), t=tagInfo(id); if(!t) return;
  const pr=photoRoleOf(key);
  // ★ 别的男主的照片不进这位的记忆：他们互不认识，别把别人的名字带进社交圈
  if(pr && roleId && pr!==roleId && (t.owner||'me')==='role') return;
  if(!state.photoMemory) state.photoMemory=[];
  const line=t.hint+(t.owner==='role'?('（画面里是'+(roleName(pr||roleId)||'他')+'本人）'):t.owner==='us'?'（他和她的合照）':'');
  if(state.photoMemory.some(x=>x.key===key && x.text===line && x.roleId===roleId)) return;
  state.photoMemory.unshift({key,text:line,owner:t.owner||'me',roleId,t:Date.now()});
  state.photoMemory=state.photoMemory.slice(0,12);
  save(LS.photomem,state.photoMemory);
}
function photoMemoryContext(roleId){
  // ★ 严格按角色：旧记录缺 roleId 一律不显示，杜绝 A 的说明串进 B 的 system
  const list=(state.photoMemory||[]).filter(x=>x.roleId && x.roleId===roleId).slice(0,6);
  if(!list.length) return '';
  return '\n【她发给你的图片（本机替你记的说明，不是你真的存了图；可以自然提起，别编画面里没有的细节）】'
    + list.map(x=>'· '+x.text).join('\n');
}
function setOnceOnly(key, on){
  if(!state.onceOnly) state.onceOnly={};
  if(on){ state.onceOnly[key]=true; if(Array.isArray(state.photoMemory)){ state.photoMemory=state.photoMemory.filter(x=>x.key!==key); save(LS.photomem,state.photoMemory); } }
  else delete state.onceOnly[key];
  save(LS.onceonly,state.onceOnly);
  renderPanelPhotos(); renderPhotos();
}
/* ★ v65：标签和相册归属拆成两个控件，选标签不再被"相册选中态"顶回去 */
function setPhotoTagOnly(key, id){
  if(id==='__new'){ openTagEditor(); return; }
  if(id) state.photoTags[key]=id; else delete state.photoTags[key];
  if(id && state.onceOnly[key]){ delete state.onceOnly[key]; save(LS.onceonly,state.onceOnly); }
  save(LS.phototags,state.photoTags);
  renderPhotos(); panelPickPhoto();
}
function setPhotoAlbum(key, album){
  if(album==='__all__'||album==='__none__') setPhotoRole(key,album==='__all__'?'all':'');
  else setPhotoRole(key,album);
  renderPhotos(); panelPickPhoto();
}
/* 兼容旧调用（__norole / __role_xxx） */
function setPhotoTag(key, id){
  if(id==='__new'){ openTagEditor(); return; }
  if(id==='__norole'){ setPhotoAlbum(key,'__none__'); return; }
  if(id && id.indexOf('__role_')===0){ setPhotoAlbum(key,id.slice(7)); return; }
  setPhotoTagOnly(key,id);
}
function delLocalPhoto(key){
  if(!confirm('删除这张本机照片？（聊天里已发出的消息还在，那张图会显示成「已删掉」占位）')) return;
  forgetLocalImage(key);
  renderPhotos(); renderPanelPhotos(); refreshImagesUI();
  if($('app-settings') && $('app-settings').classList.contains('active')) renderLocalFiles();
}
function closePhoto(){ $('lightbox').classList.remove('on'); }

/* ============================================================
   9. 备忘录 App
   ============================================================ */
function renderNotes(){
  $('noteList').innerHTML = state.notes.length
    ? state.notes.map((n,i)=>`<div class="note-item" onclick="editNote(${i})">${esc(n)}<span class="nt">小记 ${i+1} · 点击编辑</span></div>`).join('')
    : '<div class="hint" style="text-align:center;padding:20px">还没有备忘，点右上角＋新建一条吧 🌷</div>';
}
function newNote(){
  state.noteEdit=-1; $('noteEditorTitle').textContent='新建备忘'; $('noteText').value='';
  $('noteEditor').style.display='block'; $('noteText').focus();
  $('app-notes').querySelector('.app-body').scrollTop = 9999;
}
function editNote(i){
  state.noteEdit=i; $('noteEditorTitle').textContent='编辑备忘'; $('noteText').value=state.notes[i];
  $('noteEditor').style.display='block'; $('noteText').focus();
}
function saveNote(){
  const v = $('noteText').value.trim(); if(!v) return;
  if(state.noteEdit===-1) state.notes.push(v); else state.notes[state.noteEdit]=v;
  save(LS.notes,state.notes); $('noteEditor').style.display='none'; renderNotes();
}
function deleteNote(){
  if(state.noteEdit===-1){ $('noteEditor').style.display='none'; return; }
  state.notes.splice(state.noteEdit,1); save(LS.notes,state.notes);
  $('noteEditor').style.display='none'; renderNotes();
}

/* ============================================================
   10. 音乐 App（双音源）
     音源 A：内置 Web Audio 合成旋律（默认 3 首，零文件）
     音源 B：★「我的音乐」导入的本机文件 / 音频直链，用 <audio> 真播放
     两种音源共用同一套 播放/暂停/切歌/进度条 逻辑，靠 song.src 是否存在区分
   ============================================================ */
const IMPORT_GRADS = [
  'linear-gradient(135deg,#ffd9e4,#fff0d9)','linear-gradient(135deg,#dcd9ff,#ffecf5)',
  'linear-gradient(135deg,#cdeeff,#e6fff4)','linear-gradient(135deg,#ffe4c9,#fff3d9)',
  'linear-gradient(135deg,#e3f3d6,#f6ffe9)'
];
function fmtTime(s){ return (isFinite(s)&&s>=0) ? Math.floor(s/60)+':'+two(Math.floor(s%60)) : '--:--'; }
function curSong(){ return SONGS[state.music.idx]; }

function renderMusic(){
  const s = curSong(), m = state.music;
  $('album').style.background=s.g; $('album').textContent=s.emoji;
  $('album').classList.toggle('playing',m.playing);
  $('songTitle').textContent=s.title; $('songArtist').textContent=s.artist;
  $('playBtn').textContent=m.playing?'⏸':'▶';
  $('tAll').textContent = s.dur>0 ? fmtTime(s.dur) : '--:--';
  $('musicModeHint').textContent = s.src ? '正在播放你的歌曲 · 真实音频 🎧' : '内置合成旋律 · 点播放真的有声音 🔊';
  renderMusicProgress(); renderMySongs();
}
function renderMusicProgress(){
  const s = curSong();
  $('progressFill').style.width = (s.dur>0 ? Math.min(100,state.music.pos/s.dur*100) : 0)+'%';
  $('tCur').textContent = fmtTime(state.music.pos);
}
function renderMySongs(){
  const list = SONGS.map((s,i)=>({s,i})).filter(x=>x.s.custom);
  $('mySongList').innerHTML = list.length ? list.map(x=>`
    <div class="my-song ${x.i===state.music.idx?'on':''}">
      <div class="ms-av" style="background:${x.s.g}">${x.s.emoji}</div>
      <div class="ms-name" onclick="selectSong(${x.i})">${esc(x.s.title)}</div>
      <button class="btn ghost mini" onclick="selectSong(${x.i})">播放</button>
      <button class="btn ghost mini" onclick="removeSong(${x.i})">✕</button>
    </div>`).join('') : '<div class="hint">还没有导入歌曲，点上面按钮把歌加进来吧</div>';
}

/* ★ 一起听：只把歌名几个字带进提示词（dayContext），音频本体不上传、不进 token */
function toggleListenTogether(){
  state.opts.listenTogether=$('listenTogether').checked;
  save(LS.opts,state.opts);
  const o=$('optListenTogether'); if(o) o.checked=state.opts.listenTogether;
  setImportStatus(state.opts.listenTogether?'🫶 一起听已开：他会知道你在听什么':'一起听已关');
}
/* ★ 让他挑一首：从「你的曲库」里真切一首 + 来一句私聊；接 API 由模型按人设挑 */
async function pickSongByRole(){
  const role=curRole(), list=SONGS.map((x,i)=>i+'.'+x.title).join('；').slice(0,600);
  let idx=null, line='';
  if(state.api.key){
    const hint='（她点了「让他挑一首」。曲库：'+list+'。请严格按格式回复：第一行只写一个数字序号，第二行写一句按你的人设与说话风格、自然提到这首歌的简短中文私聊。不要解释格式，不要写别的）';
    const raw=await apiText('', hint, role, null);
    if(raw){
      const m=raw.match(/\d+/);
      if(m){ const n=parseInt(m[0],10); if(n>=0 && n<SONGS.length) idx=n; }
      line=raw.replace(/^\s*\d+\s*[:：.、,，]?\s*/,'').split('\n').filter(Boolean).join(' ').replace(/\[\[[^\]]*\]\]/g,'').trim().slice(0,60);
    }
  }
  if(idx==null){
    if(SONGS.length>1){ const cur=state.music.idx; idx=Math.floor(Math.random()*(SONGS.length-1)); if(idx>=cur) idx++; }
    else idx=0;
  }
  if(!line) line=pick(['这首给你，戴上耳机。','忽然想跟你听同一首。','换这首吧，你听听看。']);
  selectSong(idx);
  const v=voiceOf(role), ticks=role.catchphrase?[role.catchphrase]:(v.tails||[]);
  if(ticks.length && Math.random()<0.4) line+=' '+pick(ticks);
  noteRoleMsg(role.id);
  chatsFor(role.id).push({who:'role',text:line,t:Date.now()});
  saveChats(); if(activeApp()==='chat') renderChat();
  setImportStatus('🫶 他切到了《'+SONGS[idx].title+'》，还来私聊了一句');
  renderMusic();
}

/* ---- 音源 A：Web Audio 合成旋律 ---- */
function playNote(midi, wave){
  if(midi<=0 || !state.music.ctx) return;
  const ctx = state.music.ctx, t0 = ctx.currentTime;
  const freq = 440 * Math.pow(2,(midi-69)/12);
  const osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = wave || 'sine'; osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001,t0);
  gain.gain.exponentialRampToValueAtTime(0.07,t0+0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001,t0+0.46);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(t0); osc.stop(t0+0.48);
  const pad = ctx.createOscillator(), pg = ctx.createGain();  // 低八度轻垫音
  pad.type='sine'; pad.frequency.value = freq/2;
  pg.gain.setValueAtTime(0.0001,t0); pg.gain.exponentialRampToValueAtTime(0.018,t0+0.06);
  pg.gain.exponentialRampToValueAtTime(0.0001,t0+0.44);
  pad.connect(pg); pg.connect(ctx.destination); pad.start(t0); pad.stop(t0+0.46);
}
function playMusicTick(){
  const m = state.music;
  if(!m.playing || curSong().src) return;   // 真实音频时不推进，交给 <audio> 的 timeupdate
  m.pos += 0.5;
  const s = curSong();
  if(m.pos >= s.dur - 0.01){ changeSong(1); return; }
  playNote(s.seq[Math.floor(m.pos/0.5)%s.seq.length], s.wave);
  renderMusicProgress();
}
function ensureSynth(){
  const m = state.music;
  if(!m.ctx){ const AC=window.AudioContext||window.webkitAudioContext; if(AC) m.ctx=new AC(); }
  if(m.ctx && m.ctx.state==='suspended') m.ctx.resume();
  if(!m.tick) m.tick = setInterval(playMusicTick,500);   // 每 0.5 秒一个音，与进度条同源
}

/* ---- 音源 B：<audio> 真实文件 / 直链 ---- */
function ensureAudioEl(){
  const m = state.music;
  if(m.audio) return m.audio;
  const a = new Audio(); a.preload='metadata';
  a.addEventListener('timeupdate', ()=>{ if(curSong().src){ m.pos=a.currentTime; renderMusicProgress(); } });
  a.addEventListener('loadedmetadata', ()=>{
    const s = curSong();
    if(s.src && isFinite(a.duration) && a.duration>0){ s.dur=a.duration; $('tAll').textContent=fmtTime(s.dur); }
  });
  a.addEventListener('ended', ()=>changeSong(1));   // 播完自动下一首
  a.addEventListener('error', ()=>{
    $('musicModeHint').textContent='这首歌播不出来，检查格式或直链是否可直连';
  });
  m.audio = a; return a;
}
function startPlayback(){
  const m = state.music, s = curSong();
  if(s.src){
    const a = ensureAudioEl();
    if(a.src !== s.src) a.src = s.src;
    try{ a.currentTime = m.pos; }catch(e){}
    const pr = a.play();
    if(pr && pr.catch) pr.catch(()=>{ m.playing=false; renderMusic(); $('musicModeHint').textContent='播放被拦，换个文件或点一下页面再试'; });
  }else{
    if(m.audio) m.audio.pause();
    ensureSynth();
    playNote(s.seq[Math.floor(m.pos/0.5)%s.seq.length], s.wave);
  }
}
function pausePlayback(){ if(state.music.audio) state.music.audio.pause(); } // 合成短音自然衰减

/* ---- 共用控制 ---- */
function togglePlay(){
  const m = state.music;
  m.playing = !m.playing;
  if(m.playing) startPlayback(); else pausePlayback();
  renderMusic();
}
function changeSong(d){
  const m = state.music;
  pausePlayback();
  m.idx = (m.idx + d + SONGS.length) % SONGS.length;
  m.pos = 0; renderMusic();
  if(m.playing) startPlayback();
}
function seekMusic(e){
  const box = $('progress').getBoundingClientRect();
  const ratio = Math.max(0,Math.min(1,(e.clientX-box.left)/box.width));
  const m = state.music, s = curSong();
  if(s.dur<=0) return;                       // 还没读到时长，先不让拖
  m.pos = s.src ? ratio*s.dur : Math.floor(ratio*s.dur*2)/2;
  renderMusicProgress();
  if(m.playing){
    if(s.src){ try{ m.audio.currentTime = m.pos; }catch(e){} }
    else playNote(s.seq[Math.floor(m.pos/0.5)%s.seq.length], s.wave);
  }
}

/* ---- ★ 我的音乐：IndexedDB 持久化曲库 ----
   为什么不用 localStorage：它有 5~10MB 上限，一首歌就撑爆；
   IndexedDB 可以直接存 Blob/File，容量通常几百 MB 以上，且 file:// 下可用。
   结构：每条 rec = {id, title, artist, emoji, g, dur, blob(本机文件) | url(直链)}
   ------------------------------------------------------------------ */
const IDB_NAME='macaron_music', IDB_STORE='songs';
const OK_EXT=['mp3','m4a','aac','wav','flac','ogg','oga','opus','webm','mp4','aiff','aif','wma','caf','m4b','3gp'];
// 常见音乐软件加密缓存扩展，用来给出更准的提示
const CRYPT_EXT=['ncm','qmc','qmc0','qmc2','qmc3','qmcflac','qmcogg','kgm','kgma','vpr','tm0','tm2','tm3','tm6','bkc','mflac','mgg','mgg1','xm','kwm'];
let idbPromise=null;
function idb(){
  if(idbPromise) return idbPromise;
  idbPromise = new Promise((resolve,reject)=>{
    try{
      const q = indexedDB.open(IDB_NAME,1);
      q.onupgradeneeded = ()=>{ const db=q.result; if(!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE,{keyPath:'id'}); };
      q.onsuccess = ()=>resolve(q.result);
      q.onerror = ()=>reject(q.error);
    }catch(e){ reject(e); }
  });
  return idbPromise;
}
function idbTx(mode, fn){
  return idb().then(db=>new Promise((resolve,reject)=>{
    const tx = db.transaction(IDB_STORE,mode), st = tx.objectStore(IDB_STORE);
    let req = fn(st);
    tx.oncomplete = ()=>resolve(req ? req.result : true);
    tx.onerror = ()=>reject(tx.error);
    tx.onabort = ()=>reject(tx.error || new Error('quota'));
  }));
}
const idbPut  = rec => idbTx('readwrite', st=>st.put(rec));
const idbDel  = id  => idbTx('readwrite', st=>st.delete(id));
const idbAll  = ()  => idbTx('readonly',  st=>st.getAll());
const idbClear= ()  => idbTx('readwrite', st=>st.clear());

function setImportStatus(msg, warn){
  const el=$('importStatus'); if(!el) return;
  el.textContent=msg; el.classList.toggle('warn',!!warn);
}
// 把一条 rec 变成播放器里的歌（blob 生成临时 URL；url 直链直接用）
function addSongFromRec(rec){
  const blob = rec.blob || null;
  const src = blob ? URL.createObjectURL(blob) : rec.url;
  if(!src) return null;
  const s = {id:rec.id, title:rec.title, artist:rec.artist||'本机歌曲',
             emoji:rec.emoji||'🎧', g:rec.g||pick(IMPORT_GRADS),
             src, dur:rec.dur||0, custom:true, blob:!!blob};
  SONGS.push(s); probeDuration(s); return s;
}
// 预读时长，让进度条可拖
function probeDuration(s){
  const a=new Audio(); a.preload='metadata'; a.src=s.src;
  a.addEventListener('loadedmetadata',()=>{
    if(isFinite(a.duration)&&a.duration>0){ s.dur=a.duration; if(curSong()===s) $('tAll').textContent=fmtTime(s.dur); }
  });
}
// 启动时恢复上次保存的曲库（异步，完成后刷新界面）
function restoreSongs(){
  idbAll().then(recs=>{
    (recs||[]).forEach(addSongFromRec);
    renderMusic(); renderMySongs();
    setImportStatus(recs && recs.length ? '已恢复上次保存的 '+recs.length+' 首歌 🎵' : '曲库保存在本机浏览器，刷新或关掉重开都还在 🎵');
  }).catch(()=>setImportStatus('本地曲库不可用（可能是隐私模式），导入的歌仅本次有效',true));
}

/* ---- 选择本机文件：弹系统文件选择器，不需要联网 ---- */
function importAudioFiles(input){
  const files=Array.from(input.files||[]);
  input.value='';                         // 允许重复选同一个文件
  if(!files.length){ setImportStatus('没有选择文件'); return; }
  setImportStatus('正在保存 '+files.length+' 个文件…');
  let ok=0; const bad=[];
  const jobs=files.map(f=>{
    const ext=(f.name.split('.').pop()||'').toLowerCase();
    if(!OK_EXT.includes(ext)){
      bad.push(f.name+'（'+(CRYPT_EXT.includes(ext)?'加密缓存，请先导出 mp3':'格式不支持')+'）');
      return Promise.resolve();
    }
    const rec={id:'s_'+Date.now()+'_'+Math.random().toString(36).slice(2,8),
      title:f.name.replace(/\.[^.]+$/,''), artist:'本机歌曲', emoji:'🎧',
      g:pick(IMPORT_GRADS), dur:0, blob:f};
    return idbPut(rec).then(()=>{
      addSongFromRec(rec); ok++;
    }).catch(()=>{
      // 存储写失败（配额/隐私模式）：至少本次能听
      addSongFromRec(rec); ok++;
      bad.push(f.name+'（保存失败，仅本次有效）');
    });
  });
  Promise.all(jobs).then(()=>{
    renderMusic(); renderMySongs();
    let msg = '已保存 '+ok+' 首，刷新后还在 🎵';
    if(bad.length) msg += '\n未导入：'+bad.join('、');
    setImportStatus(msg, bad.length>0);
  });
}
function addAudioLink(){
  const url=$('linkUrl').value.trim(); if(!url) return;
  const name=$('linkName').value.trim() || ('网络歌曲 '+(SONGS.filter(s=>s.custom).length+1));
  const rec={id:'s_'+Date.now()+'_'+Math.random().toString(36).slice(2,8),
    title:name, artist:'音频直链', emoji:'🎵', g:pick(IMPORT_GRADS), dur:0, url};
  idbPut(rec).then(()=>{
    const s=addSongFromRec(rec); renderMySongs();
    if(s) selectSong(SONGS.indexOf(s));
    setImportStatus('已保存直链，刷新后还在 🎵');
  }).catch(()=>{
    const s=addSongFromRec(rec); renderMySongs();
    if(s) selectSong(SONGS.indexOf(s));
    setImportStatus('直链仅本次有效（本地曲库不可用）',true);
  });
  $('linkName').value=''; $('linkUrl').value='';
}
function selectSong(i){
  const m=state.music;
  pausePlayback(); m.idx=i; m.pos=0; m.playing=true;
  renderMusic(); startPlayback();
}
function removeSong(i){
  const m=state.music, s=SONGS[i];
  if(i===m.idx){ pausePlayback(); m.playing=false; }
  if(s.blob) URL.revokeObjectURL(s.src);
  if(s.id) idbDel(s.id).catch(()=>{});
  SONGS.splice(i,1);
  if(m.idx>=SONGS.length) m.idx=0; else if(i<m.idx) m.idx--;
  m.pos=0; renderMusic();
  setImportStatus('已移除，当前曲库 '+SONGS.filter(x=>x.custom).length+' 首');
}
function clearMySongs(){
  const n=SONGS.filter(s=>s.custom).length;
  if(!n) return;
  if(!confirm('清空我的音乐里的 '+n+' 首歌？内置 3 首合成旋律不受影响。')) return;
  pausePlayback();
  SONGS.filter(s=>s.custom && s.blob).forEach(s=>URL.revokeObjectURL(s.src));
  for(let i=SONGS.length-1;i>=0;i--) if(SONGS[i].custom) SONGS.splice(i,1);
  state.music.idx=0; state.music.pos=0; state.music.playing=false;
  idbClear().catch(()=>{});
  renderMusic(); setImportStatus('曲库已清空');
}

/* ============================================================
   11a. ★ 节日 / 假期 / 特殊日子（纯前端内置表 + 用户自定义）
   公历固定节日每年通用；农历节日与清明由内嵌数据表自动换算（1900–2099）；
   法定放假日与调休上班日仍按国务院办公厅 2026 年通知内置（只到 2027 春节）。
   之后年份的「特殊日子」可自行在设置里加；休/班角标只认那张放假区间表。
   ============================================================ */
const FEST_FIXED = {
  '01-01':['元旦'], '02-14':['情人节'], '03-08':['妇女节'], '03-12':['植树节'],
  '04-01':['愚人节'], '05-01':['劳动节'], '05-04':['青年节'], '05-20':['520'],
  '06-01':['儿童节'], '08-01':['建军节'], '09-10':['教师节'], '10-01':['国庆节'],
  '10-31':['万圣夜'], '11-11':['双十一'], '12-24':['平安夜'], '12-25':['圣诞节'], '12-31':['跨年夜']
};
/* ============================================================
   ★ 农历节日自动换算（不用每年手写日期，覆盖公历 1900–2099）
   LUNAR_INFOS：每年一个整数，低 4 位是闰月月份（0=无闰），
                 bit4~15 是正月至十二月的大小月（1=30天 / 0=29天），
                 bit16 是闰月天数。基准：1900-01-31 = 农历 1900 年正月初一。
   QINGMING：1900–2099 每年清明（节气，非农历）的公历 MMDD，每 4 位一年。
   两张表都是纯数据内嵌，不引外部库、不联网、不破坏单文件。
   ============================================================ */
const LUNAR_INFOS=[19416,19168,42352,21717,53856,55632,91476,22176,39632,21970,19168,42422,42192,53840,119381,46400,54944,44450,38320,84343,18800,42160,46261,27216,27968,109396,11104,38256,21234,18800,25958,54432,59984,92821,23248,11104,100067,37600,116951,51536,54432,120998,46416,22176,107956,9680,37584,53938,43344,46423,27808,46416,86869,19872,42416,83315,21168,43432,59728,27296,44710,43856,19296,43748,42352,21088,62051,55632,23383,22176,38608,19925,19152,42192,54484,53840,54616,46400,46752,103846,38320,18864,43380,42160,45690,27216,27968,44870,43872,38256,19189,18800,25776,29859,59984,27480,23232,43872,38613,37600,51552,55636,54432,55888,30034,22176,43959,9680,37584,51893,43344,46240,47780,44368,21977,19360,42416,86390,21168,43312,31060,27296,44368,23378,19296,42726,42208,53856,60005,54576,23200,30371,38608,19195,19152,42192,118966,53840,54560,56645,46496,22224,21938,18864,42359,42160,43600,111189,27936,44448,84835,37744,18936,18800,25776,92326,59984,27296,108228,43744,37600,53987,51552,54615,54432,55888,23893,22176,42704,21972,21200,43448,43344,46240,46758,44368,21920,43940,42416,21168,45683,26928,29495,27296,44368,84821,19296,42352,21732,53600,59752,54560,55968,92838,22224,19168,43476,41680,53584,62034];
const QINGMING='04050405040604060405040504060406040504050406040604050405040504060405040504050406040504050405040604050405040504060405040504050406040504050405040604050405040504060405040504050406040504050405040504050405040504050405040504050405040504050405040504050405040504050405040504050405040504050405040504050405040504050404040504050405040404050405040504040405040504050404040504050405040404050405040504040405040504050404040504050405040404050405040504040404040504050404040404050405040404040405040504040404040504050404040404050405040404040405040504040404040504050404040404050405040404040404040504040404040404050404040404040405040404040404040504040404040404050404040404040405040404040404040504040404040404050404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404040404';
function lunarMonths(info){
  const leap=info%16, out=[];
  for(let m=1;m<=12;m++){
    out.push([m, ((info>>(16-m))%2)+29, 0]);
    if(leap===m) out.push([m, ((info>>16)%2)+29, 1]);
  }
  return out;
}
function lunarYearDays(info){ return lunarMonths(info).reduce((a,x)=>a+x[1],0); }
/* 农历 y 年 m 月 d 日（非闰月）→ 公历 Date；超出表范围或日期不合法返回 null */
function lunarToSolar(y,m,d){
  const i=y-1900;
  if(i<0 || i>=LUNAR_INFOS.length) return null;
  let off=0;
  for(let k=0;k<i;k++) off+=lunarYearDays(LUNAR_INFOS[k]);
  for(const [mm,days,isLeap] of lunarMonths(LUNAR_INFOS[i])){
    if(mm===m && !isLeap){
      if(d<1 || d>days) return null;
      off+=d-1; break;
    }
    off+=days;
  }
  return new Date(1900,0,31+off);
}
const LUNAR_MONTH_NAMES=['正月','二月','三月','四月','五月','六月','七月','八月','九月','十月','冬月','腊月'];
const LUNAR_DAY_NAMES=['初一','初二','初三','初四','初五','初六','初七','初八','初九','初十',
  '十一','十二','十三','十四','十五','十六','十七','十八','十九','二十',
  '廿一','廿二','廿三','廿四','廿五','廿六','廿七','廿八','廿九','三十'];
/* 公历 Date → 农历 {y,m,d,leap,label}；超出 1900–2099 返回 null */
function solarToLunar(dt){
  const base=new Date(1900,0,31);
  let off=Math.round((new Date(dt.getFullYear(),dt.getMonth(),dt.getDate())-base)/86400000);
  if(off<0) return null;
  for(let i=0;i<LUNAR_INFOS.length;i++){
    const yd=lunarYearDays(LUNAR_INFOS[i]);
    if(off>=yd){ off-=yd; continue; }
    for(const [m,days,isLeap] of lunarMonths(LUNAR_INFOS[i])){
      if(off<days){
        const day=off+1;
        const label=(isLeap?'闰':'')+(day===1?LUNAR_MONTH_NAMES[m-1]:LUNAR_DAY_NAMES[day-1]);
        return {y:1900+i, m, d:day, leap:!!isLeap, label};
      }
      off-=days;
    }
    return null;
  }
  return null;
}

const LUNAR_FESTS = [[1,1,'春节'],[1,15,'元宵节'],[5,5,'端午节'],
                     [7,7,'七夕'],[7,15,'中元节'],[8,15,'中秋节'],[9,9,'重阳节']];
const FEST_CACHE = {};
function yearFest(y){
  if(FEST_CACHE[y]) return FEST_CACHE[y];
  const out={};
  const add=(dt,name)=>{
    if(!dt) return;
    const yy=dt.getFullYear(), k=two(dt.getMonth()+1)+'-'+two(dt.getDate());
    if(yy===y || name==='除夕'){ (out[k]=out[k]||[]).push(name); }
  };
  const spring=lunarToSolar(y,1,1);
  if(spring){ add(new Date(spring.getTime()-86400000),'除夕'); }   // 腊月最后一天 = 春节前一天
  LUNAR_FESTS.forEach(([m,d,n])=>add(lunarToSolar(y,m,d),n));
  if(y>=1900 && y<2100){
    const q=QINGMING.substr((y-1900)*4,4);
    if(q.length===4) (out[q.substr(0,2)+'-'+q.substr(2,2)]=out[q.substr(0,2)+'-'+q.substr(2,2)]||[]).push('清明节');
  }
  FEST_CACHE[y]=out;
  return out;
}
/* 2026 国务院办公厅节假日安排：放假区间（含端点）与调休上班日 */
const HOLIDAY_RANGES_2026 = [
  ['2026-01-01','2026-01-03'], ['2026-02-15','2026-02-23'], ['2026-04-04','2026-04-06'],
  ['2026-05-01','2026-05-05'], ['2026-06-19','2026-06-21'], ['2026-09-25','2026-09-27'],
  ['2026-10-01','2026-10-07'], ['2027-02-05','2027-02-13']
];
const WORKDAY_MAKEUP = ['2026-01-04','2026-02-14','2026-02-28','2026-05-09','2026-09-20','2026-10-10',
                       '2027-01-31','2027-02-14'];
function inRanges(k){ return HOLIDAY_RANGES_2026.some(([a,b])=>k>=a && k<=b); }
/* 计算型节日：母亲节(5月第2个周日)、父亲节(6月第3个周日)、感恩节(11月第4个周四) */
function nthWeekday(y,m,weekday,n){
  const first=new Date(y,m,1), off=(weekday-first.getDay()+7)%7;
  return 1+off+(n-1)*7;
}
function computedFest(y){
  return {
    [two(5)+'-'+two(nthWeekday(y,4,0,2))]:['母亲节'],
    [two(6)+'-'+two(nthWeekday(y,5,0,3))]:['父亲节'],
    [two(11)+'-'+two(nthWeekday(y,10,4,4))]:['感恩节']
  };
}
/* 返回某天的所有标签：{names:[], holiday:bool, work:bool, birthday:bool, mine:[]} */
function dayInfo(dt){
  const y=dt.getFullYear(), md=two(dt.getMonth()+1)+'-'+two(dt.getDate()), k=dateKey(dt);
  const names=[].concat(FEST_FIXED[md]||[], (yearFest(y)[md]||[]), (computedFest(y)[md]||[]));
  const mine=[];
  (state.userDays||[]).forEach(u=>{
    const d=String(u.d||'').trim();
    if(d===k || (d.length===5 && d===md)) mine.push(u.name);
  });
  const birthday = !!state.birthday && state.birthday===md;
  if(birthday) mine.push('我的生日');
  return {names, mine, birthday,
          holiday: k.startsWith('2026')||k.startsWith('2027') ? inRanges(k) : false,
          work: WORKDAY_MAKEUP.includes(k)};
}
/* ★ 给男主读的"今天是什么日子 + 她写了什么" */
function dayContext(){
  const d=new Date(), c=clockStrings(), info=dayInfo(d);
  const parts=['今天是 '+d.getFullYear()+'年'+(d.getMonth()+1)+'月'+d.getDate()+'日 '+WEEK[d.getDay()]+' '+c.hm];
  if(info.names.length) parts.push('节日：'+info.names.join('、'));
  if(info.mine.length) parts.push('特殊日子：'+info.mine.join('、'));
  if(info.holiday) parts.push('今天是法定放假日');
  if(info.work) parts.push('今天是调休上班日');
  if(info.birthday) parts.push('★ 今天是她的生日，要祝她生日快乐');
  if(state.birthday && !info.birthday){
    const [m,dd]=state.birthday.split('-').map(Number);
    let b=new Date(d.getFullYear(),m-1,dd); if(b<new Date(d.getFullYear(),d.getMonth(),d.getDate())) b=new Date(d.getFullYear()+1,m-1,dd);
    parts.push('她的生日是 '+state.birthday+'，还有 '+Math.round((b-d)/86400000)+' 天');
  }
  if(state.opts.periodTell!==false){
    const pi=periodInfo(d);
    if(pi) parts.push(pi.phase==='period'
      ? ('★ 她正在经期第 '+pi.day+' 天（可以自然地关心她，别生硬复述、别当医学诊断）')
      : ('她的经期预计 '+pi.next+' 天后来（别生硬复述）'));
  }
  if(state.opts.listenTogether!==false && state.music.playing)
    parts.push('她现在在听《'+String(curSong().title).slice(0,30)+'》');
  if(state.opts.usageTell){
    const day=usageSum(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime());
    if(day.n>=8) parts.push('她今天陪我聊了好多句（别提次数、别提钱、别解释这句）');
  }
  if(state.opts.diaryTell && state.hisDiary && state.hisDiary.length){
    const last=state.hisDiary[state.hisDiary.length-1];
    if(last && last.text) parts.push('你最近的一篇日记里写了「'+String(last.text).slice(0,42)+(String(last.text).length>42?'…':'')+'」（别复述、别解释这句）');
  }
  const nc=novelContext(); if(nc) parts.push(nc);
  const note=(state.diary[dateKey(d)]||'').trim();
  if(note) parts.push('她今天在日历小记里写了：'+note.slice(0,120));
  // ★ 最近三条自己发的朋友圈（文字摘要）：聊天时他也"知道"你发过什么
  const recent=(state.moments||[]).filter(m=>m.rid==='me' && (Date.now()-m.t)<3*86400000).slice(-3);
  if(recent.length) parts.push('她最近在朋友圈发了：'
    +recent.map(m=>(m.text||'一张照片').slice(0,40)).join(' / '));
  return parts.join('；');
}

/* ============================================================
   10b. ★ 花期（只经期）：按填的开始日 + 周期做日期推算
   ============================================================ */
function periodInfo(d){
  const p=state.period;
  if(!p || !p.start) return null;
  const s=new Date(p.start+'T00:00:00');
  if(isNaN(+s)) return null;
  const day0=Math.floor((new Date(d.getFullYear(),d.getMonth(),d.getDate())-s)/86400000);
  if(day0<0) return null;
  const cyc=Math.max(15,Math.min(60,parseInt(p.cycle,10)||28));
  const len=Math.max(1,Math.min(14,parseInt(p.len,10)||5));
  const k=((day0%cyc)+cyc)%cyc;
  if(k<len) return {phase:'period', day:k+1, next:cyc-k, cyc, len, label:'经期第 '+(k+1)+' 天'};
  return {phase:(cyc-k<=3?'pre':'safe'), day:0, next:cyc-k, cyc, len,
          label:'预计 '+(cyc-k)+' 天后来'};
}
function periodToday(){ return periodInfo(new Date()); }
function savePeriod(){
  const st=($('pdStart').value||'').trim();
  let cyc=parseInt($('pdCycle').value,10)||28, len=parseInt($('pdLen').value,10)||5;
  cyc=Math.max(15,Math.min(60,cyc)); len=Math.max(1,Math.min(14,len));
  state.period={start:st,cycle:cyc,len:len};
  save(LS.period,state.period); renderPeriod(); renderCalendar(); renderDeskWidgets();
  $('pdStatus').textContent = st ? ('已保存：'+st+' 起，'+cyc+' 天周期、'+len+' 天经期 ✔') : '已清空开始日';
}
function clearPeriod(){
  state.period={start:'',cycle:28,len:5};
  save(LS.period,state.period); renderPeriod(); renderCalendar(); renderDeskWidgets();
  $('pdStatus').textContent='已清空记录，日历角标和提示词里的经期信息也一起没了';
}
function periodStartToday(){
  state.period.start=dateKey(new Date());
  save(LS.period,state.period); renderPeriod(); renderCalendar(); renderDeskWidgets();
  $('pdStatus').textContent='记下啦：今天 '+state.period.start+' 是这次的第一天 🌸';
}
function renderPeriod(){
  const p=state.period||{}, i=periodToday();
  $('pdStart').value=p.start||'';
  $('pdCycle').value=p.cycle||28;
  $('pdLen').value=p.len||5;
  $('pdTell').checked = state.opts.periodTell!==false;
  $('pdEmoji').textContent = !i?'🌱':(i.phase==='period'?'🌸':(i.phase==='pre'?'🌷':'☘️'));
  $('pdBig').textContent = !i?'还没记录':i.label;
  $('pdSub').textContent = !i?'填一次「上次开始日」，之后按周期自动推算'
    : (i.phase==='period' ? ('周期第 '+i.cyc+' 天一轮 · 经期 '+i.len+' 天 · 预计 '+i.next+' 天后结束这轮')
       : ('上次开始日 '+p.start+' · '+i.cyc+' 天周期 · 经期 '+i.len+' 天'));
}
function togglePeriodTell(){
  state.opts.periodTell=$('pdTell').checked;
  save(LS.opts,state.opts);
  const o=$('optPeriodTell'); if(o) o.checked=state.opts.periodTell;
}
/* ★ 本地话术：不接 API 时，说身体不舒服能接住，按他的说话风格加口癖 */
const PERIOD_LINES=['别硬撑，先躺一会儿，热水和暖宝宝都安排上。','今天别碰冰的，好不好？我陪你说话。','疼的话就回我一个字也行，我在。','把手里的事放一放，先照顾自己。'];
function periodLine(role){
  const v=voiceOf(role), ticks=role.catchphrase?[role.catchphrase]:(v.tails||[]);
  let line=pick(PERIOD_LINES);
  if(ticks.length && Math.random()<0.45) line+=' '+pick(ticks);
  return line;
}

/* ============================================================
   10c. ★ 批次3：小说共读（正文进 IndexedDB，只把当前章节带进提示词）
   ============================================================ */
const NOVEL_MAX=2*1024*1024;
const NOVEL_DB='macaron_novel_text', NOVEL_STORE='texts';
let novelDbPromise=null;
function novelDb(){
  if(novelDbPromise) return novelDbPromise;
  novelDbPromise=new Promise((resolve,reject)=>{
    try{
      const q=indexedDB.open(NOVEL_DB,1);
      q.onupgradeneeded=()=>{ const db=q.result; if(!db.objectStoreNames.contains(NOVEL_STORE)) db.createObjectStore(NOVEL_STORE,{keyPath:'id'}); };
      q.onsuccess=()=>resolve(q.result); q.onerror=()=>reject(q.error);
    }catch(e){ reject(e); }
  });
  return novelDbPromise;
}
function novelTx(mode,fn){
  return novelDb().then(db=>new Promise((resolve,reject)=>{
    const tx=db.transaction(NOVEL_STORE,mode), st=tx.objectStore(NOVEL_STORE), req=fn(st);
    tx.oncomplete=()=>resolve(req?req.result:true);
    tx.onerror=()=>reject(tx.error); tx.onabort=()=>reject(tx.error||new Error('quota'));
  }));
}
const novelPut = rec => novelTx('readwrite',st=>st.put(rec));
const novelDel = id  => novelTx('readwrite',st=>st.delete(id));
const novelAll = ()  => novelTx('readonly', st=>st.getAll());
/* 认「第X章/回/卷/部/篇/集」「Chapter N」「一、」；没标题就按字数兜底切段 */
function splitChapters(raw, name){
  const t=String(raw||'').replace(/\r\n?/g,'\n').trim();
  if(!t) return [];
  const lines=t.split('\n'), marks=[];
  const re=/^\s*(第[零〇一二三四五六七八九十百千万\d]{1,10}[章节回卷部篇集][^\n]{0,40}|(?:Chapter|CHAPTER|章)\s*\d+[^\n]{0,40}|[一二三四五六七八九十]{1,3}[、．.][^\n]{0,30})\s*$/;
  lines.forEach((ln,i)=>{ if(ln.length<=46 && re.test(ln)) marks.push({i,title:ln.trim()}); });
  const out=[];
  if(marks.length>=2){
    marks.forEach((mk,k)=>{
      const end=(k+1<marks.length?marks[k+1].i:lines.length);
      const body=lines.slice(mk.i+1,end).join('\n').trim();
      out.push({title:mk.title, text:body});
    });
    const head=lines.slice(0,marks[0].i).join('\n').trim();
    if(head) out.unshift({title:'开篇',text:head});
  }else{
    const CH=1800;
    for(let i=0;i<t.length;i+=CH) out.push({title:'第 '+(out.length+1)+' 段',text:t.slice(i,i+CH)});
  }
  return out.filter(c=>c.text).map((c,k)=>({title:c.title||('第 '+(k+1)+' 段'),text:c.text}));
}
function curNovelMeta(){ return (state.novels||[]).find(n=>n.id===state.curNovel)||null; }
function curChaps(){ return state.novelChaps[state.curNovel]||[]; }
function curChapter(){
  const n=curNovelMeta(), cs=curChaps(); if(!n||!cs.length) return null;
  const at=Math.max(0,Math.min(cs.length-1,n.at||0));
  return {chap:cs[at], at, total:cs.length, name:n.name};
}
/* ★ 只带当前这一章开头约 260 字，绝不整本进 system */
function novelContext(){
  if(state.opts.novelTell===false) return '';
  const c=curChapter(); if(!c) return '';
  const ex=c.chap.text.replace(/\s+/g,' ').slice(0,260);
  return '她正在读《'+c.name+'》第 '+(c.at+1)+'/'+c.total+' 章「'+c.chap.title+'」，这段开头：'+ex+'…（可以自然聊到，别复述原文、别剧透后面章节）';
}
async function restoreNovels(){
  try{
    const recs=await novelAll();
    (recs||[]).forEach(r=>{
      if(!r || !r.text) return;
      state.novelText[r.id]=r.text;
      state.novelChaps[r.id]=splitChapters(r.text,r.name);
    });
    if(!(state.novels||[]).some(n=>n.id===state.curNovel)) state.curNovel=(state.novels[0]||{}).id||'';
    if(document.querySelector('#app-novel.active')) renderNovel();
  }catch(e){}
}
async function importNovel(input){
  const f=(input.files||[])[0]; input.value='';
  if(!f){ setTextStatus('novelStatus','已取消，没有改动'); return; }
  if(f.size>NOVEL_MAX){ setTextStatus('novelStatus','文件太大了（上限 2MB）',true); return; }
  try{
    const raw=await readTextFile(f), id='nv_'+Date.now();
    const name=f.name.replace(/\.(txt|md|text)$/i,'').slice(0,40)||'未命名小说';
    const chaps=splitChapters(raw,name);
    await novelPut({id,name,text:raw});
    state.novels.push({id,name,at:0}); save(LS.novels,state.novels);
    state.curNovel=id; save(LS.curnovel,id);
    state.novelText[id]=raw; state.novelChaps[id]=chaps;
    renderNovel(); renderDeskWidgets();
    setTextStatus('novelStatus','已导入《'+name+'》，共 '+chaps.length+' 章，正文存在本机浏览器');
  }catch(e){ setTextStatus('novelStatus','读不了：'+(e.message||'未知原因'),true); }
}
function selectNovel(id){
  state.curNovel=id||''; save(LS.curnovel,state.curNovel);
  if(id && !state.novelChaps[id] && state.novelText[id]) state.novelChaps[id]=splitChapters(state.novelText[id],(curNovelMeta()||{}).name);
  renderNovel(); renderDeskWidgets();
}
function delNovel(){
  const n=curNovelMeta(); if(!n) return;
  if(!confirm('删除《'+n.name+'》？正文和读到的进度都会清掉。')) return;
  novelDel(n.id).catch(()=>{});
  delete state.novelText[n.id]; delete state.novelChaps[n.id];
  state.novels=state.novels.filter(x=>x.id!==n.id); save(LS.novels,state.novels);
  state.curNovel=(state.novels[0]||{}).id||''; save(LS.curnovel,state.curNovel);
  renderNovel(); renderDeskWidgets();
  setTextStatus('novelStatus','已删除，提示词里的在读信息也一起没了');
}
function renderNovel(){
  const n=curNovelMeta(), c=curChapter();
  $('novelSel').innerHTML=(state.novels||[]).map(x=>
    `<option value="${esc(x.id)}" ${x.id===state.curNovel?'selected':''}>${esc(x.name)}</option>`).join('')
    || '<option value="">（空书架）</option>';
  $('novelTell').checked=state.opts.novelTell!==false;
  $('novelChapInfo').textContent=c?('「'+c.chap.title+'」'):'还在空书架';
  $('novelProgress').textContent=c?('第 '+(c.at+1)+' / '+c.total+' 章'):'';
  $('novelPage').innerHTML=c
    ? `<h4>${esc(c.chap.title)}</h4>${esc(c.chap.text.slice(0,12000))}${c.chap.text.length>12000?'\n…（这一章剩下的可以导出原 TXT 看）':''}`
    : '<h4>📖</h4>导入一本 TXT，就能一章一章看，他也会知道你读到哪了。';
  $('novelPage').scrollTop=0;
}
function turnChap(d){
  const n=curNovelMeta(), cs=curChaps(); if(!n||!cs.length) return;
  n.at=Math.max(0,Math.min(cs.length-1,(n.at||0)+d));
  save(LS.novels,state.novels); renderNovel(); renderDeskWidgets();
}
function toggleNovelTell(){
  state.opts.novelTell=$('novelTell').checked; save(LS.opts,state.opts);
}
/* 点一下把一句带书名章节的话放进输入框，不自动发、不多一次请求 */
function chatAboutNovel(){
  const c=curChapter();
  openChatDirect();
  if(c){
    $('chatInput').value='我刚读到《'+c.name+'》第 '+(c.at+1)+' 章「'+c.chap.title+'」，想跟你说说这段';
    syncChatFoot(); $('chatInput').focus();
  }
}

/* ============================================================
   10d. ★ 批次3：我们的（回忆卡，纯前端、不额外花 API）
   ============================================================ */
let memImgKey='';
function renderUs(){
  const days=togetherDays(), a=nextAnniv();
  $('memHero').innerHTML='<div style="font-size:26px">💞</div>'
    + (days!=null ? '<div class="num">第 '+days+' 天</div><div class="hint">我们在一起</div>'
                  : '<div class="hint">去设置里填「在一起的日子」，这里就会显示天数</div>')
    + (a?'<div class="hint" style="margin-top:6px">🎂 '+esc(a.name)+' 还有 '+a.days+' 天</div>':'');
  renderMemPick(); renderMemList(); renderDiary();
}
function memPhotoKeys(){
  return Object.keys(state.images).filter(k=>/^(photo_|momentimg_|chatimg_|memoryimg_|giftimg_)/.test(k)).sort();
}
function renderMemPick(){
  $('memPick').innerHTML=memPhotoKeys().map(k=>
    `<div class="${k===memImgKey?'on':''}" style="background-image:url('${state.images[k]}')" onclick="memImgKey='${k}';renderMemPick()"></div>`).join('')
    || '<div class="hint" style="grid-column:1/-1">相册里还没有图片，点上面「上传新图」</div>';
}
function uploadMemImg(input){
  const f=(input.files||[])[0]; input.value='';
  if(!f){ return; }
  if(!/^image\//.test(f.type)){ setTextStatus('memStatus','请选图片文件',true); return; }
  const key='memoryimg_'+Date.now()+'_'+Math.random().toString(36).slice(2,6);
  imgPut({key,blob:f}).then(()=>{
    state.images[key]=URL.createObjectURL(f); memImgKey=key; renderMemPick();
    setTextStatus('memStatus','新图已存进本机，点一下选中它');
  }).catch(()=>{
    state.images[key]=URL.createObjectURL(f); memImgKey=key; renderMemPick();
    setTextStatus('memStatus','保存失败，这张仅本次有效',true);
  });
}
function clearMemImg(){ memImgKey=''; renderMemPick(); setTextStatus('memStatus','这张卡不配图'); }
function addMemory(){
  const t=($('memText').value||'').trim();
  if(!t){ setTextStatus('memStatus','先写一句话吧',true); return; }
  const d=new Date();
  state.memories.unshift({id:'m_'+Date.now(), date:dateKey(d), text:t.slice(0,500), imgKey:memImgKey||''});
  save(LS.memories,state.memories);
  $('memText').value=''; memImgKey=''; renderUs(); renderDeskWidgets();
  setTextStatus('memStatus','存好啦，共 '+state.memories.length+' 张回忆卡 💌');
}
function delMemory(id){
  if(!confirm('删除这张回忆卡？（图片本身还在相册里，不会删）')) return;
  state.memories=state.memories.filter(m=>m.id!==id);
  save(LS.memories,state.memories); renderUs(); renderDeskWidgets();
}
function renderMemList(){
  const arr=state.memories||[];
  $('memList').innerHTML=arr.length ? arr.map(m=>`
    <div class="mem-card">
      <button class="mc-x" onclick="delMemory('${m.id}')">✕</button>
      <div class="mc-date">${esc(m.date)}</div>
      <div class="mc-text">${esc(m.text)}</div>
      ${m.imgKey && state.images[m.imgKey] ? `<div class="mc-img" style="background-image:url('${state.images[m.imgKey]}')" onclick="openLocalPhoto('${m.imgKey}')"></div>`:''}
    </div>`).join('') : '<div class="hint">还没有回忆卡，写一句那天的话吧 ✎</div>';
}

/* ============================================================
   11. 日历 App
   ============================================================ */
function dateKey(d){ return d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate()); }
function changeMonth(d){
  state.calM+=d;
  if(state.calM<0){ state.calM=11; state.calY--; }
  if(state.calM>11){ state.calM=0; state.calY++; }
  renderCalendar();
}
function renderCalendar(){
  $('calTitle').textContent = state.calY+'年'+(state.calM+1)+'月';
  const first = new Date(state.calY,state.calM,1), days = new Date(state.calY,state.calM+1,0).getDate(), today = new Date();
  let html = ['日','一','二','三','四','五','六'].map(w=>`<div class="week">${w}</div>`).join('');
  for(let i=0;i<first.getDay();i++) html += '<div class="cal-cell empty"></div>';
  for(let d=1;d<=days;d++){
    const dt = new Date(state.calY,state.calM,d);
    const inf = dayInfo(dt);
    const tags = inf.names.concat(inf.mine);
    let cls = ['cal-cell', dt.toDateString()===today.toDateString()?'today':'', dt.toDateString()===state.calSel.toDateString()?'sel':'',
      tags.length?'fest':'', inf.holiday?'holiday':'', inf.work?'work':'', inf.birthday?'birthday':''].join(' ');
    const pi=state.opts.periodTell===false ? null : periodInfo(dt);
    if(pi) cls += pi.phase==='period' ? ' period' : (pi.phase==='pre' ? ' pre' : '');
    const lun = state.opts.calLunar===false ? null : solarToLunar(dt);
    html += `<div class="${cls}" onclick="selectDay(${state.calY},${state.calM},${d})">
      <div class="cal-d">${d}</div>${tags.length?`<div class="cal-f">${esc(tags[0])}</div>`:''}${lun?`<div class="cal-l">${lun.label}</div>`:''}</div>`;
  }
  $('calGrid').innerHTML = html; renderDiary();
}
function selectDay(y,m,d){ state.calSel = new Date(y,m,d); renderCalendar(); }
function renderDiary(){
  const k = dateKey(state.calSel), isToday = state.calSel.toDateString()===new Date().toDateString();
  $('diaryTitle').textContent = (isToday?'今天':(state.calSel.getMonth()+1)+'月'+state.calSel.getDate()+'日')+'的小记';
  $('diaryText').value = state.diary[k] || '';
  const inf=dayInfo(state.calSel);
  let box=$('dayTags');
  if(!box){ box=document.createElement('div'); box.id='dayTags'; box.className='day-tags';
    $('diaryTitle').after(box); }
  box.innerHTML = inf.names.map(n=>`<span class="day-tag">🎉 ${esc(n)}</span>`).join('')
    + inf.mine.map(n=>`<span class="day-tag bd">${n==='我的生日'?'🎂':'🎀'} ${esc(n)}</span>`).join('')
    + (inf.holiday?'<span class="day-tag hol">休 · 放假日</span>':'')
    + (inf.work?'<span class="day-tag">班 · 调休上班</span>':'')
    + (state.opts.periodTell!==false && (periodInfo(state.calSel)||{}).label
        ? '<span class="day-tag">🌸 '+esc(periodInfo(state.calSel).label)+'</span>' : '');
}
function saveDiary(){ state.diary[dateKey(state.calSel)] = $('diaryText').value; save(LS.diary,state.diary); }

/* ============================================================
   A. 新增 6 个小 App（全部零依赖，数据存 localStorage）
   ============================================================ */

/* ---- A1. 天气（真实数据优先，失败自动降级模拟） ----
   流程：进入 App / 换城市 → 立刻显示 localStorage 缓存或模拟数据 → 后台 fetch Open-Meteo
   成功：写缓存（30 分钟内复用）、显示"实时"；失败：显示"模拟"并给重试入口。
   城市表 = CITIES（内置 4 个）+ 定位/搜出来的自定义城市（存 localStorage）。
  GPS 经纬度可直接喂给 forecast；「搜任意城市」走 Open-Meteo 免 Key 的 geocoding 转坐标。
   ------------------------------------------------------------------ */
const WX_CACHE_MS = 30*60*1000;   // 缓存 30 分钟
const WX_GEO_API = 'https://geocoding-api.open-meteo.com/v1/search';  // 地名→经纬度，同样免 Key
/* ★ 城市表 = 内置 4 个 + 你定位/搜出来的，全部是 {name,lat,lon,key} 同构对象。
   天气接口本来就只吃经纬度，所以 GPS 拿到坐标可以直接查，不需要地名转坐标。 */
function allCities(){
  const built=CITIES.map(c=>Object.assign({key:'b_'+c.name},c));
  return built.concat(state.wxPlaces||[]);
}
function wxCity(){
  const a=allCities();
  if(state.city>=a.length){ state.city=0; save(LS.wxcity,0); }
  return a[state.city] || a[0];
}
function saveWxCity(){ save(LS.wxcity,state.city); }
function wxKey(c){ return (c && (c.key||c.name)) || ''; }
function setWxStatus(msg,warn){
  const el=$('wxPlaceStatus'); if(!el) return;
  el.textContent=msg; el.classList.toggle('warn',!!warn);
}
// 把新城市加进自定义表并切过去（重名就复用，避免越攒越多）
function addWxPlace(name,lat,lon,tag){
  name=String(name||'').slice(0,20)||'当前位置';
  let p=(state.wxPlaces||[]).find(x=>x.name===name);
  if(!p){
    p={name, lat, lon, key:'p_'+Date.now()+'_'+Math.random().toString(36).slice(2,6), tag:tag||''};
    state.wxPlaces.push(p); save(LS.wxplaces,state.wxPlaces);
  }
  state.city=allCities().indexOf(p); saveWxCity(); state.wxDay=0; state.wx.failed=false;
  renderWeather(); fetchWeather(true);
  setWxStatus('已切到「'+p.name+'」，正在取当地真实天气…');
}


// 把接口返回的 daily 数组整理成界面用的天数列表
function wxDaysFromData(data){
  if(!data || !data.daily || !data.daily.time) return null;
  const d=data.daily;
  const list = d.time.map((date,i)=>{
    const info=wmoInfo(d.weather_code ? d.weather_code[i] : 2);
    const hi=d.temperature_2m_max ? d.temperature_2m_max[i] : null;
    const lo=d.temperature_2m_min ? d.temperature_2m_min[i] : null;
    const dt=new Date(date+'T12:00:00');
    return {
      date, e:info.e, d:info.d, t:(hi!=null?Math.round(hi):null), lo, hi,
      g:info.g, tip:info.tip, now:null,
      lab: i===0 ? '今天' : ((dt.getMonth()+1)+'/'+dt.getDate())
    };
  });
  // 今天用"当前实况"覆盖图标与显示温度，最高/最低温仍按预报
  const cur=data.current;
  if(cur && list.length){
    if(cur.temperature_2m!=null) list[0].now=Math.round(cur.temperature_2m);
    if(cur.weather_code!=null){ const info=wmoInfo(cur.weather_code); list[0].e=info.e; list[0].d=info.d; list[0].g=info.g; list[0].tip=info.tip; }
  }
  return list;
}
// 模拟兜底：按城市与日期生成 7 天，保持原来的可爱风格
function wxDaysMock(){
  return WEATHER.map((w,i)=>{
    const dt=new Date(); dt.setDate(dt.getDate()+i);
    return {date:dateKey(dt), e:w.e, d:w.d.split(' · ')[0], t:w.t, hi:w.t, lo:w.t-6,
            g:w.g, tip:w.tip, lab:i===0?'今天':((dt.getMonth()+1)+'/'+dt.getDate())};
  });
}
function wxCurrent(){
  const c=wxCity(), rec=state.wx.cache[wxKey(c)];
  return (rec && wxDaysFromData(rec.data)) || wxDaysMock();
}
function renderWeather(){
  const c=wxCity(), rec=state.wx.cache[wxKey(c)];
  const live = rec && (Date.now()-rec.t < WX_CACHE_MS) && wxDaysFromData(rec.data);
  const days = live || wxDaysMock();
  state.wxDay = Math.min(state.wxDay, days.length-1);
  const d = days[state.wxDay];
  $('wxCity').textContent = c.name + ' · 点我换城市（共 '+allCities().length+' 个）';
  $('wxHero').style.background = d.g;
  $('wxEmoji').textContent = d.e;
  $('wxTemp').textContent = (d.now!=null?d.now:(d.t!=null?d.t:'--')) + '°';
  $('wxDesc').textContent = (state.wxDay===0 ? '现在 · ' : d.lab + ' · ') + d.d
    + (d.lo!=null ? ' · '+Math.round(d.lo)+'~'+Math.round(d.hi)+'°' : '');
  $('wxTip').textContent = d.tip;
  $('wxDays').innerHTML = days.map((x,i)=>`
    <div class="wx-day ${i===state.wxDay?'on':''}" onclick="state.wxDay=${i};renderWeather()">
      ${x.lab}<span class="e">${x.e}</span>${x.t!=null?x.t+'°':'--'}</div>`).join('');
  renderWxStatus();
}
function renderWxStatus(){
  const el=$('wxStatus'); if(!el) return;
  const c=wxCity(), rec=state.wx.cache[wxKey(c)];
  const fresh=rec && (Date.now()-rec.t<WX_CACHE_MS);
  el.className='wx-status';
  if(state.wx.loading){
    el.textContent='正在获取真实天气…'; return;
  }
  if(fresh){
    el.classList.add('live');
    const t=new Date(rec.t);
    el.textContent='● 实时天气 · 更新于 '+two(t.getHours())+':'+two(t.getMinutes())+' （点右上 ⟳ 可刷新）';
  }else if(state.wx.failed){
    el.classList.add('warn');
    el.innerHTML='○ 没连上天气服务，当前是模拟数据 · <span class="lk" onclick="fetchWeather(true)">点此重试</span>';
  }else{
    el.textContent='○ 当前是模拟数据 · 联网后会自动换成真实天气';
  }
}
// 真正去取数据；force=true 忽略 30 分钟缓存
async function fetchWeather(force){
  const c=wxCity(), rec=state.wx.cache[wxKey(c)];
  if(!force && rec && Date.now()-rec.t<WX_CACHE_MS){ renderWxStatus(); return; }
  if(state.wx.loading) return;
  state.wx.loading=true; renderWxStatus();
  // 8 秒超时，避免一直转圈
  const ctrl = ('AbortController' in window) ? new AbortController() : null;
  const timer = ctrl ? setTimeout(()=>ctrl.abort(), 8000) : null;
  const params = new URLSearchParams({
    latitude:c.lat, longitude:c.lon,
    current:'temperature_2m,weather_code,wind_speed_10m',
    daily:'weather_code,temperature_2m_max,temperature_2m_min',
    timezone:'auto', forecast_days:'7'
  });
  try{
    const res = await fetch(WX_API+'?'+params.toString(), ctrl?{signal:ctrl.signal}:{});
    if(!res.ok) throw new Error('HTTP '+res.status);
    const data = await res.json();
    if(!data.daily || !data.daily.time || !data.daily.time.length) throw new Error('bad data');
    state.wx.cache[wxKey(c)]={t:Date.now(), data};
    try{ localStorage.setItem(LS.wxcache, JSON.stringify(state.wx.cache)); }catch(e){}
    state.wx.failed=false;
  }catch(e){
    state.wx.failed=true;
  }finally{
    if(timer) clearTimeout(timer);
    state.wx.loading=false;
    renderWeather();
    // 只有当前还在天气页才刷新状态，避免打扰别的 App
  }
}
function cycleCity(){
  state.city=(state.city+1)%allCities().length; saveWxCity();
  state.wxDay=0; state.wx.failed=false;
  renderWeather();
  fetchWeather(false);
}
/* ---------- ★ 定位到我：GPS 经纬度直接喂给天气接口 ---------- */
function locateWeather(){
  if(location.protocol==='file:'){
    setWxStatus('⚠️ 定位需要 https 或 localhost，双击的 file:// 用不了；部署到 GitHub Pages 后就能用。也可以用「搜任意城市」',true);
    return;
  }
  if(!navigator.geolocation){
    setWxStatus('这个浏览器不支持定位，试试「搜任意城市」',true); return;
  }
  setWxStatus('正在定位…（浏览器可能弹一次授权，选「允许」）');
  navigator.geolocation.getCurrentPosition(
    pos=>{
      const lat=+pos.coords.latitude.toFixed(4), lon=+pos.coords.longitude.toFixed(4);
      addWxPlace('当前位置',lat,lon,'gps');
      setWxStatus('定位成功：'+lat+', '+lon+' · 正在取真实天气');
    },
    err=>{
      const msg = err && err.code===1 ? '定位权限被拒了：点地址栏锁形图标 → 权限 → 位置改成「允许」，再点一次'
        : err && err.code===2 ? '拿不到位置信息，换个地方或试试「搜任意城市」'
        : '定位超时了，再试一次或用「搜任意城市」';
      setWxStatus('⚠️ '+msg,true);
    },
    {enableHighAccuracy:false, timeout:10000, maximumAge:10*60*1000}
  );
}
/* ---------- ★ 搜任意城市：地名 → 经纬度 → 天气 ---------- */
async function searchCity(){
  const q=($('wxSearchInput').value||'').trim();
  if(!q){ setWxStatus('先输入城市名',true); return; }
  setWxStatus('正在找「'+q+'」…');
  const ctrl=('AbortController' in window)?new AbortController():null;
  const tm=ctrl?setTimeout(()=>ctrl.abort(),8000):null;
  try{
    const url=WX_GEO_API+'?'+new URLSearchParams({name:q,count:'8',language:'zh',format:'json'});
    const res=await fetch(url,ctrl?{signal:ctrl.signal}:{});
    if(!res.ok) throw new Error('HTTP '+res.status);
    const data=await res.json();
    const list=(data.results||[]).filter(x=>x.latitude!=null);
    if(!list.length){ setWxStatus('没找到「'+q+'」，换个写法（试试不带「市」）',true); return; }
    // 多个结果时列出来让你点，避免同名城市猜错
    if(list.length>1){
      const names=list.slice(0,6).map((x,i)=>x.name+(x.admin1&&x.admin1!==x.name?'·'+x.admin1:'')+(x.country?'·'+x.country:'')).join(' / ');
      const idx=prompt('找到 '+list.length+' 个结果（输入序号 1~'+Math.min(6,list.length)+'，直接确定选第 1 个）：\n'
        +list.slice(0,6).map((x,i)=>(i+1)+'. '+x.name+(x.admin1&&x.admin1!==x.name?' · '+x.admin1:'')+(x.country?' · '+x.country:'')).join('\n'),'1');
      if(idx===null){ setWxStatus('已取消'); return; }
      const n=Math.max(1,Math.min(6,parseInt(idx,10)||1));
      const pick=list[n-1];
      addWxPlace(pick.name, +pick.latitude.toFixed(4), +pick.longitude.toFixed(4), 'search');
      setWxStatus('已选 '+pick.name+'（候选：'+names+'）');
    }else{
      const pick=list[0];
      addWxPlace(pick.name, +pick.latitude.toFixed(4), +pick.longitude.toFixed(4), 'search');
      setWxStatus('已切到「'+pick.name+'」');
    }
  }catch(e){
    setWxStatus('⚠️ 搜城市没连上（可能是断网），已保留当前天气 · 可点右上 ⟳ 重试',true);
  }finally{ if(tm) clearTimeout(tm); }
}
function clearWxPlaces(){
  if(!(state.wxPlaces||[]).length){ setWxStatus('还没有定位/搜出来的城市'); return; }
  if(!confirm('清掉 '+state.wxPlaces.length+' 个自定义城市？会回到内置 4 个。')) return;
  state.wxPlaces=[]; save(LS.wxplaces,[]);
  state.city=0; saveWxCity(); state.wxDay=0; state.wx.failed=false;
  renderWeather(); fetchWeather(false);
  setWxStatus('已清掉，回到内置城市');
}

// 彻底移除天气：桌面图标隐藏 + 记录到 localStorage，随时可恢复
function removeWeatherApp(){
  if(!confirm('移除天气 App？桌面图标会隐藏，在「设置」里可以恢复。')) return;
  state.wx.hidden=true;
  try{ localStorage.setItem('macaron_wx_hidden','1'); }catch(e){}
  goHome(); renderIcons();
}
function restoreWeatherApp(){
  state.wx.hidden=false;
  try{ localStorage.removeItem('macaron_wx_hidden'); }catch(e){}
  renderIcons();
  const b=$('wxRestoreBtn'); if(b) b.style.display='none';
}

/* ---- A2. 待办清单 ---- */
function renderTodos(){
  const done=state.todos.filter(t=>t.done).length;
  $('todoStat').textContent = state.todos.length ? `完成 ${done} / ${state.todos.length} 项 · 慢慢来就好` : '还没有待办，写一件小事吧';
  $('todoList').innerHTML = state.todos.length ? state.todos.map((t,i)=>`
    <div class="todo-row ${t.done?'done':''}">
      <div class="todo-box" onclick="toggleTodo(${i})">${t.done?'✓':''}</div>
      <div class="todo-txt" onclick="toggleTodo(${i})">${esc(t.text)}</div>
      <button class="btn ghost mini" onclick="delTodo(${i})">✕</button>
    </div>`).join('') : '<div class="hint" style="text-align:center;padding:16px">空空的，今天也可以什么都不做 🌿</div>';
}
function addTodo(){
  const v=$('todoInput').value.trim(); if(!v) return;
  state.todos.unshift({text:v,done:false}); $('todoInput').value='';
  save(LS.todos,state.todos); renderTodos();
}
function toggleTodo(i){ state.todos[i].done=!state.todos[i].done; save(LS.todos,state.todos); renderTodos(); }
function delTodo(i){ state.todos.splice(i,1); save(LS.todos,state.todos); renderTodos(); }

/* ---- A3. 计算器（表达式只允许数字与运算符，安全求值） ---- */
const CALC_KEYS = [
  ['C','⌫','(',')'], ['7','8','9','÷'], ['4','5','6','×'], ['1','2','3','−'], ['0','.','%','+'], ['＝','','','']
];
function renderCalc(){
  $('calcExpr').textContent = state.calc.expr || ' ';
  $('calcOut').textContent = state.calc.out;
  $('calcGrid').innerHTML = CALC_KEYS.flat().map(k=>{
    if(!k) return '<div></div>';           // 空键占位，保持 4 列整齐
    const cls = k==='＝' ? 'eq' : (/[÷×−+%()]/.test(k)?'op':'');
    return `<button class="calc-key ${cls}" onclick="calcKey('${k}')">${k}</button>`;
  }).join('');
}
function calcKey(k){
  const c=state.calc;
  if(k==='C'){ c.expr=''; c.out='0'; }
  else if(k==='⌫'){ c.expr=c.expr.slice(0,-1); }
  else if(k==='＝'){ c.out=calcEval(c.expr); }
  else{
    const map={'÷':'/','×':'*','−':'-','%':'/100'};   // % 按百分号处理，不是取模
    c.expr += (map[k]||k);
  }
  renderCalc();
}
function calcEval(expr){
  if(!expr) return '0';
  const safe = expr.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
  if(!/^[0-9+\-*/().% ]+$/.test(safe)) return '出错啦';
  try{
    const v = Function('"use strict";return ('+safe+')')();
    return (isFinite(v) && v!==undefined) ? String(Math.round(v*1e8)/1e8) : '出错啦';
  }catch(e){ return '出错啦'; }
}

/* ---- A4. 今日抽签（同一天固定一支，可手动重抽） ---- */
function drawFortune(force){
  const today=dateKey(new Date());
  if(!force && state.fortune && state.fortune.date===today){
    showFortune(state.fortune.i); return;
  }
  let i=Math.floor(Math.random()*FORTUNES.length);
  if(force && state.fortune && i===state.fortune.i) i=(i+1)%FORTUNES.length;
  state.fortune={date:today,i}; save(LS.fortune,state.fortune);
  showFortune(i);
}
function showFortune(i){
  const f=FORTUNES[i];
  const card=$('fortuneCard');
  card.innerHTML = `<div class="ft-rank">『${f.rank}』</div><div class="ft-emoji">${f.e}</div>
    <div class="ft-text">${f.text}</div>
    <div class="ft-yiji"><div><b>宜</b><br>${f.yi}</div><div><b>忌</b><br>${f.ji}</div></div>`;
  card.style.animation='none'; void card.offsetWidth; card.style.animation='';
}
function renderFortune(){ drawFortune(false); }

/* ---- A5. 番茄钟（走全局 1 秒 tick） ---- */
const TIMER_PRESETS=[5,10,25];
function renderTimer(){
  $('timerPresets').innerHTML = TIMER_PRESETS.map(m=>
    `<button class="btn ghost mini" onclick="setTimer(${m})">${m} 分钟</button>`).join('');
  renderTimerFace();
}
function renderTimerFace(){
  const t=state.timer, m=Math.floor(t.left/60), s=t.left%60;
  $('timerNum').textContent = two(m)+':'+two(s);
  const deg = t.total>0 ? (1-t.left/t.total)*360 : 0;
  $('timerRing').style.background = `conic-gradient(var(--accent) ${deg}deg,rgba(255,255,255,.85) ${deg}deg)`;
  $('timerBtn').textContent = t.running ? '暂停' : (t.left<t.total ? '继续' : '开始');
  $('timerLabel').textContent = t.running ? '正在专注…' : (t.left===0 ? '完成啦 ✦' : '选个时间开始吧');
}
function setTimer(m){
  state.timer={left:m*60,total:m*60,running:false}; renderTimerFace();
}
function toggleTimer(){
  const t=state.timer;
  if(t.left===0) setTimer(Math.round(t.total/60)||25);
  t.running=!t.running; renderTimerFace();
}
function resetTimer(){ const m=Math.round(state.timer.total/60)||25; setTimer(m); }
function tickTimer(){
  const t=state.timer;
  if(!t.running) return;
  t.left--;
  if(t.left<=0){ t.left=0; t.running=false; $('timerLabel').textContent='完成啦 ✦'; alert('番茄钟结束啦，起来动一动吧 🍅'); }
  renderTimerFace();
}

/* ---- A6. 小金库（记一笔，收入/支出） ---- */
let billIncome=false;
function toggleBillType(){
  billIncome=!billIncome;
  $('billType').textContent = billIncome ? '＋ 收入' : '− 支出';
}
function renderBills(){
  try{ migrateBankOnce(); }catch(e){}
  const sum=state.bills.reduce((a,b)=>a+b.amt,0);
  $('billSum').textContent = (sum<0?'−':'')+'¥'+fmtMoney(Math.abs(sum));
  $('billList').innerHTML = state.bills.length ? state.bills.map((b,i)=>`
    <div class="bill-row">
      <div class="bill-emo" style="background:${b.amt>=0?'#e8f7e4':'#ffe9e4'}">${b.amt>=0?'💰':'🧾'}</div>
      <div class="bill-info"><div class="bill-name">${esc(b.name)}</div><div class="bill-date">${b.date}</div></div>
      <div class="bill-amt" style="color:${b.amt>=0?'#6fae82':'#d98a8a'}">${b.amt>=0?'+':'−'}¥${fmtMoney(Math.abs(b.amt))}</div>
      <button class="btn ghost mini" onclick="delBill(${i})">✕</button>
    </div>`).join('') : '<div class="hint" style="text-align:center;padding:16px">还没有记账，今天存一点点也好 🐷</div>';
}
function addBill(){
  const name=$('billName').value.trim()||'一笔小钱';
  const n=parseFloat($('billAmt').value);
  if(!isFinite(n)||n<=0){ alert('填个金额吧'); return; }
  const d=new Date();
  state.bills.unshift({name, amt:(billIncome?1:-1)*Math.round(n*100)/100,
                       date:(d.getMonth()+1)+'/'+d.getDate()+' '+two(d.getHours())+':'+two(d.getMinutes())});
  save(LS.bills,state.bills);
  $('billName').value=''; $('billAmt').value=''; renderBills();
}
function delBill(i){ state.bills.splice(i,1); save(LS.bills,state.bills); renderBills(); }

/* ============================================================
   ★ v50 小银行：两本账分开
   · 小金库 = 你手填的真实账；小银行 = 剧情钱（游戏账）
   · 红包/转账/礼物/小店/外卖自动写游戏账；不真支付、不联网、0 请求
   ============================================================ */
function migrateBankOnce(){
  if(!Array.isArray(state.bills)) state.bills=[];
  if(!Array.isArray(state.bank)) state.bank=[];
  try{ if(localStorage.getItem('macaron_bank_migrated')==='1') return; }catch(e){ return; }
  const auto=/^(收红包 · |收转账 · |发红包给|转账给|小店 · |外卖 · |礼物 · )/;
  const moved=state.bills.filter(b=>auto.test(b.name||''));
  if(moved.length){
    state.bank=moved.concat(state.bank);
    state.bills=state.bills.filter(b=>!auto.test(b.name||''));
    save(LS.bank,state.bank); save(LS.bills,state.bills);
  }
  try{ localStorage.setItem('macaron_bank_migrated','1'); }catch(e){}
}
function bankBalance(){ return (state.bank||[]).reduce((a,b)=>a+(b.amt||0),0); }
function renderBank(){
  migrateBankOnce();
  const sum=bankBalance();
  $('bankSum').textContent=(sum<0?'−':'')+'¥'+fmtMoney(Math.abs(sum));
  const list=state.bank||[];
  $('bankList').innerHTML=list.length?list.map((b,i)=>`
    <div class="bill-row">
      <div class="bill-emo" style="background:${b.amt>=0?'#e8f7e4':'#ffe9e4'}">${b.amt>=0?'💰':'🧾'}</div>
      <div class="bill-info"><div class="bill-name">${esc(b.name)}</div><div class="bill-date">${esc(b.date||'')}${b.src==='auto'?' · 剧情自动':''}</div></div>
      <div class="bill-amt" style="color:${b.amt>=0?'#6fae82':'#d98a8a'}">${b.amt>=0?'+':'−'}¥${fmtMoney(Math.abs(b.amt))}</div>
      <button class="btn ghost mini" onclick="delBank(${i})">✕</button>
    </div>`).join('') : '<div class="hint" style="text-align:center;padding:16px">还没有剧情账，他发个红包或去小店结算就有了 🏦</div>';
}
function addBankRow(name,amt,src){
  if(!Array.isArray(state.bank)) state.bank=[];
  const d=new Date();
  state.bank.unshift({name, amt:Math.round(amt*100)/100,
    date:(d.getMonth()+1)+'/'+d.getDate()+' '+two(d.getHours())+':'+two(d.getMinutes()), src:src||'manual'});
  save(LS.bank,state.bank);
  if($('app-bank') && $('app-bank').classList.contains('active')) renderBank();
}
function delBank(i){ state.bank.splice(i,1); save(LS.bank,state.bank); renderBank(); }
function clearBank(){
  if(!confirm('清空小银行里所有剧情账？（只动游戏账，小金库的真实账、聊天记录都不动）')) return;
  state.bank=[]; save(LS.bank,state.bank); renderBank();
}
let bankIncome=true;
function toggleBankType(){ bankIncome=!bankIncome; $('bankType').textContent=bankIncome?'＋ 进账':'− 花钱'; }
function addBankManual(){
  const name=($('bankName').value||'').trim()||'一笔剧情钱';
  const n=parseFloat($('bankAmt').value);
  if(!isFinite(n)||n<=0){ alert('填个金额吧'); return; }
  addBankRow(name,(bankIncome?1:-1)*n,'manual');
  $('bankName').value=''; $('bankAmt').value='';
}
/* 小金库「全部转入小银行」：连真实账一起清，点之前必须确认 */
function moveAllBillsToBank(){
  if(!confirm('把小金库里剩下的账全部转入小银行？这会清空真实账，点完不可撤销。')) return;
  const rest=(state.bills||[]).slice();
  if(!rest.length){ alert('小金库已经是空的啦'); return; }
  state.bank=rest.concat(state.bank||[]);
  state.bills=[];
  save(LS.bank,state.bank); save(LS.bills,state.bills);
  renderBills(); openApp('bank');
}


/* ============================================================
   12. 自定义图片（全局聊天背景兜底 / 角色头像 / 角色立绘 / 角色专属聊天背景）
   ★ 用一个独立的 IndexedDB 库存图片 Blob，不动音乐库，也不往 HTML 里塞 base64
     key 规则：'chatbg'（全局）/ 'avatar_'+角色id / 'portrait_'+角色id
     取到后生成 blob URL 放进 state.images，渲染时优先用图片，没有就回退 SVG
   ============================================================ */
/* ============================================================
   ★ 表情包：内置一批 + 你上传的本机表情，单独存一张表，不进相册、不进图片池
   内置项用「大 emoji + 文字 + 渐变」画出来，带情绪标签供男主按语境挑；
   自定义项存进 macaron_stickers，随存读档打包，跟相册彻底分开。
   ============================================================ */
const STICKERS = [
  {e:'🥰', n:'贴贴',   g:'linear-gradient(145deg,#ffe3ee,#ffd0e0)', mood:'happy,love'},
  {e:'🥺', n:'委屈',   g:'linear-gradient(145deg,#e6efff,#d9e6ff)', mood:'sad,care'},
  {e:'😤', n:'哼',     g:'linear-gradient(145deg,#ffe8d6,#ffd9c0)', mood:'tsun,angry'},
  {e:'😴', n:'困了',   g:'linear-gradient(145deg,#e7e3ff,#d6d0ff)', mood:'sleep,night'},
  {e:'🎉', n:'好耶',   g:'linear-gradient(145deg,#fff0cd,#ffe1a8)', mood:'happy,festive'},
  {e:'🍰', n:'给你吃', g:'linear-gradient(145deg,#ffe6ef,#ffd9e6)', mood:'food,love'},
  {e:'☔', n:'下雨了', g:'linear-gradient(145deg,#dcecf3,#cfe3ee)', mood:'rain,sad'},
  {e:'💪', n:'加油',   g:'linear-gradient(145deg,#e0f4e2,#cceed2)', mood:'cheer,care'},
  {e:'🫶', n:'想你',   g:'linear-gradient(145deg,#ffe0ea,#ffd2e2)', mood:'love,miss'},
  {e:'🙄', n:'无语',   g:'linear-gradient(145deg,#eeeaf2,#e2dcec)', mood:'tsun,angry'},
  {e:'🌙', n:'晚安',   g:'linear-gradient(145deg,#e3e6ff,#cfd4ff)', mood:'sleep,night'},
  {e:'😭', n:'大哭',   g:'linear-gradient(145deg,#e2f0ff,#d3e7ff)', mood:'sad,care'},
  {e:'🐱', n:'猫猫探头', g:'linear-gradient(145deg,#fff1dd,#ffe4c2)', mood:'cute,happy'},
  {e:'🍵', n:'喝茶',   g:'linear-gradient(145deg,#e5f2e0,#d5e9d0)', mood:'calm,cheer'},
  {e:'💌', n:'收到',   g:'linear-gradient(145deg,#ffe4ec,#ffd3e2)', mood:'love,cheer'},
  {e:'😳', n:'脸红',   g:'linear-gradient(145deg,#ffe2e2,#ffd0d4)', mood:'shy,love'}
];
const STK_DB='macaron_stickers', STK_STORE='stickers';
let stkDbPromise=null;
function stkDb(){
  if(stkDbPromise) return stkDbPromise;
  stkDbPromise=new Promise((resolve,reject)=>{
    try{
      const q=indexedDB.open(STK_DB,1);
      q.onupgradeneeded=()=>{ const db=q.result; if(!db.objectStoreNames.contains(STK_STORE)) db.createObjectStore(STK_STORE,{keyPath:'key'}); };
      q.onsuccess=()=>resolve(q.result); q.onerror=()=>reject(q.error);
    }catch(e){ reject(e); }
  });
  return stkDbPromise;
}
function stkTx(mode,fn){
  return stkDb().then(db=>new Promise((resolve,reject)=>{
    const tx=db.transaction(STK_STORE,mode), st=tx.objectStore(STK_STORE), req=fn(st);
    tx.oncomplete=()=>resolve(req?req.result:true);
    tx.onerror=()=>reject(tx.error); tx.onabort=()=>reject(tx.error||new Error('quota'));
  }));
}
const stkPut=rec=>stkTx('readwrite',st=>st.put(rec));
const stkDel=key=>stkTx('readwrite',st=>st.delete(key));
const stkAll=()=>stkTx('readonly',st=>st.getAll());
function restoreStickers(){
  return stkAll().then(recs=>{
    (recs||[]).forEach(r=>{ if(r && r.key && r.blob) state.stickerImgs[r.key]=URL.createObjectURL(r.blob); });
    if($('panelSticker').style.display!=='none') renderStickerGrid();
  }).catch(()=>{});
}
/* stk：'b0'~'b15' 内置 / 自定义是 stk_ 开头的 key */
function stickerInfo(stk){
  if(/^b\d+$/.test(stk||'')){ const x=STICKERS[+stk.slice(1)]; return x?{name:x.n,emoji:x.e,grad:x.g,mood:x.mood||'',builtin:true}:null; }
  return state.stickerImgs[stk] ? {name:'自定义表情', url:state.stickerImgs[stk], mood:'', builtin:false} : null;
}
function stickerFaceHTML(stk, cls){
  const f=stickerInfo(stk); if(!f) return `<div class="${cls} gone">表情已删</div>`;
  if(f.url) return `<div class="${cls} pic"><img src="${f.url}" alt="表情包"></div>`;
  return `<div class="${cls}" style="background:${f.grad}">${f.emoji}<span>${esc(f.name)}</span></div>`;
}
function allStickerKeys(){
  return STICKERS.map((_,i)=>'b'+i).concat(Object.keys(state.stickerImgs).sort());
}
function stickerKeysByMood(scan){
  const words=[
    [/晚安|困|睡|熬夜/,/sleep|night/], [/生日|节日|恭喜|好耶|快乐/,/festive|cheer|happy/],
    [/累|难过|哭|委屈|心情不好|安慰/,/sad|care/], [/想你|喜欢|爱你|抱抱|亲亲/,/love|miss|shy/],
    [/哼|气|无语|烦/,/tsun|angry/], [/吃|火锅|奶茶|蛋糕|饿/,/food/],
    [/加油|考试|面试|紧张/,/cheer|care/], [/雨|下雨|阴天/,/rain/], [/猫|可爱|乖/,/cute/]
  ];
  const hit=[];
  for(const [re,tag] of words){ if(re.test(scan||'')) hit.push(tag); }
  const custom=Object.keys(state.stickerImgs).sort();
  const matched=allStickerKeys().filter(k=>{
    const f=stickerInfo(k); return f && f.builtin && hit.some(tag=>tag.test(f.mood));
  });
  return matched.length ? matched.concat(custom) : allStickerKeys();
}
const IMG_DB='macaron_images', IMG_STORE='imgs';
let imgDbPromise=null;
function imgDb(){
  if(imgDbPromise) return imgDbPromise;
  imgDbPromise = new Promise((resolve,reject)=>{
    try{
      const q=indexedDB.open(IMG_DB,1);
      q.onupgradeneeded=()=>{ const db=q.result; if(!db.objectStoreNames.contains(IMG_STORE)) db.createObjectStore(IMG_STORE,{keyPath:'key'}); };
      q.onsuccess=()=>resolve(q.result);
      q.onerror=()=>reject(q.error);
    }catch(e){ reject(e); }
  });
  return imgDbPromise;
}
function imgTx(mode, fn){
  return imgDb().then(db=>new Promise((resolve,reject)=>{
    const tx=db.transaction(IMG_STORE,mode), st=tx.objectStore(IMG_STORE);
    const req=fn(st);
    tx.oncomplete=()=>resolve(req?req.result:true);
    tx.onerror=()=>reject(tx.error);
    tx.onabort=()=>reject(tx.error||new Error('quota'));
  }));
}
const imgPut = rec => imgTx('readwrite', st=>st.put(rec));
const imgDel = key => imgTx('readwrite', st=>st.delete(key));
const imgAll = ()  => imgTx('readonly',  st=>st.getAll());

// kind: 'wallpaper' | 'chatbg'（全局） | 'avatar' | 'portrait' | 'rolebg'（按角色 id）
function imgKey(kind, roleId){
  return (kind==='chatbg'||kind==='wallpaper'||kind==='myavatar') ? kind : kind+'_'+(roleId||curRole().id);
}
function imgUrl(kind, r){ return state.images[imgKey(kind, r && r.id)] || ''; }
function setImgStatus(msg, warn){
  const el=$('imgStatus'); if(!el) return;
  el.textContent=msg; el.classList.toggle('warn',!!warn);
}

/* ---- 通用渲染：有自定义图片就用 <img>，否则回退原来的 SVG ---- */
function avatarHTML(r, px){
  const u=imgUrl('avatar',r);
  return u ? `<img src="${u}" alt="" style="width:${px}px;height:${px}px;object-fit:cover;border-radius:50%;display:block">`
           : headSVG(r,px);
}
function portraitHTML(r, px){
  const u=imgUrl('portrait',r);
  return u ? `<img src="${u}" alt="" style="width:${px}px;height:${Math.round(px*1.3)}px;object-fit:contain;display:block">`
           : portraitSVG(r,px);
}

/* ★ 聊天里的立绘浮层：位置 + 高度，off = 完全不出现在聊天消息区 */
const CHAT_PORTRAIT={
  'r-s':{size:'auto 36%', pos:'right 2px bottom 10px'},
  'r-m':{size:'auto 52%', pos:'right 2px bottom 10px'},
  'r-l':{size:'auto 70%', pos:'right 2px bottom 10px'},
  'l-s':{size:'auto 36%', pos:'left 2px bottom 10px'},
  'l-m':{size:'auto 52%', pos:'left 2px bottom 10px'},
  'l-l':{size:'auto 70%', pos:'left 2px bottom 10px'}
};
function chatPortraitMode(){ return CHAT_PORTRAIT[state.opts.chatPortrait] ? state.opts.chatPortrait : 'off'; }
/* ---- 聊天背景：CSS 多层背景（立绘 / 白纱 / 背景图），气泡永远在最上层 ---- */
function applyChatBackground(){
  const el=$('chatMsgs'); if(!el) return;
  // ★ 角色专属背景优先 → 全局背景兜底 → 都没有就只用渐变
  const bg=imgUrl('rolebg',curRole()) || imgUrl('chatbg');
  const pt=imgUrl('portrait',curRole());
  const layers=[], sizes=[], positions=[];
  // ★ 立绘不再自动钉在右下角：按「聊天里的立绘浮层」档位决定，默认 off（旧存档也是 off）
  const cfg=CHAT_PORTRAIT[chatPortraitMode()];
  if(pt && cfg){ layers.push(`url("${pt}")`); sizes.push(cfg.size); positions.push(cfg.pos); }
  // ★ 暗色风格包用深色磨砂纱，别把深色壁纸压成中性灰
  const dk=!!(curTheme()&&curTheme().dark);
  const veil = bg ? (dk?'.42':'.62') : (dk?'.55':'.48');
  const rgb = dk ? '18,12,24' : '255,255,255';
  layers.push(`linear-gradient(rgba(${rgb},${veil}),rgba(${rgb},${veil}))`);
  sizes.push('auto'); positions.push('center');
  if(bg){ layers.push(`url("${bg}")`); sizes.push('cover'); positions.push('center'); }
  el.style.backgroundImage   = layers.join(',');
  el.style.backgroundSize    = sizes.join(',');
  el.style.backgroundPosition= positions.join(',');
}

/* ---- 设置卡：缩略图与"当前角色"文案 ---- */
function setThumb(id, u){
  const el=$(id); if(!el) return;
  if(u){ el.src=u; el.style.display='block'; }
  else { el.removeAttribute('src'); el.style.display='none'; }
}
function updateImageCard(){
  const r=curRole();
  $('imgCardWho').textContent='全局设置 · 壁纸全局；聊天背景是默认兜底，角色有专属背景时优先用角色的';
  setThumb('wallThumb', imgUrl('wallpaper'));
  setThumb('bgThumb', imgUrl('chatbg'));
}
// 图片变动后把所有相关界面重画一遍
function refreshImagesUI(){
  applyWallImage(); applyChatBackground(); updateImageCard();
  renderChatHead(); renderChat(); renderContacts(); renderRolePickerList();
  renderRoleList(); renderThemePreview();
  renderIcons(); renderIconCfg(); renderRecents();   // ★ 异步恢复的小图标也刷出来
  renderPanelPhotos(); renderStickerGrid();          // ★ 只填内容，不改加号面板的开合
}

/* ---- 选图 / 清除 ---- */
function pickImage(input, kind){
  const f=(input.files||[])[0]; input.value='';
  if(!f){ setImgStatus('没有选择文件'); return; }
  if(!/^image\//.test(f.type)){ setImgStatus('请选图片文件（png/jpg/webp/gif 等）',true); return; }
  const key=imgKey(kind);
  setImgStatus('正在保存…');
  imgPut({key, blob:f}).then(()=>{
    if(state.images[key]) URL.revokeObjectURL(state.images[key]);
    state.images[key]=URL.createObjectURL(f);
    refreshImagesUI(); setImgStatus('已保存，刷新后还在 🖼️');
  }).catch(()=>{
    // 隐私模式 / 配额不足：至少本次打开能用
    state.images[key]=URL.createObjectURL(f);
    refreshImagesUI(); setImgStatus('保存失败，仅本次有效（可能是隐私模式或空间不足）',true);
  });
}
function removeImage(kind){
  const key=imgKey(kind);
  if(!state.images[key]){ setImgStatus('当前没有自定义'+({wallpaper:'壁纸',chatbg:'聊天背景',avatar:'头像',portrait:'立绘'}[kind])); return; }
  URL.revokeObjectURL(state.images[key]); delete state.images[key];
  imgDel(key).catch(()=>{});
  refreshImagesUI(); setImgStatus('已恢复默认');
}
// 启动时恢复（异步）
function restoreImages(){
  imgAll().then(recs=>{
    (recs||[]).forEach(rec=>{ if(rec.blob) state.images[rec.key]=URL.createObjectURL(rec.blob); });
    refreshImagesUI();
    setImgStatus(recs && recs.length ? '已恢复 '+recs.length+' 张自定义图片 🖼️' : '图片存在本机浏览器，刷新或关掉重开都还在');
  }).catch(()=>setImgStatus('图片库不可用（可能是隐私模式），选图仅本次有效',true));
}

/* ---- 文件选择器取消后的防护 ----
   手机浏览器弹出选择器时可能把页面挂到后台，返回时窗口尺寸变化会让 flex 居中的
   手机外壳被重排/缩放，看起来像"只剩一段字 + 一大片白"。取消本身在代码里是
   安全的（change 通常不触发），这里补一层：取消时主动 blur + 重画当前界面，
   把滚动位置和布局拉回来，不做任何数据改动。 */
function onFileCancel(){
  try{ if(document.activeElement && document.activeElement.blur) document.activeElement.blur(); }catch(e){}
  const body=$('app-settings') ? $('app-settings').querySelector('.app-body') : null;
  const top = body ? body.scrollTop : 0;
  try{
    if($('app-settings') && $('app-settings').classList.contains('active')) renderSettings();
    if(body) body.scrollTop=top;
    window.scrollTo(0,0);
  }catch(e){}
}

/* ---- 角色表单内的头像 / 立绘上传（★ 每个角色自带，不用切来切去） ----
   编辑已有角色：直接按 角色id 写进 IndexedDB，立刻生效；
   新建角色：先暂存在 state.pendingImgs，用 '__new__' 临时 key 预览，
             点「保存角色」拿到真实 id 后再正式落库，不留垃圾数据。
   ------------------------------------------------------------------ */
function rfRole(){
  if(state.roleEdit) return state.roles.find(x=>x.id===state.roleEdit) || null;
  return {id:'__new__', theme:$('rfTheme') ? $('rfTheme').value : PORTRAIT_THEMES[0].id};
}
function setRfImgStatus(msg, warn){
  const el=$('rfImgStatus'); if(!el) return;
  el.textContent=msg; el.classList.toggle('warn',!!warn);
}
function renderRfThumbs(){
  const r=rfRole();
  setThumb('rfAvThumb', imgUrl('avatar',r));
  setThumb('rfPtThumb', imgUrl('portrait',r));
  setThumb('rfBgThumb', imgUrl('rolebg',r));
}
function setPendingUrl(kind, f){
  const key=imgKey(kind,'__new__');
  if(state.images[key]) URL.revokeObjectURL(state.images[key]);
  state.images[key]=URL.createObjectURL(f);
}
function pickRoleImage(input, kind){
  const f=(input.files||[])[0]; input.value='';
  if(!f){ setRfImgStatus('已取消，没有改动'); return; }        // 取消：什么都不动
  if(!/^image\//.test(f.type)){ setRfImgStatus('请选图片文件（png/jpg/webp/gif 等）',true); return; }
  if(state.roleEdit){
    // 编辑中：立刻落库，关闭表单也不会丢
    const key=imgKey(kind,state.roleEdit);
    setRfImgStatus('正在保存…');
    imgPut({key, blob:f}).then(()=>{
      if(state.images[key]) URL.revokeObjectURL(state.images[key]);
      state.images[key]=URL.createObjectURL(f);
      refreshImagesUI(); renderRfThumbs();
      setRfImgStatus('已保存到这个角色，刷新后还在 ✔');
    }).catch(()=>{
      state.images[key]=URL.createObjectURL(f);
      refreshImagesUI(); renderRfThumbs();
      setRfImgStatus('保存失败，仅本次有效（隐私模式或空间不足）',true);
    });
  }else{
    // 新建中：暂存，等保存角色时一起落库
    state.pendingImgs[kind]=f;
    setPendingUrl(kind,f);
    renderRfThumbs(); renderThemePreview();
    setRfImgStatus('已选好，点「保存角色」后正式生效 ✔');
  }
}
function removeRoleImage(kind){
  if(state.roleEdit){
    const key=imgKey(kind,state.roleEdit);
    if(!state.images[key]){ setRfImgStatus('这个角色还没有自定义'+({avatar:'头像',portrait:'立绘',rolebg:'聊天背景'}[kind])); return; }
    URL.revokeObjectURL(state.images[key]); delete state.images[key];
    imgDel(key).catch(()=>{});
    refreshImagesUI(); renderRfThumbs();
    setRfImgStatus(kind==='rolebg' ? '已改回全局聊天背景' : '已恢复 SVG 立绘');
  }else{
    const key=imgKey(kind,'__new__');
    if(state.images[key]){ URL.revokeObjectURL(state.images[key]); delete state.images[key]; }
    delete state.pendingImgs[kind];
    renderRfThumbs(); renderThemePreview();
    setRfImgStatus('已取消选图，保留 SVG 立绘');
  }
}
/* 把当前角色的立绘复制一份当专属聊天背景（浮层由设置里的档位决定） */
async function usePortraitAsBg(){
  const r=rfRole(), u=imgUrl('portrait',r);
  if(!u){ setRfImgStatus('这个角色还没上传立绘，先传一张立绘吧',true); return; }
  setRfImgStatus('正在把立绘铺成聊天背景…');
  try{
    const blob=await fetch(u).then(res=>res.blob());
    const f=new File([blob],'portrait-bg.png',{type:blob.type||'image/png'});
    pickRoleImage({files:[f],value:''},'rolebg');
    setRfImgStatus('已用立绘铺成这个角色的聊天背景（透明图会透出壁纸） ✔');
  }catch(e){ setRfImgStatus('立绘转换失败，直接选一张图片当背景吧',true); }
}

// 保存角色后把新建时暂存的图片正式写入 IndexedDB，并迁移临时 blob URL
function commitPendingImgs(id){
  const jobs=[];
  ['avatar','portrait','rolebg'].forEach(kind=>{
    const f=state.pendingImgs[kind];
    if(!f) return;
    const tmp=imgKey(kind,'__new__'), real=imgKey(kind,id);
    jobs.push(imgPut({key:real, blob:f}).then(()=>{
      if(state.images[tmp]){ state.images[real]=state.images[tmp]; delete state.images[tmp]; }
      else state.images[real]=URL.createObjectURL(f);
    }).catch(()=>{
      if(state.images[tmp]){ state.images[real]=state.images[tmp]; delete state.images[tmp]; }
      setRfImgStatus('图片保存失败，仅本次有效',true);
    }));
  });
  state.pendingImgs={};
  return Promise.all(jobs);
}

/* ============================================================
   13. 设置 App 与角色管理
   ============================================================ */
/* ---------- ★ 批次16：设置分类导航 ----------
   纯 UI 筛选：只把卡片显示/隐藏，不动任何开关逻辑、不改存档数据。
   一张卡可属于多个分类（data-cat 空格分隔），在两边都能找到；
   上次选的分类存本机，下次进设置直接回到那一类。0 请求。 */
const SET_TABS=[
  {id:'all', name:'全部'}, {id:'look',name:'外观'},
  {id:'chat',name:'聊天'}, {id:'call',name:'通话与日记'},
  {id:'desk',name:'桌面'}, {id:'data',name:'数据与用量'},
  {id:'api', name:'API 与角色'}, {id:'about',name:'关于'}
];
function setCards(){
  const b=$('app-settings'); if(!b) return [];
  const list=[...b.querySelectorAll('.app-body > .card[data-cat]')];
  list.forEach((c,i)=>{ if(!c.id) c.id='setCard'+i; });
  return list;
}
/* 按标题关键词跳到某张设置卡（设置里几张常找的卡没有写死 id） */
function gotoSetTitle(kw){
  const c=setCards().find(x=>{const h=x.querySelector('h3');return h&&h.textContent.indexOf(kw)>=0;});
  if(c) gotoSetCard(c.id);
}
function curSetTab(){
  const v=load(LS.settab,'all');
  return SET_TABS.some(t=>t.id===v)?v:'all';
}
function renderSetTabs(){
  const box=$('setNav'); if(!box) return;
  const cur=curSetTab();
  box.innerHTML=SET_TABS.map(t=>`<button class="set-tab ${t.id===cur?'on':''}"
    onclick="setSetTab('${t.id}')">${esc(t.name)}</button>`).join('');
  const h=$('setTabHint'), n=setCards().filter(c=>cur==='all'||c.dataset.cat.split(/\s+/).includes(cur)).length;
  if(h) h.textContent = cur==='all' ? '共 '+setCards().length+' 张设置卡 · 点标签只看一类'
    : (SET_TABS.find(t=>t.id===cur)||{}).name+' · '+n+' 项';
  // 让当前标签在横滑栏里可见
  const on=box.querySelector('.set-tab.on');
  if(on&&on.scrollIntoView) try{ on.scrollIntoView({block:'nearest',inline:'center'}); }catch(e){ }
}
function setSetTab(id, noScroll){
  const v=SET_TABS.some(t=>t.id===id)?id:'all';
  save(LS.settab,v);
  applySetTab(); renderSetTabs();
  const body=$('app-settings').querySelector('.app-body');
  if(body&&!noScroll) body.scrollTop=0;
}
function applySetTab(){
  const cur=curSetTab();
  setCards().forEach(c=>{
    const ok = cur==='all' || c.dataset.cat.split(/\s+/).includes(cur);
    c.classList.toggle('set-card-hidden',!ok);
  });
  renderSetTabs();
}
/* 从全局搜索跳到某张设置卡：先切到含它的分类，再滚过去并高亮一下 */
function gotoSetCard(id){
  const c=$(id)||document.getElementById(id); if(!c) return;
  const cats=(c.dataset.cat||'').split(/\s+/).filter(Boolean);
  const cur=curSetTab();
  if(!cats.includes(cur)) setSetTab(cats[0]||'all',true);
  openApp('settings');
  const body=$('app-settings').querySelector('.app-body');
  document.querySelectorAll('.set-card-flash').forEach(x=>x.classList.remove('set-card-flash'));
  c.classList.remove('set-card-hidden');
  void c.offsetWidth; c.classList.add('set-card-flash');
  if(body) body.scrollTop=Math.max(0,c.offsetTop-body.offsetTop-10);
}

function renderSettings(){
  $('setName').value = curRole().name;
  $('apiKey').value = state.api.key||''; $('apiBase').value = state.api.base||''; $('apiModel').value = state.api.model||'';
  renderApiPresets();
  $('rfTheme').innerHTML = PORTRAIT_THEMES.map(t=>`<option value="${t.id}">${t.name}</option>`).join('');
  $('rfVoice').innerHTML = VOICE_PRESETS.map(v=>`<option value="${v.id}">${v.name}</option>`).join('');
  renderSwatches(); renderThemeCfg(); renderStyleCfg(); nyCfg(); renderRoleList(); renderDots(); renderThemePreview(); renderVoiceDesc(); updateImageCard();
  renderWorldList(); renderWorldOptions(); renderOpts(); renderTtsRoles(); renderIconPresetUI(); renderIconCfg(); renderWdgCfg(); renderCustomTags();
  $('wxRestoreBtn').style.display = state.wx.hidden ? 'inline-block' : 'none';
  applySetTab();
}
function renderSwatches(){
  $('swatches').innerHTML = WALLS.map(w=>`
    <div><div class="swatch ${w.id===state.wall?'on':''}" style="background:linear-gradient(160deg,${w.w1},${w.w3})" onclick="setWall('${w.id}')"></div>
    <div class="swatch-name">${w.name}</div></div>`).join('');
}
function setWall(id){
  state.wall=id; save(LS.wall,id);
  if(state.theme){ state.theme=''; save(LS.theme,''); applyTheme(); }  // 点渐变色卡 = 回原味
  if(state.images.wallpaper){          // 换渐变配色 = 回到内置壁纸
    URL.revokeObjectURL(state.images.wallpaper); delete state.images.wallpaper;
    imgDel('wallpaper').catch(()=>{}); setImgStatus('已恢复渐变壁纸');
  }
  applyWall(); renderSwatches(); updateImageCard();
  if(state.style) applyStyle();       // ★ v70：色卡重绘后把风格配色与贴纸收回来
}
function updateNameWho(){
  const el=$('setNameWho'); if(!el) return;
  const r=curRole(), i=(state.roles||[]).findIndex(x=>x.id===state.cur);
  el.textContent='正在改的是：'+(r&&r.name||'（无角色）')+'（当前选中，第 '+(i+1)+' 位）；切换角色后这里会变成另一个人。';
}
function saveRoleName(){
  const v = $('setName').value.trim(); if(!v) return;
  curRole().name=v; save(LS.roles,state.roles);
  renderChatHead(); renderRoleList(); renderRolePickerList(); updateNameWho();
  alert('角色名字已更新');
}
/* ---- API 服务商预设（下拉只是替你填字，不改 saveApi 的保存逻辑） ---- */
function curPreset(){
  return API_PRESETS.find(p=>p.id===$('apiPreset').value) || API_PRESETS[API_PRESETS.length-1];
}
// 渲染模型下拉；value 不在预设列表里时加一条「自定义模型名」
function renderApiModelSel(p, model){
  const sel=$('apiModelSel');
  const list=(p.models||[]).slice();
  if(model && !list.includes(model)) list.unshift(model);
  sel.innerHTML = list.length
    ? list.map(m=>`<option value="${esc(m)}">${esc(m)}${!p.models.includes(m)?'（自定义）':''}</option>`).join('')
    : '<option value="">— 手填模型名 —</option>';
  sel.value = model && list.includes(model) ? model : (list[0]||'');
}
function showPresetDesc(p){
  const el=$('apiPresetDesc'); if(!el) return;
  el.textContent = p.id==='custom'
    ? '自定义模式：下面两个输入框随便改，下拉不会覆盖。'
    : (p.desc||'') + ' 选好模型后点「保存配置」生效。';
}
// 进设置页时，按已保存的 base 反推服务商（存档导入后也能自动对上）
function renderApiPresets(){
  const base=(state.api.base||'').trim(), model=(state.api.model||'').trim();
  const found=API_PRESETS.find(p=>p.base && p.base.replace(/\/+$/,'')===base.replace(/\/+$/,''));
  const p=found || API_PRESETS[API_PRESETS.length-1];
  $('apiPreset').innerHTML=API_PRESETS.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join('');
  $('apiPreset').value=p.id;
  renderApiModelSel(p, model);
  showPresetDesc(p);
}
// 选服务商：自动填 Base URL 和第一个模型（自定义则什么都不动）
function pickApiPreset(){
  const p=curPreset();
  if(p.id!=='custom'){
    $('apiBase').value=p.base;
    $('apiModel').value=p.models[0]||'';
  }
  renderApiModelSel(p, $('apiModel').value.trim());
  showPresetDesc(p);
}
// 选模型：只填模型名
function pickApiModel(){
  const v=$('apiModelSel').value;
  if(v){ $('apiModel').value=v; showPresetDesc(curPreset()); }
}
// 手打输入框：下拉切到自定义，但保留已输入的内容
function onApiManualEdit(){
  const custom=API_PRESETS[API_PRESETS.length-1];
  $('apiPreset').value='custom';
  // 每次输入都同步模型下拉，避免下拉停留在旧模型名、和输入框对不上
  renderApiModelSel(custom, $('apiModel').value.trim());
  showPresetDesc(custom);
}
function saveApi(){
  state.api = Object.assign({}, state.api, {key:$('apiKey').value.trim(), base:$('apiBase').value.trim()||API_DEFAULT.base, model:$('apiModel').value.trim()||API_DEFAULT.model});
  save(LS.api,state.api);
  renderApiPresets();
  alert(state.api.key ? '已保存，聊天将优先调用 API' : '已清空 Key，聊天使用本地模拟回复');
}
/* ★ v40：转写 / 合成可各自接不同厂商；留空就复用聊天那套地址与 Key
   独立 Key 存在 state.api 里，不勾「带 API 配置导出」时整包不带走 */
function asrCfg(){ const a=state.api||{}; return {base:a.asrBase||a.base||API_DEFAULT.base, key:a.asrKey||a.key||''}; }
function ttsCfg(){ const a=state.api||{}; return {base:a.ttsBase||a.base||API_DEFAULT.base, key:a.ttsKey||a.key||''}; }
function renderRoleList(){
  $('roleList').innerHTML = state.roles.map(r=>`
    <div class="role-row">
      <div class="av">${avatarHTML(r,38)}</div>
      <div class="nm">${esc(r.name)} · <span style="font-size:10px;color:var(--sub);font-weight:400">${esc(voiceOf(r).name)}</span>${worldBadge(r)}<small>${esc((r.persona||'').slice(0,32))}…</small></div>
      <button class="btn ghost mini" onclick="openRoleForm('${r.id}')">编辑</button>
      <button class="btn ghost mini" onclick="deleteRole('${r.id}')">删除</button>
    </div>`).join('');
  if($('ttsRoleList')) renderTtsRoles();   // ★ 新增/删角色后，每位声音的行跟着变
}
function renderDots(){
  $('rfDots').innerHTML = BUBBLE_COLORS.map(c=>`<div class="dot ${c===state.roleBubble?'on':''}" style="background:${c}" onclick="pickBubble('${c}')"></div>`).join('');
}
function pickBubble(c){ state.roleBubble=c; renderDots(); }
function renderThemePreview(){
  const t = PORTRAIT_THEMES.find(x=>x.id===$('rfTheme').value) || PORTRAIT_THEMES[0];
  // 表单编辑中 → 预览被编辑角色；新建中 → 纯主题 SVG；表单关闭 → 当前角色
  const formOn = $('roleForm').style.display==='block';
  const r = formOn ? rfRole() : curRole();
  $('rfPreview').innerHTML = portraitHTML(r, 76);
  $('rfThemeDesc').textContent = imgUrl('portrait',r)
    ? '已用自定义立绘，可在上面的「这个角色的立绘图片」里更换或恢复 SVG。'
    : t.desc;
}
function renderVoiceDesc(){
  const v = VOICE_PRESETS.find(x=>x.id===$('rfVoice').value) || VOICE_PRESETS[0];
  $('rfVoiceDesc').textContent = v.desc + (v.raw ? '（使用默认回复池）' : '（独立话术池，不接 API 也和别的角色不一样）');
}
function openRoleForm(id){
  state.roleEdit = id||null;
  // 清掉上次新建时没保存的暂存图片，避免串到下一个角色
  ['avatar','portrait','rolebg'].forEach(k=>{
    const key=imgKey(k,'__new__');
    if(state.images[key]){ URL.revokeObjectURL(state.images[key]); delete state.images[key]; }
  });
  state.pendingImgs={};
  const r = id ? state.roles.find(x=>x.id===id) : null;
  $('roleFormTitle').textContent = r?'编辑角色':'新建角色';
  $('rfName').value = r?r.name:'';
  $('rfTel').value = r ? telOf(r) : nextTelNum();
  $('rfAvatar').value = r?(r.avatar||''):'🌙';
  // ★ v47：新建角色默认「无世界观」，不再按序号自动预选一套奶油校园/雨夜都市
  $('rfWorld').value = r ? (r.world||'') : '';
  showWealthDesc();
  $('rfPersona').value = r?(r.persona||''):'';
  $('rfWealth').value = r?(r.wealth||''):'';
  $('rfGreeting').value = r?(r.greeting||''):'';
  // 新角色自动挑一套还没用过的立绘主题
  const used = state.roles.map(x=>x.theme);
  const auto = PORTRAIT_THEMES.find(t=>!used.includes(t.id)) || PORTRAIT_THEMES[state.roles.length%PORTRAIT_THEMES.length];
  $('rfTheme').value = r ? (r.theme||PORTRAIT_THEMES[0].id) : auto.id;
  // 新角色自动挑一个还没用过的说话风格，保证"加了别的男主"立刻不再和沈屿一样
  const usedV = state.roles.map(x=>x.voice).filter(Boolean);
  const autoV = VOICE_PRESETS.find(v=>v.id!=='shy' && !usedV.includes(v.id)) || VOICE_PRESETS[state.roles.length%VOICE_PRESETS.length];
  $('rfVoice').value = r ? (r.voice||guessVoice(r.persona)) : autoV.id;
  $('rfCatch').value = r ? (r.catchphrase||'') : '';
  $('rfPin').checked = r ? !!r.pin : false;
  state.roleBubble = r?(r.bubble||'#ffffff'):'#ffffff';
  renderDots(); renderThemePreview(); renderVoiceDesc();
  $('roleForm').style.display='block';
  renderRfThumbs(); setRfImgStatus(state.roleEdit ? '可在这里直接换这个角色的头像 / 立绘' : '不传图就自动用该角色的 SVG 主题立绘');
  $('roleForm').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function cancelRoleForm(){
  ['avatar','portrait','rolebg'].forEach(k=>{
    const key=imgKey(k,'__new__');
    if(state.images[key]){ URL.revokeObjectURL(state.images[key]); delete state.images[key]; }
  });
  state.pendingImgs={};
  $('roleForm').style.display='none';
  setRfImgStatus('已取消，没有改动任何图片');
}
function saveRoleForm(){
  const name = $('rfName').value.trim(); if(!name){ alert('请填角色名字'); return; }
  const tel = cleanTel($('rfTel').value) || nextTelNum();
  const clash = state.roles.find(x=>x.id!==state.roleEdit && telOf(x)===tel);
  if(clash){ alert('号码「'+tel+'」已经是 '+(clash.name||'别人')+' 的了，换一个吧'); return; }
  const data = {
    name, tel, avatar:$('rfAvatar').value.trim()||'🌙', world:$('rfWorld').value,
    persona:$('rfPersona').value.trim(), wealth:$('rfWealth').value.trim(), greeting:$('rfGreeting').value.trim(),
    theme:$('rfTheme').value, voice:$('rfVoice').value,
    catchphrase:$('rfCatch').value.trim(), bubble:state.roleBubble, pin:$('rfPin').checked
  };
  let targetId = state.roleEdit;
  if(state.roleEdit){ Object.assign(state.roles.find(x=>x.id===state.roleEdit), data); }
  else{
    targetId = 'r_'+Date.now()+Math.floor(Math.random()*1000);
    state.roles.push(Object.assign({id:targetId}, data));
  }
  save(LS.roles,state.roles);
  $('roleForm').style.display='none';
  // 新建时选的头像/立绘在这里正式落库；异步完成后再全量重画
  commitPendingImgs(targetId).then(()=>{
    refreshImagesUI(); renderRfThumbs();
  });
  renderRoleList(); renderChatHead(); renderThemePreview(); renderDialCand();
}
function deleteRole(id){
  if(state.roles.length<=1){ alert('至少保留一个角色哦'); return; }
  if(!confirm('确定删除这个角色？该角色的聊天记录也会一起删除。')) return;
  state.roles = state.roles.filter(r=>r.id!==id); delete state.chats[id];
  if(state.ttsRoles){ delete state.ttsRoles[id]; save(LS.ttsroles,state.ttsRoles); }
  ['avatar','portrait','rolebg'].forEach(k=>{          // 顺手删掉该角色的自定义图片
    const key=k+'_'+id;
    if(state.images[key]){ URL.revokeObjectURL(state.images[key]); delete state.images[key]; }
    imgDel(key).catch(()=>{});
  });
  if(state.cur===id){ state.cur=state.roles[0].id; save(LS.cur,state.cur); }
  save(LS.roles,state.roles); saveChats(); ensureGreeting(state.cur);
  renderRoleList(); renderChatHead();
}
/* ============================================================
   B. 存读档（导出 / 导入一个 JSON 存档文件）
   ★ 为什么不用纯 localStorage 打包：图片和歌曲存在 IndexedDB 里，是 Blob，
     JSON 装不下，所以统一转成 base64 塞进存档；导入时再还原成 Blob 写回去。
     全程纯前端，不联网、不上传、不依赖任何库。
   ============================================================ */
const SAVE_MAGIC='macaron-phone-save', SAVE_VER=1;
// 本手机会用到的全部 localStorage 键（只导出/覆盖这些，不动浏览器里别的东西）
function saveKeys(){ return Object.values(LS).concat(['macaron_wx_hidden']); }
function setSaveStatus(msg, warn){
  const el=$('saveStatus'); if(!el) return;
  el.textContent=msg; el.classList.toggle('warn',!!warn);
}
function blobToB64(blob){
  return new Promise((res,rej)=>{
    const r=new FileReader();
    r.onload=()=>res(String(r.result).split(',')[1]||'');
    r.onerror=()=>rej(r.error);
    r.readAsDataURL(blob);
  });
}
function b64ToBlob(b64, type){
  const bin=atob(b64), len=bin.length, arr=new Uint8Array(len);
  for(let i=0;i<len;i++) arr[i]=bin.charCodeAt(i);
  return new Blob([arr],{type:type||'application/octet-stream'});
}
function readTextFile(f){
  return new Promise((res,rej)=>{
    const r=new FileReader();
    r.onload=()=>res(String(r.result));
    r.onerror=()=>rej(r.error);
    r.readAsText(f);
  });
}
function saveStamp(){
  const d=new Date();
  return d.getFullYear()+two(d.getMonth()+1)+two(d.getDate())+'_'+two(d.getHours())+two(d.getMinutes());
}
// 把 IDB 记录里的 Blob 换成 {type,b64}，方便放进 JSON
async function packRecs(recs){
  const out=[];
  for(const rec of recs||[]){
    const c=Object.assign({},rec);
    if(c.blob && typeof c.blob.type==='string'){
      c.blob={type:c.blob.type, b64:await blobToB64(c.blob)};
    }
    out.push(c);
  }
  return out;
}
async function unpackBlob(c){
  if(c.blob && c.blob.b64) c.blob=b64ToBlob(c.blob.b64,c.blob.type);
  return c;
}

/* ---- 导出 ---- */
async function exportSave(){
  const includeApi = $('saveApi').checked;
  setSaveStatus('正在打包存档…');
  const pack={magic:SAVE_MAGIC, version:SAVE_VER, exportedAt:new Date().toISOString(),
              includeApi, ls:{}, songs:[], imgs:[], stickers:[], meta:{}};
  try{
    saveKeys().forEach(k=>{
      const v=localStorage.getItem(k);
      if(v!==null) pack.ls[k]=v;
    });
    // 有些数据一直是默认值、从没 save 过，导出时把当前内存状态补成显式快照，
    // 保证新设备导入后世界书 / 配色 / 开关 / 页码和这边一模一样
    const snap = {
      [LS.worlds]:state.worlds, [LS.opts]:state.opts, [LS.wall]:state.wall,
      [LS.page]:state.deskPage, [LS.cur]:state.cur, [LS.roles]:state.roles,
      [LS.iconcfg]:state.iconCfg, [LS.widgets]:state.widgets, [LS.recents]:state.recents,
      [LS.iconpreset]:state.iconPreset, [LS.birthday]:state.birthday,
      [LS.userdays]:state.userDays, [LS.proactive]:state.proLog, [LS.momentlog]:state.momentLog,
      [LS.memory]:state.memory, [LS.phototags]:state.photoTags, [LS.giftlog]:state.giftLog,
      [LS.distill]:state.distill, [LS.myname]:state.myName, [LS.period]:state.period,
      [LS.together]:state.together, [LS.lastchat]:state.lastChat, [LS.unread]:state.unread,
      [LS.novels]:state.novels, [LS.curnovel]:state.curNovel, [LS.memories]:state.memories,
      [LS.groups]:state.groups, [LS.curgroup]:state.curGroup,
      [LS.groupchats]:state.groupChats, [LS.groupchit]:state.groupChit,
      [LS.tarotlog]:state.tarotLog,
      [LS.calls]:state.calls, [LS.hisdiary]:state.hisDiary, [LS.games]:state.games,
      [LS.desklayout]:state.deskLayout, [LS.playlists]:state.playlists, [LS.freepage]:state.freePage,
      [LS.theme]:state.theme, [LS.style]:state.style, [LS.variant]:state.variant,
      [LS.nyletters]:state.nyLetters,
      [LS.me]:state.me, [LS.wxtab]:state.wxTab, [LS.phonetab]:state.phoneTab,
      [LS.cllogin]:load(LS.cllogin,false),
      [LS.traces]:state.traces, [LS.browsertab]:state.browserTab, [LS.tracelinks]:state.traceLinks,
      [LS.tracerecent]:state.traceRecentBy, [LS.hptab]:state.hpTab,
      [LS.browsercart]:state.browserCart, [LS.customtags]:state.customTags, [LS.photomem]:state.photoMemory,
      [LS.photorole]:state.photoRole, [LS.photonote]:state.photoNote, [LS.momentstyle]:state.momentStyle,
      ['macaron_photo_album_tab']:state.photoAlbumTab, [LS.ttsroles]:state.ttsRoles,
      [LS.storyscripts]:state.storyScripts, [LS.storystate]:state.storyState,
      [LS.bank]:state.bank, [LS.onceonly]:state.onceOnly,
      [LS.decisions]:state.decisions, [LS.places]:state.places, [LS.mentions]:state.mentionLog,
      [LS.surveys]:state.surveys, [LS.surveycustom]:state.surveyCustom,
      [LS.tracesby]:state.tracesBy, [LS.tracewho]:state.traceWho, [LS.officialby]:state.officialBy
    };
    Object.keys(snap).forEach(k=>{ if(!(k in pack.ls)) pack.ls[k]=JSON.stringify(snap[k]); });
    if(!includeApi) delete pack.ls[LS.api];   // 不勾就完全不带 Key，也不删新设备已有配置
    // ★ v57：地点本默认不进导出存档（坐标只留在本机）；勾了才带
    if(!state.opts.exportPlaces){ delete pack.ls[LS.places]; delete pack.ls[LS.mentions]; }
    const [songs,imgs,stickers,novels]=await Promise.all([
      idbAll().catch(()=>[]), imgAll().catch(()=>[]), stkAll().catch(()=>[]), novelAll().catch(()=>[])
    ]);
    pack.songs=await packRecs(songs);
    pack.imgs =await packRecs((imgs||[]).filter(r=>!String(r.key||'').startsWith('tts_')));
    pack.stickers=await packRecs(stickers);
    pack.novels=(novels||[]).map(r=>({id:r.id,name:r.name,text:r.text}));  // 小说正文是纯文本，不用 base64
    // 摘要，方便导入前/后一眼看出里面装了什么
    let roles=0, chats=0;
    try{ roles=(JSON.parse(pack.ls[LS.roles]||'[]')).length; }catch(e){}
    try{ const c=JSON.parse(pack.ls[LS.chats]||'{}');
         chats=Object.values(c).reduce((n,a)=>n+(Array.isArray(a)?a.length:0),0); }catch(e){}
    pack.meta={roles, chats, songs:pack.songs.length, imgs:pack.imgs.length, stickers:pack.stickers.length};
    const json=JSON.stringify(pack);
    const blob=new Blob([json],{type:'application/json'});
    const u=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=u; a.download='马卡龙小手机存档_'+saveStamp()+'.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(u),5000);
    setSaveStatus('已导出：'+pack.meta.roles+' 个角色 · '+pack.meta.chats+' 条消息 · '
      +pack.meta.songs+' 首歌 · '+pack.meta.imgs+' 张图片 · '+pack.meta.stickers+' 个表情包（'+(blob.size/1024/1024).toFixed(1)+' MB）'
      +(includeApi?' · 含 API 配置':' · 不含 API 配置'));
  }catch(e){
    setSaveStatus('导出失败：'+(e && e.message ? e.message : '未知原因'),true);
  }
}

/* ---- 导入（覆盖当前存档，完成后刷新页面重新初始化） ---- */
async function importSave(input){
  const f=(input.files||[])[0]; input.value='';
  if(!f){ setSaveStatus('没有选择文件'); return; }
  if(!confirm('导入会覆盖这台设备上的当前存档（角色、聊天、备忘、图片、歌曲）。确定继续吗？')) return;
  setSaveStatus('正在读取存档…');
  let pack;
  try{ pack=JSON.parse(await readTextFile(f)); }
  catch(e){ setSaveStatus('文件读不出来，可能不是有效的存档文件',true); return; }
  if(!pack || pack.magic!==SAVE_MAGIC){
    setSaveStatus('这不是本手机导出的存档文件',true); return;
  }
  if(pack.version!==SAVE_VER){
    setSaveStatus('存档版本不同，请用同一版 html 导入',true); return;
  }
  try{
    // 1) localStorage：先清本手机的键，再写入存档里的键
    const keys=saveKeys();
    keys.forEach(k=>{ if(!(pack.includeApi===false && k===LS.api)) localStorage.removeItem(k); });
    Object.keys(pack.ls||{}).forEach(k=>{ if(keys.includes(k)) localStorage.setItem(k,pack.ls[k]); });
    // 2) IndexedDB：清空音乐库与图片库，再逐条还原 Blob
    await Promise.all([
      idbClear().catch(()=>{}),
      imgTx('readwrite', st=>st.clear()).catch(()=>{}),
      stkTx('readwrite', st=>st.clear()).catch(()=>{}),
      novelTx('readwrite', st=>st.clear()).catch(()=>{})
    ]);
    for(const rec of pack.novels||[]) await novelPut(rec).catch(()=>{});
    for(const rec of pack.songs||[]) await idbPut(await unpackBlob(Object.assign({},rec))).catch(()=>{});
    for(const rec of pack.imgs ||[]) await imgPut (await unpackBlob(Object.assign({},rec))).catch(()=>{});
    for(const rec of pack.stickers||[]) await stkPut(await unpackBlob(Object.assign({},rec))).catch(()=>{});
    const m=pack.meta||{};
    const done='导入完成 ✓（'+(m.roles||0)+' 个角色 · '+(m.chats||0)+' 条消息 · '
      +(m.songs||0)+' 首歌 · '+(m.imgs||0)+' 张图片 · '+(m.stickers||0)+' 个表情包 · '
      +((pack.novels||[]).length)+' 本小说）'
      +(pack.includeApi===false ? '，未带 API 配置，需要的话请自己再填一次' : '');
    try{ sessionStorage.setItem('macaron_save_msg', done); }catch(e){}
    setSaveStatus('导入完成，正在刷新…');
    setTimeout(()=>location.reload(),800);
  }catch(e){
    setSaveStatus('导入失败：'+(e && e.message ? e.message : '未知原因')+'，当前存档可能已部分覆盖',true);
  }
}

/* ============================================================
   C. 世界书 / 朋友圈 / 聊天扩展（图片、红包、转账）
   ============================================================ */

/* ---------- C1. 世界书 ---------- */
function worldOf(r){ return (state.worlds||[]).find(w=>w.id===(r && r.world)) || null; }
function worldBadge(r){ const w=worldOf(r); return w ? `<span class="world-badge">${esc(w.name)}</span>` : ''; }
function keysHit(w, text){
  return (w.keys||'').split(/[,，]/).map(k=>k.trim()).filter(Boolean).some(k=>text.includes(k));
}
/* 组装 system 里的世界观段落：
   · 角色绑定的那套：常驻每轮都进；非"常驻"则本句/最近 6 条出现关键词才进
   · 别的世界书：只有关键词被提到才作为"被提及的背景"进，避免串味
   · 中文直接 includes 匹配（不做全词匹配，中文没有空格分词） */
/* ★ v39：拆成「稳定段 / 本轮段」，让前缀可缓存 */
function worldContextParts(role, userText, histories){
  const scan = [userText].concat((histories||[]).slice(-6).map(h=>h.content||'')).join(' ');
  const bound = worldOf(role), stable=[], dynamic=[];
  const put=(arr,w,tag)=>{
    arr.push(`【${tag||w.name}】${w.content}`);
    if(w.myRole) arr.push(`【${tag?tag+'里她被提及的身份':'当前世界观里她的身份'}】${w.myRole}（只属于这个世界；她的偏好、生日等跨世界不变的设定以「关于她」为准，不要冲突；这个世界里怎么称呼她按「称呼规则」）`);
  };
  if(bound && bound.always) put(stable,bound);
  else if(bound && keysHit(bound,scan)) put(dynamic,bound);
  // ★ v47：角色没绑定世界观（无世界观＝无世界书）时，一个字的世界观都不进 system。
  // 别套世界书只在你明确绑定了一套、且聊天里提到它关键词时，才作为「被提及的背景」补一段。
  if(bound) (state.worlds||[]).forEach(w=>{
    if(w.id===bound.id) return;
    if(!w.always && keysHit(w,scan)) put(dynamic,w,w.name+'·被提及');
  });
  return {stable:stable.join('\n'), dynamic:dynamic.join('\n')};
}
function worldContext(role, userText, histories){
  const p=worldContextParts(role,userText,histories);
  return [p.stable,p.dynamic].filter(Boolean).join('\n');
}
function dayContextStable(){
  return dayContext().replace(/\s\d{1,2}:\d{2}/, ' '+String(TIME_WORD[timeOfDay()]||''));
}
function awayTier(min){
  if(min<90) return '';
  if(min<240) return '有一阵子';
  if(min<720) return '大半天';
  if(min<1440) return '一整天';
  return '好几天';
}
function renderWorldList(){
  $('worldList').innerHTML = (state.worlds||[]).map(w=>`
    <div class="role-row">
      <div class="av" style="font-size:16px">${w.always?'🌍':'🔑'}</div>
      <div class="nm">${esc(w.name)}${w.myRole?`<span class="world-badge" style="margin-left:5px">我的身份：${esc(w.myRole.slice(0,14))}</span>`:''}${w.callMe?`<span class="world-badge" style="margin-left:5px">称呼：${esc(w.callMe.slice(0,12))}</span>`:''}<small>${esc((w.content||'').slice(0,32))}…</small></div>
      <button class="btn ghost mini" onclick="openWorldForm('${w.id}')">编辑</button>
      <button class="btn ghost mini" onclick="deleteWorld('${w.id}')">删除</button>
    </div>`).join('') || '<div class="hint">还没有世界观，点下面新建一套吧</div>';
}
function renderWorldOptions(){
  const sel=$('rfWorld'); if(!sel) return;
  sel.innerHTML = '<option value="">无世界观</option>' + (state.worlds||[]).map(w=>
    `<option value="${esc(w.id)}">${esc(w.name)}${w.always?'（常驻）':'（关键词触发）'}</option>`).join('');
}
function openWorldForm(id){
  state.worldEdit = id||null;
  const w = id ? (state.worlds||[]).find(x=>x.id===id) : null;
  $('worldFormTitle').textContent = w?'编辑世界观':'新建世界观';
  $('wfName').value = w?w.name:'';
  $('wfContent').value = w?(w.content||''):'';
  $('wfKeys').value = w?(w.keys||''):'';
  $('wfMyRole').value = w?(w.myRole||''):'';
  $('wfCallMe').value = w?(w.callMe||''):'';
  $('wfAlways').checked = w?!!w.always:true;   // 默认常驻
  $('worldForm').style.display='block';
  $('worldForm').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function saveWorldForm(){
  const name=$('wfName').value.trim(); if(!name){ alert('请填世界观名字'); return; }
  const data={name, content:$('wfContent').value.trim(), myRole:$('wfMyRole').value.trim(),
              callMe:$('wfCallMe').value.trim(), keys:$('wfKeys').value.trim(), always:$('wfAlways').checked};
  if(state.worldEdit) Object.assign(state.worlds.find(x=>x.id===state.worldEdit), data);
  else state.worlds.push(Object.assign({id:'w_'+Date.now()+Math.floor(Math.random()*1000)}, data));
  save(LS.worlds,state.worlds);
  $('worldForm').style.display='none';
  renderWorldList(); renderWorldOptions();
  if($('app-chat').classList.contains('active')) renderChat();   // 正在聊天时立即换标签
}
function deleteWorld(id){
  if(!confirm('删除这套世界观？绑定它的角色会变成「无世界观」，聊天记录不受影响。')) return;
  state.worlds = state.worlds.filter(w=>w.id!==id);
  state.roles.forEach(r=>{ if(r.world===id) r.world=''; });
  save(LS.worlds,state.worlds); save(LS.roles,state.roles);
  renderWorldList(); renderWorldOptions(); renderRoleList();
}
/* ★ v47：老版本被强制回填成奶油校园的角色，一键全改回「无世界观」。
   只清角色绑定，不删世界书、不动聊天记录、不进提示词、0 请求。 */
function clearAllRoleWorlds(){
  const n=(state.roles||[]).filter(r=>r.world).length;
  if(!n){ const st=$('worldFileStatus'); if(st) st.textContent='所有角色本来就是「无世界观」，没东西要清'; return; }
  if(!confirm('把 '+n+' 位男主都改成「无世界观」？世界书本身不删，聊天记录不动。')) return;
  (state.roles||[]).forEach(r=>{ r.world=''; });
  save(LS.roles,state.roles);
  renderWorldList(); renderWorldOptions(); renderRoleList();
  if($('app-chat').classList.contains('active')) renderChat();
  const st=$('worldFileStatus'); if(st) st.textContent='已把 '+n+' 位改回「无世界观」；以后保存/刷新都不会再被回填成奶油校园';
}
function renderOpts(){
  $('optRoleSticker').checked = state.opts.roleSendSticker!==false;
  $('optRolePhoto').checked = !!state.opts.roleSendPhoto;
  $('optRoleMoney').checked = !!state.opts.roleSendMoney;
  $('optVision').checked = !!state.opts.vision;
  if($('chatPortraitSel')) $('chatPortraitSel').value = chatPortraitMode();
  $('optProactive').checked = !!state.opts.proactive;
  $('optMomentPost').checked = !!state.opts.momentPost;
  $('optMomentAI').checked = !!state.opts.momentAI;
  $('optMomentDM').checked = !!state.opts.momentDM;
  $('optVoiceASR').checked = !!state.opts.voiceASR;
  const asm=$('setAsrMode'); if(asm) asm.value=state.opts.asrMode||'off';
  updateAsrUi();
  $('optTTS').checked = !!state.opts.tts;
  $('optDecideAI').checked = !!state.opts.decideAI;
  $('optMapShare').checked = !!state.opts.mapShare;
  $('optMentionNew').checked = !!state.opts.mentionNew;
  $('optExportPlaces').checked = !!state.opts.exportPlaces;
  $('optSurveyAI').checked = !!state.opts.surveyAI;
  $('optOfficialAuto').checked = !!state.opts.officialAuto;
  try{ renderOfficialNowWho(); }catch(e){}
  updateNameWho();
  $('optCalLunar').checked = state.opts.calLunar!==false;
  $('optMergeBurst').checked = state.opts.mergeBurst!==false;
  $('optMsgGroup').checked = state.opts.msgGroup!==false;
  $('optLockNotice').checked = state.opts.lockNotice!==false;
  $('optUsageTell').checked = !!state.opts.usageTell;
  $('optCallApi').checked = state.opts.callApi!==false;
  $('optDiaryAuto').checked = !!state.opts.diaryAuto;
  $('optDiaryTell').checked = !!state.opts.diaryTell;
  const cts=$('callTurnSel');
  if(cts){ cts.innerHTML=CALL_TURN_CHOICES.map(c=>`<option value="${c.n}">${c.d}</option>`).join('');
    const raw=parseInt(state.opts&&state.opts.callMaxTurns,10);
    cts.value=String([0,6,12,20].includes(raw)?raw:6); }
  renderCallTurnHint();
  $('optFreeDesk').checked = state.opts.freeDesk===true;
  $('optRealFull').checked = state.opts.realFull===true;
  renderFreeModeCfg();
  renderUsage(); renderDeviceInfo(); renderLocalFiles();
  $('optListenTogether').checked = state.opts.listenTogether!==false;
  const lt=$('listenTogether'); if(lt) lt.checked = state.opts.listenTogether!==false;
  $('optQuietHours').checked = state.opts.quietHours!==false;
  $('setQuietFrom').value = state.opts.quietFrom||'23:00';
  $('setQuietTo').value = state.opts.quietTo||'07:30';
  $('setTogether').value = state.together||'';
  $('quietNow').textContent = inQuietHours() ? '（现在就在安静时段里🌙）' : '';
  $('togetherHint').textContent = togetherDays()!=null
    ? ('已经在一起第 '+togetherDays()+' 天；可去「桌面小组件」勾「💞 在一起 / 🎂 纪念日倒计」。')
    : '填了会出现「在一起 N 天」和「纪念日倒计」两个可选小组件，去「桌面小组件」里勾；留空就不显示天数。';
  if(document.activeElement!==$('setAsrModel')) $('setAsrModel').value=state.opts.asrModel||'whisper-1';
  const a=state.api||{};
  [['setAsrBase',a.asrBase||''],['setAsrKey',a.asrKey||''],['setTtsBase',a.ttsBase||''],['setTtsKey',a.ttsKey||''],
   ['setTtsModel',state.opts.ttsModel||'tts-1'],['setTtsVoice',state.opts.ttsVoice||'alloy']].forEach(([id,v])=>{
    const el=$(id); if(el && document.activeElement!==el) el.value=v; });
  const tb=$('setTtsBurst'); if(tb) tb.value=state.opts.ttsBurst||'merge';
  const te=$('setTtsEngine'); if(te) te.value=state.opts.ttsEngine||'api';
  const cv=$('setCallVoice'); if(cv) cv.value=state.opts.callVoiceMode||'native';
  const cf=$('setCallFull'); if(cf) cf.checked=state.opts.callFullDefault!==false;
  const cfi=$('setCallFirst'); if(cfi) cfi.value=state.opts.callFirst||'role';
  renderCallFirst(); renderCallInOpts();
  renderTtsRoles();
  const tp=$('setTtsPath'); if(tp && document.activeElement!==tp) tp.value=state.opts.ttsPath||'/audio/speech';
  const af=$('setActFreq'); if(af) af.value=state.opts.actFreq||'sometimes';
  $('optAutoDistill').checked = !!state.opts.autoDistill;
  const rl=$('replyLenSel'); if(rl) rl.value=replyLen(); renderReplyLenHint();
  $('optTraceAI').checked = !!state.opts.traceAI;
  $('optTraceLink').checked = !!state.opts.traceLink;
  $('optTraceMemory').checked = !!state.opts.traceMemory;
  renderTraceCfgHint();
  const sel=$('ctxSel');
  if(sel){ sel.innerHTML=CTX_CHOICES.map(c=>`<option value="${c.n}">${c.d}</option>`).join(''); sel.value=String(ctxN()); }
  renderCtxStatus();
  if(document.activeElement!==$('setBirthday')) $('setBirthday').value = state.birthday||'';
  if(document.activeElement!==$('userDaysText'))
    $('userDaysText').value = (state.userDays||[]).map(u=>u.d+' '+u.name).join('\n');
  refreshDayHint();
  if(document.activeElement!==$('setMyName')) $('setMyName').value=state.myName||'';
  $('myNameHint').textContent = state.myName ? '他会叫你「'+state.myName+'」，聊天 / 朋友圈文案 / 主动消息都带着。' : '留空就用「你」，不影响别的设定。';
  if(document.activeElement!==$('setMemory')) $('setMemory').value=state.memory||'';
  $('memoryHint').textContent = state.memory ? '当前记忆 '+String(state.memory).length+' 字，已随每次对话/朋友圈一起发给他。' : '还没写，填上后他会一直记得。';
  $('visionDesc').textContent = '需要「模型名」填支持视觉的模型（如 gpt-4o、qwen-vl-max、glm-4v 等），图片压缩后发给你自己填的 API；模型不支持或没接 API 时自动回退本地话术，不会冷场。图片不写进聊天存档。';
}
function saveOpts(){
  state.opts={roleSendSticker:$('optRoleSticker').checked,
              roleSendPhoto:$('optRolePhoto').checked, roleSendMoney:$('optRoleMoney').checked,
              vision:$('optVision').checked, proactive:$('optProactive').checked,
              chatPortrait:$('chatPortraitSel')?$('chatPortraitSel').value:(state.opts.chatPortrait||'off'),
              momentPost:$('optMomentPost').checked, momentAI:$('optMomentAI').checked,
              momentDM:$('optMomentDM').checked,
              voiceASR:$('optVoiceASR').checked,
              asrMode:$('setAsrMode')?($('setAsrMode').value||'off'):(state.opts.asrMode||'off'),
              asrModeTouched:!!state.opts.asrModeTouched,
              asrModel:(state.opts.asrModel||'whisper-1'),
              tts:$('optTTS')?!!$('optTTS').checked:!!state.opts.tts,
              decideAI:!!$('optDecideAI').checked, mapShare:!!$('optMapShare').checked, mentionNew:!!$('optMentionNew').checked,
              exportPlaces:!!$('optExportPlaces').checked, surveyAI:!!$('optSurveyAI').checked, officialAuto:!!$('optOfficialAuto').checked,
              ttsModel:state.opts.ttsModel||'tts-1', ttsVoice:state.opts.ttsVoice||'alloy', ttsBurst:state.opts.ttsBurst||'merge',
              ttsEngine:state.opts.ttsEngine||'api', ttsPath:state.opts.ttsPath||'/audio/speech',
              actFreq:($('setActFreq')?($('setActFreq').value||'sometimes'):(state.opts.actFreq||'sometimes')),
              calLunar:$('optCalLunar').checked,
              mergeBurst:$('optMergeBurst').checked,
              msgGroup:$('optMsgGroup')?$('optMsgGroup').checked:(state.opts.msgGroup!==false),
              listenTogether:$('optListenTogether')?$('optListenTogether').checked:(state.opts.listenTogether!==false),
              quietHours:$('optQuietHours').checked,
              quietFrom:state.opts.quietFrom||'23:00', quietTo:state.opts.quietTo||'07:30',
              chatRead:state.opts.chatRead!==false,
              periodTell:state.opts.periodTell!==false, novelTell:state.opts.novelTell!==false,
              groupReply:state.opts.groupReply!==false, groupRival:state.opts.groupRival!==false,
              groupCtxN:state.opts.groupCtxN||20,
              tarotApi:state.opts.tarotApi!==false, tarotRole:state.opts.tarotRole||'',
              lockNotice:$('optLockNotice')?$('optLockNotice').checked:(state.opts.lockNotice!==false),
              usageTell:$('optUsageTell')?!!$('optUsageTell').checked:!!state.opts.usageTell,
              callApi:$('optCallApi')?$('optCallApi').checked:(state.opts.callApi!==false),
              diaryAuto:$('optDiaryAuto')?!!$('optDiaryAuto').checked:!!state.opts.diaryAuto,
              diaryTell:$('optDiaryTell')?!!$('optDiaryTell').checked:!!state.opts.diaryTell,
              callMaxTurns:callMaxTurns(),
              callVoiceMode:state.opts.callVoiceMode||'native',
              callFullDefault:state.opts.callFullDefault!==false,
              callFirst:($('setCallFirst')?($('setCallFirst').value||'role'):(state.opts.callFirst||'role')),
              callIn:state.opts.callIn!==false, callInRand:state.opts.callInRand===undefined?1:state.opts.callInRand,
              callInWho:state.opts.callInWho||'cur', callInCtx:state.opts.callInCtx!==false,
              callInCtxN:state.opts.callInCtxN||2, callInMode:state.opts.callInMode||'card',
              callInCtxVideo:state.opts.callInCtxVideo||'auto', callInManual:state.opts.callInManual!==false,
              freeDesk:state.opts.freeDesk===true, realFull:state.opts.realFull===true,
              ctxN:ctxN(), autoDistill:$('optAutoDistill').checked, replyLen:replyLen(),
              traceAI:$('optTraceAI')?!!$('optTraceAI').checked:!!state.opts.traceAI,
              traceLink:$('optTraceLink')?!!$('optTraceLink').checked:!!state.opts.traceLink,
              traceMemory:$('optTraceMemory')?!!$('optTraceMemory').checked:!!state.opts.traceMemory};
  renderTraceCfgHint();
  save(LS.opts,state.opts);
}
function saveQuietTime(){
  state.opts.quietFrom=$('setQuietFrom').value||'23:00';
  state.opts.quietTo=$('setQuietTo').value||'07:30';
  save(LS.opts,state.opts);
  $('quietNow').textContent=inQuietHours()?'（现在就在安静时段里🌙）':'';
}
function saveTogether(){
  state.together=$('setTogether').value||'';
  save(LS.together,state.together);
  $('togetherHint').textContent = togetherDays()!=null
    ? ('已经在一起第 '+togetherDays()+' 天；可去「桌面小组件」勾「💞 在一起 / 🎂 纪念日倒计」。')
    : '已清空；小组件里的恋爱天数也不再显示。';
  renderDeskWidgets();
}
function saveCtx(){
  state.opts.ctxN=parseInt($('ctxSel').value,10)||40;
  save(LS.opts,state.opts); renderCtxStatus();
}
function saveAsrModel(){
  state.opts.asrModel=($('setAsrModel').value||'').trim()||'whisper-1';
  save(LS.opts,state.opts);
  $('asrStatus').textContent='已保存：转写用 '+state.opts.asrModel;
}
function saveMyName(){
  state.myName=($('setMyName').value||'').trim().slice(0,12);
  save(LS.myname,state.myName);
  $('myNameHint').textContent = state.myName ? '好，以后他叫你「'+state.myName+'」✨' : '已清空，回到用「你」称呼';
}
function saveMemory(){
  state.memory=($('setMemory').value||'').trim(); save(LS.memory,state.memory);
  $('memoryHint').textContent = state.memory ? '已记住 '+state.memory.length+' 字，下次对话就带上 ✨' : '已清空记忆';
}
function clearMemory(){
  state.memory=''; save(LS.memory,''); $('setMemory').value='';
  $('memoryHint').textContent='已清空记忆';
}
/* ---- ★ 生日 / 自定义节日 ---- */
function refreshDayHint(){
  const inf=dayInfo(new Date());
  $('dayInfoHint').textContent = '今天：'+(inf.names.concat(inf.mine).join('、')||'平常的一天')
    +(inf.holiday?' · 放假日':'')+(inf.work?' · 调休上班':'')
    +(state.diary[dateKey(new Date())]?' · 已写小记':'');
}

function saveBirthday(){
  const v=$('setBirthday').value.trim();
  if(v && !/^\d{2}-\d{2}$/.test(v)){ alert('请填 MM-DD，比如 03-15'); return; }
  state.birthday=v; save(LS.birthday,v); refreshDayHint();
  if($('app-calendar').classList.contains('active')) renderCalendar();
  alert(v ? '生日已存，男主这天会祝你生日快乐 🎂' : '已清空生日');
}
function saveUserDays(){
  const lines=$('userDaysText').value.split('\n').map(x=>x.trim()).filter(Boolean);
  const out=[];
  for(const l of lines){
    const m=l.match(/^(\d{4}-\d{2}-\d{2}|\d{2}-\d{2})\s+(.+)$/);
    if(m) out.push({d:m[1], name:m[2].trim().slice(0,20)});
  }
  state.userDays=out; save(LS.userdays,out); refreshDayHint();
  if($('app-calendar').classList.contains('active')) renderCalendar();
  alert('已保存 '+out.length+' 个特殊日子');
}
// 角色表单里实时显示按人设推断出来的财力档（只是提示，不落库）
function showWealthDesc(){
  const el=$('rfWealthDesc'); if(!el) return;
  const t=wealthTier({persona:$('rfPersona').value, wealth:$('rfWealth').value});
  const p=GIFT_POOLS[t], top=Math.max(...p.festive);
  el.textContent = t==='mega' ? `判定：不差钱型 · 节日最高可达 ¥${top.toLocaleString('zh-CN')}`
    : t==='modest' ? `判定：节俭/学生型 · 节日最高 ¥${top.toLocaleString('zh-CN')}`
    : `判定：舍得型（默认）· 节日最高 ¥${top.toLocaleString('zh-CN')}；写「总裁/继承人/不差钱」可更壕`;
}

/* ---------- C2. 朋友圈 ---------- */
function fmtMomentTime(t){
  if(!t) return '早些时候';
  const d=new Date(t), n=new Date(), diff=(n-d)/60000;
  if(diff<1) return '刚刚';
  if(diff<60) return Math.floor(diff)+' 分钟前';
  if(d.toDateString()===n.toDateString()) return two(d.getHours())+':'+two(d.getMinutes());
  const y=new Date(n.getTime()-86400000);
  if(d.toDateString()===y.toDateString()) return '昨天 '+two(d.getHours())+':'+two(d.getMinutes());
  return (d.getMonth()+1)+'月'+d.getDate()+'日 '+two(d.getHours())+':'+two(d.getMinutes());
}
/* ★ v60：多图九宫格（imgKeys 优先，兼容旧 imgKey / 内置渐变 photo） */
function momentPhotoHTML(m){
  const keys=Array.isArray(m.imgKeys)&&m.imgKeys.length?m.imgKeys
    :(m.imgKey&&state.images[m.imgKey]?[m.imgKey]:[]);
  const idx=m.photo;
  const cells=keys.filter(k=>state.images[k]).map(k=>
    `<div class="moment-photo pic" onclick="viewMomentImage('${k}')"><img src="${state.images[k]}" alt="" onerror="this.parentNode.classList.add('dead')"></div>`).join('');
  if(cells) return `<div class="moment-grid ${keys.length===1?'one':keys.length===2?'two':''}">${cells}</div>`;
  if(idx==null||idx<0||!PHOTOS[idx]) return '';
  const p=PHOTOS[idx];
  return `<div class="moment-grid one"><div class="moment-photo" style="background:${p.g}">${p.emoji}</div></div>`;
}
function viewMomentImage(key){
  const src=state.images[key]||'';
  $('pvContent').innerHTML=`<div class="chat-img" style="width:240px;height:300px;${src?`background-image:url('${src}')`:''}"></div>`;
  $('pvName').textContent='朋友圈图片'; $('portraitView').classList.add('on');
}
function renderMomentList(){
  const cov=$('momentCoverName'); if(cov) cov.textContent=(state.myName||'我')+'';
  $('momentList').innerHTML = (state.moments||[]).slice().reverse().map(m=>{
    const r=(state.roles||[]).find(x=>x.id===m.rid);
    const isMe = m.rid==='me';
    const nm = isMe ? (state.myName||'我') : (r?r.name:'某位朋友');
    const av = isMe ? '<div class="contact-av" style="background:#ffe1ea;display:flex;align-items:center;justify-content:center;font-size:18px">🌷</div>' : `<div class="contact-av">${avatarHTML(r,40)}</div>`;
    const likes=(m.likes||[]).map(x=>x==='me'?(state.myName||'我'):((state.roles.find(r=>r.id===x)||{}).name||'')).filter(Boolean);
    const cmts=(m.comments||[]);
    return `<div class="moment-card">
      <div class="moment-head">${av}<div style="flex:1;min-width:0">
        <div class="moment-nm">${esc(nm)}${!isMe?worldBadge(r):''}${m.selfie?'<span class="moment-badge selfie">📷 我的自拍</span>':''}${m.official?'<span class="moment-badge official">官宣'+(m.officialPic?' · '+esc(m.officialPic):'')+'</span>':''}${m.gift?'<span class="moment-badge gift">🎁 收到礼物'+(m.giftName?' · '+esc(m.giftName):'')+'</span>':''}</div>
        <div class="moment-time">${fmtMomentTime(m.t)}</div></div>
        <button class="moment-del" onclick="delMoment('${m.id}')" title="删掉这条">⋯</button></div>
      <div class="moment-text">${esc(m.text||'')}</div>
      ${momentPhotoHTML(m)}
      ${m.loc?`<div class="moment-loc">📍 ${esc(m.loc)}</div>`:''}
      <div class="moment-foot"><span></span><div class="moment-acts">
        <button class="btn ghost mini" onclick="tapMomentLike('${m.id}')">${(m.likes||[]).includes('me')?'♥ 取消':'♡ 赞'}</button>
        <button class="btn ghost mini moment-cmt-btn" onclick="tapMomentComment('${m.id}')">💬 评论</button>
      </div></div>
      ${likes.length||cmts.length?`<div class="moment-likes">${likes.length?'❤ <span class="ht">'+esc(likes.join('、'))+'</span>':''}</div>`:''}
      ${cmts.map(c=>`<div class="moment-com"><b>${esc(c.rid==='me'?(state.myName||'我'):((state.roles.find(r=>r.id===c.rid)||{}).name||'他'))}：</b>${esc(c.text)}</div>`).join('')}
    </div>`;
  }).join('');
}
function delMoment(id){
  const m=(state.moments||[]).find(x=>x.id===id); if(!m) return;
  if(!confirm('删掉这条朋友圈？（只删这一条，聊天和相册都不动）')) return;
  state.moments=state.moments.filter(x=>x.id!==id);
  save(LS.moments,state.moments); renderMomentList();
}
/* ★ v65：朋友圈封面背景 / 我的头像，点封面就换，纯本机 0 请求 */
const MOMENT_BG_PRESETS=[
  {id:'', name:'默认', css:'linear-gradient(150deg,#ffe3ec,#f4e6ff 55%,#e3f0ff)'},
  {id:'bg_peach', name:'蜜桃', css:'linear-gradient(150deg,#ffd9c9,#ffe9e0 50%,#ffd6e8)'},
  {id:'bg_mint', name:'薄荷', css:'linear-gradient(150deg,#d9f5ea,#e6f6ff 55%,#e9e4ff)'},
  {id:'bg_sky', name:'晴空', css:'linear-gradient(150deg,#cfe8ff,#e7f0ff 50%,#ffe6f2)'},
  {id:'bg_lilac',name:'紫雾', css:'linear-gradient(150deg,#e7dcff,#f3e6ff 50%,#ffe0ec)'},
  {id:'bg_cream',name:'奶油', css:'linear-gradient(150deg,#fff1d9,#ffecdf 50%,#fbe4f0)'}
];
const MOMENT_AV_PRESETS=['🌷','🍓','🐰','🧸','🌙','🍰','🐱','🦋'];
function setMomentStyle(what,val){
  if(!state.momentStyle) state.momentStyle={av:'🌷',bg:''};
  if(what==='av'||what==='bg') state.momentStyle[what]=val||'';
  save(LS.momentstyle,state.momentStyle);
  applyMomentStyle(); renderMomentStyleUI();
}
function applyMomentStyle(){
  const st=state.momentStyle||{}, cov=$('momentCover'), av=$('momentCoverAv');
  if(!cov||!av) return;
  const bg=st.bg||'', pre=MOMENT_BG_PRESETS.find(x=>x.id===bg);
  const src=(!pre && state.images[bg])?state.images[bg]:'';
  cov.style.background=src?('url("'+src+'") center/cover no-repeat'):(pre?pre.css:'');
  const a=st.av||'🌷', im=(state.images[a])?state.images[a]:'';
  av.innerHTML=im?('<img src="'+im+'" alt="">'):esc(a);
}
function renderMomentStyleUI(){
  const st=state.momentStyle||{}, bg=st.bg||'', av=st.av||'🌷';
  const bgBox=$('msBgPresets'), avBox=$('msAvPresets');
  if(bgBox) bgBox.innerHTML=MOMENT_BG_PRESETS.map(x=>
    `<button class="${bg===x.id?'on':''}" style="background:${x.css}" title="${x.name}" onclick="setMomentStyle('bg','${x.id}')"></button>`).join('')
    + (!MOMENT_BG_PRESETS.some(x=>x.id===bg)&&bg
      ? `<button class="on" title="相册图片" style="background:url('${state.images[bg]||''}') center/cover"></button>`:'');
  if(avBox) avBox.innerHTML=MOMENT_AV_PRESETS.map(x=>
    `<button class="${av===x?'on':''}" onclick="setMomentStyle('av','${x}')">${x}</button>`).join('')
    + (!MOMENT_AV_PRESETS.includes(av)&&av
      ? `<button class="on" title="相册图片"><img src="${state.images[av]||''}" alt=""></button>`:'');
}
function openMomentStyle(){
  const m=$('momentStyleMask'); if(m) m.classList.add('on');
  renderMomentStyleUI();
}
function closeMomentStyle(){ const m=$('momentStyleMask'); if(m) m.classList.remove('on'); }
/* ★ v62：封面右上角相机 → 弹层发动态，像真朋友圈 */
function openMomentCompose(){
  const m=$('momentComposeMask'); if(m) m.classList.add('on');
  const t=$('momentText'); if(t) setTimeout(()=>t.focus(),120);
}
function closeMomentCompose(){
  const m=$('momentComposeMask'); if(m) m.classList.remove('on');
}
function momentComposeFromAlbum(){ state.__msPick=''; openAlbumPick(true); }
function momentStylePickBg(){ state.__msPick='bg'; openAlbumPick(false); }
function momentStylePickAv(){ state.__msPick='av'; openAlbumPick(false); }
function openAlbumPick(forMoment){
  const m=$('albumPickMask'); if(!m) return;
  const keys=localPhotoKeys().filter(k=>state.images[k]);
  $('albumPickGrid').innerHTML=keys.length?keys.map(k=>`
    <div class="photo-tile"><div class="photo" style="background-image:url('${state.images[k]}');background-size:cover;background-position:center"
      onclick="pickComposePhoto('${k}',${forMoment?'true':'false'})"></div>
      <div class="photo-cap">${esc((tagInfo(tagOf(k))||{}).name||albumName(albumOf(k)))}</div></div>`).join('')
    + `<div class="photo-tile"><div class="photo" style="background:#fff0f5;display:flex;align-items:center;justify-content:center;font-size:26px"
      onclick="pickComposePhoto('',false)">🈚</div><div class="photo-cap">不配图</div></div>`
    : '<div class="ph-empty" style="grid-column:1/-1">相册还空着 · 去相册上传一张吧</div>';
  m.classList.add('on');
}
function closeAlbumPick(){ const m=$('albumPickMask'); if(m) m.classList.remove('on'); }
function pickComposePhoto(key){
  const dest=state.__msPick||''; state.__msPick='';
  if(dest==='bg'||dest==='av'){
    if(key) setMomentStyle(dest,key);
    closeAlbumPick(); openMomentStyle();
    return;
  }
  state.momentImgs=key?[key]:[];
  state.momentImg=key||null;
  if(key){ const sel=$('momentPhotoSel'); if(sel) sel.value='-1'; }
  const st=$('momentImgStatus'); if(st) st.textContent=key?'已从相册选好一张，点「发表」发出去 ✔':'不配图';
  closeAlbumPick();
}
function renderMoments(){
  applyMomentStyle();
  $('momentPhotoSel').innerHTML = '<option value="-1">不配图</option>' +
    PHOTOS.map((p,i)=>`<option value="${i}">${p.emoji} ${p.cap}</option>`).join('');
  renderMomentList();
  try{ renderOfficialNowWho(); }catch(e){}
}
/* ============================================================
   12b. ★ 男主的朋友圈：主动发动态 / 认出自拍 / 官宣 / 回私聊
   接 API 时文案由模型按人设+世界观+今天的日期现场写（独立 system，
   不带聊天历史）；没接 API 或失败自动回退按说话风格的本地池。
   ============================================================ */
function momentLogToday(){
  const d=dateKey(new Date());
  if(!state.momentLog || state.momentLog.date!==d)
    state.momentLog={date:d,posts:[],likes:[],reacts:[],dms:[],official:''};
  if(!state.momentLog.reacts) state.momentLog.reacts=[];
  if(!state.momentLog.dms) state.momentLog.dms=[];
  return state.momentLog;
}
function saveMomentLog(){ save(LS.momentlog, state.momentLog); }
/* 独立请求：写朋友圈文案 / 看自拍评论，不掺聊天历史 */
async function apiText(extra, hint, role, imgUrl, kind){
  if(!state.api.key) return null;
  try{
    const wc=worldContext(role, hint, []);
    const sys=`【最高优先级 · 角色人设】你现在扮演「${role.name}」。${role.persona}。以上是最高准则，下面任何参考语气/世界观/长度要求与它冲突时一律以人设为准。\n【参考语气】${voiceOf(role).desc}${role.catchphrase?('，口癖是「'+role.catchphrase+'」'):''}${wc?('。世界观设定：'+wc):''}${memoryContext()}${addressContext(role, hint)}。今天的日期与她的备注：${dayContext()}。\n【关系基调 · 恒定】你们一直很亲密、很笃定；他始终热、始终主动。她冷淡或回得晚时他只会更小心更黏一点，不降温、不赌气、不反过来冷淡她。\n${(state.opts.actFreq||'sometimes')==='never'?'【动作描写】完全不写括号动作。\n':(state.opts.actFreq==='often'?'【动作描写】可以带一小句括号动作，别写小说旁白。\n':'【动作描写】默认不写括号动作，情绪到点时偶尔带一小句（不超过 12 字），别写小说旁白。\n')}${extra}`;
    let content=hint;
    if(imgUrl && state.opts.vision){
      const du=await imageToDataUrl(imgUrl);
      if(du) content=[{type:'text',text:hint},{type:'image_url',image_url:{url:du,detail:'low'}}];
    }
    const base=(state.api.base||API_DEFAULT.base).replace(/\/+$/,'');
    const res=await fetch(base+'/chat/completions',{method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+state.api.key},
      body:JSON.stringify({model:state.api.model||API_DEFAULT.model,
        messages:[{role:'system',content:sys},{role:'user',content}],temperature:0.85})});
    const data=await res.json();
    const out=(data.choices&&data.choices[0]&&data.choices[0].message.content||'').trim()||'';
    usageLog(kind||'moment',(sys+JSON.stringify(content)).length,data,out);
    return out||null;
  }catch(e){ return null; }
}
function localMomentPost(role, ev){
  let t=momentLocalLine(role,'post');
  if(ev.key==='birthday' || ev.key==='love') t+=' 🎂';
  return t;
}
/* ★ v60 官宣：配额按男主分别记，配图可为合照/她的照片/内置/无图，
   不再要求她先发一张自拍、也不用为每位男主各发一遍。 */
function officialDone(rid){ return state.officialBy[rid]===dateKey(new Date()); }
function markOfficial(rid){ state.officialBy[rid]=dateKey(new Date()); save(LS.officialby,state.officialBy); }
/* ★ v61：他自己挑配图——自拍也行、合照也行、别的图也行、不配图也行 */
function localPhotoByTag(tag){ return localPhotoKeys().filter(k=>tagOf(k)===tag && !state.onceOnly[k] && state.images[k]); }
function officialPicFor(role, prefer){
  const hisAlbum=albumPicsFor(role.id);
  if(hisAlbum.length && Math.random()<0.6)
    return {key:pick(hisAlbum),kind:'album'};
  const selfies=localPhotoByTag('selfie'), couples=localPhotoByTag('couple');
  const others=localPhotoKeys().filter(k=>!selfies.includes(k)&&!couples.includes(k)&&!state.onceOnly[k]&&state.images[k]);
  if(prefer&&prefer.imgKey&&state.images[prefer.imgKey])
    return {key:prefer.imgKey,kind:prefer.picKind||'selfie'};
  const f=personaFlavor(role);
  // 身份气质会影响偏好，但自拍/合照始终在候选里，不是必须
  const bag=[];
  if(selfies.length) bag.push({key:pick(selfies),kind:'selfie'});
  if(couples.length) bag.push({key:pick(couples),kind:'couple'},{key:pick(couples),kind:'couple'});
  if(others.length) bag.push({key:pick(others),kind:'photo'});
  bag.push({key:'',kind:'builtin'},{key:'',kind:'none'});
  if(f==='boss'||f==='law'||f==='star') bag.push({key:'',kind:'none'});
  if(f==='campus'||f==='art') bag.push({key:'',kind:'builtin'});
  return pick(bag);
}
function officialPicLabel(kind){
  return kind==='selfie'?'她的自拍':kind==='couple'?'合照':kind==='photo'?'相册图片':kind==='album'?'他的相册':kind==='builtin'?'小图':'';
}
function renderOfficialNowWho(){
  const el=$('officialNowWho'); if(!el) return;
  const cur=el.value;
  el.innerHTML=(state.roles||[]).map(r=>`<option value="${esc(r.id)}">${esc(r.name||'他')}${officialDone(r.id)?'（今天已官宣）':''}</option>`).join('');
  if(cur&&(state.roles||[]).some(r=>r.id===cur)) el.value=cur;
}
function officialNowStatus(t,bad){ const e=$('officialNowStatus'); if(e){e.textContent=t||'';e.classList.toggle('warn',!!bad);} }
/* 设置里收着的手动口子：不是朋友圈页的大按钮 */
async function officialNow(){
  const el=$('officialNowWho'), rid=el&&el.value;
  const r=(state.roles||[]).find(x=>x.id===rid);
  if(!r){ officialNowStatus('先去角色管理加一位男主吧',true); return; }
  if(officialDone(r.id)){ officialNowStatus('他今天已经官宣过啦，明天再来，或换一位',true); return; }
  const pic=officialPicFor(r);
  const done=await rolePostMoment(r, proactiveEvent(r.id), true, pic.key||null, {picKind:pic.kind,tone:'auto'});
  officialNowStatus(done?('「'+r.name+'」自己发了一条官宣'+(pic.kind!=='none'?'（'+officialPicLabel(pic.kind)+'）':'')
    +(state.api.key?' · 文案 1 次请求':' · 0 请求')):'没发出去，稍后再试',!done);
  if(done) queueMention(r.name+'在朋友圈官宣了');
}
async function officialAllNow(){
  const cand=(state.roles||[]).filter(r=>!officialDone(r.id));
  if(!cand.length){ officialNowStatus('今天每位都官宣过啦',true); return; }
  let n=0;
  for(const r of cand){
    const pic=officialPicFor(r);
    if(await rolePostMoment(r, proactiveEvent(r.id), true, pic.key||null, {picKind:pic.kind,tone:'auto'})) n++;
  }
  officialNowStatus('让 '+n+' 位男主各发了一条官宣（各用各的人设文案、各挑各的图）');
}
/* 自发官宣：开关开着才按概率来，安静时段不发，每位每天各一次 */
function maybeSelfOfficial(forceRid, opts){
  if(!state.opts.officialAuto || inQuietHours() || !(state.roles||[]).length) return false;
  const cand=(state.roles||[]).filter(r=>!officialDone(r.id) && (!forceRid||r.id===forceRid));
  if(!cand.length) return false;
  const r=pick(cand), pic=officialPicFor(r,opts);
  rolePostMoment(r, proactiveEvent(r.id), true, pic.key||null,
    {picKind:pic.kind,tone:'auto'});
  return true;
}
/* 男主发一条动态；official 时按「每位男主每天各一次」配额，配图他自己挑 */
async function rolePostMoment(role, ev, official, imgKey, opts){
  if(!role) return false;
  const log=momentLogToday();
  opts=opts||{};
  if(official){
    if(officialDone(role.id)) return false;
  }else{
    if(log.posts.includes(role.id) || log.posts.length>=2) return false;
  }
  const kind=opts.picKind||(imgKey?'photo':'none');
  let text=null;
  const tone=opts.tone==='soft'?'含蓄一点、别太张扬':opts.tone==='bold'?'直白一点、大方承认':'按你自己的人设来';
  const extra=official
    ? '你正在朋友圈发一条「官宣」动态，'
      +(kind==='selfie'?'配图是她的一张自拍。':kind==='couple'?'配图是你和她的合照。':kind==='photo'?'配图是她的一张照片。':kind==='album'?'配图来自你自己的相册（可能是你本人、你的生活环境或你的东西）。':kind==='builtin'?'配了一张小图。':'没有配图。')
      +'请严格按你的人设里的身份、职业、说话方式写一两句自然、有代入感、像情侣官宣的中文文案（'+tone+'），让人一眼看出你们在一起、她是你的人；短、像真人随手发，别写成通稿或报告，别解释任务，别提AI。'
    : '你正在发一条朋友圈动态。请严格按你的人设里的身份、职业与说话风格，和今天的日期，写一两句简短口语化中文，像真人随手发的、有他自己的质感；别写成商品清单、通稿或模板句，别解释任务，别提AI。';
  // ★ 只约束「写朋友圈文案」这一路，不污染评论/私聊/安慰等共用 apiText 的场景
  const quality='\n【朋友圈质感】像本人随手发的一条，短、有具体的小细节、带他自己的身份与说话方式；禁止商品清单、订单号、规格串、\'挑了很久…不写是谁\'这类模板腔，禁止机器人腔、禁止解释任务、禁止把括号动作写进朋友圈。';
  const extraQ=extra+quality;
  const hint=official ? '（写一条官宣朋友圈，含蓄或直白都按你的人设来，一两句即可）'
    : (ev.strong ? '（今天是个有点特别的日子，按你的性格发一条朋友圈，一两句即可）' : '（随手发一条朋友圈，一两句即可）');
  if(state.api.key) text=await apiText(extraQ,hint,role,imgKey?state.images[imgKey]:null,official?'official':null);
  if(!text) text=official ? momentLocalLine(role,'official') : localMomentPost(role,ev);
  text=String(text).replace(/\[\[[\s\S]*?\]\]/g,'').trim().slice(0,140) || pick(MOMENT_POSTS.shy);
  // ★ 普通动态也像真人：他偶尔从自己的相册里挑一张配图
  let useKey=imgKey||null, usePhoto=(official&&kind==='builtin')?Math.floor(Math.random()*PHOTOS.length):-1;
  if(!official && !useKey){
    const ap=roleAlbumPick(role.id);
    if(ap && Math.random()<0.5) useKey=ap;
    else if(Math.random()<0.25) usePhoto=Math.floor(Math.random()*PHOTOS.length);
  }
  const m={id:'m_'+Date.now()+'_'+Math.random().toString(36).slice(2,5), rid:role.id, text,
           photo:useKey?-1:usePhoto,
           imgKey:useKey, t:Date.now(),
           likes:[], comments:[], official:!!official,
           officialPic:official?officialPicLabel(kind):'',
           event:ev.key||'idle'};
  state.moments.push(m); save(LS.moments,state.moments);
  if(official){ markOfficial(role.id); log.official=dateKey(new Date()); }
  else log.posts.push(role.id);
  saveMomentLog();
  renderOfficialNowWho();
  if(!$('momentsView').classList.contains('off')) renderMomentList();
  setTimeout(()=>roleReactMoment(m.id,true), 900+Math.random()*800);
  return true;
}
/* 打开朋友圈 / 解锁 / 发自拍后调用 */
function checkMomentPosts(forceOfficial, selfieKey, selfieMid, targetRid, opts){
  if(!state.opts.momentPost || !state.roles.length || inQuietHours()) return;
  const ev=proactiveEvent(state.cur), log=momentLogToday();
  if(forceOfficial){
    const r=state.roles.find(x=>x.id===targetRid)||state.roles.find(x=>x.id===state.cur)||state.roles[0];
    if(!officialDone(r.id)) rolePostMoment(r, ev, true, selfieKey||null, opts);
    return;
  }
  // ★ v61：他自己按人设官宣（默认关），配图自己挑，自拍/合照/别的/不配图都行
  if(state.opts.officialAuto && Math.random()<0.35 && maybeSelfOfficial()) return;
  const showable=ev.strong || Math.random()<0.4;
  if(!showable || log.posts.length>=2) return;
  const cand=state.roles.filter(r=>!log.posts.includes(r.id));
  if(!cand.length) return;
  rolePostMoment(pick(cand), ev, false, null);
}
/* 她在朋友圈发自拍 → 认出来 + 评论 + 私聊；也可能拿这张自拍自己官宣（不用合照、不用她再发一遍） */
async function selfieReaction(m){
  const role=state.roles.find(r=>r.id===state.cur)||state.roles[0];
  const log=momentLogToday();
  if(!log.reacts.includes('selfie_'+m.id)){
    log.reacts.push('selfie_'+m.id); saveMomentLog();
    const line = state.api.key
      ? await apiText('你现在要给她发一条私聊消息，因为她刚在朋友圈发了自拍。请按你的人设写一两句，像忍不住来找她说话，别解释任务，别提AI。',
          '（刚在朋友圈看到她发的自拍，发一条私聊给她，一两句）', role, null)
      : null;
    const fallback = pick([
      '刚刷到你发的那张照片…看了好一会儿。','朋友圈那张，我看到了。','…你是不是不知道自己有多好看。'
    ]);
    setTimeout(()=>pushPrivateLine(role.id, (line||fallback).slice(0,90)), 2400+Math.random()*900);
  }
  // ★ v61：拿她刚发的这张自拍官宣，不强制合照、不强制她再操作
  const selfieKey=(m.imgKeys&&m.imgKeys[0])||m.imgKey||null;
  if(selfieKey && state.images[selfieKey] && Math.random()<0.5 && !officialDone(role.id))
    maybeSelfOfficial(role.id,{imgKey:selfieKey,picKind:'selfie'});
}
async function pushPrivateLine(roleId, text){
  if(state.opts.msgGroup!==false && String(text||'').includes('|||')){
    await deliverRoleReply(roleId, text); return;
  }
  noteRoleMsg(roleId);
  const line=(!actAllowed()?stripAct(text):text); noteAct(line);
  chatsFor(roleId).push({who:'role', text:line, t:Date.now()});
  saveChats(); if(state.cur===roleId) renderChat();
  await ttsForReply(roleId,[line]);
}
/* 我给男主动态点赞 / 评论 → 他偶尔来私聊接话，更有代入感 */
function roleNoticeMyLike(roleId, kind){
  const log=momentLogToday();
  if(!state.opts.momentPost || log.likes.length>=2 || log.likes.includes('like_'+roleId)) return;
  log.likes.push('like_'+roleId); saveMomentLog();
  const role=state.roles.find(r=>r.id===roleId); if(!role) return;
  setTimeout(async ()=>{
    const line=state.api.key
      ? await apiText('她刚在朋友圈给你的动态'+(kind==='comment'?'留了言':'点了赞')+'，请按你的人设写一两句私聊回她，轻轻接住这件事就好，别解释任务，别提AI。',
          '（写一条私聊，一两句）', role, null)
      : null;
    pushPrivateLine(roleId, line || pick(['看到你点的赞了。…有点开心。','你来看我了呀。','刚才那一下，我盯着屏幕看了好一会儿。']));
  }, 1400+Math.random()*900);
}

// 朋友圈选本机图：先暂存 key，发布时写进动态
/* ★ v60：最多 3 张本机图，像真朋友圈的九宫格 */
function pickMomentImage(input){
  const fs=Array.from(input.files||[]).filter(f=>/^image\//.test(f.type)).slice(0,3); input.value='';
  if(!fs.length){ if((input.files||[]).length) $('momentImgStatus').textContent='请选图片文件'; return; }
  state.momentImgs=state.momentImgs||[];
  let left=fs.length;
  $('momentImgStatus').textContent='正在保存 '+fs.length+' 张…';
  fs.forEach((f,i)=>{
    const key='momentimg_'+Date.now()+'_'+i+'_'+Math.random().toString(36).slice(2,6);
    const done=(only)=>{
      state.images[key]=URL.createObjectURL(f);
      (state.momentImgs=state.momentImgs||[]).push(key);
      state.momentImg=key;
      if(--left===0) $('momentImgStatus').textContent='已选好 '+state.momentImgs.length+' 张，点「发布」发出去 ✔'+(only?'（仅本次有效）':'');
    };
    imgPut({key,blob:f}).then(()=>done(false)).catch(()=>done(true));
  });
}
function clearMomentImage(){
  state.momentImg=null; state.momentImgs=[]; $('momentImgStatus').textContent='不传图就选上面的渐变照片';
}
/* ★ 她发了一条朋友圈 → 评论（接 API 真读原文和配图）+ 偶尔主动私聊接话 */
/* ============================================================
   12e. ★ 看完朋友圈不止留评论，还会忍不住来私聊找她
   接 API：按动态原文 + 人设 + 长期记忆现场写一句私聊；
   没接/关掉/失败：按话题和说话风格给本地话术，不冷场。
   防刷：概率触发、每天最多 2 条、同一条动态只私聊一次；
   自拍 / 心情不好已有各自的私聊链路，这里不重复。
   ============================================================ */
const MOMENT_DM_LOCAL = {
  nail:['刚刷到你那条…新做的吧，挺好看的。','朋友圈那张我点开看了好几遍。'],
  food:['看到你发的吃的了…下次带我一个？','那家看起来不错，改天一起去？'],
  fun:['看你玩得挺开心，我也跟着心情好了一点。','朋友圈那条，下次能不能也算我一个。'],
  gift:['看到你发的礼物了。…是谁送的呀，我就问问。'],
  any:['刚刷到你发的那条，忽然想跟你说句话。','朋友圈我看到了，想了想，还是来找你。','那条动态我看了两遍，有点在意。']
};
function dmLocalLine(role, topics){
  const id=(topics[0]&&MOMENT_DM_LOCAL[topics[0].id]) ? topics[0].id : 'any';
  const base=pick(MOMENT_DM_LOCAL[id]||MOMENT_DM_LOCAL.any);
  const vv=voiceOf(role), ticks=role&&role.catchphrase?[role.catchphrase]:(vv.tails||[]);
  return ticks.length && Math.random()<0.4 ? base+' '+pick(ticks) : base;
}
async function momentDMLine(role, m, topics){
  if(state.api.key){
    const about=topics.length?('内容涉及：'+topics.map(t=>t.name).join('、')):'是她随手记的日常';
    const txt=await apiText(
      '你刚在朋友圈看到她发的这条动态，现在忍不住主动发一条私聊消息找她。请按你的人设、说话风格、关于她的长期设定和你们的感情，'
      +'自然地接住她写的**具体内容**（'+about+'），像刚刷到、心里一动就来找她说话那样，一两句口语化中文，别复述整条动态，别解释任务，别提AI。',
      '（她刚发朋友圈说：「'+(m.text||'（只发了张照片）').slice(0,120)+'」。写一条主动发给她的私聊，一两句）',
      role, null);
    if(txt) return String(txt).replace(/\[\[[\s\S]*?\]\]/g,'').trim().slice(0,90);
  }
  return dmLocalLine(role, topics);
}
/* force=true 直接触发（测试或以后点按钮用）；正常由概率决定，不刷屏 */
async function maybeMomentDM(role, m, force){
  if(!state.opts.momentDM || !role || !m || m.rid!=='me' || inQuietHours()) return;
  if(m.selfie) return;                          // 自拍由 selfieReaction 私聊
  const topics=topicsOfMoment(m);
  if(topics.some(t=>t.comfort)) return;         // 心情不好由安慰链路私聊
  const log=momentLogToday();
  if(log.dms.includes(m.id) || log.dms.length>=2) return;
  if(!force){
    const p=state.api.key ? 0.55 : 0.4;
    if(Math.random()>p) return;
  }
  log.dms.push(m.id); saveMomentLog();
  const line=await momentDMLine(role,m,topics);
  pushPrivateLine(role.id, line);
}

async function momentTextReaction(m){
  const role=state.roles.find(r=>r.id===state.cur)||state.roles[0];
  if(!role) return;
  const log=momentLogToday();
  if(log.reacts.includes('text_'+m.id)) return;
  log.reacts.push('text_'+m.id); saveMomentLog();
  const topics=topicsOfMoment(m), ai=willAIComment(m);
  let comment=null;
  if(ai){
    const img=(m.imgKey && state.images[m.imgKey] && state.opts.vision) ? state.images[m.imgKey] : null;
    const about = topics.length ? '内容涉及：'+topics.map(t=>t.name).join('、') : '是她随手记的日常';
    const extra = (m.selfie ? '这是她的自拍，请像一眼认出她、被她好看得有点愣住那样，' : '')
      + '你正在看她刚发的这条朋友圈并写一条评论。请按你的人设、说话风格、关于她的长期设定和你们的感情，'
      + '自然地回应她写的**具体内容**（'+about+'），别答非所问，一两句口语化中文，'
      + (img?'可以顺带提一句图里的东西，':'')+'别描述得像图库说明，别解释任务，别提AI。';
    comment=await apiText(extra,
      '（她发朋友圈说：「'+(m.text||'（只发了张照片）').slice(0,120)+'」'+(img?'，还配了张图':'')+'。写一条贴着这句内容的评论，一两句）',
      role, img);
  }
  // API 没接/失败/关掉：有话题用话题话术，自拍用认出话术，纯日常给风格通用句（不冷场）
  if(!comment && topics.length) comment=pick(topicLines(role,pick(topics)));
  else if(!comment && m.selfie) comment=pick(SELFIE_COMMENTS[role.voice]||SELFIE_COMMENTS.shy);
  else if(!comment) comment=pick(MOMENT_COMMENTS[role.voice]||MOMENT_COMMENTS.shy);  // 不冷场
  if(comment){
    (m.comments=m.comments||[]).push({rid:role.id, text:String(comment).replace(/\[\[[\s\S]*?\]\]/g,'').trim().slice(0,100)});
    save(LS.moments,state.moments);
    if(!$('momentsView').classList.contains('off')) renderMomentList();
  }
  // ★ 心情不好：他主动来私聊安慰，还会塞个小红包/转账哄你（一天一次）
  if(state.opts.momentPost && topics.some(t=>t.comfort) && !log.reacts.includes('comfort_'+m.id)){
    log.reacts.push('comfort_'+m.id); saveMomentLog();
    const line=state.api.key
      ? await apiText('她刚在朋友圈说心情不好，你现在主动发一条私聊安慰她。请按你的人设写一两句，轻轻的、不要说教、别解释任务，别提AI。',
          '（写一条安慰她的私聊，一两句）', role, null)
      : null;
    setTimeout(()=>{
      pushPrivateLine(role.id, (line||pick(COMFORT_LINES)).slice(0,90));
      if(state.opts.roleSendMoney && !moneyCooldown(role.id)){
        setTimeout(()=>roleGiftMoney(role.id,'care',Math.random()<0.5?'redpacket':'transfer'), 1100+Math.random()*700);
      }
    }, 1800+Math.random()*900);
  }
  setTimeout(()=>maybeMomentDM(role, m, false), 2600+Math.random()*1200);
}
/* 解锁/进聊天时：若她最近发过心情不好，主动消息也变成安慰 */
function recentMoodMoment(){
  return (state.moments||[]).some(m=>m.rid==='me' && (Date.now()-m.t)<86400000
    && MOMENT_TOPICS.find(t=>t.id==='mood').words.test(m.text||''));
}

function postMoment(){
  const text=$('momentText').value.trim(); if(!text){ alert('写点什么吧'); return; }
  const photo=parseInt($('momentPhotoSel').value,10);
  const selfieChk=$('momentSelfie');
  const imgs=(state.momentImgs||[]).filter(k=>state.images[k]).slice(0,3);
  const selfie = !!(selfieChk && selfieChk.checked && (imgs.length || photo>=0));
  const m={id:'m_'+Date.now(), rid:'me', text, photo:(imgs.length?-1:(isFinite(photo)?photo:-1)),
           imgKey:imgs[0]||null, imgKeys:imgs, selfie, t:Date.now(), likes:[], comments:[]};
  state.moments.push(m); save(LS.moments,state.moments);
  state.momentImg=null; clearMomentImage();
  if(selfieChk) selfieChk.checked=false;
  $('momentText').value=''; renderMomentList(); closeMomentCompose();
  setTimeout(()=>roleReactMoment(m.id), 900+Math.random()*900);   // 角色们来点赞评论
  if(selfie && state.opts.momentPost) setTimeout(()=>selfieReaction(m), 1800+Math.random()*800);
  else if(state.opts.momentPost) setTimeout(()=>checkMomentPosts(false), 2600);
  // ★ 每条动态都有一条"当前男主"的评论：接 API 由模型按原文写，没接/关闭/失败自动回退本地话术
  setTimeout(()=>momentTextReaction(m), 1400+Math.random()*700);
}
// ★ 朋友圈社交圈：每个男主只跟「我」有关系，彼此互不相识
// 角色发的动态：别的男主不点赞、不评论（只有我手动点赞/评论、以及他本人回我）
// 我发的动态：只有「当前陪你的那个男主」点赞；评论同样只由 momentTextReaction 给他一人
function roleReactMoment(mid){
  const m=state.moments.find(x=>x.id===mid); if(!m || m.rid!=='me') return;
  const r=state.roles.find(x=>x.id===state.cur);
  if(r && !(m.likes||[]).includes(r.id)) (m.likes=m.likes||[]).push(r.id);
  save(LS.moments,state.moments);
  if(!$('momentsView').classList.contains('off')) renderMomentList();
}
function tapMomentLike(mid){
  const m=state.moments.find(x=>x.id===mid); if(!m) return;
  m.likes=m.likes||[];
  const i=m.likes.indexOf('me');
  if(i>=0) m.likes.splice(i,1); else m.likes.push('me');
  save(LS.moments,state.moments); renderMomentList();
  if(i<0 && m.rid!=='me') roleNoticeMyLike(m.rid,'like');
}
function tapMomentComment(mid){
  const m=state.moments.find(x=>x.id===mid); if(!m) return;
  const text=(prompt('留一句什么？')||'').trim(); if(!text) return;
  (m.comments=m.comments||[]).push({rid:'me', text:text.slice(0,80)});
  save(LS.moments,state.moments); renderMomentList();
  if(m.rid!=='me'){
    roleNoticeMyLike(m.rid,'comment');
    // 他也常在评论区回你一句，不用等私聊
    setTimeout(()=>{
      const r=state.roles.find(x=>x.id===m.rid); if(!r) return;
      (m.comments=m.comments||[]).push({rid:r.id, text:pick(MOMENT_COMMENTS[r.voice]||MOMENT_COMMENTS.shy)});
      save(LS.moments,state.moments);
      if(!$('momentsView').classList.contains('off')) renderMomentList();
    }, 1200+Math.random()*800);
  }
}

/* ---------- C3. 聊天扩展：图片 / 红包 / 转账 ---------- */
let moneyKind='redpacket';
function pushSpecial(roleId, msg){
  if(msg.who==='role' && msg.text){
    if(!actAllowed()) msg.text=stripAct(msg.text);
    noteAct(msg.text);
  }
  if(!state.chats[roleId]) state.chats[roleId]=[];
  if(msg.who==='role' && msg.text) noteRoleMsg(roleId);
  state.chats[roleId].push(Object.assign({t:Date.now()},msg));
  saveChats(); if(state.cur===roleId) renderChat();
}
function toggleChatPanel(){
  $('chatPanel').classList.toggle('on');
  panelHideAll();   // ★ 点 ＋ 只展开入口按钮；收起时也把子内容清干净，下次打开是干净的一排
}
/* ★ 真实输入栏：没打字时右边是 😊，打了字才变成「发送」 */
function syncChatFoot(){
  const has=!!(($('chatInput').value||'').trim()),
        face=$('footFace'), send=$('footSend');
  if(!face || !send) return;
  face.style.display=has?'none':'flex';
  send.style.display=has?'block':'none';
}
/* 输入栏右侧笑脸：直接展开独立表情面板，再点一下收起 */
function toggleStickerFoot(){
  const p=$('chatPanel'), st=$('panelSticker');
  if(p.classList.contains('on') && st.style.display!=='none'){ closeChatPanel(); return; }
  p.classList.add('on'); panelHideAll(); panelSticker();
}
function panelPickPhoto(){
  ['panelMoney','panelSticker','panelGift','panelShare'].forEach(id=>{ const e=$(id); if(e) e.style.display='none'; });
  $('panelPhoto').style.display='block';
  renderPanelPhotos();
}
/* ★ 刚从加号上传的图：就地给一行「这张是什么」，可跳过、以后再发 */
let pendingPhotoKey=null;
/* 只重填内容、不切 display：本机文件卡 / 删除后也能安全调用 */
function renderPanelPhotos(){
  const mine=Object.keys(state.images).filter(k=>/^(photo_|momentimg_|chatimg_)/.test(k) && !state.onceOnly[k]).sort();
  $('panelPhotos').innerHTML = PHOTOS.map((x,i)=>
    `<div class="panel-photo" style="background:${x.g}" title="${x.cap}" onclick="sendPhotoMsg(${i})">${x.emoji}</div>`).join('')
    + mine.map(k=>`<div class="panel-photo" style="background:url('${state.images[k]}') center/cover;background-size:cover" title="点一下发给他" onclick="sendMyPhoto('${k}')">
        <button class="panel-del" onclick="event.stopPropagation();delPanelPhoto('${k}')" title="从本机删掉这张">✕</button>
        ${albumOf(k)!=='me'?`<div class="photo-owner-badge">${esc(albumOf(k)==='all'?'共用':(roleName(albumOf(k))||'他'))}</div>`:''}
        <select class="panel-tag-sel" onclick="event.stopPropagation()" onchange="setPhotoTagOnly('${k}',this.value);event.stopPropagation()" title="这张是什么？他会照着认">
          <option value="">🏷 标记</option>
          ${allTags().map(t=>`<option value="${t.id}" ${tagOf(k)===t.id?'selected':''}>${t.name}</option>`).join('')}
          <option value="__new">✎ 新建标签…</option>
        </select>
        <select class="panel-album-sel" onclick="event.stopPropagation()" onchange="setPhotoAlbum('${k}',this.value);event.stopPropagation()" title="放进哪本相册">
          <option value="__none__" ${albumOf(k)==='me'?'selected':''}>◇ 我的相册</option>
          <option value="__all__" ${albumOf(k)==='all'?'selected':''}>☆ 共用</option>
          ${state.roles.map(r=>`<option value="${r.id}" ${albumOf(k)===r.id?'selected':''}>📁 ${esc(r.name||'他')}</option>`).join('')}
        </select></div>`).join('');
  $('panelPhotoTip').textContent = mine.length ? '点图发出去；小下拉分别选「这张是什么」和「放进哪本相册」，☆ 共用=每本都能用' : '选一张相册里的照片发出去';
  renderNewTagBar();
}
/* ★ 加号里传的 chatimg_ 图，以前相册只列 photo_、加号面板又没删键，等于存了删不掉。
   这里跟相册删除同一口径：只删本机这份，聊天里已经发出去的消息不动。 */
function delPanelPhoto(key){
  if(!state.images[key]) return;
  if(!confirm('从本机删掉这张？（聊天里已发出的消息还在，那张图会显示成「已删掉」占位）')) return;
  forgetLocalImage(key);
  renderPanelPhotos(); renderPhotos(); refreshImagesUI();
  if($('app-settings') && $('app-settings').classList.contains('active')) renderLocalFiles();
  setImgStatus('已删掉这张本机图片');
}
/* 一处收口：标签 / 归属 / 相册记忆 / blob / IndexedDB / 待发送，全清干净 */
function forgetLocalImage(key){
  if(state.photoTags){ delete state.photoTags[key]; save(LS.phototags,state.photoTags); }
  if(state.photoNote){ delete state.photoNote[key]; save(LS.photonote,state.photoNote); }
  if(state.photoRole){ delete state.photoRole[key]; save(LS.photorole,state.photoRole); }
  if(state.onceOnly){ delete state.onceOnly[key]; save(LS.onceonly,state.onceOnly); }
  if(Array.isArray(state.photoMemory)){
    state.photoMemory=state.photoMemory.filter(x=>x.key!==key);
    save(LS.photomem,state.photoMemory);
  }
  if(pendingPhotoKey===key){ pendingPhotoKey=null; renderNewTagBar(); }
  const u=state.images[key];
  if(u){ delete state.images[key];
    if(String(u).startsWith('blob:')) setTimeout(()=>{ try{URL.revokeObjectURL(u);}catch(e){} },0); }
  imgDel(key).catch(()=>{});
}
function tagOptions(sel){
  return '<option value="">🏷 不标记</option>' + allTags().map(t=>`<option value="${t.id}" ${sel===t.id?'selected':''}>${t.name}</option>`).join('')
    + '<option value="__new">✎ 新建标签…</option>'
    + state.roles.map(r=>`<option value="__role_${r.id}">📁 ${esc(r.name||'他')} 的相册</option>`).join('');
}
function renderNewTagBar(){
  const box=$('panelNewTag'); if(!box) return;
  if(!pendingPhotoKey || !state.images[pendingPhotoKey]){ box.innerHTML=''; return; }
  box.innerHTML=`<div class="panel-newtag">
    <img src="${state.images[pendingPhotoKey]}" alt="刚选的图">
    <div style="flex:1;min-width:0"><div class="hint" style="margin:0">刚选的这张是什么？（可跳过）</div>
      <select id="newTagSel" class="inp" style="padding:3px 5px;font-size:11px;margin-top:3px">${tagOptions('')}</select>
      <label style="display:flex;align-items:center;gap:4px;margin-top:3px;font-size:10px;color:var(--sub);cursor:pointer"><input type="checkbox" id="onceChk" style="width:auto;margin:0"> 仅本次可见 · 不进相册池</label></div>
    <button class="btn mini" onclick="confirmPendingPhoto()">发送给他</button>
    <button class="btn ghost mini" onclick="skipPendingPhoto()">先不发</button>
  </div>`;
}
function confirmPendingPhoto(){
  const k=pendingPhotoKey, sel=$('newTagSel'); if(!k) return;
  const id=sel?sel.value:'';
  if(id==='__new'){ openTagEditor(); return; }
  if(id==='__norole' || (id&&id.indexOf('__role_')===0)){ setPhotoTag(k,id); return; }
  const once=!!($('onceChk') && $('onceChk').checked);
  pendingPhotoKey=null;
  if(id) setPhotoTag(k,id); else renderNewTagBar();
  if(once) setOnceOnly(k,true);
  sendMyPhoto(k);
}
function skipPendingPhoto(){
  pendingPhotoKey=null; renderNewTagBar();
  setImgStatus('这张已经放进相册/加号面板，随时可以再发');
}
function sendMyPhoto(key){
  const rid=state.cur;
  if(!state.onceOnly[key]) recordPhotoMemory(key,rid);   // ★ 仅本次可见：不写相册记忆，过后不留痕
  pushSpecial(rid,{who:'me', type:'image', imgKey:key, tagHint:photoTagHint(key), roleId:rid, once:!!state.onceOnly[key]});
  closeChatPanel(); askRole('', key, photoTagHint(key));
}
function panelSticker(){
  ['panelPhoto','panelMoney','panelGift','panelShare'].forEach(id=>{ if($(id)) $(id).style.display='none'; });
  $('panelSticker').style.display='block';
  renderStickerGrid();
}
function renderStickerGrid(){
  const box=$('stickerGrid'); if(!box) return;
  const custom=Object.keys(state.stickerImgs).sort();
  box.innerHTML = STICKERS.map((x,i)=>
    `<div class="sticker-item" style="background:${x.g}" title="${esc(x.n)}" onclick="sendSticker('b${i}')">${x.e}<div class="st-name">${esc(x.n)}</div></div>`).join('')
    + custom.map(k=>
    `<div class="sticker-item pic" title="自定义表情（点右上角 ✕ 删）" onclick="sendSticker('${k}')" data-stk="${k}">
       <img src="${state.stickerImgs[k]}" alt="表情"><button class="st-del" onclick="event.stopPropagation();removeSticker('${k}')" title="删掉这个表情">✕</button></div>`).join('');
  $('stickerStatus').textContent = custom.length
    ? ('内置 '+STICKERS.length+' 个 + 你的 '+custom.length+' 个（点右上角 ✕ 就能删，跟相册分开存）')
    : ('内置 '+STICKERS.length+' 个，也可以传自己的');
}
function uploadSticker(input){
  const f=(input.files||[])[0]; input.value='';
  if(!f) return;
  if(!/^image\//.test(f.type)){ $('stickerStatus').textContent='只收图片文件'; return; }
  if(f.size>2*1024*1024){ $('stickerStatus').textContent='表情包别超过 2MB'; return; }
  const key='stk_'+Date.now()+'_'+Math.random().toString(36).slice(2,6);
  stkPut({key,blob:f}).then(()=>{
    state.stickerImgs[key]=URL.createObjectURL(f);
    renderStickerGrid(); $('stickerStatus').textContent='表情包收好了，男主也能从这里挑着发 😊';
  }).catch(()=>{
    state.stickerImgs[key]=URL.createObjectURL(f);   // 隐私模式兜底：仅本次有效
    renderStickerGrid(); $('stickerStatus').textContent='仅本次有效（隐私模式或空间不足）';
  });
}
function removeSticker(key){
  if(!state.stickerImgs[key]) return;
  if(!confirm('删掉这个表情包？（聊天里已发出的消息还在，表情会显示成「已删」占位）')) return;
  const u=state.stickerImgs[key];
  delete state.stickerImgs[key];
  if(String(u).startsWith('blob:')) setTimeout(()=>{ try{URL.revokeObjectURL(u);}catch(e){} },0);
  stkDel(key).catch(()=>{});
  renderStickerGrid(); refreshImagesUI();
  if($('app-settings') && $('app-settings').classList.contains('active')) renderLocalFiles();
  $('stickerStatus').textContent='删掉了';
}
function sendSticker(stk){
  if(!stickerInfo(stk)) return;
  closeChatPanel();
  const msg={who:'me', type:'sticker', stk, t:Date.now()};
  chatsFor(state.cur).push(msg); saveChats(); renderChat();
  // 接了 API + 开了识图：自定义表情包压成图真发给视觉模型；内置项只用文字标签说明，不假装置信
  const f=stickerInfo(stk);
  if(f.url && state.opts.vision && state.api.key){
    askRole('', stk, 'sticker', null, [msg], '[表情包：她发了一张自定义表情]');
  }else{
    queueTextReply('[表情包：'+f.name+']', msg);
  }
}
function viewSticker(stk){
  const f=stickerInfo(stk); if(!f) return;
  $('pvContent').innerHTML = f.url
    ? `<div class="chat-img" style="width:220px;height:220px;background-image:url('${f.url}')"></div>`
    : `<div class="sticker-face" style="width:220px;height:220px;font-size:100px;background:${f.grad}">${f.emoji}<span>${esc(f.name)}</span></div>`;
  $('pvName').textContent='表情包 · '+f.name; $('portraitView').classList.add('on');
}
function panelShow(kind){
  moneyKind=kind;
  ['panelPhoto','panelSticker','panelGift','panelShare'].forEach(id=>{ const e=$(id); if(e) e.style.display='none'; });
  $('panelMoney').style.display='block';
  $('moneyLabel').textContent = kind==='redpacket'?'红包金额':'转账金额';
  $('moneyNoteLabel').textContent = kind==='redpacket'?'祝福语':'备注';
  $('moneyNote').placeholder = kind==='redpacket'?'恭喜发财，大吉大利':'给你买点甜的';
}
function closeChatPanel(){ $('chatPanel').classList.remove('on'); panelHideAll(); }
/* ★ 只收起所有子内容，保留那排入口按钮 */
function panelHideAll(){
  ['panelPhoto','panelSticker','panelMoney','panelGift','panelShare'].forEach(id=>{
    const el=$(id); if(el) el.style.display='none';
  });
}
/* 点同一个入口再点一下就收起，界面更清爽 */
function panelTab(kind){
  const map={photo:'panelPhoto',sticker:'panelSticker',gift:'panelGift',share:'panelShare',redpacket:'panelMoney',transfer:'panelMoney'};
  const el=$(map[kind]);
  const wasOn = el && el.style.display!=='none';
  panelHideAll();
  if(wasOn) return;
  if(kind==='photo') panelPickPhoto();
  else if(kind==='sticker') panelSticker();
  else if(kind==='gift') panelShowGift();
  else if(kind==='share') $('panelShare').style.display='block';
  else panelShow(kind);
}
function sendPhotoMsg(i){
  const rid=state.cur;                       // 捕获当前角色，切走后也不会发错人
  pushSpecial(rid,{who:'me', type:'image', photo:i});
  closeChatPanel();
  // 发图后男主更可能回一张图
  setTimeout(()=>{ if(state.opts.roleSendPhoto) roleSendPhoto(rid); }, 1000+Math.random()*900);
}
function sendLocalImage(input){
  const f=(input.files||[])[0]; input.value='';
  if(!f){ setImgStatus('已取消，没有改动'); return; }
  if(!/^image\//.test(f.type)){ alert('请选图片文件'); return; }
  const key='chatimg_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
  const done=(ok)=>{
    state.images[key]=URL.createObjectURL(f);
    pendingPhotoKey=key; panelPickPhoto();
    setImgStatus(ok?'选好了：先标一下这张是什么，再发给他':'已选好，仅本次有效（隐私模式或空间不足）',!ok);
  };
  imgPut({key,blob:f}).then(()=>done(true)).catch(()=>done(false));
}
/* ============================================================
   13c. ★ 送礼：预设 / 自定义名字 / 礼物图片 → 他识图回应 → 晒朋友圈 → 偶尔回赠
   ============================================================ */
let giftPicked={e:'🎁',n:''}, giftImgKey=null;
function panelShowGift(){
  ['panelPhoto','panelMoney','panelSticker','panelShare'].forEach(id=>{ const e=$(id); if(e) e.style.display='none'; });
  $('panelGift').style.display='block';
  $('giftPresets').innerHTML=GIFT_PRESETS.map((g,i)=>
    `<div class="panel-photo gift-preset" style="background:#fff2f7" title="${esc(g.n)}" onclick="pickGiftPreset(${i})">${g.e}</div>`).join('');
}
function pickGiftPreset(i){
  const g=GIFT_PRESETS[i]; if(!g) return;
  giftPicked={e:g.e,n:g.n}; $('giftName').value=g.n;
  document.querySelectorAll('.gift-preset').forEach((x,k)=>x.classList.toggle('on',k===i));
}
function pickGiftImage(input){
  const f=(input.files||[])[0]; input.value='';
  if(!f){ $('giftStatus').textContent='已取消，没换图片'; return; }
  if(!/^image\//.test(f.type)){ $('giftStatus').textContent='请选图片文件'; return; }
  const key='giftimg_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
  imgPut({key,blob:f}).then(()=>{
    state.images[key]=URL.createObjectURL(f); giftImgKey=key;
    $('giftStatus').textContent='礼物图片已挂上，点「送出」他就看得到 🖼️';
  }).catch(()=>{
    state.images[key]=URL.createObjectURL(f); giftImgKey=key;
    $('giftStatus').textContent='图片仅本次有效（隐私模式或空间不足）';
  });
}
function sendGiftMsg(){
  const name=($('giftName').value||'').trim() || giftPicked.n || '一份礼物';
  const rid=state.cur, imgKey=giftImgKey||null;
  pushSpecial(rid,{who:'me', type:'gift', giftName:name, giftEmoji:giftPicked.e||'🎁', imgKey});
  closeChatPanel(); giftPicked={e:'🎁',n:''}; giftImgKey=null;
  // 走统一回复：礼物名 + 图片说明一起给模型；没接 API 用收礼话术
  askRole('（我送给你一份礼物：'+name+'）', imgKey||null, '她送给你的一份礼物：'+name, name);
  setTimeout(()=>giftAfter(rid, name, imgKey), 2600+Math.random()*1000);
}
/* 送礼后：他把礼物发上朋友圈晒，偶尔回赠一份 */
async function giftAfter(roleId, name, giftImg){
  if(!state.opts.momentPost) return;
  const log=giftLogToday(), role=state.roles.find(r=>r.id===roleId); if(!role) return;
  if(!log.posts.length){
    let text=null;
    if(state.api.key){
      text=await apiText('你刚收到她送的「'+name+'」，正在发一条朋友圈晒这份礼物。请按你的人设和说话风格写一两句自然中文，含蓄或直白都随你，别解释任务，别提AI。',
        '（写一条收到礼物的朋友圈，一两句）', role,
        (giftImg && state.images[giftImg] && state.opts.vision) ? state.images[giftImg] : null);
    }
    if(!text) text=pick(GIFT_POSTS[role.voice]||GIFT_POSTS.shy);
    const m={id:'m_'+Date.now()+'_gift', rid:roleId, text:String(text).slice(0,140), photo:-1,
             imgKey:giftImg||null, t:Date.now(), likes:[], comments:[], gift:!!true, giftName:name};
    state.moments.push(m); save(LS.moments,state.moments);
    log.posts.push(roleId); saveGiftLog();
    if(!$('momentsView').classList.contains('off')) renderMomentList();
    setTimeout(()=>roleReactMoment(m.id), 900+Math.random()*700);
  }
  // 偶尔回赠（一天最多一次）
  if(Math.random()<0.45 && !log.returns.includes(roleId)){
    log.returns.push(roleId); saveGiftLog();
    const back=pick(GIFT_PRESETS);
    setTimeout(()=>pushSpecial(roleId,{who:'role', type:'gift', giftName:back.n, giftEmoji:back.e, imgKey:null}), 1800+Math.random()*900);
  }
}
function giftLogToday(){
  const d=dateKey(new Date());
  if(!state.giftLog || state.giftLog.date!==d) state.giftLog={date:d,posts:[],returns:[]};
  return state.giftLog;
}
function saveGiftLog(){ save(LS.giftlog,state.giftLog); }

function viewChatImage(imgKey, idx){
  const m=chatsFor(state.cur)[idx]; if(!m) return;
  let html, cap='图片';
  if(m.type==='gift'){
    if(imgKey && state.images[imgKey]) html=`<div class="chat-img" style="width:240px;height:300px;background-image:url('${state.images[imgKey]}')"></div>`;
    else html=`<div class="chat-img" style="width:240px;height:300px;background:#fff2f7;font-size:90px">${esc(m.giftEmoji||'🎁')}</div>`;
    $('pvContent').innerHTML=html; $('pvName').textContent='🎀 '+(m.giftName||'一份礼物');
    $('portraitView').classList.add('on'); return;
  }
  if(imgKey && state.images[imgKey]){
    html=`<div class="chat-img" style="width:240px;height:300px;background-image:url('${state.images[imgKey]}')"></div>`;
  }else{
    const p=PHOTOS[m.photo]||PHOTOS[0]; cap=p.cap;
    html=`<div class="chat-img" style="width:240px;height:300px;background:${p.g};font-size:90px">${p.emoji}</div>`;
  }
  if(m.type==='gift') cap='🎀 '+(m.giftName||'一份礼物');
  $('pvContent').innerHTML=html; $('pvName').textContent=cap;
  $('portraitView').classList.add('on');
}
function addBillAuto(name, amt){
  // ★ v50：剧情里的钱一律写小银行，不再污染小金库的真实账
  addBankRow(name, amt, 'auto');
}
function sendMoney(){
  const amt=parseFloat($('moneyAmt').value);
  if(!isFinite(amt)||amt<=0){ alert('填个金额吧'); return; }
  const kind=moneyKind, rid=state.cur;      // 捕获类型与角色，避免异步里串到新对话
  const note=$('moneyNote').value.trim() || (kind==='redpacket'?'恭喜发财，大吉大利':'给你买点甜的');
  pushSpecial(rid,{who:'me', type:kind, amt, note, status:'sent'});
  addBillAuto((kind==='redpacket'?'发红包给':'转账给')+curRole().name, -amt);
  $('moneyAmt').value=''; closeChatPanel();
  // 对方延迟"领取"，然后偶尔回赠一个
  setTimeout(()=>{
    const list=chatsFor(rid);
    for(let i=list.length-1;i>=0;i--){
      if(list[i].type===kind && list[i].who==='me' && list[i].status==='sent'){ list[i].status='opened'; break; }
    }
    saveChats(); if(state.cur===rid && $('app-chat').classList.contains('active')) renderChat();
    if(state.opts.roleSendMoney && Math.random()<0.85) setTimeout(()=>roleGiftMoney(rid), 900+Math.random()*800);
  }, 1200+Math.random()*900);
}
function tapMoney(i){
  const list=chatsFor(state.cur), m=list[i]; if(!m) return;
  if(m.status==='opened') return;
  if(m.who==='role'){
    m.status='opened'; saveChats(); renderChat();
    addBillAuto((m.type==='redpacket'?'收红包 · ':'收转账 · ')+curRole().name, +m.amt);
  }else{
    alert('等对方领取呀～');
  }
}
/* ★ v49：他本人的照片，只有「被点名要看」才从这批里挑。
   v35/v37 为防「她的自拍 / 别的男主的照片被他乱发」，把 owner=role 的图整个踢出了发图池；
   矫枉过正的结果是：你说「想看他的照片」时这批图也翻不出来，只能塞一张内置风景糊弄。
   这里补回来：单独一批、平时不进随机池、按角色过滤，点名才用。 */
const ROLE_PIC_WORDS=/他的照片|你的照片|你的自拍|发张你的|发我张你的|给我看看你|看看你[的这那]|你长什么样|拍张你的|你以前的照片|你那张|想看你(?=[的张这那])/;
function rolePicsFor(roleId){
  // ★ v62：点名「他本人的照片」只给本人照；生活环境/他的东西仍留在他的相册供他发朋友圈
  return Object.keys(state.images).filter(k=>/^(chatimg_|photo_|momentimg_|giftimg_)/.test(k)
    && (tagInfo(tagOf(k))||{}).owner==='role'
    && (tagInfo(tagOf(k))||{}).roleKind!=='life'
    && !state.onceOnly[k]
    && (albumOf(k)==='me' || albumOf(k)==='all' || albumOf(k)===roleId));
}
/* ★ 他想发东西时，从「他的相册」里挑一张（本人/住处/物件/他身边的事都行） */
function roleAlbumPick(roleId, tagId){
  let pool=albumPicsFor(roleId);
  if(tagId) pool=pool.filter(k=>tagOf(k)===tagId);
  return pool.length?pick(pool):null;
}
function roleNoPicLine(){
  return pick(['…我好像没什么照片存着。','等我拍一张给你？现在这张不行。','相册里还没我的呢，回头补上。']);
}
// 男主发图片给我：从相册照片池挑一张（★ 不是 AI 生成，接不接 API 都一样）
// askedHisPic 由「这一句明确点名要看他照片」传进来：一次性的，不靠翻历史猜，
// 否则聊过一次之后，之后戳一下 / 随机发图会一直误判成还在点名。
function roleSendPhoto(roleId, forcedIdx, askedHisPic){
  if(forcedIdx!=null){ pushSpecial(roleId,{who:'role', type:'image', photo:forcedIdx}); return; }
  // ★ v49：被点名要看「他本人的照片」→ 只从这批里挑，塞内置风景/别的标签图都算答非所问
  if(askedHisPic){
    const his=rolePicsFor(roleId);
    if(his.length){ const k=pick(his); pushSpecial(roleId,{who:'role', type:'image', imgKey:k}); return; }
    // 没存过他的照片就明说，不假装有、也不空发请求
    pushSpecial(roleId,{who:'role', text:roleNoPicLine()});
    return;
  }
  // 你本机导入过的聊天图/相册照/朋友圈图也放进他的可选池
  // ★ 只有明确标了「可共享类型」的图才能由他发回来；
  //   她从加号传的、没标签的图、以及标了「我的自拍」的图，一律不进他的池子
  const mine=Object.keys(state.images).filter(k=>/^(chatimg_|photo_|momentimg_|giftimg_)/.test(k)
    && tagOf(k) && tagOf(k)!=='selfie' && (tagInfo(tagOf(k))||{}).owner!=='role'
    && !state.onceOnly[k]
    && (albumOf(k)==='me' || albumOf(k)==='all' || albumOf(k)===roleId));
  // ★ 他的相册里有东西时，像翻自己相册一样优先发出来
  const hisAlbum=albumPicsFor(roleId);
  if(hisAlbum.length && Math.random()<0.45){ const k=pick(hisAlbum);
    pushSpecial(roleId,{who:'role',type:'image',imgKey:k,tagHint:photoTagHint(k)}); return; }
  const last=chatsFor(roleId).slice(-4).map(x=>x.text||'').join(' ');
  // ★ 语境命中某个标签 → 优先翻出那类照片发给你（合照、吃火锅、自拍…）
  const recent=chatsFor(roleId).slice(-6).reverse().find(x=>x.who==='me' && x.text);
  const scan=(recent && recent.text) || '';
  // 一句话可能同时命中好几类（"和朋友吃火锅"= 朋友 + 美食），依次找有图的
  const wanted=allTags().filter(t=>t.id!=='selfie' && (t.owner||'me')!=='role'
    && (!t.forRole||t.forRole===roleId) && t.words && (t.words.test(scan)||t.words.test(last))).map(t=>t.id);
  for(const id of wanted){
    const hit=mine.filter(k=>tagOf(k)===id);
    if(hit.length){ const k=pick(hit); pushSpecial(roleId,{who:'role', type:'image', imgKey:k, tagHint:photoTagHint(k)}); return; }
  }
  if(mine.length && Math.random()<0.25){
    // 没点名时，也更偏爱标了「我们的合照」的图，像翻旧相册
    const couple=mine.filter(k=>tagOf(k)==='couple');
    const k=pick(couple.length&&Math.random()<0.6?couple:mine);
    pushSpecial(roleId,{who:'role', type:'image', imgKey:k, tagHint:photoTagHint(k)}); return;
  }
  let idx=Math.floor(Math.random()*PHOTOS.length);
  if(/云|天空|天/.test(last)) idx=0;
  else if(/花|樱花/.test(last)) idx=1;
  else if(/蛋糕|甜|吃/.test(last)) idx=2;
  else if(/猫/.test(last)) idx=3;
  else if(/海|风/.test(last)) idx=4;
  else if(/草莓|野餐/.test(last)) idx=5;
  pushSpecial(roleId,{who:'role', type:'image', photo:idx});
}
function roleGiftMoney(roleId, tier, kind, note, fixedAmt){
  const pools=giftPoolsFor(roleId);
  tier = pools[tier] ? tier : 'daily';
  const amt = isFinite(fixedAmt) && fixedAmt>0 ? Math.round(fixedAmt*100)/100 : pick(pools[tier]);
  const type = kind || (Math.random()<0.7?'redpacket':'transfer');
  pushSpecial(roleId,{who:'role', type, amt,
    note:note||pick(GIFT_NOTES[tier]), status:'sent'});
}
/* ★ 男主主动发：点「戳一下」必发一个（图片 / 红包 / 转账 三选一）
   完全本地逻辑，不经过 API；和模型聪不聪明无关。
   ------------------------------------------------------------------ */
function pokeRole(){
  const rid=state.cur;
  closeChatPanel();
  setTimeout(()=>{
    const roll=Math.random();
    if(roll<0.3 && state.opts.roleSendSticker!==false) roleSendSticker(rid);
    else if(roll<0.65 && state.opts.roleSendPhoto) roleSendPhoto(rid);
    else if(state.opts.roleSendMoney) roleGiftMoney(rid,'spoil');
    else roleSendSticker(rid, 'b'+Math.floor(Math.random()*STICKERS.length));  // 都关时至少给个表情
  }, 900+Math.random()*1100);
}
/* ★ 自动动作引擎：不用你提示"发红包"，男主按语境自己判断
   · 接了 API：优先用模型返回的动作标记（模型读完上下文自己决定）
   · 没接 API / 模型没写标记：本地语境规则 + 小概率主动
   · 有冷静期：最近 6 条里刚给过钱就不再给，避免刷屏
   ------------------------------------------------------------------ */
function moneyCooldown(roleId){
  return chatsFor(roleId).slice(-6).some(m=>
    m.who==='role' && (m.type==='redpacket'||m.type==='transfer'));
}
function giftTierFor(scan){
  if(CONTEXT_RULES.festive.test(scan)) return 'festive';
  if(CONTEXT_RULES.spoil.test(scan))   return 'spoil';
  if(CONTEXT_RULES.broke.test(scan) || CONTEXT_RULES.care.test(scan)) return 'care';
  return 'daily';
}
function applyAction(roleId, a){
  setTimeout(()=>{
    if(a.kind==='sticker'){
      if(state.opts.roleSendSticker!==false) roleSendSticker(roleId, a.stk);
    }else if(a.kind==='photo'){
      if(!state.opts.roleSendPhoto) return;
      if(a.key && state.images[a.key]){ pushSpecial(roleId,{who:'role', type:'image', imgKey:a.key}); return; }
      roleSendPhoto(roleId, a.idx, a.askedHisPic);   // idx=null 时按语境从相册 / 本机标签照片里挑
    }else if(a.kind==='next'||a.kind==='play'){
      if(a.kind==='next') changeSong(1);
      else if(a.n!=null && a.n>=0 && a.n<SONGS.length) selectSong(a.n);
    }else if(a.kind==='gift'||a.kind==='transfer'){
      if(!state.opts.roleSendMoney) return;
      roleGiftMoney(roleId, giftTierFor(lastUserScan(roleId)),
        a.kind==='transfer'?'transfer':'redpacket', a.note, a.amt);
    }
  }, 700+Math.random()*1000);
}
function lastUserScan(roleId){
  return chatsFor(roleId).slice(-8).filter(m=>m.who==='me').map(m=>m.text||'').join(' ');
}
function roleSendSticker(roleId, forced){
  if(state.opts.roleSendSticker===false && forced==null) return;
  const last=chatsFor(roleId).slice(-6).map(x=>x.text||'').join(' ');
  const recent=chatsFor(roleId).slice(-6).reverse().find(x=>x.who==='me' && x.text);
  const scan=((recent&&recent.text)||'')+' '+last;
  let stk=forced;
  if(!stk || !stickerInfo(stk)){
    const pool=stickerKeysByMood(scan);
    const recentStk=chatsFor(roleId).slice(-5).filter(m=>m.type==='sticker').map(m=>m.stk);
    const fresh=pool.filter(k=>!recentStk.includes(k));
    stk=pick(fresh.length?fresh:pool);
  }
  if(stk) pushSpecial(roleId,{who:'role', type:'sticker', stk});
}

function autoRoleActions(roleId, userText, fromApi, actions){
  // ★ v49：这一句明确点名要看「他的照片」→ 直接给那张，接没接 API 都一致，不多发请求
  if(ROLE_PIC_WORDS.test(userText||'')){
    if(rolePicsFor(roleId).length) applyAction(roleId,{kind:'photo', askedHisPic:true});
    else if(!fromApi) pushSpecial(roleId,{who:'role', text:roleNoPicLine()});  // 接了 API 就让模型那句自然回，不叠第二条
    return;
  }
  // 1) API 真给了动作标记 → 直接执行（这就是"接 API 后更聪明"的部分）
  if(fromApi && actions && actions.length){
    applyAction(roleId, actions[0]); return;
  }
  // 2) 本地语境判断：把这一句 + 最近几句一起看，不要求用户明说"发红包"
  const scan = [userText, lastUserScan(roleId)].join(' ');
  const wantPhoto = CONTEXT_RULES.photo.test(userText||'');
  const moneyHit = CONTEXT_RULES.festive.test(scan) || CONTEXT_RULES.spoil.test(scan)
                 || CONTEXT_RULES.broke.test(scan) || CONTEXT_RULES.care.test(scan);
  if(moneyHit && state.opts.roleSendMoney && !moneyCooldown(roleId)){
    setTimeout(()=>{
      if(!moneyCooldown(roleId)) roleGiftMoney(roleId, giftTierFor(scan));
    }, 900+Math.random()*1100);
    return;
  }
  if((wantPhoto || Math.random()<0.14) && state.opts.roleSendPhoto){
    setTimeout(()=>roleSendPhoto(roleId), 700+Math.random()*1000);
  }
  else if(state.opts.roleSendSticker!==false && Math.random()<0.2){
    setTimeout(()=>roleSendSticker(roleId), 700+Math.random()*1000);
  }
  // 3) 什么都没聊到时，极低概率主动关心一下（也不会每轮都发，冷静期挡着）
  else if(Math.random()<0.05 && state.opts.roleSendMoney && !moneyCooldown(roleId)){
    setTimeout(()=>roleGiftMoney(roleId,'daily'), 1200);
  }
}

/* ============================================================
   D. 摄像头 / 麦克风（纯前端，只在 https 或 localhost 下可用）
   ★ 和"HTML/JS/CSS 拆不拆文件"无关：能力来自浏览器 API + 安全来源
   file:// 是不透明来源，浏览器不给弹设备权限、也没法按 origin 记住授权，
   所以双击打开时用不了；部署到 GitHub Pages（https）或 localhost 就能用。
   ------------------------------------------------------------------ */
let mediaStream=null, mediaRecorder=null, mediaChunks=[], mediaMode='', mediaFacing='user', recStart=0, recTimer=null;
function mediaReady(){
  // file:// 虽被部分浏览器算作 secure context，但来源不透明、无法按 origin 授权，实测拿不到设备
  if(location.protocol==='file:') return false;
  return !!(window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
}
function mediaErr(e){
  const n=(e && e.name)||'';
  if(n==='NotAllowedError'||n==='PermissionDeniedError') return '权限被拒绝了，请在浏览器地址栏允许摄像头/麦克风';
  if(n==='NotFoundError'||n==='DevicesNotFoundError') return '没找到设备（或已被别的程序占用）';
  if(n==='NotReadableError') return '设备被其他应用占用，关掉再试';
  return (e && e.message) || '设备打不开';
}
function mediaWarn(el){
  (el||$('mediaStatus')).textContent='⚠️ 摄像头/麦克风需要 https 或 localhost：双击的 file:// 用不了，部署到 GitHub Pages 后就能用';
  (el||$('mediaStatus')).classList.add('warn');
}
function showMedia(mode){
  mediaMode=mode;
  $('mediaView').classList.add('on');
  $('mediaTitle').textContent = mode==='camera'?'📷 拍一张':'🎤 录一段语音';
  $('mediaVideo').style.display = mode==='camera'?'block':'none';
  $('recState').style.display   = mode==='rec'?'block':'none';
  $('mediaMainBtn').textContent  = mode==='camera'?'拍下':'开始录';
  const ok=mediaReady();
  $('mediaMainBtn').style.display = ok?'':'none';
  $('mediaFlipBtn').style.display = (ok && mode==='camera')?'inline-block':'none';
  $('mediaStatus').classList.remove('warn');
  $('mediaStatus').textContent='正在请求设备权限…';
}
function closeMedia(){
  if(recTimer){ clearInterval(recTimer); recTimer=null; }
  if(mediaRecorder && mediaRecorder.state==='recording'){ try{ mediaRecorder.stop(); }catch(e){} }
  mediaRecorder=null; mediaChunks=[];
  if(mediaStream){ mediaStream.getTracks().forEach(t=>{ try{t.stop();}catch(e){} }); mediaStream=null; }
  const v=$('mediaVideo'); if(v) v.srcObject=null;
  $('mediaView').classList.remove('on');
  mediaMode='';
}
async function getStream(constraints){
  if(!mediaReady()){ mediaWarn(); return null; }
  try{ return await navigator.mediaDevices.getUserMedia(constraints); }
  catch(e){ $('mediaStatus').textContent='⚠️ '+mediaErr(e); $('mediaStatus').classList.add('warn'); return null; }
}
async function openCamera(){
  showMedia('camera');
  const st=await getStream({video:{facingMode:mediaFacing},audio:false});
  if(!st) return;
  mediaStream=st; $('mediaVideo').srcObject=st;
  $('mediaStatus').textContent='对准了就点「拍下」，照片只存在本机浏览器';
}
async function flipCamera(){
  mediaFacing = mediaFacing==='user' ? 'environment' : 'user';
  if(mediaStream){ mediaStream.getTracks().forEach(t=>t.stop()); mediaStream=null; }
  const st=await getStream({video:{facingMode:mediaFacing},audio:false});
  if(!st) return;
  mediaStream=st; $('mediaVideo').srcObject=st;
}
function snapPhoto(){
  const v=$('mediaVideo');
  if(!v.videoWidth){ $('mediaStatus').textContent='画面还没好，稍等一下再拍'; return; }
  const c=document.createElement('canvas');
  c.width=v.videoWidth; c.height=v.videoHeight;
  c.getContext('2d').drawImage(v,0,0);
  c.toBlob(blob=>{
    if(!blob){ $('mediaStatus').textContent='拍照失败，再试一次'; return; }
    const key='photo_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
    const tab=albumTab(); if(tab!=='me') setPhotoRole(key,tab);
    imgPut({key,blob}).then(()=>{
      state.images[key]=URL.createObjectURL(blob);
      finishMediaPhoto(key);
    }).catch(()=>{
      state.images[key]=URL.createObjectURL(blob);
      finishMediaPhoto(key,'仅本次有效（隐私模式或空间不足）');
    });
  },'image/jpeg',0.9);
}
function finishMediaPhoto(key, warn){
  const wasLock = !$('lockscreen').classList.contains('unlocked');
  closeMedia(); renderPhotos();
  setImgStatus(warn ? '照片已拍下，'+warn : '照片已存进相册，男主也可能拿来发给你 🖼️', !!warn);
  if(wasLock) lockPhotoFeedback(warn);   // 锁屏拍照时给个看得见的反馈
}
async function openRecorder(){
  showMedia('rec');
  const st=await getStream({audio:true,video:false});
  if(!st) return;
  mediaStream=st;
  if(!window.MediaRecorder){ $('mediaStatus').textContent='这个浏览器不支持录音'; $('mediaStatus').classList.add('warn'); return; }
  const types=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'];
  const mt=types.find(t=>MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
  try{ mediaRecorder = mt ? new MediaRecorder(st,{mimeType:mt}) : new MediaRecorder(st); }
  catch(e){ $('mediaStatus').textContent='录音初始化失败：'+mediaErr(e); return; }
  mediaChunks=[];
  mediaRecorder.ondataavailable=e=>{ if(e.data && e.data.size) mediaChunks.push(e.data); };
  mediaRecorder.onstop=()=>saveVoice();
  $('mediaStatus').textContent='点「开始录」，再点「停止并发」；最长 30 秒，不上传服务器';
  $('mediaMainBtn').textContent='开始录';
}
function mediaMain(){
  if(mediaMode==='camera'){ snapPhoto(); return; }
  if(!mediaRecorder) return;
  if(mediaRecorder.state==='recording'){
    mediaRecorder.stop(); asrLiveStop();
    if(recTimer){ clearInterval(recTimer); recTimer=null; }
    $('mediaMainBtn').textContent='开始录';
  }else{
    mediaChunks=[]; recStart=Date.now();
    mediaRecorder.start(); asrLiveStart();
    $('mediaMainBtn').textContent='停止并发';
    $('mediaStatus').textContent='正在听…（再点一次停止，最长 30 秒）';
    recTimer=setInterval(()=>{
      const sec=(Date.now()-recStart)/1000;
      $('recTime').textContent=sec.toFixed(1)+'s';
      if(sec>=30 && mediaRecorder && mediaRecorder.state==='recording') mediaMain();
    },100);
  }
}
/* ============================================================
   13f. ★ 他的声音（TTS）：三模型分离的最后一段
   ASR（听） → LLM（想，主模型不变） → TTS（说）
   独立地址 / Key 可留空（复用聊天 API）；失败只留文字气泡，不卡死、不假装成功。
   ============================================================ */
/* ★ v45：音色按男主分开。没单独配的回退全局；浏览器本机朗读用「语速/音高」做可听的区分。
   系统音源本质只有一个嗓子，API 合成才是真的换音色——这点在设置里如实写明。 */
const TTS_VOICE_PRESETS=['alloy','echo','fable','onyx','nova','shimmer','female','male'];
const NATIVE_TONES=[{rate:0.92,pitch:0.86},{rate:1.02,pitch:1.12},{rate:0.86,pitch:1.0},
  {rate:1.08,pitch:0.94},{rate:0.96,pitch:1.2},{rate:1.12,pitch:1.06}];
function ttsRoleCfg(rid){
  const own=(state.ttsRoles||{})[rid]||{};
  const idx=Math.max(0,(state.roles||[]).findIndex(r=>r.id===rid));
  const tone=NATIVE_TONES[idx%NATIVE_TONES.length];
  return {
    voice: own.voice || state.opts.ttsVoice || 'alloy',
    model: own.model || state.opts.ttsModel || 'tts-1',
    engine: own.engine || state.opts.ttsEngine || 'api',
    rate: own.rate!=null ? +own.rate : tone.rate,
    pitch: own.pitch!=null ? +own.pitch : tone.pitch,
    custom: !!(own.voice||own.model||own.engine||own.rate!=null||own.pitch!=null)
  };
}
function speakNative(text,rid,done){
  try{
    if(!('speechSynthesis' in window)){ if(done) done(false); return false; }
    const c=ttsRoleCfg(rid||state.cur);
    window.speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(String(text||'').slice(0,600));
    u.lang='zh-CN'; u.rate=Math.min(2,Math.max(.5,c.rate)); u.pitch=Math.min(2,Math.max(0,c.pitch));
    if(done){ let fired=false; const fin=ok=>{ if(fired) return; fired=true; done(ok); };
      u.onend=()=>fin(true); u.onerror=()=>fin(false); }
    window.speechSynthesis.speak(u); return true;
  }catch(e){ if(done) done(false); return false; }
}
async function ttsSpeak(text,rid){
  const cfg=ttsCfg(), c=ttsRoleCfg(rid); if(!cfg.key || !text) return null;
  try{
    const body=JSON.stringify({model:c.model,
      input:String(text).slice(0,900), voice:c.voice});
    const path=(state.opts.ttsPath||'/audio/speech').trim();
    const url=cfg.base.replace(/\/+$/,'')+(path.charAt(0)==='/'?path:'/'+path);
    const res=await fetch(url,{method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+cfg.key}, body});
    if(!res.ok) return null;
    const buf=await res.arrayBuffer();
    if(!buf || buf.byteLength<200) return null;
    usageLog('tts', String(text).length*2, null, text);
    return new Blob([buf],{type:res.headers.get('content-type')||'audio/mpeg'});
  }catch(e){ return null; }
}
async function ttsForReply(roleId, parts){
  if(state.opts.tts!==true) return 0;
  const cfg=ttsCfg(); if(!parts || !parts.length) return 0;
  const list = (state.opts.ttsBurst||'merge')==='merge' ? [parts.join(' ')] : parts.slice(0,4);
  let n=0;
  // 浏览器本机朗读：0 请求、0 Key，落一条可重播的语音气泡，声音由系统音源决定
  if(ttsRoleCfg(roleId).engine==='browser'){
    for(const txt of list){
      const clean=String(txt||'').trim(); if(!clean) continue;
      speakNative(clean,roleId);
      pushSpecial(roleId,{who:'role', type:'voice', voiceKey:'native',
        dur:Math.max(1,Math.round(clean.length/4)), asrText:clean.slice(0,120)});
      n++;
    }
    return n;
  }
  if(!cfg.key) return 0;
  for(const txt of list){
    const clean=String(txt||'').trim(); if(!clean) continue;
    const blob=await ttsSpeak(clean,roleId);
    if(!blob) break;
    const key='tts_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
    state.images[key]=URL.createObjectURL(blob);
    imgPut({key,blob}).catch(()=>{});
    pushSpecial(roleId,{who:'role', type:'voice', voiceKey:key,
      dur:Math.max(1,Math.round(clean.length/4)), asrText:clean.slice(0,120)});
    n++;
  }
  return n;
}
async function testTts(rid){
  const st=$('ttsStatus'), who=rid||state.cur, c=ttsRoleCfg(who);
  if(c.engine==='browser'){
    const ok=speakNative('你好，我在。',who);
    if(st) st.textContent=ok?('正在用「'+(roleName(who)||'他')+'」的本机朗读试听（0 请求，语速 '+c.rate+' / 音高 '+c.pitch+'）'):'这个浏览器不支持本机朗读，换个浏览器或改用 API 合成';
    return;
  }
  if(st) st.textContent='正在合成「'+(roleName(who)||'他')+'」的一句…（1 次请求，音色 '+c.voice+'）';
  const blob=await ttsSpeak('你好，我在。',who);
  if(!blob){ if(st) st.textContent='没合成成功：地址 / Key / 模型名 / 音色 / 跨域都检查一下，文字聊天不受影响'; return; }
  const a=new Audio(URL.createObjectURL(blob)); a.play().catch(()=>{});
  if(st) st.textContent='试听中（'+(roleName(who)||'他')+' 的音色 '+c.voice+'）🔊';
}
/* ★ 每个男主的声音：一行一人，独立音色 / 模型 / 发音方式 / 本机朗读语速音高 */
function renderTtsRoles(){
  const box=$('ttsRoleList'); if(!box) return;
  const roles=state.roles||[];
  if(!roles.length){ box.innerHTML='<div class="hint">还没有角色，去「API 与角色 → 角色管理」加一个就能各配音色。</div>'; return; }
  box.innerHTML=roles.map((r,i)=>{
    const o=(state.ttsRoles||{})[r.id]||{}, c=ttsRoleCfg(r.id);
    return `<div class="tts-role" data-rid="${esc(r.id)}">
      <div class="ttr-hd"><b>${esc(r.name||'他')}</b><span class="hint">${c.custom?'单独配过':'跟随全局默认'} · 现在用 ${esc(c.engine==='browser'?('本机朗读 '+c.rate+'/'+c.pitch):c.voice)}</span></div>
      <div class="row"><input class="inp ttr-voice" list="ttsVoicePresets" placeholder="音色，留空＝全局 ${esc(state.opts.ttsVoice||'alloy')}" value="${esc(o.voice||'')}">
        <input class="inp ttr-model" placeholder="模型，留空＝全局" value="${esc(o.model||'')}"></div>
      <div class="row" style="margin-top:5px">
        <select class="inp ttr-engine"><option value="" ${!o.engine?'selected':''}>发音方式：跟随全局</option>
          <option value="api" ${o.engine==='api'?'selected':''}>API 合成</option>
          <option value="browser" ${o.engine==='browser'?'selected':''}>浏览器本机朗读</option></select>
        <select class="inp ttr-tone"><option value="" ${o.rate==null?'selected':''}>本机朗读：自动区分</option>
          ${NATIVE_TONES.map((t,k)=>`<option value="${k}" ${+o.rate===t.rate&&+o.pitch===t.pitch?'selected':''}>档 ${k+1}（语速 ${t.rate} / 音高 ${t.pitch}）</option>`).join('')}</select></div>
      <div class="row" style="margin-top:5px"><button class="btn ghost mini" onclick="saveTtsRole('${esc(r.id)}')">保存这行的声音</button>
        <button class="btn ghost mini" onclick="testTts('${esc(r.id)}')">试听一句</button>
        <button class="btn ghost mini" onclick="clearTtsRole('${esc(r.id)}')">跟随全局</button></div>
    </div>`;
  }).join('');
}
function saveTtsRole(rid){
  const row=document.querySelector('.tts-role[data-rid="'+rid+'"]'); if(!row) return;
  const voice=(row.querySelector('.ttr-voice').value||'').trim(),
        model=(row.querySelector('.ttr-model').value||'').trim(),
        engine=row.querySelector('.ttr-engine').value||'',
        tone=row.querySelector('.ttr-tone').value;
  const o={}; if(voice)o.voice=voice; if(model)o.model=model; if(engine)o.engine=engine;
  if(tone!==''){ const t=NATIVE_TONES[+tone]; if(t){o.rate=t.rate;o.pitch=t.pitch;} }
  if(!state.ttsRoles) state.ttsRoles={};
  if(Object.keys(o).length) state.ttsRoles[rid]=o; else delete state.ttsRoles[rid];
  save(LS.ttsroles,state.ttsRoles); renderTtsRoles();
  const st=$('ttsRoleStatus');
  if(st) st.textContent='「'+(roleName(rid)||'他')+'」的声音存好了：'+(Object.keys(o).length?(o.voice||'跟随全局音色')+(o.engine?' · '+o.engine:''):'跟随全局默认');
}
function clearTtsRole(rid){
  if(!state.ttsRoles) state.ttsRoles={};
  delete state.ttsRoles[rid]; save(LS.ttsroles,state.ttsRoles); renderTtsRoles();
  const st=$('ttsRoleStatus'); if(st) st.textContent='「'+(roleName(rid)||'他')+'」改回跟随全局默认';
}
function autoTtsVoices(){
  const roles=state.roles||[]; if(!roles.length) return;
  if(!state.ttsRoles) state.ttsRoles={};
  roles.forEach((r,i)=>{
    state.ttsRoles[r.id]=Object.assign({},state.ttsRoles[r.id]||{},{voice:TTS_VOICE_PRESETS[i%TTS_VOICE_PRESETS.length]});
  });
  save(LS.ttsroles,state.ttsRoles); renderTtsRoles();
  const st=$('ttsRoleStatus');
  if(st) st.textContent='已给 '+roles.length+' 位各分一个不同音色（仅发音方式为 API 合成时生效；OpenAI 风格预设，别家服务商按它文档把音色名改掉再用）';
}
function saveCallOpts(){
  state.opts.callVoiceMode=$('setCallVoice').value||'native';
  state.opts.callFullDefault=!!$('setCallFull').checked;
  state.opts.callFirst=$('setCallFirst')?($('setCallFirst').value||'role'):(state.opts.callFirst||'role');
  syncCallInOpts();
  save(LS.opts,state.opts); renderCallFirst();
  const st=$('callOptStatus');
  if(st) st.textContent='已保存：'+(state.opts.callVoiceMode==='tts'?'跟随他的声音（会按字符计费）':state.opts.callVoiceMode==='off'?'只落字幕':'本机朗读 · 0 请求')
    +' · 视频'+(state.opts.callFullDefault?'默认全屏':'默认小头像')
    +' · '+(state.opts.callFirst==='me'?'我先开口（省 1 次请求）':'他先开口')
    +' · 主动来电'+(state.opts.callIn===false?'关':'开');
}
/* ★ v48：设置卡里那排主动来电控件，统一读写一次，saveOpts / saveCallOpts 共用 */
function syncCallInOpts(){
  const g=id=>$(id);
  if(g('setCallIn')) state.opts.callIn=!!g('setCallIn').checked;
  if(g('setCallInRand')) state.opts.callInRand=+g('setCallInRand').value;
  if(g('setCallInWho')) state.opts.callInWho=g('setCallInWho').value||'cur';
  if(g('setCallInCtx')) state.opts.callInCtx=!!g('setCallInCtx').checked;
  if(g('setCallInCtxN')) state.opts.callInCtxN=+g('setCallInCtxN').value;
  if(g('setCallInMode')) state.opts.callInMode=g('setCallInMode').value||'card';
  if(g('setCallInCtxVideo')) state.opts.callInCtxVideo=g('setCallInCtxVideo').value||'auto';
  if(g('setCallInManual')) state.opts.callInManual=!!g('setCallInManual').checked;
}
function renderCallInOpts(){
  const set=(id,v)=>{ const e=$(id); if(e) e.value=v; };
  const ck=(id,v)=>{ const e=$(id); if(e) e.checked=!!v; };
  ck('setCallIn',state.opts.callIn!==false);
  set('setCallInRand',String(state.opts.callInRand===undefined?1:state.opts.callInRand));
  set('setCallInWho',state.opts.callInWho||'cur');
  ck('setCallInCtx',state.opts.callInCtx!==false);
  set('setCallInCtxN',String(state.opts.callInCtxN||2));
  set('setCallInMode',state.opts.callInMode||'card');
  set('setCallInCtxVideo',state.opts.callInCtxVideo||'auto');
  ck('setCallInManual',state.opts.callInManual!==false);
  const b=$('manualCallBtns'); if(b) b.style.display=(state.opts.callInManual===false)?'none':'';
  const c=$('manualCallCard'); if(c) c.style.display=(state.opts.callInManual===false)?'none':'';
}
function saveAsrCfg(){
  state.api=Object.assign({},state.api,{
    asrBase:($('setAsrBase').value||'').trim(), asrKey:($('setAsrKey').value||'').trim()});
  save(LS.api,state.api);
  $('asrStatus').textContent='已保存：'+(state.api.asrKey?'转写用独立 Key':'转写复用聊天 API 的地址与 Key，只需填模型名');
}
function saveTtsCfg(){
  state.opts.ttsModel=($('setTtsModel').value||'').trim()||'tts-1';
  state.opts.ttsVoice=($('setTtsVoice').value||'').trim()||'alloy';
  state.opts.ttsBurst=$('setTtsBurst').value||'merge';
  state.opts.ttsEngine=$('setTtsEngine').value||'api';
  state.opts.ttsPath=($('setTtsPath').value||'').trim()||'/audio/speech';
  state.api=Object.assign({},state.api,{
    ttsBase:($('setTtsBase').value||'').trim(), ttsKey:($('setTtsKey').value||'').trim()});
  save(LS.opts,state.opts); save(LS.api,state.api);
  $('ttsStatus').textContent='已保存：'+(state.opts.tts?'开':'关')+' · 全局默认 '+state.opts.ttsModel+' / '+state.opts.ttsVoice
    +(state.api.ttsKey?' · 独立 Key':' · 复用聊天 API')+'（每位男主可在下面单独覆盖）。';
  renderTtsRoles();
}
/* ============================================================
   13d. ★ 语音听懂：接了 API 就把录音转成文字，男主按"说的内容"回复
   路径：MediaRecorder 录音 → 存 IndexedDB 气泡 → POST /audio/transcriptions
        （OpenAI 兼容 multipart，Bearer 用用户自己的 Key）→ 拿回 text
        → 写回消息 asrText → 用这段文字走正常 askRole（人设/记忆/上下文全在）
   失败 / 没接 API / 关开关：只回一句按说话风格的「收到语音」，绝不假装听懂。
   ============================================================ */
const VOICE_REPLIES = {
  shy:['…听到你的声音了。','（把那段听了两遍）嗯，我在。'],
  cool:['嗯，听到了。','收到。'], sun:['哇！听到你声音啦～'],
  tsun:['哼…发语音也不提前说一声。…听了。'],
  gentle:['听到了，慢慢说，我在。'], playful:['哦？语音，我点开听了。']
};
function asrMode(){ return state.opts.asrMode||'off'; }
function onAsrModeChange(){
  state.opts.asrModeTouched=true;
  saveOpts(); updateAsrUi();
  const st=$('asrStatus'); if(st) st.textContent='';
}
/* v55：只有「兼容 API」档才显示模型名/地址/Key，其余档一眼看得出用不上，不再误导 */
function updateAsrUi(){
  const m=asrMode(), box=$('asrApiOnly'), h=$('asrModeHint');
  if(box) box.style.display = (m==='api')?'':'none';
  if(h) h.innerHTML = m==='api'
    ? '当前：<b>兼容 API</b>。下面三栏就是给这一档用的：模型名 + 地址/Key（留空复用聊天 API）。会额外一次转写请求。'
    : m==='browser'
      ? '当前：<b>浏览器识别</b>。免费、0 请求，网页不指定服务商；能不能用只看你这台浏览器有没有实现听写接口、有没有接语音服务，跟浏览器是哪家的无关。没吐字就用<b>手机输入法键盘上的麦克风</b>，说完直接进输入框，一样 0 请求。'
      : '当前：<b>关</b>（推荐）。想让他听到你说什么，用<b>手机输入法键盘上的麦克风</b>说话，文字直接进输入框，中文稳、0 请求、0 Key；按住说话仍可录音，原音可播。';
}
function asrSupported(){ return !!(window.SpeechRecognition||window.webkitSpeechRecognition); }
function asrSecure(){ return location.protocol==='https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname); }
/* ★ 浏览器听写：与录音同时开始，0 请求、0 Key、不进用量看板。
   浏览器自己的实现可能把音频交给它的厂商服务；支持时优先要求本机处理。 */
let asrLive=null;
function asrLiveStart(){
  asrLive=null;
  if(asrMode()!=='browser'||!state.opts.voiceASR) return;
  if(!asrSupported()||!asrSecure()){ asrLive={err:'unsupported',promise:Promise.resolve(null),done:true,resolve:()=>{}}; return; }
  try{
    const R=window.SpeechRecognition||window.webkitSpeechRecognition;
    const rec=new R();
    rec.lang='zh-CN'; rec.interimResults=false; rec.continuous=false;
    try{ if('processLocally' in rec) rec.processLocally=true; }catch(e){}
    let text='',resolve;
    const promise=new Promise(r=>resolve=r);
    rec.onresult=e=>{ for(let i=e.resultIndex;i<e.results.length;i++){
      if(e.results[i].isFinal) text+=(e.results[i][0].transcript||''); } };
    rec.onerror=e=>{ if(asrLive) asrLive.err=e.error||'error'; };
    rec.onend=()=>{ if(asrLive){ asrLive.done=true; resolve(text.trim().slice(0,300)||null); } };
    asrLive={rec,promise,resolve,done:false,err:null};
    rec.start();
  }catch(e){ asrLive={err:'start-failed',promise:Promise.resolve(null),done:true,resolve:()=>{}}; }
}
function asrLiveForce(){ if(asrLive&&!asrLive.done){ asrLive.done=true; asrLive.resolve(null); } }
function asrLiveStop(){
  if(!asrLive) return;
  if(asrLive.rec){ try{ asrLive.rec.stop(); }catch(e){ asrLiveForce(); } }
  else asrLiveForce();
  setTimeout(()=>{ if(asrLive&&!asrLive.done) asrLiveForce(); },1600);
}
async function asrLiveFinish(){
  if(!asrLive) return null;
  return await Promise.race([asrLive.promise,new Promise(r=>setTimeout(()=>r(null),1800))]);
}
function asrBrowserStatus(txt){
  const st=$('asrStatus'); if(!st) return;
  if(txt) st.textContent='浏览器听写好了：「'+txt.slice(0,40)+'」（0 请求、不花钱），他按内容回你';
  else st.textContent=asrLive&&asrLive.err==='unsupported'
    ? '这个浏览器没有听写能力 / 不是 https，可切回「兼容 API」或打字；原音仍可播'
    : '这次没听清，打字或重说一遍就行（没有发请求）';
}
async function asrTranscribe(blob){
  const cfg=asrCfg(); if(!cfg.key) return null;
  try{
    const base=cfg.base.replace(/\/+$/,'');
    const fd=new FormData();
    const ext=(blob.type||'').includes('mp4')?'m4a':((blob.type||'').includes('ogg')?'ogg':'webm');
    fd.append('file', blob, 'voice.'+ext);
    fd.append('model', state.opts.asrModel||'whisper-1');
    fd.append('language','zh');
    const res=await fetch(base+'/audio/transcriptions',{method:'POST',
      headers:{'Authorization':'Bearer '+cfg.key}, body:fd});
    const d=await res.json();
    const out=(d && (d.text||d.result)) ? String(d.text||d.result).trim().slice(0,300) : null;
    usageLog('asr',(blob&&blob.size)||20000,d,out||'');
    return out;
  }catch(e){ return null; }
}
async function handleVoiceASR(rid, blob, key){
  const msg=(state.chats[rid]||[]).slice(-1)[0];
  if(!msg || msg.type!=='voice') return;
  const mode=asrMode();
  if(mode==='browser'){
    const txt=await asrLiveFinish();
    if(!txt){ asrBrowserStatus(null); localVoiceFallback(rid); return; }
    msg.asrText=txt; saveChats(); if(state.cur===rid) renderChat();
    asrBrowserStatus(txt);
    askRole(txt,null,null,null);   // 本来就要发的那一次聊天请求，不多一次
    return;
  }
  if(!state.opts.voiceASR || mode==='off' || !asrCfg().key){
    // 不假装听懂：只按风格回一句，原音仍可播
    localVoiceFallback(rid);
    return;
  }
  $('asrStatus') && ($('asrStatus').textContent='正在把语音转成文字…（额外一次 API 请求）');
  const txt=await asrTranscribe(blob);
  if(!txt){
    if($('asrStatus')) $('asrStatus').textContent='没转写出来（服务商可能不支持 /audio/transcriptions 或被跨域拦），原音仍可点开播放';
    const role=state.roles.find(r=>r.id===rid)||curRole();
    localVoiceFallback(rid);
    return;
  }
  msg.asrText=txt; saveChats(); if(state.cur===rid) renderChat();
  if($('asrStatus')) $('asrStatus').textContent='转写好了：「'+txt.slice(0,40)+'」，他按内容回你';
  // 用转写文字走正常回复链路：人设、长期记忆、最近上下文、动作标记全都在
  askRole(txt, null, null, null);
}

function localVoiceFallback(rid){
  setTimeout(()=>{
    const role=state.roles.find(r=>r.id===rid)||curRole();
    pushPrivateLine(rid, pick(VOICE_REPLIES[(role&&role.voice)]||VOICE_REPLIES.shy));
  }, 900+Math.random()*700);
}
function saveVoice(){
  if(!mediaChunks.length){ closeMedia(); return; }
  const dur=Math.max(1,Math.round((Date.now()-recStart)/1000));
  const blob=new Blob(mediaChunks,{type:(mediaRecorder && mediaRecorder.mimeType)||'audio/webm'});
  const rid=state.cur, key='voice_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
  const done=(warn)=>{
    state.images[key]=URL.createObjectURL(blob);
    pushSpecial(rid,{who:'me', type:'voice', voiceKey:key, dur});
    closeMedia(); closeChatPanel();
    if(warn) setImgStatus('语音已发出，'+warn, true);
    handleVoiceASR(rid, blob, key);
  };
  imgPut({key,blob}).then(()=>done()).catch(()=>done('仅本次有效（隐私模式或空间不足）'));
}
function playVoice(key){
  if(key==='native'){
    const m=(state.chats[state.cur]||[]).slice(-30).find(x=>x.type==='voice'&&x.voiceKey==='native');
    if(!speakNative(m?m.asrText:'你好，我在。',state.cur)) alert('这个浏览器不支持本机朗读');
    return;
  }
  const u=state.images[key];
  if(!u){ alert('这段语音已经不在了（可能换了设备）'); return; }
  const a=new Audio(u);
  a.play().catch(()=>alert('播放失败，换个浏览器试试'));
}

/* ============================================================
   E. 人设 / 世界书的"上传文件"：纯前端 FileReader，不上传服务器
   · .txt / .md → 直接填进文本框
   · 角色卡 .json → 自动填名字 / 人设 / 开场白 / 财力等字段
   · 世界书 .json → 批量新增多套世界观；也能导出全部备份
   ------------------------------------------------------------------ */
const TEXT_MAX = 1024*1024;   // 单文件上限 1MB，防止误选大文件卡住
function downloadText(text, filename){
  const blob=new Blob([text||''],{type:'text/plain;charset=utf-8'});
  const u=URL.createObjectURL(blob), a=document.createElement('a');
  a.href=u; a.download=filename||'文本.txt';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(u),5000);
}
function setTextStatus(id,msg,warn){
  const el=$(id); if(!el) return;
  el.textContent=msg; el.classList.toggle('warn',!!warn);
}
// 读文件并做一次 JSON 猜测；返回 {raw, json}
async function readMaybeJson(input){
  const f=(input.files||[])[0]; input.value='';
  if(!f) return null;
  if(f.size>TEXT_MAX) throw new Error('文件太大了（上限 1MB）');
  const raw=await readTextFile(f);
  let json=null;
  if(/\.json$/i.test(f.name) || /^\s*[\[{]/.test(raw)){
    try{ json=JSON.parse(raw); }catch(e){ /* 不是合法 JSON 就当纯文本 */ }
  }
  // .jsonl / 一行一个对象的文本：每行解析成一条
  if(json===null && (/\.jsonl$/i.test(f.name) || /^\s*\{.*\}\s*\n\s*\{/.test(raw))){
    const lines=raw.split(/\r?\n/).map(x=>x.trim()).filter(Boolean), arr=[];
    for(const ln of lines){ try{ const o=JSON.parse(ln); if(o && typeof o==='object') arr.push(o); }catch(e){} }
    if(arr.length) json=arr;
  }
  return {raw, json, name:f.name};
}
// 角色卡导入：.txt/.md 填人设；.json 里认常见字段
async function importPersonaFile(input){
  const st='rfPersonaStatus';
  try{
    const d=await readMaybeJson(input);
    if(!d){ setTextStatus(st,'已取消，没有改动'); return; }
    if(d.json && !Array.isArray(d.json)){
      const j=d.json, card=j.card||j.role||j.data||j;   // 兼容 {"card":{...}} / SillyTavern 导出
      let filled=[];
      if(card.name && $('rfName')){ $('rfName').value=String(card.name); filled.push('名字'); }
      const personaBits=[card.persona, card.description, card.人设, card.personality, card.scenario].filter(Boolean).map(String);
      if(personaBits.length){ $('rfPersona').value=personaBits.join('\n'); filled.push('人设'); }
      if(card.greeting || card.first_mes || card.开场白){ $('rfGreeting').value=String(card.greeting||card.first_mes||card.开场白); filled.push('开场白'); }
      if(card.wealth || card.财力){ $('rfWealth').value=String(card.wealth||card.财力); filled.push('财力'); }
      if(card.catchphrase || card.口癖){ $('rfCatch').value=String(card.catchphrase||card.口癖); }
      if(card.avatar){ $('rfAvatar').value=String(card.avatar); }
      if(!filled.length && d.raw.trim()){ $('rfPersona').value=d.raw.trim(); filled=['人设（按纯文本）']; }
      showWealthDesc();
      setTextStatus(st,'已读入 '+d.name+'：'+filled.join('、')+'，检查后点「保存角色」');
    }else{
      $('rfPersona').value=d.raw.trim();
      setTextStatus(st,'已读入 '+d.name+'，检查后点「保存角色」');
    }
  }catch(e){ setTextStatus(st,'读不了：'+(e.message||'未知原因'),true); }
}
// 世界书表单：设定正文从文件读
async function importWorldText(input){
  const st='worldFileStatus';
  try{
    const d=await readMaybeJson(input);
    if(!d){ setTextStatus(st,'已取消，没有改动'); return; }
    let txt=d.raw.trim();
    if(d.json && !Array.isArray(d.json)) txt=String(d.json.content||d.json.设定||d.json.text||txt);
    $('wfContent').value=txt;
    if(d.json && !Array.isArray(d.json) && d.json.name && !$('wfName').value.trim()) $('wfName').value=String(d.json.name);
    setTextStatus(st,'已读入 '+d.name+'，检查后点「保存世界观」');
  }catch(e){ setTextStatus(st,'读不了：'+(e.message||'未知原因'),true); }
}
// 批量导入世界书：数组 或 {worlds:[...]} 或单条对象；纯 txt 变一条
async function importWorldsFile(input){
  const st='worldFileStatus';
  try{
    const d=await readMaybeJson(input);
    if(!d){ setTextStatus(st,'已取消，没有改动'); return; }
    let items;
    if(d.json){
      if(Array.isArray(d.json)) items=d.json;
      else if(Array.isArray(d.json.worlds)) items=d.json.worlds;
      else if(d.json.entries && typeof d.json.entries==='object'){
        // SillyTavern 世界书：{"0":{"key":["雨"],"content":"...","comment":"雨夜"}}
        items=Object.values(d.json.entries).map(e=>({
          name:e.comment||e.name||'导入词条', content:e.content||'',
          keys:Array.isArray(e.key)?e.key.join(','):(e.key||''), always:!!e.constant}));
      }
      else items=[d.json];
    }else{
      items=[{name:d.name.replace(/\.(txt|md|text|jsonl)$/i,''), content:d.raw.trim(), keys:'', always:true}];
    }
    let n=0;
    items.forEach(x=>{
      if(!x || typeof x!=='object') return;
      const content=String(x.content||x.設定||x.设定||x.text||'').trim();
      if(!content) return;
      state.worlds.push({id:'w_'+Date.now()+'_'+Math.floor(Math.random()*10000),
        name:String(x.name||x.名字||'导入的世界观').slice(0,40),
        content, myRole:String(x.myRole||x.我的身份||''),
        callMe:String(x.callMe||x.称呼||x.怎么称呼我||''),
        keys:String(x.keys||x.key||x.关键词||''), always:x.always!==false});
      n++;
    });
    if(!n){ setTextStatus(st,'文件里没找到可用的「content / 设定」文本',true); return; }
    save(LS.worlds,state.worlds);
    renderWorldList(); renderWorldOptions();
    setTextStatus(st,'已导入 '+n+' 套世界观 ✔ 记得去角色表单里给角色选一套');
  }catch(e){ setTextStatus(st,'读不了：'+(e.message||'未知原因'),true); }
}
// 导出全部世界书（可再导回来，也方便自己用文本编辑器改）
function exportWorldsFile(){
  const data=state.worlds.map(w=>({name:w.name,content:w.content,myRole:w.myRole||'',callMe:w.callMe||'',keys:w.keys,always:!!w.always}));
  downloadText(JSON.stringify(data,null,2),'世界书_'+state.worlds.length+'套.json');
  setTextStatus('worldFileStatus','已导出 '+data.length+' 套，改完可用「批量导入」放回');
}

/* ============================================================
   F. 锁屏快捷按钮：不解锁就能用的真功能
   ------------------------------------------------------------------ */
function toggleTorch(){
  const t=$('torchView');
  t.classList.toggle('on');
}
// 锁屏相机：拍照存进相册，关掉弹层仍留在锁屏，不会偷偷进桌面
function lockCamera(){
  openCamera();                       // mediaView z-index 70 > 锁屏 60
}
// 拍照完成后的锁屏反馈（原本只写了设置页里看不见的状态栏）
function lockPhotoFeedback(warn){
  const el=$('lockNoticeBody'); if(!el) return;
  const old=el.textContent;
  el.textContent = warn ? '照片拍下了，但仅本次有效 📷' : '照片已存进相册啦，解锁后去看看 📷';
  setTimeout(()=>{ if(el) el.textContent=old; }, 2600);
}

/* ============================================================
   13b. ★ 男主主动发消息（不用你先开口）
   触发：解锁后 / 打开聊天 App / 页面启动时（若本次会话已解锁）
   依据：dayContext() 的节日、生日、放假、今日小记；接 API 时由模型
        按人设 + 日期现场写一句，没接或失败则用按说话风格的本地池。
   防刷屏：localStorage 记「日期 + 已发过的角色」，每个角色每天最多 1 条，
           一天最多 2 个角色，且事件日才必发、平常日按概率。
   ============================================================ */
function proactiveEvent(roleId){
  const inf=dayInfo(new Date()), note=(state.diary[dateKey(new Date())]||'').trim();
  if(inf.birthday) return {key:'birthday', gift:'festive', lines:DAY_LINES.birthday, strong:true};
  if(recentMoodMoment()) return {key:'comfort', gift:null, lines:COMFORT_LINES, strong:true};
  if(inf.names.some(n=>/情人节|七夕|520/.test(n))) return {key:'love', gift:'festive', lines:DAY_LINES.love, strong:true};
  if(inf.names.length) return {key:'festival', gift:'festive', lines:DAY_LINES.festival, strong:true};
  if(inf.holiday) return {key:'holiday', gift:'daily', lines:DAY_LINES.holiday, strong:true};
  if(state.opts.periodTell!==false){
    const pi=periodToday();
    if(pi && pi.phase==='period' && pi.day===1)
      return {key:'period', gift:null, lines:DAY_LINES.period, strong:true};
  }
  if(note) return {key:'note', gift:null, lines:DAY_LINES.note, strong:true, note};
  return {key:'idle', gift:null, lines:IDLE_BY_TIME[timeOfDay()], strong:false};
}
function proactiveLocal(role, ev){
  let line=pick(ev.lines);
  if(ev.key==='note' && ev.note) line += '「'+ev.note.slice(0,20)+(ev.note.length>20?'…':'')+'」';
  // ★ 像真实手机：本地主动消息偶尔连发 2 条，配额仍按 1 组算
  if(state.opts.msgGroup!==false && ev.key==='idle' && Math.random()<0.35){
    const extra=pick(['刚顺手看了眼窗外，想到你了。','也没什么事，就是想跟你说句话。','在干嘛？','今天有没有好好吃饭。']);
    line += '|||' + extra;
  }
  if(sessionAway && ev.key==='idle') line=pick(AWAY_LOCAL[(role&&role.voice)]||AWAY_LOCAL.shy);
  const v=voiceOf(role), ticks=role.catchphrase?[role.catchphrase]:(v.tails||[]);
  if(ticks.length && Math.random()<0.45) line+=' '+pick(ticks);
  return line;
}
function proactiveTyping(role){
  const box=$('chatInner'); if(!box || !$('app-chat').classList.contains('active') || $('chatView').classList.contains('off')) return;
  const d=document.createElement('div'); d.className='msg-row role'; d.id='typingRow';
  d.innerHTML=`<div class="avatar-sm">${avatarHTML(role,28)}</div>
    <div class="bubble" style="background:${role.bubble||'#ffffff'}"><span class="typing"><i></i><i></i><i></i></span></div>`;
  box.appendChild(d); $('chatMsgs').scrollTop=$('chatMsgs').scrollHeight;
}
async function proactivePush(roleId, text, ev){
  noteRoleMsg(roleId);
  const tr=$('typingRow'); if(tr) tr.remove();
  if(state.opts.msgGroup!==false && String(text||'').includes('|||')){
    await deliverRoleReply(roleId, text);
  }else{
    const line=(!actAllowed()?stripAct(text):text); noteAct(line);
    chatsFor(roleId).push({who:'role', text:line, t:Date.now()});
    saveChats(); if(state.cur===roleId) renderChat();
    await ttsForReply(roleId,[line]);
  }
  if(ev.gift && state.opts.roleSendMoney){
    setTimeout(()=>{ roleGiftMoney(roleId,ev.gift,
      ev.key==='birthday'?'transfer':'redpacket'); }, 1200+Math.random()*900);
  }
}
async function proactiveFor(roleId, ev){
  const role=state.roles.find(r=>r.id===roleId); if(!role) return;
  proactiveTyping(role);
  let text=null;
  if(state.api.key){
    // 内部提示不写进聊天记录；模型会读到 dayContext() 里的日期/节日/小记
    const away=awayHint();
    const hint = (ev.strong
      ? '（她还没发消息。请按你的人设与今天的日期、节日或她的小记，主动发一条简短中文消息给她；今天是特殊日子就自然祝福，不要罗列日期信息，不要提"系统提示"）'
      : '（现在是'+TIME_WORD[timeOfDay()]+'。她还没发消息。请按你的人设主动发一组简短中文消息给她，像忽然想到她那样，可以连发 2 条（用 ||| 分隔），带一点这个时段的感觉，不要提"系统提示"）')
      + (away ? '（'+away+'）' : '');
    text = await apiReply(hint, role, roleId, null, null, [], {kind:'proactive'});
    if(text) text = parseApiActions(text).text;
    if(text && state.opts.lockNotice!==false){
      const a=sessionAway;
      state.notice={rid:roleId, name:role.name||'他', text:String(text).slice(0,60), t:Date.now(), away:a?a.text:''};
      save(LS.notice,state.notice); renderLock();
    }
  }
  if(!text || !text.trim()) text=proactiveLocal(role,ev);
  proactivePush(roleId, text.trim(), ev);
}
function markProDone(roleId){
  const today=dateKey(new Date());
  if(!state.proLog || state.proLog.date!==today) state.proLog={date:today,done:[]};
  if(!state.proLog.done.includes(roleId)) state.proLog.done.push(roleId);
  save(LS.proactive,state.proLog);
}
function canPro(roleId){
  const today=dateKey(new Date());
  const log=state.proLog;
  if(!log || log.date!==today) return true;
  return !log.done.includes(roleId) && log.done.length<2;
}
function checkProactive(){
  if(!state.opts.proactive || !state.roles.length || inQuietHours()) return;
  const ev=proactiveEvent(state.cur);
  const targets=[];
  if(canPro(state.cur) && (ev.strong || Math.random()<0.45)) targets.push(state.cur);
  // 事件日给另一个男主也留一句，等你切过去时看到；平常日不强求
  const others=state.roles.filter(r=>r.id!==state.cur && canPro(r.id));
  if(others.length && (ev.strong ? Math.random()<0.6 : Math.random()<0.12)) targets.push(pick(others).id);
  targets.forEach((id,i)=>{
    markProDone(id);
    setTimeout(()=>proactiveFor(id,ev), 1300+i*1600+Math.random()*700);
  });
}

/* ============================================================
   13c. ★ 批次5：塔罗完整版（78 张 × 正逆位；牌与牌意在 content.js）
   ============================================================ */
const TAROT_LOG_MAX=30;
let tarotDraw=null, tarotBusy=false;
function tarotSpreadOf(id){ return TAROT_SPREADS.find(x=>x.id===id)||TAROT_SPREADS[0]; }
function tarotCardOf(id){ return TAROT_DECK.find(x=>x.id===id)||TAROT_DECK[0]; }
function tarotRole(){
  return state.roles.find(r=>r.id===state.opts.tarotRole)
      || state.roles.find(r=>r.id===state.cur) || state.roles[0]
      || {id:'',name:'他',persona:'',voice:'shy'};
}
function voiceIdOf(role){ return (voiceOf(role)||{}).id||''; }
/* 今日一牌：按日期做种子，同一天固定，纯本地不调 API */
function dailyTarot(){
  const k=dateKey(new Date()); let h=2166136261;
  for(let i=0;i<k.length;i++){ h^=k.charCodeAt(i); h=Math.imul(h,16777619)>>>0; }
  return {card:TAROT_DECK[h%TAROT_DECK.length], rev:((h>>>9)%2)===1};
}
function drawTarotCards(n){
  const pool=TAROT_DECK.slice(), out=[];
  for(let i=0;i<n && pool.length;i++){
    const j=Math.floor(Math.random()*pool.length);
    out.push({id:pool.splice(j,1)[0].id, rev:Math.random()<0.5, flipped:false});
  }
  return out;
}
function renderTarot(){
  $('tarotSpread').innerHTML=TAROT_SPREADS.map(x=>`<option value="${x.id}">${esc(x.name)} · ${x.n} 张</option>`).join('');
  $('tarotRole').innerHTML=state.roles.map(r=>`<option value="${esc(r.id)}" ${r.id===tarotRole().id?'selected':''}>${esc(r.name||'未命名')}</option>`).join('');
  $('optTarotApi').checked=state.opts.tarotApi!==false;
  renderTarotSpreadTip(); renderTarotDraw(); renderTarotLog();
}
function renderTarotSpreadTip(){
  const sp=tarotSpreadOf($('tarotSpread').value);
  $('tarotSpreadTip').textContent=sp.tip+' · 位置：'+sp.positions.join(' / ');
}
function toggleTarotApi(){
  state.opts.tarotApi=$('optTarotApi').checked; save(LS.opts,state.opts); renderTarotDraw();
}
function tarotDrawNow(){
  const sp=tarotSpreadOf($('tarotSpread').value);
  tarotDraw={spread:sp.id, q:($('tarotQ').value||'').trim().slice(0,120),
    cards:drawTarotCards(sp.n), reading:'', byApi:false,
    role:tarotRole().id, t:Date.now(), daily:false};
  renderTarotDraw();
  $('tarotReadHint').textContent='点一张翻一张，或「✦ 全部翻开」；再点「让他解牌」。';
}
function tarotDaily(){
  const d=dailyTarot();
  tarotDraw={spread:'one', q:'今天想问的：给我一句提示',
    cards:[{id:d.card.id,rev:d.rev,flipped:true}], reading:'', byApi:false,
    role:tarotRole().id, t:Date.now(), daily:true};
  renderTarotDraw();
  $('tarotReadHint').textContent='🍀 今日一牌按日期固定，本地牌意直出；想听他解也可以点「让他解牌」（那才用一次请求）。';
}
function tarotCardHTML(i){
  const d=tarotDraw.cards[i], c=tarotCardOf(d.id), sp=tarotSpreadOf(tarotDraw.spread);
  if(!d.flipped) return `<div class="tarot-card back" onclick="tarotFlip(${i})">✦</div>`;
  return `<div class="tarot-card ${d.rev?'rev':''}" style="background:${c.g}" onclick="showTarotCard(${i})">
    ${d.rev?'<span class="tc-r">逆</span>':''}
    <div class="tc-e">${c.e}</div><div class="tc-n">${esc(c.n)}</div>
    <div class="tc-pos">${esc(sp.positions[i]||'')}</div></div>`;
}
function renderTarotDraw(){
  const box=$('tarotDrawCard'); if(!box) return;
  if(!tarotDraw){ box.style.display='none'; return; }
  box.style.display='block';
  const sp=tarotSpreadOf(tarotDraw.spread), r=state.roles.find(x=>x.id===tarotDraw.role);
  $('tarotDrawTitle').textContent=tarotDraw.daily?'🍀 今日一牌':('🔮 '+sp.name);
  $('tarotDrawMeta').textContent=(tarotDraw.q?('问：'+tarotDraw.q+' · '):'')+'解牌的人：'+(r?r.name:'—')+' · '+tarotDraw.cards.length+' 张';
  $('tarotGrid').className='tarot-grid'+(sp.id==='cross'?' cross':'');
  $('tarotGrid').innerHTML=tarotDraw.cards.map((_,i)=>tarotCardHTML(i)).join('');
  const read=$('tarotReading');
  if(tarotDraw.reading){
    read.style.display='block';
    read.textContent=(tarotDraw.byApi?'💬 '+(r?r.name:'他')+'解牌：':'📖 本地牌意：')+'\n'+tarotDraw.reading;
  } else read.style.display='none';
  if(!state.api.key || state.opts.tarotApi===false)
    $('tarotReadHint').textContent = state.api.key ? '解牌开关关着 → 走本地牌意，不花请求' : '没接 API → 走本地牌意，不假装是 AI';
}
function tarotFlip(i){ if(tarotDraw && !tarotDraw.cards[i].flipped){ tarotDraw.cards[i].flipped=true; renderTarotDraw(); } }
function tarotFlipAll(){ if(!tarotDraw) return; tarotDraw.cards.forEach(c=>c.flipped=true); renderTarotDraw(); }
function showTarotCard(i){
  const d=tarotDraw && tarotDraw.cards[i]; if(!d || !d.flipped) return;
  const c=tarotCardOf(d.id), sp=tarotSpreadOf(tarotDraw.spread);
  $('tarotCardFace').style.background=c.g;
  $('tarotCardFace').innerHTML=`<div class="e" style="${d.rev?'transform:rotate(180deg)':''}">${c.e}</div>
    <div class="n">${esc(c.n)}${d.rev?' · 逆位':' · 正位'}</div><div class="k">${esc(c.arc)} · ${esc(c.kw)}</div>`;
  $('tarotCardDesc').textContent='位置「'+(sp.positions[i]||'')+'」：'+(d.rev?c.rev:c.up)+'\n正位：'+c.up+'\n逆位：'+c.rev;
  $('tarotCardView').classList.add('on');
}
function closeTarotCard(){ $('tarotCardView').classList.remove('on'); }
/* 本地牌意：按说话风格开场/收尾，逐张位置 + 正逆位义，不假装 AI */
function tarotLocalRead(draw, sp, role){
  const v=voiceIdOf(role), L=TAROT_LOCAL;
  const op=pick(L.open[v]||L.open.def), cl=pick(L.close[v]||L.close.def);
  const body=draw.cards.map((d,i)=>{
    const c=tarotCardOf(d.id);
    return (i+1)+'. '+(sp.positions[i]||'')+'｜'+c.n+(d.rev?'（逆位）':'（正位）')+'：'+(d.rev?c.rev:c.up);
  });
  return [op].concat(body,[cl]).join('\n');
}
/* 接 API：把问题 / 牌阵 / 正逆位义 / 人设 / 关于我 / 日期拼成一次请求 */
async function tarotApiRead(draw, sp, role){
  try{
    const lines=draw.cards.map((d,i)=>{
      const c=tarotCardOf(d.id);
      return (i+1)+'. '+(sp.positions[i]||'')+'：'+c.n+(d.rev?'（逆位）':'（正位）')
        +'｜关键词 '+c.kw+'｜牌意 '+(d.rev?c.rev:c.up);
    }).join('\n');
    const sys=`你现在扮演「${role.name}」，陪她解一副塔罗牌。人设：${role.persona||''}。说话风格：${voiceOf(role).desc}${role.catchphrase?('，口癖是「'+role.catchphrase+'」'):''}${memoryContext()}。今天的日期与她的备注（请自然参考，别硬背出来）：${dayContext()}。要求：始终用这个角色的人设、说话风格和口吻解牌，像坐在她对面陪她翻牌，不要写成冷冰冰的牌意说明书；把她问的事、每个位置和正逆位连起来说一段自然的话，可以温柔可以嘴硬，但别念格式、别把牌意原文全列出来、别解释自己是AI、不宣称预测现实也不吓唬她。`;
    const user=`她问的是：${draw.q||'（没写具体问题，就看看现在的指引）'}\n牌阵：${sp.name}\n${lines}\n请用你的口吻解这一副牌。`;
    const base=(state.api.base||API_DEFAULT.base).replace(/\/+$/,'');
    const res=await fetch(base+'/chat/completions',{method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+state.api.key},
      body:JSON.stringify({model:state.api.model||API_DEFAULT.model,
        messages:[{role:'system',content:sys},{role:'user',content:user}],temperature:0.8})});
    const data=await res.json();
    const out=(data.choices && data.choices[0] && data.choices[0].message.content || '').trim() || '';
    usageLog('tarot',(sys+JSON.stringify(user)).length,data,out);
    return out||null;
  }catch(e){ return null; }
}
async function tarotRead(){
  if(!tarotDraw || tarotBusy) return;
  if(!tarotDraw.cards.every(c=>c.flipped)) tarotFlipAll();
  tarotBusy=true;
  const sp=tarotSpreadOf(tarotDraw.spread), role=tarotRole();
  tarotDraw.role=role.id;
  $('tarotReadHint').textContent='正在解牌…';
  let text=null;
  if(state.api.key && state.opts.tarotApi!==false) text=await tarotApiRead(tarotDraw,sp,role);
  const byApi=!!text;
  if(!text) text=tarotLocalRead(tarotDraw,sp,role);
  tarotDraw.reading=text; tarotDraw.byApi=byApi;
  state.tarotLog.unshift({t:tarotDraw.t, q:tarotDraw.q, spread:tarotDraw.spread,
    cards:tarotDraw.cards.map(c=>({id:c.id,rev:c.rev})), reading:text, byApi,
    role:role.id, daily:!!tarotDraw.daily});
  state.tarotLog=state.tarotLog.slice(0,TAROT_LOG_MAX); save(LS.tarotlog,state.tarotLog);
  tarotBusy=false;
  renderTarotDraw(); renderTarotLog();
  $('tarotReadHint').textContent=byApi?('由 '+(role.name||'他')+' 按人设解牌 · 用了 1 次请求'):'走本地牌意 · 没有花请求';
}
function renderTarotLog(){
  const arr=state.tarotLog||[];
  $('tarotLogList').innerHTML=arr.length ? arr.map((x,i)=>{
    const sp=tarotSpreadOf(x.spread), r=state.roles.find(z=>z.id===x.role);
    const d=new Date(x.t||Date.now());
    return `<div class="tarot-log" onclick="reopenTarotLog(${i})">
      <span style="font-size:17px">${x.daily?'🍀':'🔮'}</span>
      <div style="flex:1;min-width:0"><div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.q||sp.name)}</div>
      <div class="tl-t">${two(d.getMonth()+1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())} · ${esc(sp.name)} · ${x.cards.length} 张 · ${x.byApi?('由'+(r?r.name:'他')+'解'):'本地牌意'}</div></div>
      <span style="color:var(--sub)">›</span></div>`;
  }).join('') : '<div class="hint">还没有抽过牌 🔮</div>';
}
function reopenTarotLog(i){
  const x=(state.tarotLog||[])[i]; if(!x) return;
  tarotDraw={spread:x.spread, q:x.q, cards:x.cards.map(c=>({id:c.id,rev:c.rev,flipped:true})),
    reading:x.reading||'', byApi:!!x.byApi, role:x.role, t:x.t, daily:!!x.daily};
  renderTarotDraw();
  $('tarotReadHint').textContent='这是抽牌记录里的一副，解牌文本一起恢复了';
  $('tarotDrawCard').scrollIntoView({behavior:'smooth',block:'start'});
}
function clearTarotLog(){
  if(!state.tarotLog.length) return;
  if(!confirm('清空全部抽牌记录？（已显示的这一副不受影响）')) return;
  state.tarotLog=[]; save(LS.tarotlog,state.tarotLog); renderTarotLog();
}

/* ============================================================
   13d. ★ 批次6：状态与通知层（真实状态 / 锁屏通知 / 分享卡 / 用量看板 / 本机文件）
   ============================================================ */

/* ---------- 6a. 用量流水：本地计数，不进提示词、不查账户 ---------- */
const USAGE_KIND = {chat:'💬 聊天回复', proactive:'✨ 主动消息', moment:'💬 朋友圈文案/评论',
  vision:'🖼 识图', group:'👥 群聊', asr:'🎤 语音转写', tarot:'🔮 塔罗解牌',
  call:'📞 通话剧本', diary:'📔 他的日记', game:'🎮 小游戏',
  distill:'🧠 记忆沉淀', apitest:'◎ 测试连接', tracegen:'🕘 痕迹生成', tts:'🔊 他的声音',
  story:'🎲 文游', decide:'⚖️ 帮我选', map:'🗺 我们的地图', survey:'📝 问卷',
  official:'📢 官宣', letter:'💌 特别日子的信', newyear:'💌 跨年信', other:'· 其他'};
const USAGE_MAX = 4000;
function usageLog(kind, approxChars, data, outText){
  try{
    const u = data && (data.usage||data.usageMetadata) || null;
    let pin=null, pout=null;
    if(u){
      pin = u.prompt_tokens!=null ? u.prompt_tokens : (u.input_tokens!=null?u.input_tokens:u.promptTokenCount);
      pout = u.completion_tokens!=null ? u.completion_tokens : (u.output_tokens!=null?u.output_tokens:u.candidatesTokenCount);
    }
    const est = !(pin!=null && pout!=null);
    let cacheHit=0;
    if(u){
      const d=u.prompt_tokens_details||u.input_tokens_details||{};
      const c=d.cached_tokens!=null?d.cached_tokens
        :(u.cache_read_input_tokens!=null?u.cache_read_input_tokens
        :(u.cached_tokens!=null?u.cached_tokens:0));
      cacheHit=Math.max(0,+c||0);
    }
    const isAsr = (kind==='asr'||kind==='tts');   // 转写/合成按次或按字符计费，不是 token，别虚增看板 token 数
    const rec = {t:Date.now(), kind:kind||'other',
      in: isAsr ? 0 : (est ? Math.max(1,Math.ceil((approxChars||600)/1.7)) : +pin),
      out: isAsr ? 0 : (est ? Math.max(1,Math.ceil(String(outText||'').length/1.7)) : +pout),
      est: isAsr ? false : est, cache: isAsr?0:cacheHit};
    if(!Array.isArray(state.usage)) state.usage=[];
    state.usage.push(rec);
    if(state.usage.length>USAGE_MAX) state.usage=state.usage.slice(-USAGE_MAX);
    save(LS.usage,state.usage);
  }catch(e){}
  if($('app-settings') && $('app-settings').classList.contains('active')) renderUsage();
}
function usageSum(since){
  const rows=(state.usage||[]).filter(r=>r.t>=since);
  let tin=0,tout=0,byKind={},est=0,cost=0,cache=0;
  const cfg=state.usageCfg||{}, pi=+cfg.in||0, po=+cfg.out||0, pa=+cfg.asr||0;
  rows.forEach(r=>{
    tin+=r.in||0; tout+=r.out||0; cache+=r.cache||0; if(r.est) est++;
    byKind[r.kind]=(byKind[r.kind]||0)+1;
    if(r.kind==='asr') cost+=pa;
    else cost+=((r.in||0)/1000)*pi + ((r.out||0)/1000)*po;
  });
  return {n:rows.length, tin, tout, byKind, est, cost, cache};
}
function usageCfgText(){
  const c=state.usageCfg||{};
  return (+c.in||0)+' / '+(+c.out||0)+' 元每千 token' + (c.budget?(' · 预算 '+(+c.budget).toFixed(2)+' 元'):'');
}
function renderUsage(){
  const hero=$('usageHero'), br=$('usageBreak'); if(!hero||!br) return;
  const d=new Date(), day0=new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime(),
        mon0=new Date(d.getFullYear(),d.getMonth(),1).getTime();
  const day=usageSum(day0), mon=usageSum(mon0);
  const budget=+(state.usageCfg&&state.usageCfg.budget)||0;
  const left=budget?Math.max(0,budget-mon.cost):null;
  const pct=budget?Math.min(100,mon.cost/budget*100):0;
  hero.innerHTML=`<div class="usage-big">今天约 ¥${day.cost.toFixed(3)} <span style="font-size:11px;font-weight:600;color:var(--sub)">/ 本月约 ¥${mon.cost.toFixed(2)}</span></div>
    <div class="usage-sub">今天 ${day.n} 次请求 · ${(day.tin+day.tout).toLocaleString('zh-CN')} token（${day.n===0?'还没有请求':(day.est?day.est+' 次是按字数粗估':'都由服务商返回真实 token')}）· 本月 ${mon.n} 次</div>
    ${budget?`<div class="usage-bar"><i style="width:${pct}%"></i></div><div class="usage-sub">手填预算倒扣后，估算剩余 ¥${left.toFixed(2)}（读不到账户真实余额）</div>`:'<div class="usage-sub">填个预算就能看「估算剩余」；不填只显示花费</div>'}
    <div class="usage-sub">当前单价：${usageCfgText()}</div>
    <div class="usage-sub">缓存命中 ${day.cache.toLocaleString('zh-CN')} token${day.cache?('（服务商通常对命中部分给折扣，实际账单可能比上面更低；前缀越稳定越容易命中）'):'（服务商没回报命中，或该模型不做前缀缓存）'}</div>`;
  const kinds=Object.keys(day.byKind).sort((a,b)=>day.byKind[b]-day.byKind[a]);
  br.innerHTML = kinds.length
    ? kinds.map(k=>`<div class="usage-row"><span>${USAGE_KIND[k]||k}</span><b>${day.byKind[k]} 次</b></div>`).join('')
    : '<div class="usage-row"><span>今天还没有 API 请求</span><b>0 次</b></div>';
  const st=$('usageStatus'); if(st && !st.textContent.includes('已保存') && !st.textContent.includes('已清空'))
    st.textContent='单价按你填的服务商公告算；返回 usage 的请求用真实 token，否则粗估，金额是本地估算不是账单。';
}
function saveUsageCfg(){
  state.usageCfg={
    in:Math.max(0,parseFloat($('ucPriceIn').value)||0),
    out:Math.max(0,parseFloat($('ucPriceOut').value)||0),
    asr:Math.max(0,parseFloat($('ucPriceAsr').value)||0),
    budget:Math.max(0,parseFloat($('ucBudget').value)||0)};
  save(LS.usagecfg,state.usageCfg);
  $('usageStatus').textContent='已保存：'+usageCfgText()+'；看板会按刷新后的单价重算。';
  renderUsage();
}
function clearUsage(){
  if(!confirm('清空本机的请求计数？（不影响聊天、存档和 API 配置）')) return;
  state.usage=[]; save(LS.usage,[]);
  $('usageStatus').textContent='已清空本地计数';
  renderUsage();
}
/* ---------- 6b. 真实电量 / 网络 / 关于本机 ---------- */
let batteryObj=null;
function applyRealSignal(){
  const bars=document.querySelectorAll('.statusbar .signal i, .lock-status .signal i');
  const conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
  const type=conn&&conn.effectiveType;
  let n=4;
  if(!navigator.onLine) n=0;
  else if(type==='slow-2g') n=1;
  else if(type==='2g') n=2;
  else if(type==='3g') n=3;
  bars.forEach((el,i)=>{ el.style.opacity = i<n?'.8':'.16'; });
  const off=$('sbOffline'); if(off) off.style.display=navigator.onLine?'none':'inline';
}
function applyRealBattery(){
  const b=batteryObj;
  const pct=$('sbPct'), ch=$('sbCharging');
  const fills=document.querySelectorAll('.battery-fill'), shells=document.querySelectorAll('.battery');
  if(!b){ if(pct) pct.textContent=''; if(ch) ch.style.display='none';
    fills.forEach(f=>f.style.width='78%'); shells.forEach(s=>s.classList.remove('real','charging')); return; }
  const v=Math.round(b.level*100);
  fills.forEach(f=>f.style.width=v+'%');
  shells.forEach(s=>{ s.classList.add('real'); s.classList.toggle('charging',!!b.charging); });
  if(pct) pct.textContent=v+'%';
  if(ch) ch.style.display=b.charging?'inline':'none';
}
function initRealStatus(){
  applyRealSignal(); applyRealBattery();
  window.addEventListener('online',applyRealSignal);
  window.addEventListener('offline',applyRealSignal);
  const conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
  if(conn && conn.addEventListener) conn.addEventListener('change',applyRealSignal);
  if(navigator.getBattery){
    navigator.getBattery().then(b=>{
      batteryObj=b; applyRealBattery();
      ['levelchange','chargingchange'].forEach(ev=>b.addEventListener(ev,()=>{applyRealBattery();if($('devInfo'))renderDeviceInfo();}));
    }).catch(()=>{});
  }
}
function deviceLines(){
  const b=batteryObj, conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
  const bat=b ? (Math.round(b.level*100)+'%'+(b.charging?'（充电中 ⚡）':'')) : '读不到（iOS Safari / Firefox 常见），状态栏是示意值';
  const net=(navigator.onLine?'在线':'离线')+(conn&&conn.effectiveType?(' · '+conn.effectiveType.toUpperCase()):' · 网络类型读不到');
  return ['屏幕：'+screen.width+'×'+screen.height+' · 像素比 '+(window.devicePixelRatio||1),
    '语言：'+(navigator.language||'未知')+' · 时区：'+Intl.DateTimeFormat().resolvedOptions().timeZone,
    '逻辑核心：'+(navigator.hardwareConcurrency||'读不到')+' · 粗略内存档：'+(navigator.deviceMemory?navigator.deviceMemory+' GB':'读不到'),
    '电量：'+bat, '网络：'+net];
}
function renderDeviceInfo(){
  const el=$('devInfo'); if(!el) return;
  el.innerHTML=deviceLines().map(x=>'· '+esc(x)).join('<br>');
  applyRealBattery(); applyRealSignal();
  if($('ucPriceIn') && document.activeElement!==$('ucPriceIn')){
    const c=state.usageCfg||{};
    $('ucPriceIn').value=c.in||''; $('ucPriceOut').value=c.out||'';
    $('ucPriceAsr').value=c.asr||''; $('ucBudget').value=c.budget||'';
  }
}
function shareDeviceInfo(){
  const txt='[分享 关于本机] '+deviceLines().join('；');
  openChatDirect();
  $('chatInput').value=txt; syncChatFoot();
  $('chatInput').focus();
  setSaveStatus('已把本机状态填进输入框，点发送他才按人设接一句（不多发请求）');
}
/* ---------- 6c. 最后活跃时间 / 锁屏通知 / 离开多久 ---------- */
let _lastTouch=0;
function touchActive(force){
  const t=Date.now();
  if(!force && t-_lastTouch<5000) return;
  _lastTouch=t; state.lastActive=t; save(LS.lastactive,t);
}
function awayInfo(){
  const t=+state.lastActive||0, ms=Date.now()-t;
  if(!t || ms<2*60000 || ms>30*86400000) return null;
  const mins=Math.round(ms/60000), h=Math.floor(mins/60), m=mins%60;
  return {mins, text: h?('离开了约 '+h+' 小时'+(m?' ' + m +' 分':'')):('离开了约 '+mins+' 分钟')};
}
/* 开门那一刻算一次并留在本次会话，之后 touchActive 更新活跃时间也不会把它冲掉 */
let sessionAway=null;
function awayHint(){
  const a=sessionAway;
  return a ? ('她刚刚'+a.text+'，现在回来了；可以很自然地带一点「回来啦」的语气，别生硬报时长、别提"系统记录"') : '';
}
const AWAY_LOCAL = {
  shy:['…你回来了。','刚还在想你是不是忙去了。'], cool:['回来了。','嗯，你在了。'],
  sun:['你回来啦！我等了好一会儿～','终于来啦！'],
  tsun:['…回来啦。','哼，走那么久，我可没走。'],
  gentle:['回来了就好，慢慢来。','一直在，先坐会儿。'],
  playful:['哟，舍得回来啦？','走了那么久，欠我一句～']
};
/* 锁屏卡：本地按说话风格生成一句，0 请求；开门后的主动消息会回写最新一句 */
function makeNotice(){
  const r=curRole(), a=sessionAway;
  const pool=(AWAY_LOCAL[(r&&r.voice)]||AWAY_LOCAL.shy);
  let line = a ? pick(pool) : pick(IDLE_BY_TIME[timeOfDay()]||DAY_LINES.idle);
  const v=voiceOf(r), ticks=r.catchphrase?[r.catchphrase]:(v.tails||[]);
  if(ticks.length && Math.random()<0.35) line+=' '+pick(ticks);
  const n={rid:(r&&r.id)||state.cur, name:(r&&r.name)||'他', text:line, t:Date.now(), away:a?a.text:''};
  state.notice=n; save(LS.notice,n);
  return n;
}
function noticeRid(){
  const n=state.notice; if(!n) return undefined;
  if(n.rid && (state.roles||[]).some(r=>r.id===n.rid)) return n.rid;
  const byName=(state.roles||[]).find(r=>r.name===n.name);
  return byName?byName.id:undefined;
}
function openNoticeChat(){
  if(state.opts.lockNotice!==false && state.notice && state.notice.kind==='missedcall'){
    noticeCallBack(); return;
  }
  if(state.opts.lockNotice!==false && state.notice){
    unlock(); setTimeout(()=>{ openChatDirect(noticeRid()); },260);
  }else{
    unlock(); setTimeout(()=>openApp('calendar'),260);
  }
}
/* ---------- 6d. 分享卡片 ---------- */
function shareDomain(u){
  try{ return new URL(u).hostname.replace(/^www\./,''); }catch(e){ return '链接'; }
}
function shareBubbleHTML(m){
  const u=String(m.url||''), src=esc(m.src||'网页'), note=esc(m.note||'');
  return `<div class="bubble share" onclick="openShare(${esc(JSON.stringify(u))})">
    <div class="share-top"><span>🔗 ${src}</span><span>↗</span></div>
    <div class="share-t">${note||'分享给你一个链接'}</div>
    <div class="share-url">${esc(shareDomain(u)||'')}</div></div>`;
}
function openShare(u){
  if(!u){ alert('这条分享没有链接'); return; }
  if(!/^https?:\/\//i.test(u)){ alert('这条链接不是 http/https 网址，出于安全没有打开'); return; }
  window.open(u,'_blank','noopener,noreferrer');
}
function sendShare(){
  const u=($('shareUrl').value||'').trim();
  if(!u){ alert('先贴一个链接'); return; }
  if(!/^https?:\/\//i.test(u)){ alert('请贴完整的 http/https 网址（其他协议出于安全不收）'); return; }
  const msg={who:'me', type:'share', url:u.slice(0,500), src:$('shareSrc').value,
             note:($('shareNote').value||'').trim().slice(0,120), t:Date.now()};
  chatsFor(state.cur).push(msg); saveChats(); renderChat(); closeChatPanel();
  $('shareUrl').value=''; $('shareNote').value='';
  queueTextReply('[分享 '+msg.src+'：'+shareDomain(u)+'] '+(msg.note||''), msg);
}
function initStatusLayer(){
  sessionAway=awayInfo();                 // 开门这一刻算「离开了多久」，之后活跃了也不冲掉
  touchActive();
  if(state.opts.lockNotice!==false && (!state.notice || (Date.now()-(state.notice.t||0))>30*60000)) makeNotice();
  initRealStatus();
  ['pointerdown','keydown','touchstart'].forEach(ev=>
    document.addEventListener(ev,()=>touchActive(),{passive:true}));
  // 关页面/切后台时补记一次，下次打开才能算准
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) touchActive(true); });
}
/* ---------- 6e. 本机文件清单 ---------- */
function fmtSize(n){
  n=+n||0;
  return n>=1048576 ? (n/1048576).toFixed(1)+' MB' : (n>=1024 ? (n/1024).toFixed(0)+' KB' : n+' B');
}
function imgRecLabel(k){
  if(k==='wallpaper') return '手机壁纸';
  if(k==='chatbg') return '全局聊天背景';
  if(/^avatar_/.test(k)) return '角色头像';
  if(/^portrait_/.test(k)) return '角色立绘';
  if(/^rolebg_/.test(k)) return '角色专属背景';
  if(/^photo_|^momentimg_|^chatimg_|^memimg_|^giftimg_|^iconimg_|^groupbg_/.test(k)) return '照片 / 配图';
  if(/^voice_/.test(k)) return '语音';
  return '本机图片';
}
let fileFilter='all', fileOpen={}, fileExpandAll={};
function setFileFilter(f){ fileFilter=f; renderLocalFiles(); }
function toggleFileGroup(g){ fileOpen[g]=!fileOpen[g]; renderLocalFiles(); }
function expandFileGroupAll(g){ fileExpandAll[g]=true; renderLocalFiles(); }
async function renderLocalFiles(){
  const box=$('fileGroups'); if(!box) return;
  box.innerHTML='<div class="hint">读取本机文件中…</div>';
  let imgs=[],stks=[],songs=[],novels=[];
  try{ [imgs,stks,songs,novels]=await Promise.all([
    imgAll().catch(()=>[]), stkAll().catch(()=>[]), idbAll().catch(()=>[]), novelAll().catch(()=>[])
  ]); }catch(e){}
  const groups=[
    {id:'img', name:'🖼 图片 / 背景 / 照片 / 语音', list:(imgs||[]).map(r=>({k:r.key, label:(state.onceOnly[r.key]?'[仅本次] ':'')+imgRecLabel(r.key), size:(r.blob&&r.blob.size)||0}))},
    {id:'stk', name:'😊 自定义表情包', list:(stks||[]).map(r=>({k:r.key, label:'表情', size:(r.blob&&r.blob.size)||0}))},
    {id:'song',name:'🎵 我的音乐', list:(songs||[]).map(r=>({k:r.id, label:r.title||r.name||'歌曲', size:(r.blob&&r.blob.size)||0}))},
    {id:'novel',name:'📖 小说正文', list:(novels||[]).map(r=>({k:r.id, label:r.name||'小说', size:String(r.text||'').length}))}
  ];
  let total=0; groups.forEach(g=>g.list.forEach(x=>total+=x.size));
  $('fileTotal').textContent='共 '+groups.reduce((a,g)=>a+g.list.length,0)+' 项 · 约 '+fmtSize(total);
  const chips=[{id:'all',name:'全部'}].concat(groups.map(g=>({id:g.id,name:g.name.split(' ')[0]})));
  const shown=groups.filter(g=>fileFilter==='all'||g.id===fileFilter);
  box.innerHTML='<div class="file-chips">'+chips.map(c=>
    `<button class="file-chip ${fileFilter===c.id?'on':''}" onclick="setFileFilter('${c.id}')">${c.name}</button>`).join('')+'</div>'
    + shown.map(g=>{
      const open=!!fileOpen[g.id], all=!!fileExpandAll[g.id];
      const list=open?(all?g.list:g.list.slice(0,8)):[];
      return `<div class="file-group">
        <div class="file-head" onclick="toggleFileGroup('${g.id}')"><span>${open?'▾':'▸'} ${g.name} <span class="hint">${g.list.length} 项 · ${fmtSize(g.list.reduce((a,x)=>a+x.size,0))}</span></span>
          ${g.list.length?`<button class="btn ghost mini" onclick="event.stopPropagation();clearFileGroup('${g.id}')">清空</button>`:''}</div>
        ${open?`<div class="file-list">${list.length?list.map(x=>`<div class="file-item"><span class="fi-n">${esc(String(x.label).slice(0,26))} <span style="opacity:.7">${esc(String(x.k).slice(0,22))}</span></span><span>${fmtSize(x.size)}</span><button onclick="delFile('${g.id}','${esc(String(x.k))}')">✕</button></div>`).join(''):'<div class="hint" style="margin:2px 0">（空）</div>'}
        </div>
          ${!all&&g.list.length>8?`<button class="file-more" onclick="expandFileGroupAll('${g.id}')">展开全部（共 ${g.list.length} 项）</button>`:''}`:''}
      </div>`;
    }).join('');
}
async function delFile(gid,k){
  if(!confirm('从本机删掉这一项？正在被引用的地方会显示不出图。')) return;
  try{
    if(gid==='img'){ await imgDel(k); const u=state.images[k]; delete state.images[k];
      if(u&&u.startsWith('blob:')) setTimeout(()=>{try{URL.revokeObjectURL(u);}catch(e){}},0); }
    if(gid==='stk'){ await stkDel(k); const u=state.stickerImgs[k]; delete state.stickerImgs[k];
      if(u&&u.startsWith('blob:')) setTimeout(()=>{try{URL.revokeObjectURL(u);}catch(e){}},0); }
    if(gid==='song'){ await idbDel(k); }
    if(gid==='novel'){ await novelTx('readwrite',st=>st.delete(k)); }
  }catch(e){}
  renderLocalFiles();
  if(gid==='img'){ renderPanelPhotos(); renderPhotos(); }
  if(gid==='stk') renderStickerGrid();
  if(gid==='img'||gid==='stk') refreshImagesUI && refreshImagesUI();
}
async function clearFileGroup(gid){
  if(!confirm('清空这一组的全部本机文件？')) return;
  try{
    if(gid==='img'){ await imgTx('readwrite',st=>st.clear()); const us=[];
      Object.keys(state.images).forEach(k=>{const u=state.images[k];if(u&&u.startsWith('blob:'))us.push(u);delete state.images[k];});
      setTimeout(()=>us.forEach(u=>{try{URL.revokeObjectURL(u);}catch(e){}}),0); }
    if(gid==='stk'){ await stkTx('readwrite',st=>st.clear()); const us=[];
      Object.keys(state.stickerImgs).forEach(k=>{const u=state.stickerImgs[k];if(u&&u.startsWith('blob:'))us.push(u);delete state.stickerImgs[k];});
      setTimeout(()=>us.forEach(u=>{try{URL.revokeObjectURL(u);}catch(e){}}),0); }
    if(gid==='song') await idbClear();
    if(gid==='novel'){ await novelTx('readwrite',st=>st.clear()); state.novels=[];save(LS.novels,[]);state.curNovel='';save(LS.curnovel,''); }
  }catch(e){}
  renderLocalFiles();
  if(gid==='img'){ renderPanelPhotos(); renderPhotos(); }
  if(gid==='stk') renderStickerGrid();
  if(gid==='img'||gid==='stk') refreshImagesUI && refreshImagesUI();
}

/* ============================================================
   13e. ★ 批次7：假来电 / 通话页 / 通讯录拨号 / 他的日记
   不拨真号、不后台常驻；开场剧本 1 次请求，之后她每说一句 1 次（按住说话另 1 次转写）；一次通话句数额度可调（默认 6，可不限），本地模拟不计入
   ============================================================ */
function fmtDur(s){
  s=Math.max(0,Math.floor(+s||0));
  const m=Math.floor(s/60);
  return m ? (m+'分'+(s%60?two(s%60)+'秒':'')) : (s+'秒');
}
function fmtClock(s){ s=Math.max(0,Math.floor(+s||0)); return two(Math.floor(s/60))+':'+two(s%60); }
function ringOnce(){
  try{
    const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
    const ac=new AC();
    [0,.42].forEach(t=>{
      const o=ac.createOscillator(), g=ac.createGain();
      o.type='sine'; o.frequency.value=660; g.gain.setValueAtTime(.0001,ac.currentTime+t);
      g.gain.exponentialRampToValueAtTime(.12,ac.currentTime+t+.03);
      g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+t+.3);
      o.connect(g); g.connect(ac.destination); o.start(ac.currentTime+t); o.stop(ac.currentTime+t+.32);
    });
    setTimeout(()=>{ try{ ac.close(); }catch(e){} },1100);
  }catch(e){}
}
function startCall(rid, video, inSrc){
  const r=state.roles.find(x=>x.id===rid); if(!r) return;
  if(callNow) hangupCall();
  state.cur=rid; save(LS.cur,rid); ensureGreeting(rid);
  callNow={rid, video:!!video, phase:'incoming', inSrc:inSrc||'', lines:[], source:'', timers:[], tick:null, start:0, stream:null, camUrl:'',
    voiceQueue:[], speaking:false, voiceToken:0, openLines:[], openDone:false};
  $('callIncoming').style.display='flex'; $('callActive').style.display='none';
  $('callFace').innerHTML=avatarHTML(r,132);
  $('callName').textContent=r.name||'他';
  $('callState').innerHTML='<span class="call-ring"></span>'+(video?'视频通话邀请':'语音来电');
  $('callSrc').textContent='纯前端模拟 · 不拨真号 · 接通后可说话';
  $('callView').classList.add('on');
  $('callLogView').classList.remove('on');
  renderCallFirst();
  ringOnce();
}
function noticeCallBack(){
  const n=state.notice||{};
  unlock();
  setTimeout(()=>startCall(noticeRid()||state.cur, n.kind==='missedcall' ? !!n.video : false, 'callback'),520);
}  // 等锁屏上滑动画走完，来电页才不被半透明锁屏盖住
/* ★ v46 视频通话：立绘铺满整屏，像真的视频画面；关掉立刻回到原来的小头像布局。
   自定义立绘用本机 blob URL，SVG 立绘转 data URL，全程不联网、不动存档。 */
function callPortraitBg(r){
  const u=imgUrl('portrait',r);
  if(u) return u;
  try{ return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(portraitSVG(r,600)); }catch(e){ return ''; }
}
function callVideoFull(on){
  const v=$('callView'); if(!v) return;
  let layer=$('callFullArt');
  if(!layer){
    layer=document.createElement('div'); layer.id='callFullArt'; layer.className='call-fullart';
    v.insertBefore(layer,v.firstChild);
  }
  const show=!!on && !!callNow && !!callNow.video;
  if(show){
    const r=state.roles.find(x=>x.id===callNow.rid)||state.roles[0];
    layer.style.backgroundImage='url("'+callPortraitBg(r)+'")';
    layer.style.display='block'; v.classList.add('videofull');
  }else{
    layer.style.display='none'; v.classList.remove('videofull');
  }
  $('callFullBtn') && ($('callFullBtn').textContent=show?'🖼 还原通话界面':'🖼 全屏立绘');
}
function callToggleFull(){
  if(!callNow) return;
  const on=!($('callView').classList.contains('videofull'));
  callNow.full=on; callVideoFull(on);
  $('callSrc').textContent=on?'立绘铺满全屏 · 字幕与通话控件都在，点「还原」可回原样':'已还原原来的通话界面';
}
/* ★ v56：状态行一眼看清「有没有声音、花不花钱」，不再让人猜他会不会开口 */
function updateCallMode(){
  const el=$('callMode'); if(!el||!callNow) return;
  const m=callVoiceMode();
  const kind=callNow.video?'视频通话':'语音通话';
  el.textContent = m==='off'
    ? kind+' · 未接入语音（只落字幕）'
    : kind+' · '+(m==='tts'?'他的声音（按字符计费）':'浏览器本机朗读（0 请求）');
}
function renderCallActive(){
  if(!callNow) return;
  const r=state.roles.find(x=>x.id===callNow.rid)||state.roles[0];
  $('callIncoming').style.display='none'; $('callActive').style.display='flex';
  $('callActive').classList.add('callphone');
  $('callBig').innerHTML=portraitHTML(r,220);
  $('callName2').textContent=r.name||'他';
  $('callTimer').textContent='00:00';
  $('callLines').innerHTML=''; $('callSub').style.display='none';
  $('callInput').style.display='none'; $('callInput').value='';
  $('callSendBtn').style.display='none'; $('callTalkBtn').style.display='';
  $('callTalkBtn').classList.remove('rec'); $('callTalkBtn').textContent='🎤 按住说话';
  $('callTypeBtn').textContent='⌨️';
  ['callMute','callSpeaker','callSubBtn','callKeyBtn'].forEach(id=>$(id)&&$(id).classList.remove('on'));
  $('callView').classList.remove('call-sub-off');
  updateCallMode();
  $('callCamTools').style.display=callNow.video?'flex':'none';
  callVideoFull(callNow.full!==undefined ? callNow.full : (state.opts.callFullDefault!==false));
  $('callCamBox').style.display='none';
  callNow.dialog=[]; callNow.myTurns=0; callNow.busy=false;
  $('callCost').textContent='你说一句 ≈ 1 次请求（按住说话再多一次转写）· '+callTurnLimitText(callMaxTurns());
  $('callSrc').textContent='正在生成通话台词…';
}
function toggleCallUi(k){
  if(k==='sub'){
    const v=$('callView'); if(!v) return;
    const off=v.classList.toggle('call-sub-off');
    $('callSubBtn')&&$('callSubBtn').classList.toggle('on',!off);
    $('callSrc').textContent=off?'字幕已关，他照旧一句句说':'字幕已开';
    return;
  }
  const el=$(k==='mute'?'callMute':'callSpeaker'); if(!el) return;
  el.classList.toggle('on');
}
/* ★ v56 重答：把他最后那句换个说法再说一遍，纯本机 0 请求，不偷偷发 API */
function callRepeatLast(){
  if(!callNow||callNow.phase!=='active'||callNow.busy) return;
  const r=state.roles.find(x=>x.id===callNow.rid)||state.roles[0];
  const last=[...(callNow.dialog||[])].reverse().find(d=>d.who==='role');
  const pool=CALL_REPLY_LOCAL[(r&&r.voice)]||CALL_REPLY_LOCAL.shy;
  let line=pick(pool);
  if(last && last.text) for(let i=0;i<6&&line===last.text;i++) line=pick(pool);
  stopCallVoice();
  callPushLine('role',line,r.name||'他');
  $('callSrc').textContent='重答 · 本机换一句再说（0 请求）';
  $('callCost').textContent='重答是本机模拟 · 0 请求';
}
const CALL_LOCAL = {
  shy:['（轻轻吸了口气）…喂，听得到吗。','嗯，我在。','今天…有没有好好吃饭。','不急，你慢慢说，我听着。',
       '刚把手机攥在手心好一会儿，才敢拨。','你那边有风声吗，还是我这边太静了。','刚才想说点什么，一接通又忘了。','别笑我，我就是想听一会儿。',
       '手心有点热，你别急着挂。','等你先说一句，我就踏实了。'],
  cool:['喂。','嗯，在。','别站风口。','说完了？我在听。',
        '刚散会，第一件事是拨给你。','耳机戴好了，你说。','声音哑了点，水喝了吗。','不用报备，我只是想听你在。',
        '这边灯还亮着，陪你一会儿。','隔着这么远，也别熬太晚。'],
  sun:['喂喂！听到啦～','今天有没有什么好玩的！','（凑近了点）你那边好安静呀～','我这边一直有空，随时都能讲。',
       '刚看到一朵特别傻的云，想讲给你听。','你今天的声音听起来亮亮的！','猜我刚刚在干什么，猜对有奖～','电话一响我就笑了，怎么办。',
       '把今天攒的小事都留着讲给你。','说好了，谁都不许先挂。'],
  tsun:['…喂，才不是特意打的。','哼，接得倒挺快。','别误会，就是顺手。','再陪我一会儿，好不好。',
        '手机刚好在手边而已，别多想。','刚翻到你上次发的那条，顺手拨的。','声音听着还行，我才放心一点。','不许说我在等你，我只是没别的事。',
        '……你先说，我不打断。','挂之前，再讲一句。'],
  gentle:['喂，慢慢来，不用急。','嗯，我在这儿。','今天累不累，先坐下来。','想说什么都可以，我不赶时间。',
          '刚把这边收拾好，专门留了安静给你。','不用特意找话题，沉默也很好。','听你呼吸一下，我就知道今天好不好。','先不急着讲正事，缓一缓。',
          '你那边要是冷，就把手拢起来。','我一直都在，慢慢说。'],
  playful:['喂～猜猜我是谁？','（笑了一声）声音听起来不太精神哦。','说吧，今天又有什么要我猜的？','别急着挂，话还没说完呢～',
           '先给你三秒，猜我为什么现在打来。','刚学了一句特别土的情话，要不要听？','你声音一顿，我就知道藏了事儿。','这次我先不讲，让你先问。',
           '数到十你要是还不说，我就赖着不挂。','别装忙，我听见你笑了。']
};
/* 视频专属：能看见她，才说的句子；语音通话不混进来 */
const CALL_VIDEO_LOCAL = {
  shy:['…你今天这样，我有点不敢看。','镜头别躲，我就看一会儿。','（小声）比我想的还好看。','你一出现，我话就少了。'],
  cool:['别挡镜头。','看到了，气色还行。','往后靠一点，光更好。','就这样，别动，我看两眼。'],
  sun:['哇，看见你啦！','你背后那个是什么，给我看看～','笑一下嘛，镜头都开了！','我截不了图，就多记一会儿。'],
  tsun:['…谁让你开摄像头的。','哼，不是特意要看。','头发乱了，别说我提醒过。','再看一眼就挂，才不是舍不得。'],
  gentle:['慢慢来，不用摆姿势。','看着你，我就安心了。','光有点暗，我这边陪你亮着。','就这样待着，不说话也行。'],
  playful:['抓到你啦！','镜头往左一点，我要看全。','刚才那个表情我记下了哦～','别躲，这次可藏不住。']
};
const CALL_MOOD = ['刚忙完，声音还有点懒','外头起风了，屋里很静','手边有杯还热的东西','刚翻到我们之前聊的那几句',
  '今天没什么大事，就是想听你说两句','灯调暗了一点，正好讲悄悄话','刚走了一段路，气息还没匀','把别的都放下了，这会儿只归你'];
/* 本机记「最近用过的开场句」，按角色分档；每次避开最近两次，绝不原样重复 */
function callRecentOpen(){ return load(LS.callopen, {}); }
function callSaveOpen(rid, lines){
  const m=callRecentOpen(), prev=m[rid]||[];
  m[rid]=lines.concat(prev).filter((x,i,a)=>a.indexOf(x)===i).slice(0,12);
  save(LS.callopen,m);
}
function callAvoidOpen(rid){ return (callRecentOpen()[rid]||[]).slice(0,6); }
function localCallLines(role, video){
  const v=(role&&role.voice)||'shy';
  const pool=(CALL_LOCAL[v]||CALL_LOCAL.shy).concat(video?(CALL_VIDEO_LOCAL[v]||CALL_VIDEO_LOCAL.shy):[]);
  const avoid=callAvoidOpen(role&&role.id);
  let cand=pool.filter(x=>!avoid.includes(x));
  if(cand.length<4) cand=pool.slice();
  const out=[];
  while(out.length<4 && cand.length){
    const i=Math.floor(Math.random()*cand.length);
    out.push(cand.splice(i,1)[0]);
  }
  return out;
}
async function callScript(role, video){
  const mood=Math.random()<0.8?CALL_MOOD[Math.floor(Math.random()*CALL_MOOD.length)]:'';
  const recent=callAvoidOpen(role&&role.id).slice(0,4);
  const vary='\n【这次的具体情境】'+(video?'你们开着视频，能看见彼此。':'只是语音，看不见画面。')+
    (mood?('接通时你的状态：'+mood+'。'):'')+
    (recent.length?('\n【最近几次开场说过的话，这次一句都不要重复或近似】'+recent.join(' / ')):'')+
    '\n【随机变化】本次编号 '+Math.random().toString(36).slice(2,8)+'，换一个切入角度、换一种开口方式，别套用固定模板。';
  if(state.api.key && state.opts.callApi!==false){
    const extra='你正在和「'+(role&&role.name||'她')+'」'+(video?'视频':'语音')+'通话，这是这次刚接通的开场。请完全用这个角色的人设、说话风格、口癖和你们的关系，写一小段你会依次说的话：输出 3~4 行，每行一句，用换行分隔，不要编号、不要旁白、不要解释任务、不要出现动作标记、不要提 AI。'+
      (video?'视频里你能看见她，可以自然提到画面里的小细节，别写成图库说明。':'看不见画面，只靠声音和你们的近况开口，别描述她的样子。')+vary;
    const hint='（写这次'+(video?'视频':'语音')+'通话接通时你会说的 3~4 句话，一行一句，换行分隔）';
    const out=await apiText(extra,hint,role,null,'call');
    if(out){
      const lines=String(out).replace(/\[\[[\s\S]*?\]\]/g,'').split(/\n+/)
        .map(x=>x.replace(/^\s*[-•*\d.、)]+\s*/,'').trim()).filter(Boolean).slice(0,5);
      if(lines.length){ const ls=lines.map(x=>x.slice(0,80)); callSaveOpen(role&&role.id,ls); return {lines:ls, source:'AI 剧本'}; }
    }
  }
  const ls=localCallLines(role, video);
  callSaveOpen(role&&role.id, ls);
  return {lines:ls, source:'本地模拟'};
}
async function answerCall(){
  if(!callNow || callNow.phase!=='incoming') return;
  callNow.phase='active'; callNow.start=Date.now();
  renderCallActive(); renderCallFirst();
  callNow.tick=setInterval(()=>{
    if(callNow && callNow.phase==='active') $('callTimer').textContent=fmtClock((Date.now()-callNow.start)/1000);
  },1000);
  // ★ v47：选「我先开口」就不生成开场白，接了 API 时省掉这 1 次请求
  if(callFirst()==='me'){
    $('callSrc').textContent='等你先说 · 这次不生成开场白（0 请求）';
    $('callCost').textContent='按 🎤 按住说话 / 🎙 说一句 / ⌨️ 打字，说第一句他就接 · '+callTurnLimitText(callMaxTurns());
    return;
  }
  answerOpening();
}
async function answerOpening(){
  if(!callNow || callNow.phase!=='active' || callNow.openingStarted || callNow.dialog.length) return;
  callNow.openingStarted=true;
  const r=state.roles.find(x=>x.id===callNow.rid)||state.roles[0];
  const s=await callScript(r,callNow.video);
  if(!callNow || callNow.phase!=='active') return;   // 等剧本时挂断了，就别再落字幕
  callNow.lines=s.lines; callNow.source=s.source;
  callNow.openLines=s.lines.slice(); callNow.openDone=false;
  $('callSrc').textContent=s.source==='AI 剧本'?'AI 剧本 · 一次请求':'本地模拟 · 本地话术';
  // ★ v51：不再按固定 2.6 秒硬落——落一句、念完、再落下一句
  const id=setTimeout(()=>{ if(callNow && callNow.phase==='active') callOpenPump(); },850);
  callNow.timers.push(id);
}
function callOpenPump(){
  if(!callNow || callNow.phase!=='active' || callNow.openDone) return;
  const n=callNow.openLines.length;
  if(!n){ callNow.openDone=true; return; }
  const line=callNow.openLines.shift();
  if(n<=1) callNow.openDone=true;
  const r=state.roles.find(x=>x.id===callNow.rid)||state.roles[0];
  callPushLine('role',line,r.name||'他');
}
/* ============================================================
   ★ v48 他主动打来：随机来电 / 语境来电 / 手动「想听他打」/ 未接来电
   纯前端没有后台常驻，所以「找你在线」= 亮屏 + 页面可见 + 最近有操作 + 不在安静时段。
   判定、响铃、轻卡、未接卡全部 0 请求；接通后才按原有通话链计费。
   ============================================================ */
let lastInteract = Date.now();
['pointerdown','touchstart','keydown'].forEach(ev=>{
  document.addEventListener(ev,()=>{ lastInteract=Date.now(); },{passive:true});
});
function callOnline(){
  try{
    return typeof unlocked!=='undefined' && unlocked
      && document.visibilityState==='visible'
      && !inQuietHours()
      && (Date.now()-lastInteract)<120000
      && !callNow && (state.roles||[]).length>0;
  }catch(e){ return false; }
}
function callInLog(){
  const d=dateKey(new Date());
  let l=load(LS.callinlog,null);
  if(!l || l.d!==d){ l={d:d,rand:0,ctx:0,lastRand:0,lastCtx:0}; save(LS.callinlog,l); }
  return l;
}
function saveCallInLog(l){ save(LS.callinlog,l); }
/* 本机触发词：不是模型读气氛，是扫你刚发的 / 他刚回的那句话，0 请求、不进提示词 */
const CALL_CTX_WORDS = ['打电话','打给我','打个电话','语音通话','听你声音','想听你说','想听你的声音',
  '现在方便吗','方便接吗','接电话','通个电话','聊语音','视频通话','看看你','想见你','开视频'];
const CALL_CTX_VIDEO = ['视频通话','看看你','想见你','开视频','视频'];
const CALL_CTX_NO = ['别打','不方便','算了','先不打','在开会','不打了','不用打','别打电话','挂了','没空'];
const CALL_CTX_ROLE = ['我打给你','打给你好吗','要听听我声音吗','我给你打','想听听你的声音','我拨过去'];
function callInWho(){
  if(state.opts.callInWho==='random' && (state.roles||[]).length>1)
    return pick(state.roles).id;
  return state.cur;
}
/* 真正弹来电页（响铃）；src 只用来区分未接卡要不要写 */
function fireCall(rid, video, src){
  if(!callOnline()) return false;
  startCall(rid, !!video, src);
  $('callSrc').textContent = src==='rand' ? '他想你了，主动打来 · 0 请求'
    : src==='ctx' ? '刚聊到这儿，他顺势打来 · 0 请求'
    : '想听他打 · 0 请求';
  return true;
}
/* 随机来电：解锁后 8~20 秒、或进聊天/电话后一小会儿才判；安静时段与后台一律不打 */
function tryRandomCall(){
  if(state.opts.callIn===false || state.opts.callInCtx===false && state.opts.callInRand===0) return;
  const max=+(state.opts.callInRand||0); if(!max) return;
  const l=callInLog();
  if(l.rand>=max) return;
  if(l.lastRand && Date.now()-l.lastRand < 3*3600000) return;   // 两次至少隔 3 小时
  // 和主动消息共用「今天联系过没」：刚发过私聊就不再打，不会又发又打
  const pl=state.proLog;
  if(pl && pl.date===l.d && (pl.done||[]).length) return;
  if(!callOnline()) return;
  l.rand++; l.lastRand=Date.now(); saveCallInLog(l);
  fireCall(callInWho(), false, 'rand');   // ★ 随机来电默认语音：像他随手拨的一个，不糊你一脸全屏
}
/* 语境来电：扫一条消息，命中明显通话意图就顺势打来 */
function ctxCallScan(text, who){
  if(state.opts.callIn===false || state.opts.callInCtx===false) return;
  const t=String(text||'').slice(0,160); if(!t) return;
  const bank = who==='role' ? CALL_CTX_ROLE : CALL_CTX_WORDS;
  if(!bank.some(w=>t.indexOf(w)>=0)) return;
  if(CALL_CTX_NO.some(w=>t.indexOf(w)>=0)) return;
  if(!callOnline()) return;
  if(activeApp()!=='chat' || callNow) return;
  const l=callInLog(), n=+(state.opts.callInCtxN||2);
  if(l.ctx>=n) return;
  // 轻卡靠「最近几条里有没有未处理的卡」防堆积；直接响铃才用 30 秒冷却，免得连着响
  if(state.opts.callInMode==='ring' && Date.now()-l.lastCtx<30*60000) return;
  const video = state.opts.callInCtxVideo!=='voice' && CALL_CTX_VIDEO.some(w=>t.indexOf(w)>=0);
  const rid=state.cur;
  if(state.opts.callInMode==='ring'){
    l.ctx++; l.lastCtx=Date.now(); saveCallInLog(l);
    fireCall(rid,video,'ctx'); return;
  }
  // 默认轻卡：先在你俩聊天里递一张「他想打给你」，不打断合批与连发
  const arr=chatsFor(rid);
  if(arr.slice(-6).some(m=>m.type==='callask' && !m.done)) return;   // 不连着塞
  arr.push({who:'role', type:'callask', callRid:rid, callVideo:!!video, t:Date.now()});
  saveChats(); renderChat();
  l.ctx++; l.lastCtx=Date.now(); saveCallInLog(l);
}
function callAskAnswer(i){
  const m=chatsFor(state.cur)[i];
  if(!m || m.type!=='callask') return;
  m.done=true; saveChats(); renderChat();
  if(callOnline()){ startCall(m.callRid||state.cur, !!m.callVideo, 'ctx');
    $('callSrc').textContent='刚聊到这儿，他顺势打来 · 0 请求'; }
}
function callAskDismiss(i){
  const m=chatsFor(state.cur)[i];
  if(!m || m.type!=='callask') return;
  m.done=true; m.later=true; saveChats(); renderChat();
  // 「稍后」什么都不做：不追问、不补打、不阴阳怪气
}
function manualCall(video){
  if(state.opts.callInManual===false) return;
  if(!callOnline()) return;
  fireCall(state.cur, !!video, 'manual');
}
function missedCallNotice(rid, video){
  const r=state.roles.find(x=>x.id===rid)||state.roles[0]; if(!r) return;
  state.notice={rid:rid, name:r.name||'他', text:(video?'📹 未接视频来电':'📞 未接来电')+' · 点一下回拨给他',
    t:Date.now(), kind:'missedcall', video:!!video, away:''};
  save(LS.notice,state.notice); renderLock();
}

/* ---------- ★ v47 接通后谁先开口 ----------
   设置里那档是默认值；通话界面右上角那条只改「本次」，同时记住为下次默认。
   「我先开口」不生成开场白，接了 API 时连写剧本那 1 次请求都省掉。 */
function callFirst(){
  return (callNow && callNow.first) || state.opts.callFirst || 'role';
}
function setCallFirst(v){
  v = v==='me' ? 'me' : 'role';
  state.opts.callFirst = v; save(LS.opts,state.opts);
  if(callNow) callNow.first = v;
  const sel=$('setCallFirst'); if(sel) sel.value=v;
  renderCallFirst();
  if(callNow && callNow.phase==='active' && !callNow.dialog.length){
    $('callSrc').textContent = v==='me' ? '等你先说 · 这次不生成开场白（0 请求）' : '正在生成通话台词…';
    if(v==='role') answerOpening();   // 接通后临时从「我先」切回「他先」，补一次开场白
  }
}
function renderCallFirst(){
  const v=callFirst();
  document.querySelectorAll('.call-first .cf-btn').forEach(b=>{
    b.classList.toggle('on', b.getAttribute('data-first')===v);
  });
}
/* ---------- 通话里的来回对话 ---------- */
/* ★ 一次通话里「我说一句」的上限可调：0 = 不限。只数接了 API 的真接话，本地模拟不计入 */
const CALL_TURN_CHOICES = [
  {n:6,  d:'6 句（默认，够一次短通话）'},
  {n:12, d:'12 句'},
  {n:20, d:'20 句'},
  {n:0,  d:'不限（想聊多久聊多久）'}
];
function callMaxTurns(){
  const sel=$('callTurnSel');
  const raw = (sel && sel.value!=='') ? parseInt(sel.value,10) : parseInt(state.opts&&state.opts.callMaxTurns,10);
  return [0,6,12,20].includes(raw) ? raw : 6;
}
function callTurnLimitText(n){
  return n===0 ? '不限句数' : ('这次最多 '+n+' 句');
}
function renderCallTurnHint(){
  const el=$('callTurnHint'); if(!el) return;
  const n=callMaxTurns();
  el.textContent = n===0
    ? '不限句数：想聊多久聊多久，仍然是你说一句才一次请求，不后台偷跑；本地模拟依旧 0 请求。'
    : ('当前一次最多 '+n+' 句，说满挂断重打即清零（默认 6 句只是怕一次通话挂太久）。本地模拟不花请求，也不计入这个额度。');
}
const CALL_REPLY_LOCAL = {
  shy:['…嗯，我在听。','（轻轻点头）好。','真的吗…你说。','别急，慢慢讲。'],
  cool:['嗯。','知道了。','继续。','我在。'],
  sun:['真的吗！','哇，然后呢～','我听着呢！','好呀好呀～'],
  tsun:['哼，我听着呢。','才没有在意。','…说下去。','就你话多。'],
  gentle:['嗯，慢慢来。','我记下了。','别急，我在。','说得对。'],
  playful:['哦？然后呢～','这句我记下了。','猜你还有下半句。','说得认真起来了？']
};
/* 他每说一句自动念出来。默认「浏览器本机朗读」= 0 请求 0 Key，不偷偷花钱；
   想用按男主分好的真实音色，切到「跟随他的声音」才会按字符计费。 */
function callVoiceMode(){ return state.opts.callVoiceMode||'native'; }
function stopCallVoice(){
  try{ if('speechSynthesis' in window) window.speechSynthesis.cancel(); }catch(e){}
  if(callNow){
    callNow.voiceToken=(callNow.voiceToken||0)+1;      // 让旧音频/朗读的结束回调全部作废
    callNow.voiceQueue=[]; callNow.speaking=false;
    callNow.openLines=[]; callNow.openDone=true;        // 你一开口，剩下的开场白不再落
    (callNow.timers||[]).forEach(t=>clearTimeout(t)); callNow.timers=[];
    if(callNow.voiceAudios){
      callNow.voiceAudios.forEach(a=>{ try{ a.pause(); a.src=''; }catch(e){} });
      callNow.voiceAudios=[];
    }
  }
}
/* ★ v51：像真实通话那样一句句说——上一句播完才落下一句。
   字幕、⌨️ 打字、🎤 按住、谁先开口、主动来电、视频全屏都不变；0 新增请求。 */
function callSpeakLine(text){
  if(!callNow || callNow.phase!=='active') return;
  const mode=callVoiceMode(), clean=String(text||'').trim().slice(0,300);
  if(mode==='off' || !clean){
    // 只落字幕时没有播报事件，按接近说话的间隔把开场白逐句递出来，不刷屏
    if(callNow.openLines.length && !callNow.openDone){
      const id=setTimeout(()=>{ if(callNow && callNow.phase==='active' && callNow.openLines.length && !callNow.openDone) callOpenPump(); },1600);
      callNow.timers.push(id);
    }
    return;
  }
  callNow.voiceQueue.push(clean);
  callVoicePump();
}
async function callVoicePump(){
  if(!callNow || callNow.phase!=='active' || callNow.speaking) return;
  if(!callNow.voiceQueue.length) return;
  const text=callNow.voiceQueue.shift();
  const tok=callNow.voiceToken=(callNow.voiceToken||0)+1;
  callNow.speaking=true;
  const finish=(spoken)=>{
    if(!callNow || callNow.voiceToken!==tok || callNow.phase!=='active') return;
    callNow.speaking=false;
    // 播完稍作换气再落下一句；只落字幕 / 朗读不可用时按接近说话的间隔兜底，不刷屏也不卡死
    const gap=spoken?320:900;
    if(callNow.openLines && callNow.openLines.length && !callNow.openDone){
      const id=setTimeout(()=>{ if(callNow && callNow.phase==='active' && callNow.openLines.length && !callNow.openDone) callOpenPump(); },gap);
      callNow.timers.push(id);
    }
    callVoicePump();   // 队列里还有接话也顺着念
  };
  const mode=callVoiceMode();
  if(mode==='native'){
    // 个别浏览器朗读后既不 onend 也不 onerror，给一个偏宽松的兜底，绝不把通话卡死
    const cap=Math.min(6000, 800 + text.length*160);
    const guard=setTimeout(()=>{ if(callNow && callNow.voiceToken===tok) finish(false); },cap);
    callNow.timers.push(guard);
    const ok=speakNative(text,callNow.rid,spoken=>{
      clearTimeout(guard);
      if(callNow && callNow.voiceToken===tok) finish(spoken);
    });
    if(!ok) finish(false);
    return;
  }
  const blob=await ttsSpeak(text,callNow.rid);
  if(!blob || !callNow || callNow.voiceToken!==tok || callNow.phase!=='active'){ finish(false); return; }
  const url=URL.createObjectURL(blob), a=new Audio(url);
  if(!callNow.voiceAudios) callNow.voiceAudios=[];
  callNow.voiceAudios.push(a);
  let ended=false;
  const fin=ok=>{ if(ended) return; ended=true; try{ URL.revokeObjectURL(url); }catch(e){} finish(ok); };
  const guard=setTimeout(()=>{ if(callNow && callNow.voiceToken===tok) fin(false); },Math.min(12000,2000+text.length*180));
  callNow.timers.push(guard);
  const fin2=ok=>{ clearTimeout(guard); fin(ok); };
  a.onended=()=>fin2(true); a.onerror=()=>fin2(false);
  a.play().catch(()=>fin2(false));
}
function callPushLine(who, text, name){
  if(!callNow || callNow.phase!=='active') return;
  updateCallMode();
  callNow.dialog.push({who, text:String(text||'').slice(0,200), t:Date.now()});
  if(callNow.dialog.length>40) callNow.dialog=callNow.dialog.slice(-40);
  renderCallLines(name);
  if(who==='role') callSpeakLine(text);      // ★ 不用点播，落字幕就开口
}
function renderCallLines(name){
  const box=$('callLines'); if(!box || !callNow) return;
  const r=state.roles.find(x=>x.id===callNow.rid)||state.roles[0];
  box.innerHTML=callNow.dialog.slice(-8).map(d=>{
    const tm=d.t?new Date(d.t).toTimeString().slice(0,5):'';
    return `<div class="cl-line ${d.who==='me'?'me':''}"><span class="cl-w">${esc(d.who==='me'?'我':(name||r.name||'他'))}${tm?(' · '+tm):''}</span>${esc(d.text)}</div>`;
  }).join('');
  box.scrollTop=box.scrollHeight;
}
function callClearOpening(){
  if(!callNow) return;
  stopCallVoice();                      // ★ 你一开口就停播，不跟他抢话
  (callNow.timers||[]).forEach(t=>clearTimeout(t));
  callNow.timers=[];
}
function callToggleType(){
  const inp=$('callInput'), type=$('callTypeBtn'), talk=$('callTalkBtn'), send=$('callSendBtn'),
        key=$('callKeyBtn'), auto=$('callAutoBtn');
  const on=inp.style.display==='none';
  inp.style.display=on?'block':'none'; send.style.display=on?'block':'none';
  talk.style.display=on?'none':''; if(auto) auto.style.display=on?'none':'';
  type.textContent=on?'🎤':'⌨️';
  if(key){ key.classList.toggle('on',on); key.innerHTML=on?'🎤<small>说话</small>':'⌨️<small>键盘</small>'; }
  if(on) inp.focus();
}
function callSendText(){
  const t=($('callInput').value||'').trim();
  if(!t) return;
  stopCallVoice();
  $('callInput').value='';
  callSay(t,'text');
}
async function callSay(text, from){
  if(!callNow || callNow.phase!=='active' || callNow.busy) return;
  const useApi = !!(state.api.key && state.opts.callApi!==false);
  const max = callMaxTurns();
  /* 只封顶「真的发请求」的接话；本地模拟不花 token，不该占额度也不被拦 */
  if(useApi && max>0 && callNow.myTurns>=max){
    $('callCost').textContent='这次通话你说满 '+max+' 句啦，挂断再打、或在设置里调高档位';
    return;
  }
  const r=state.roles.find(x=>x.id===callNow.rid)||state.roles[0];
  if(useApi) callNow.myTurns++;
  callNow.busy=true;
  callClearOpening();                       // 你一开口，剩下的开场白就不播了，免得串
  callPushLine('me',text,r.name||'他');
  $('callSrc').textContent='正在听你说话…';
  let reply=null;
  if(useApi){
    const extra='你正在和她'+(callNow.video?'视频':'语音')+'通话。她刚说了下面这句话：请用这个角色的人设、说话风格、口癖和你们的关系，回一两句口语化中文，像真的在通话里接话，别写成段落、别解释任务、别用动作标记、别提 AI。';
    reply=await apiText(extra,'（她在通话里说：'+text.slice(0,160)+'）',r,null,'call');
    if(reply) reply=String(reply).replace(/\[\[[\s\S]*?\]\]/g,'').trim().slice(0,160);
  }
  if(!callNow || callNow.phase!=='active') return;  // 等回复时挂断了
  if(reply){
    callPushLine('role',reply,r.name||'他');
    $('callSrc').textContent='AI 接话 · 每说一句 1 次请求';
  }else{
    callPushLine('role',pick(CALL_REPLY_LOCAL[(r&&r.voice)]||CALL_REPLY_LOCAL.shy),r.name||'他');
    $('callSrc').textContent='本地模拟 · 按他的说话风格接一句';
  }
  callNow.busy=false;
  const n=callNow.myTurns, mx=callMaxTurns();
  $('callCost').textContent = useApi
    ? ('你说一句 ≈ 1 次请求 · 这次已说 '+n+' 句'+(mx>0?('（'+callTurnLimitText(mx)+'）'):'（不限句数）'))
    : '本地模拟 · 0 请求，也不计入句数额度';
}
/* 按住说话：独立录音，不碰聊天的 mediaView；松开走已有转写接口 */
function callTalkReset(msg){
  if(callNow){ callNow.talkHeld=false; callNow.talkStarting=false; }
  const b=$('callTalkBtn');
  if(b){ b.classList.remove('rec'); b.textContent='🎤 按住说话'; }
  if(msg) $('callSrc').textContent=msg;
}
async function callTalkStart(){
  if(!callNow || callNow.phase!=='active') return;
  if(callNow.busy){ $('callSrc').textContent='他这句还没说完，等一下再按住 · 不花请求'; return; }
  if(callNow.talkHeld || callNow.talkStarting) return;
  callNow.talkHeld=true; callNow.talkStarting=true;
  stopCallVoice();
  // ★ 按下立刻给反馈，别让「按住没反应」看起来像按钮坏了
  const b=$('callTalkBtn'); if(b){ b.classList.add('rec'); b.textContent='🔴 正在开麦克风…'; }
  const ok = location.protocol==='https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder || !ok){
    callTalkReset('这里用不了麦克风；点 ⌨️ 打字说一句也行'); return;
  }
  const mode=asrMode();
  /* ★ v56：转写档是「关」也照样能按住说话——录本机音、松开他接一句，0 请求。
     不能因为默认改成「输入法麦克风」就把通话里的按住按钮又变回死按钮。 */
  if(state.opts.voiceASR===false || (mode==='api'&&!asrCfg().key)){
    callTalkReset('没开语音转写，点 ⌨️ 打字说一句就行 · 0 请求'); return;
  }
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:true});
    // ★ 授权还没回来你就松手了：立刻收掉，既不假录也不留悬挂的麦克风
    if(!callNow || callNow.phase!=='active' || !callNow.talkHeld){
      st.getTracks().forEach(t=>t.stop()); callTalkReset(); return;
    }
    const types=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'];
    const mt=types.find(t=>MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
    const rec=mt?new MediaRecorder(st,{mimeType:mt}):new MediaRecorder(st);
    callNow.talkStream=st; callNow.talkRec=rec; callNow.talkChunks=[]; callNow.talkStarting=false;
    rec.ondataavailable=e=>{ if(e.data && e.data.size && callNow) callNow.talkChunks.push(e.data); };
    rec.onstop=()=>callTalkFinish();
    rec.start(); asrLiveStart();
    const b2=$('callTalkBtn');
    if(b2){ b2.classList.add('rec'); b2.textContent='🔴 松开结束'; }
    $('callSrc').textContent = mode==='browser' ? '在听你说…松开就接话（浏览器听写 · 0 请求）'
      : mode==='api' ? '在听你说…松开就接话（转写会多一次请求）'
      : '在听你说…松开我接一句（本机录音 · 0 请求）';
    if(!callNow.talkHeld){ try{ rec.stop(); }catch(e){} }   // 竞态：建立录音的瞬间已松手
  }catch(e){ callTalkReset('麦克风没授权或不可用，点 ⌨️ 打字说一句也行 · 0 请求'); }
}
function callTalkStop(){
  if(callNow){ callNow.talkHeld=false; callNow.talkStarting=false; }
  if(callNow && callNow.talkRec && callNow.talkRec.state==='recording'){ try{ callNow.talkRec.stop(); }catch(e){} }
  else callTalkReset();   // 还没录上就松手：按钮立刻复原，不是死的
  asrLiveStop();
}
function stopTalk(){
  if(!callNow) return;
  if(callNow.talkStream){ try{ callNow.talkStream.getTracks().forEach(t=>t.stop()); }catch(e){} }
  callNow.talkStream=null; callNow.talkRec=null; callNow.talkChunks=[];
  callNow.talkHeld=false; callNow.talkStarting=false;
  const b=$('callTalkBtn'); if(b){ b.classList.remove('rec'); b.textContent='🎤 按住说话'; }
}
async function callTalkFinish(){
  if(!callNow || callNow.phase!=='active'){ stopTalk(); return; }
  const chunks=callNow.talkChunks.slice(), type=(callNow.talkRec&&callNow.talkRec.mimeType)||'audio/webm';
  stopTalk();
  if(!chunks.length) return;
  const mode=asrMode(); let txt=null;
  if(mode==='browser'){
    $('callSrc').textContent='正在整理浏览器听写…（0 请求）';
    txt=await asrLiveFinish();
  }else if(mode==='api'){
    $('callSrc').textContent='正在把你说的话转成文字…（额外一次转写请求）';
    txt=await asrTranscribe(new Blob(chunks,{type}));
  }
  if(!callNow || callNow.phase!=='active') return;
  if(txt){ callSay(txt,'voice'); return; }
  if(mode==='off'){
    // 没转文字就不假装听懂、也不空发请求：按人设接一句，通话节奏不断
    const r=state.roles.find(x=>x.id===callNow.rid)||state.roles[0];
    callPushLine('role',pick(CALL_REPLY_LOCAL[(r&&r.voice)]||CALL_REPLY_LOCAL.shy),r.name||'他');
    $('callSrc').textContent='录好啦 · 按他的风格接一句（0 请求）；想让他按内容回就点 ⌨️ 打字';
    $('callCost').textContent='本机模拟 · 0 请求';
    return;
  }
  $('callSrc').textContent=(mode==='browser'?'没听清，':'没转写出来，')+'点 ⌨️ 打字说一句也行';
}
/* ★ 自动断句：不用按住，说完停一下就自动交给转写并接话。
   音量检测本机跑，0 请求；浏览器听写同样 0 请求，切到兼容 API 才多一次转写。 */
function callAutoMonitor(stream, done){
  let ac=null, raf=null, quiet=0, last=Date.now();
  try{
    ac=new (window.AudioContext||window.webkitAudioContext)();
    const src=ac.createMediaStreamSource(stream), an=ac.createAnalyser();
    an.fftSize=512; src.connect(an);
    const buf=new Uint8Array(an.fftSize);
    const tick=()=>{
      if(!callNow || !callNow.autoTalk) return;
      an.getByteTimeDomainData(buf);
      let peak=0; for(let i=0;i<buf.length;i++) peak=Math.max(peak,Math.abs(buf[i]-128));
      quiet = peak<7 ? quiet+100 : 0;
      if(quiet>=1200 || Date.now()-last>12000){ cleanup(); done(); return; }
      raf=setTimeout(tick,100);
    };
    raf=setTimeout(tick,100);
    function cleanup(){ if(raf) clearTimeout(raf); try{ ac&&ac.close(); }catch(e){} }
    return cleanup;
  }catch(e){ return ()=>{}; }
}
async function callAutoTalk(){
  if(!callNow || callNow.phase!=='active') return;
  if(callNow.autoTalk){ callAutoStop(); return; }
  if(callNow.busy){ $('callSrc').textContent='他还在回上一句，等一下再说'; return; }
  stopCallVoice();
  const ok=location.protocol==='https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const mode=asrMode();
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!ok){ $('callSrc').textContent='这里用不了麦克风；点 ⌨️ 打字说一句也行'; return; }
  if(state.opts.voiceASR===false||(mode==='api'&&!asrCfg().key)){
    $('callSrc').textContent='没开语音转写，点 ⌨️ 打字说一句就行 · 0 请求'; return;
  }
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:true});
    if(!callNow||callNow.phase!=='active'){ st.getTracks().forEach(t=>t.stop()); return; }
    callNow.autoTalk=true; callNow.autoStream=st; callNow.autoChunks=[];
    if(mode==='browser') asrLiveStart();
    else{
      const types=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'];
      const mt=types.find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
      const rec=mt?new MediaRecorder(st,{mimeType:mt}):new MediaRecorder(st);
      rec.ondataavailable=e=>{ if(e.data&&e.data.size&&callNow) callNow.autoChunks.push(e.data); };
      callNow.autoRec=rec; rec.start();
    }
    callNow.autoCleanup=callAutoMonitor(st,()=>callAutoStop());
    const b=$('callAutoBtn'); if(b){ b.classList.add('rec'); b.textContent='🔴 说完自动停'; }
    $('callSrc').textContent='在听你说…停一下就自动接话'+(mode==='browser'?'（浏览器听写 · 0 请求）':mode==='api'?'（转写会多一次请求）':'（本机录音 · 0 请求）');
  }catch(e){ $('callSrc').textContent='麦克风没授权，点 ⌨️ 打字说一句也行'; }
}
async function callAutoStop(){
  if(!callNow||!callNow.autoTalk) return;
  callNow.autoTalk=false;
  if(callNow.autoCleanup){ try{ callNow.autoCleanup(); }catch(e){} callNow.autoCleanup=null; }
  const chunks=(callNow.autoChunks||[]).slice(), rec=callNow.autoRec, type=(rec&&rec.mimeType)||'audio/webm';
  if(rec&&rec.state==='recording'){ try{ rec.stop(); }catch(e){} }
  if(callNow.autoStream){ try{ callNow.autoStream.getTracks().forEach(t=>t.stop()); }catch(e){} }
  callNow.autoStream=null; callNow.autoRec=null; callNow.autoChunks=[];
  const b=$('callAutoBtn'); if(b){ b.classList.remove('rec'); b.textContent='🎙 说一句'; }
  if(!callNow||callNow.phase!=='active') return;
  let txt=null;
  if(asrMode()==='browser'){ $('callSrc').textContent='正在整理浏览器听写…（0 请求）'; txt=await asrLiveFinish(); }
  else if(chunks.length){ $('callSrc').textContent='正在把你说的话转成文字…（额外一次转写请求）'; txt=await asrTranscribe(new Blob(chunks,{type})); }
  if(!callNow||callNow.phase!=='active') return;
  if(txt){ callSay(txt,'voice'); return; }
  if(asrMode()==='off'){
    const r=state.roles.find(x=>x.id===callNow.rid)||state.roles[0];
    callPushLine('role',pick(CALL_REPLY_LOCAL[(r&&r.voice)]||CALL_REPLY_LOCAL.shy),r.name||'他');
    $('callSrc').textContent='说完啦 · 按他的风格接一句（0 请求）；想让他按内容回就点 ⌨️ 打字';
    return;
  }
  $('callSrc').textContent='这次没听清，点「🎙 说一句」重说，或 ⌨️ 打字';
}
(function bindCallTalk(){
  const b=document.getElementById('callTalkBtn'); if(!b||b.dataset.bound) return;
  b.dataset.bound='1';
  let lastDown=0;
  // ★ 手机 WebView 常常只发 touch、或按住时被系统手势抢走 pointercancel；
  //   pointer / touch 双通道 + 点按兜底，任何一路到了都能按动，且不会重复开麦。
  const down=e=>{
    lastDown=Date.now();
    if(e.cancelable) e.preventDefault();
    try{ if(e.pointerId!==undefined && b.setPointerCapture) b.setPointerCapture(e.pointerId); }catch(_){}
    callTalkStart();
  };
  const up=e=>{ if(e&&e.cancelable) e.preventDefault(); lastDown=Date.now(); callTalkStop(); };
  b.addEventListener('pointerdown',down);
  b.addEventListener('pointerup',up);
  b.addEventListener('pointercancel',up);
  b.addEventListener('touchstart',e=>{ if(Date.now()-lastDown>350) down(e); },{passive:false});
  // ★ 松开必须无条件结束：短按也停，不能因为「刚按下不久」就挂住麦克风
  b.addEventListener('touchend',up,{passive:false});
  b.addEventListener('touchcancel',up,{passive:false});
  b.addEventListener('click',e=>{
    // 手势自己派生的 click 消费掉；完全没有任何按下事件时，点一下开始 / 再点一下结束
    if(Date.now()-lastDown<900){ lastDown=0; return; }
    e.preventDefault();
    if(callNow && callNow.talkHeld) callTalkStop(); else callTalkStart();
  });
})();
/* ---------- 来电：滑动接听 / 滑动挂断 ---------- */
function bindCallSlide(){
  /* 整组控件居中：圆钮上朝箭头方向拖 ≥36px 触发，点一下也触发（防拖不动） */
  [['knobOk','ok'],['knobNo','no']].forEach(([kid,dir])=>{
    const knob=document.getElementById(kid);
    if(!knob||knob.dataset.bound) return;
    knob.dataset.bound='1';
    let sx=0, dx=0, moving=false;
    const cap=40;   // 拖动时圆钮最多跟手 40px，不跑出控件组
    knob.addEventListener('pointerdown',e=>{
      e.preventDefault(); moving=true; sx=e.clientX; dx=0;
      knob.setPointerCapture(e.pointerId);
    });
    knob.addEventListener('pointermove',e=>{
      if(!moving) return;
      dx=e.clientX-sx;
      const v=dir==='ok'?Math.max(0,Math.min(cap,dx)):Math.min(0,Math.max(-cap,dx));
      knob.style.transform='translateX('+v+'px)';
    });
    const done=e=>{
      if(!moving) return; moving=false;
      const d=(typeof e.clientX==='number')?e.clientX-sx:dx;
      knob.style.transform='';
      const tapped=Math.abs(d)<8;
      const pass=dir==='ok' ? d>=36 : d<=-36;
      if(pass||tapped){ dir==='ok'?answerCall():hangupCall(); }
    };
    knob.addEventListener('pointerup',done);
    knob.addEventListener('pointercancel',()=>{ moving=false; knob.style.transform=''; });
  });
}
function stopCam(){
  if(!callNow) return;
  if(callNow.stream){ try{ callNow.stream.getTracks().forEach(t=>t.stop()); }catch(e){} callNow.stream=null; }
  if(callNow.camUrl){ try{ URL.revokeObjectURL(callNow.camUrl); }catch(e){} callNow.camUrl=''; }
  const inner=$('callCamInner'); if(inner) inner.innerHTML='';
}
function showCamBox(tag){
  const box=$('callCamBox'); if(!box) return;
  box.style.display='block'; box.style.right='12px'; box.style.left='auto'; box.style.top='58px';
  $('callCamTag').textContent=tag||'';
}
async function callCamLive(){
  if(!callNow || callNow.phase!=='active') return;
  const ok = location.protocol==='https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !ok){
    $('callCamTag').textContent='';
    $('callSub').textContent='（这里不是 https，摄像头用不了；可以点「🖼 选张图」当静态小窗）';
    return;
  }
  try{
    const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});
    if(!callNow || callNow.phase!=='active'){ st.getTracks().forEach(t=>t.stop()); return; }
    stopCam(); callNow.stream=st;
    const v=document.createElement('video'); v.autoplay=true; v.muted=true; v.playsInline=true;
    v.setAttribute('playsinline',''); v.srcObject=st;
    $('callCamInner').appendChild(v); showCamBox('实时 · 只在本机');
  }catch(e){
    $('callSub').textContent='（摄像头没授权或不可用，点「🖼 选张图」可以用静态小窗）';
  }
}
function callCamPick(input){
  const f=(input.files||[])[0]; input.value='';
  if(!f || !callNow || callNow.phase!=='active') return;
  if(!/^image\//.test(f.type)){ return; }
  stopCam();
  callNow.camUrl=URL.createObjectURL(f);
  const im=document.createElement('img'); im.src=callNow.camUrl; im.alt='我的小窗';
  $('callCamInner').appendChild(im); showCamBox('静态图 · 只在本机');
}
function callCamOff(){ stopCam(); $('callCamBox').style.display='none'; }
/* 小窗拖动：纯本机，松手即停，不落盘 */
(function bindCamDrag(){
  const box=document.getElementById('callCamBox'); if(!box) return;
  let dx=0,dy=0,moving=false;
  box.addEventListener('pointerdown',e=>{
    moving=true; dx=e.clientX-box.getBoundingClientRect().left; dy=e.clientY-box.getBoundingClientRect().top;
    box.setPointerCapture(e.pointerId);
  });
  box.addEventListener('pointermove',e=>{
    if(!moving) return;
    const s=document.getElementById('screen'); if(!s) return;
    const b=s.getBoundingClientRect(), r=box.getBoundingClientRect();
    let x=e.clientX-dx-b.left, y=e.clientY-dy-b.top;
    x=Math.max(0,Math.min(b.width-r.width,x)); y=Math.max(44,Math.min(b.height-40-r.height,y));
    box.style.left=x+'px'; box.style.top=y+'px'; box.style.right='auto';
  });
  box.addEventListener('pointerup',()=>{moving=false;});
  box.addEventListener('pointercancel',()=>{moving=false;});
})();
function hangupCall(){
  const el=$('callView');
  if(!callNow){ el.classList.remove('on'); return; }
  const c=callNow, dur=c.phase==='active'?Math.floor((Date.now()-c.start)/1000):0;
  if(c.tick) clearInterval(c.tick);
  (c.timers||[]).forEach(t=>clearTimeout(t));
  stopCam(); stopTalk(); stopCallVoice();
  if(c.phase==='active'){
    const r=state.roles.find(x=>x.id===c.rid)||state.roles[0];
    const rec={id:'c_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),
      rid:c.rid, name:r.name||'他', t:Date.now(), dur, video:c.video,
      lines:(c.lines||[]).slice(), dialog:(c.dialog||[]).slice(),
      turns:c.myTurns||0, source:c.source||'本地模拟'};
    state.calls.push(rec);
    if(state.calls.length>30) state.calls=state.calls.slice(-30);
    save(LS.calls,state.calls);
    chatsFor(c.rid).push({who:'me',type:'call',callId:rec.id,dur,video:c.video,t:Date.now()});
    saveChats();
    if(state.cur===c.rid && activeApp()==='chat') renderChat();
  }
  // ★ v48：他主动打来、你没接就挂断 → 只留一张轻轻的未接卡，不追问不补打
  if(c.phase==='incoming' && c.inSrc && c.inSrc!=='callback') missedCallNotice(c.rid,c.video);
  callNow=null;
  el.classList.remove('on'); $('callLogView').classList.remove('on');
  renderCallRecents();
}
function openCallLog(cid){
  const c=(state.calls||[]).find(x=>x.id===cid);
  if(!c){ alert('这条通话记录已经不在了（最近通话只留 30 条）'); return; }
  $('callLogView').classList.add('on');
  $('callLogView').dataset.cid=c.id;
  $('callLogTitle').textContent=(c.video?'📹 视频':'📞 语音')+'通话 · '+fmtDur(c.dur)+' · '+(c.source==='AI 剧本'?'AI 剧本':'本地模拟');
  const dlg=(c.dialog||[]).length ? c.dialog : (c.lines||[]).map(l=>({who:'role',text:l}));
  $('callLogLines').innerHTML=dlg.length
    ? dlg.map(d=>`<div class="call-log-line ${d.who==='me'?'mine':''}"><b>${esc(d.who==='me'?'我':(c.name||'他'))}：</b>${esc(d.text)}</div>`).join('')
    : '<div class="hint">这次没有留下字幕（可能刚接通就挂了）</div>';
}
function callLogToMemory(){
  const cid=$('callLogView').dataset.cid;
  const c=(state.calls||[]).find(x=>x.id===cid); if(!c) return;
  const dlg=(c.dialog||[]).length ? c.dialog : (c.lines||[]).map(l=>({who:'role',text:l}));
  const body=dlg.map(d=>(d.who==='me'?'我':c.name||'他')+'：'+d.text).join(' / ').slice(0,420);
  const text=(c.video?'视频':'语音')+'通话那天：'+(body||'（接通了，但没说几句）');
  state.memories.unshift({id:'m_'+Date.now(), date:dateKey(new Date(c.t)), text:text.slice(0,500), imgKey:''});
  save(LS.memories,state.memories);
  $('callLogView').classList.remove('on');
  renderUs(); renderDeskWidgets();
  setSaveStatus('已把这次通话存进「我们的」回忆卡 💌');
}
/* ---------- 他的日记 ---------- */
const DIARY_LOCAL = {
  shy:['今天她说累了。我没帮上什么，只记下来，明天记得轻一点说话。','…把那句话又看了一遍。还是不太会接话，但没有走神。'],
  cool:['今天没太多话。她在就好。','记一句：别让她一个人熬太晚。'],
  sun:['今天跟她讲了好久的话！开心，明天还想讲～','她笑了吧？我猜的，但今天真的很亮。'],
  tsun:['才不是特意记的，只是顺手写一句。今天她找我说话了，哼。','明天别让她等太久…才不是担心。'],
  gentle:['今天慢慢聊了几句。她不必急着变好，我在就好。','记下来：下次先问她累不累。'],
  playful:['今天逗她了一句，也不知道有没有被瞪。挺好。','欠她一句正经话，改天补上～']
};
function localDiary(role){
  let t=pick(DIARY_LOCAL[(role&&role.voice)]||DIARY_LOCAL.shy);
  const v=voiceOf(role), ticks=role.catchphrase?[role.catchphrase]:(v.tails||[]);
  if(ticks.length && Math.random()<0.35) t+=' '+pick(ticks);
  return t;
}
function diarySummary(rid){
  return chatsFor(rid).slice(-12).map(m=>msgDigest(m).slice(0,36)).join(' / ').slice(0,300);
}
async function writeDiary(manual, rid){
  const r=state.roles.find(x=>x.id===(rid||state.cur))||state.roles[0]; if(!r) return;
  const dk=dateKey(new Date());
  const exist=(state.hisDiary||[]).findIndex(x=>x.date===dk && x.rid===r.id);
  if(exist>=0){
    if(!manual) return;
    if(!confirm('今天这篇已经写过了，重写会再花一次请求，继续？')) return;
  }
  if(manual) setTextStatus('diaryStatus','正在写…');
  let text=null, source='AI 写的';
  if(state.api.key){
    const extra='你正在写今天的日记，是写给自己看的一小段，不是发给她看的消息：请用你的人设、说话风格与口癖，用第一人称写 1~3 句，自然一点，可以提到今天和她聊过的事、今天的日期或天气，别罗列信息、别写标题、别解释任务、别提 AI。';
    const hint='（写今天的日记。今天和她聊天的短摘要：'+(diarySummary(r.id)||'今天没怎么聊')+'）';
    text=await apiText(extra,hint,r,null,'diary');
    if(text) text=String(text).replace(/\[\[[\s\S]*?\]\]/g,'').trim().slice(0,300);
  }
  if(!text){ text=localDiary(r); source='本地日记'; }
  const rec={id:'d_'+Date.now(), date:dk, rid:r.id, name:r.name||'他', text, source, t:Date.now()};
  if(exist>=0) state.hisDiary[exist]=rec; else state.hisDiary.push(rec);
  if(state.hisDiary.length>60) state.hisDiary=state.hisDiary.slice(-60);
  save(LS.hisdiary,state.hisDiary);
  renderDiary();
  setTextStatus('diaryStatus',source==='本地日记'?'写好啦（本地日记，没接 API 或请求失败）':'写好啦，收在下面，可存进回忆卡 💌');
}
function renderDiary(){
  const box=$('diaryList'); if(!box) return;
  const who=$('diaryWho'); if(who) who.textContent='写给：'+(curRole().name||'他');
  const arr=(state.hisDiary||[]).slice().reverse();
  box.innerHTML=arr.length ? arr.map(d=>`
    <div class="diary-card">
      <div class="diary-head"><b>${esc(d.date)}</b><span>· ${esc(d.name||'他')}</span><span class="diary-src">${esc(d.source||'')}</span></div>
      <div class="diary-text">${esc(d.text||'')}</div>
      <div class="diary-btns"><button onclick="diaryToMemory('${d.id}')">💌 存进回忆</button><button onclick="delDiary('${d.id}')">🗑 删掉</button></div>
    </div>`).join('') : '<div class="hint">还没有他的日记，点「✎ 让他写今天」</div>';
}
function diaryToMemory(id){
  const d=(state.hisDiary||[]).find(x=>x.id===id); if(!d) return;
  state.memories.unshift({id:'m_'+Date.now(), date:d.date, text:(('「'+roleName(d.rid||state.cur)+'」的日记：')+String(d.text).slice(0,450)), imgKey:''});
  save(LS.memories,state.memories); renderUs(); renderDeskWidgets();
  setSaveStatus('已存进回忆卡 💌');
}
function delDiary(id){
  if(!confirm('删掉这篇日记？')) return;
  state.hisDiary=(state.hisDiary||[]).filter(x=>x.id!==id);
  save(LS.hisdiary,state.hisDiary); renderDiary();
}
function checkDiaryAuto(){
  if(!state.opts.diaryAuto) return;
  if(new Date().getHours()<21) return;   // 夜里才自动写，页面开着才会触发
  const dk=dateKey(new Date());
  if((state.hisDiary||[]).some(x=>x.date===dk)) return;   // 同一天不重复
  writeDiary(false);
}

/* ============================================================
   13f. ★ 批次8：🎮 小游戏（2048 / 五子棋 / 掷骰子 / 真心话大冒险）
   纯前端规则；默认 0 请求。他"陪玩" = 本地棋力 + 按说话风格的话术池，
   界面写明「不是 AI」。仅两个可选开关会发请求，且严格按次封顶。
   ============================================================ */
function saveGames(){ save(LS.games, state.games); }
function gameOpt(k,v){ state.games[k]=!!v; saveGames(); }
function gameVoice(){ return (curRole()&&curRole().voice)||'shy'; }
function gameSay(text){
  const r=curRole();
  $('gameFace').innerHTML=avatarHTML(r,26);
  $('gameWho').textContent=(r&&r.name)||'他';
  $('gameLine').textContent=String(text||'');
}
/* 按说话风格的话术池：只用于本地模拟，绝不假装是 AI */
const GAME_LINES = {
  win2048:{shy:['…这、这个数好厉害。','（眼睛亮了一下）你教的？'],cool:['可以。','嗯，破了。'],
    sun:['哇！新高啦！','好厉害好厉害～'],tsun:['哼，也就还行。','别得意，我看着呢。'],
    gentle:['很稳，慢慢来就好。','记下来了，这一局很漂亮。'],playful:['哦？认真起来了～','这下我得记一笔。']},
  gobWin:{shy:['…我、我居然赢了。','承让了。'],cool:['嗯，我赢了。','这局收了。'],
    sun:['我赢啦！再来一局～','哇，连成五个了！'],tsun:['哼，才不是运气。','别急，还有下局。'],
    gentle:['这局我占了先，不急。','下盘换你先。'],playful:['被我抓到咯～','五个啦，认输吗？']},
  gobLose:{shy:['…你下得很好。','我、我再想想。'],cool:['输了。','你赢了。'],
    sun:['啊——输啦！再来！','你好强呀～'],tsun:['哼，下一局不会了。','别看我，我没事。'],
    gentle:['这局你赢了，很好。','我陪你再来一盘。'],playful:['哎呀，被将了一军。','这局算你的～']},
  gobPut:{shy:['…这里。','我下这儿，可以吗。'],cool:['这手。','嗯。'],sun:['这里这里！','我落这儿～'],
    tsun:['哼，就这。','看好了。'],gentle:['我放这里。','不急，慢慢下。'],playful:['猜我下哪～','这儿～']},
  diceWin:{shy:['…运气偏了我一点。','（小声）赢了。'],cool:['嗯，我大。','收下了。'],sun:['我赢啦～','手气不错！'],
    tsun:['哼，骰子向着我。','别不服气。'],gentle:['这次我先了。','下一把换你。'],playful:['哦？我赢了～','要不要再来？']},
  diceLose:{shy:['…你运气真好。','下次我再掷。'],cool:['你赢。','嗯。'],sun:['哇你大！','再来再来～'],
    tsun:['哼，运气而已。','下把赢回来。'],gentle:['这把归你。','不急，还有下一把。'],playful:['让让你～','这局你的。']},
  diceTie:{shy:['…一样啊。','平了。'],cool:['平。','再来。'],sun:['一样！好巧～'],tsun:['哼，平局。','不算不算。'],
    gentle:['平了，也好。','再掷一次吧。'],playful:['这么有默契？～','平局，重来～']},
  tmTruth:{shy:['…这个问题，我小声答：想你的时候比较多。','（顿了顿）最怕你不理我。'],
    cool:['答了：在意。就两个字。','没什么好瞒的。'],sun:['我最开心的是你找我说话！','当然是你啦～'],
    tsun:['才、才不是要说这个…好吧，有点想你。','哼，问这种。…有。'],
    gentle:['慢慢答：最舍不得你熬夜。','有的，一直都有。'],playful:['这题我接了～最想偷偷看你。','答案写你手心啦～']},
  cheat:{shy:['…这、这局算你赢。','（小声）我不说。'],cool:['嗯，你说了算。','记你赢。'],
    sun:['哇，你偷偷开挂啦！','好啦好啦，这局给你～'],tsun:['哼…才不拆穿你。','别得意，我装没看见。'],
    gentle:['不急，玩得开心就好。','这局依你。'],playful:['被你抓到小动作咯～','嘘，我不说出去～']},
  mineWin:{shy:['…全、全清了。','你排得好稳，我看着呢。'],cool:['干净。','扫完了。'],
    sun:['哇！一颗都没踩到！','好厉害呀～'],tsun:['哼，这次算你厉害。','别得意，我看着呢。'],
    gentle:['一格一格来，很稳。','这局很漂亮，慢慢来就好。'],playful:['哦？认真起来了～','这下我得记一笔。']},
  mineLose:{shy:['…没、没关系。','再开一张就好，我陪你。'],cool:['踩了。','下一张。'],
    sun:['啊——没关系没关系！','再来一张嘛～'],tsun:['哼，这局不算。','再来，我不说。'],
    gentle:['不急，换一张就好。','我在，慢慢来。'],playful:['哎呀，被它藏住咯～','这局不算不算～']},
  growStage:{shy:['…它、它又长了一点。','今天也和你在。'],cool:['嗯，长了一节。','记下了。'],
    sun:['哇！又长大啦！','今天也一起来了～'],tsun:['哼，也就还行。','别看我，我天天都在。'],
    gentle:['慢慢长，不急。','今天也来了，很好。'],playful:['哦？它偷偷长高了～','记一笔，算我们的。']},
  growCare:{shy:['…嗯，今天也在。','陪着你，不急。'],cool:['来了。','嗯，记下了。'],
    sun:['今天也来啦～','好开心，又见到你。'],tsun:['哼，才不是特意等你。','天天来，我记着呢。'],
    gentle:['今天也一起，很好。','不急，慢慢来。'],playful:['又来啦～我记一笔。','今天也算我们的。']},
  tmDare:{shy:['…做、做到了。（小声）别笑我。','（照做了，耳尖红了）'],cool:['照做。','嗯，完成了。'],
    sun:['好！我照做啦～','看我的！'],tsun:['哼，做就做。','别以为我不敢。'],
    gentle:['好，听你的。','照做了，不急。'],playful:['这有什么难～','做完啦，轮到你咯。']}
};
function gameLine(key){ return pick((GAME_LINES[key]||{})[gameVoice()] || GAME_LINES[key].shy); }

/* ---------- ★ 批次18：作弊模式 ----------
   一个默认关的总开关；所有作弊都只改本机棋盘/分数，不进提示词、不发请求、
   不写进用量看板的请求计数。界面明确标「🃏 作弊」，不假装是正常对局。 */
function cheatOn(){ return !!state.games.cheat; }
function cheatToggle(v){
  state.games.cheat=!!v;
  if(!state.games.cheat){ delete state.games.next; delete state.games.prev; }
  saveGames();
  document.body.classList.toggle('cheatOn',cheatOn());
  renderCheat();
  gameSay(cheatOn()?gameLine('cheat'):'好，规规矩矩来。');
}
function cheatTag(){ return cheatOn()?' · ✦ 作弊':''; }
function renderCheat(){
  const sw=$('cheatOn'), box=$('cheatTools');
  document.body.classList.toggle('cheatOn',cheatOn());
  if(sw) sw.checked=cheatOn();
  if(!box) return;
  const tab=state.games.tab;
  if(!cheatOn()){ box.innerHTML=''; return; }
  if(tab==='2048'){
    const nx=state.games.next||0;
    box.innerHTML=`<div class="cheat-hd">✦ 2048 作弊 · 全部只改本机棋盘</div>
      <button class="cheat-btn" onclick="cheat2048Undo()">↶ 撤销上一步</button>
      <button class="cheat-btn" onclick="cheat2048Double()">✧ 最大块翻倍</button>
      <button class="cheat-btn" onclick="cheat2048To2048()">★ 直送 2048</button>
      <button class="cheat-btn" onclick="cheat2048Clear()">× 清掉小方块</button>
      <button class="cheat-btn" onclick="cheat2048Next()">◎ 下个数：${nx||'随机'}</button>
      <div class="cheat-mini">下一块：2 → 4 → 16 → 最大块 → 随机。棋盘满了悄悄腾两格；作弊加分不算破纪录，不会触发请求。</div>`;
  }else if(tab==='gobang'){
    box.innerHTML=`<div class="cheat-hd">✦ 五子棋作弊 · 全部只改本机棋盘</div>
      <button class="cheat-btn" onclick="cheatGobHint()">○ 给我指一步</button>
      <button class="cheat-btn" onclick="cheatGobFlip()">↺ 他最后一子归我</button>
      <button class="cheat-btn" onclick="cheatGobUndoHis()">↶ 只悔他一步</button>
      <button class="cheat-btn" onclick="cheatGobSkip()">⏸ 让他发呆一手</button>
      <button class="cheat-btn wide" onclick="cheatGobWin()">★ 直接赢这局</button>
      <div class="cheat-mini">「指一步」只画粉圈、不替你落子；「直接赢」补齐一条线成五连。他仍按人设接一句，0 请求。</div>`;
  }else if(tab==='mine'){
    box.innerHTML=`<div class="cheat-hd">✦ 扫雷作弊 · 只改本机这张雷图</div>
      <button class="cheat-btn" onclick="cheatMineFlag()">✦ 替我标一颗雷</button>
      <button class="cheat-btn" onclick="cheatMineOpen()">✧ 悄悄开一格安全的</button>
      <button class="cheat-btn" onclick="cheatMineRevive()">↺ 踩了也不算</button>
      <div class="cheat-mini">作弊开的格子不计入最快纪录，也不会触发破纪录请求。</div>`;
  }else if(tab==='grow'){
    box.innerHTML=`<div class="cheat-hd">✦ 一起养作弊 · 只改本机天数</div>
      <button class="cheat-btn" onclick="cheatGrowDay()">✧ 多陪一天</button>
      <button class="cheat-btn" onclick="cheatGrowBack()">↶ 退回一天</button>
      <div class="cheat-mini">作弊推进的阶段照常写进养成本，不会触发 API 请求。</div>`;
  }else{
    box.innerHTML='<div class="cheat-hd">✦ 作弊已开</div><div class="cheat-mini">切到 2048 / 五子棋 / 扫雷 / 一起养就有对应按钮啦。</div>';
  }
}

/* ---------- 面板切换 ---------- */
const GAME_TABS=[['2048','2048'],['gobang','五子棋'],['mine','扫雷'],['grow','一起养']];
function renderGames(){
  $('gameTabs').innerHTML=GAME_TABS.map(([k,t])=>
    `<div class="gtab ${state.games.tab===k?'on':''}" onclick="gameTab('${k}')">${t}</div>`).join('');
  $('g2048Api').checked=!!state.games.recordApi;
  $('gobApi').checked=!!state.games.gobangApi;
  const ga=$('growApi'); if(ga) ga.checked=!!state.games.growApi;
  gameTab(state.games.tab, true);
  renderCheat();
  if(!$('gameLine').textContent || $('gameLine').textContent==='…') gameSay('选个游戏，一起玩会儿吧。');
}
function gameTab(k, noSave){
  if(!GAME_TABS.some(x=>x[0]===k)) k='2048';
  state.games.tab=k; if(!noSave) saveGames();
  document.querySelectorAll('.gtab').forEach((e,i)=>e.classList.toggle('on',GAME_TABS[i][0]===k));
  GAME_TABS.forEach(([id])=>$('gp-'+id).classList.toggle('on',id===k));
  g2048Init(); g2048Render();
  gobInit(); gobDraw();
  mineInit(); mineRender(); growRender(); gameSayOnce(); renderCheat();
}
function gameSayOnce(){
  const r=curRole(); $('gameFace').innerHTML=avatarHTML(r,26); $('gameWho').textContent=r.name||'他';
}

/* ============================================================
   1) 2048：本地合并，破纪录才最多点评一句
   ============================================================ */
function g2048Empty(){ return [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]; }
function g2048Init(){
  const b=state.games.board;
  if(!Array.isArray(b)||b.length!==16||b.some(v=>typeof v!=='number')){
    state.games.board=g2048Empty(); state.games.score=0; state.games.beatFlag=false;
    g2048Add(); g2048Add(); saveGames();
  }
}
function g2048Add(){
  const b=state.games.board, free=[];
  b.forEach((v,i)=>{ if(!v) free.push(i); });
  if(!free.length) return;
  const nx=cheatOn()?(+state.games.next||0):0;   // 关掉作弊就彻底回到随机出块
  b[pick(free)]=nx>0?nx:(Math.random()<.9?2:4);
}
function g2048New(){
  state.games.board=g2048Empty(); state.games.score=0; state.games.beatFlag=false;
  g2048Add(); g2048Add(); saveGames(); g2048Render();
  gameSay('新的一局，我看着你。');
}
function g2048Render(){
  const b=state.games.board||g2048Empty();
  $('g2048Board').innerHTML=b.map(v=>
    `<div class="g2048-cell ${v?'v'+v:''}">${v||''}</div>`).join('');
  $('g2048Score').textContent=state.games.score||0;
  $('g2048Best').textContent=state.games.best||0;
}
function g2048Line(line){
  const a=line.filter(v=>v), out=[]; let gain=0;
  for(let i=0;i<a.length;i++){
    if(a[i]===a[i+1]){ const v=a[i]*2; out.push(v); gain+=v; i++; }
    else out.push(a[i]);
  }
  while(out.length<4) out.push(0);
  return {out,gain};
}
function g2048Move(dir){
  const b=state.games.board; if(!Array.isArray(b)||b.length!==16) return;
  if(cheatOn()) state.games.prev={board:b.slice(),score:state.games.score||0,
    best:state.games.best||0,beatFlag:!!state.games.beatFlag};
  let gain=0, moved=false;
  for(let k=0;k<4;k++){
    let idx=[];
    if(dir==='left'||dir==='right'){
      for(let j=0;j<4;j++) idx.push(k*4+j);
      if(dir==='right') idx.reverse();
    }else{
      for(let i=0;i<4;i++) idx.push(i*4+k);
      if(dir==='down') idx.reverse();
    }
    const line=idx.map(i=>b[i]), r=g2048Line(line);
    if(r.gain) gain+=r.gain;
    r.out.forEach((v,j)=>{ const i=idx[j]; if(b[i]!==v){ b[i]=v; moved=true; } });
  }
  if(!moved) return;
  const oldBest=state.games.best||0;
  state.games.score=(state.games.score||0)+gain;
  if(state.games.score>oldBest) state.games.best=state.games.score;
  g2048Add(); saveGames(); g2048Render();
  // 一局只点评一次：第一次超过「进这局时的历史最高」
  if(state.games.score>oldBest && !state.games.beatFlag && !cheatOn()){
    state.games.beatFlag=true; saveGames();
    g2048Record();
  }
  if(!g2048CanMove()){
    if(cheatOn() && cheat2048Vent()) gameSay('…悄悄给你腾了两格，接着来。');
    else gameSay('格子满了…不过这一局很好看。');
  }
}
function g2048CanMove(){
  const b=state.games.board;
  if(b.some(v=>!v)) return true;
  for(let i=0;i<16;i++){
    const x=i%4,y=Math.floor(i/4);
    if(x<3&&b[i]===b[i+1]) return true;
    if(y<3&&b[i]===b[i+4]) return true;
  }
  return false;
}
async function g2048Record(){
  const local=gameLine('win2048');
  if(!(state.api.key && state.games.recordApi)){ gameSay(local); return; }
  const r=curRole();
  const extra='她刚在 2048 里破了她自己的最高分（'+state.games.score+'）。请用这个角色的人设、说话风格和口癖， 轻轻夸她一句、一两句口语中文，别解释规则、别提 API、别用动作标记。';
  const out=await apiText(extra,'（她在小游戏里破了纪录，轻轻接一句）',r,null,'game');
  gameSay(out ? String(out).replace(/\[\[[\s\S]*?\]\]/g,'').trim().slice(0,120) : local);
}
/* ---------- 2048 作弊（全本地，不触发破纪录点评请求） ---------- */
function cheat2048Save(msg){
  saveGames(); g2048Render(); if(msg) gameSay(msg);
}
function cheat2048Undo(){
  const p=state.games.prev;
  if(!p||!Array.isArray(p.board)||p.board.length!==16){ gameSay('还没有可以撤销的一步'); return; }
  state.games.board=p.board.slice(); state.games.score=p.score||0;
  state.games.best=Math.max(p.best||0,state.games.score);
  state.games.beatFlag=!!p.beatFlag;
  delete state.games.prev; cheat2048Save('…倒回去了，当作没发生过。');
}
function cheat2048Gain(v){
  state.games.score=(state.games.score||0)+v;
  if(state.games.score>(state.games.best||0)) state.games.best=state.games.score;
}
function cheat2048Double(){
  const b=state.games.board; if(!Array.isArray(b)) return;
  let mi=-1,mx=0; b.forEach((v,i)=>{ if(v>mx){mx=v;mi=i;} });
  if(mi<0){ gameSay('棋盘是空的，先滑一下'); return; }
  b[mi]=mx*2; cheat2048Gain(mx*2);
  cheat2048Save('…这块自己长大了。');
}
function cheat2048To2048(){
  const b=state.games.board; if(!Array.isArray(b)) return;
  let mi=-1,mx=0; b.forEach((v,i)=>{ if(v>mx){mx=v;mi=i;} });
  const v=Math.max(2048,mx*2||2048);
  if(mi<0){ const free=b.indexOf(0); if(free<0){ cheat2048Vent(); return; } b[free]=v; }
  else b[mi]=v;
  cheat2048Gain(v); cheat2048Save('…2048 直接给你。');
}
function cheat2048Clear(){
  const b=state.games.board; if(!Array.isArray(b)) return;
  let n=0; b.forEach((v,i)=>{ if(v&&v<=4){ b[i]=0; n++; } });
  if(!n){ gameSay('没有小方块可清'); return; }
  cheat2048Save('…小方块收走了，地方宽了点。');
}
function cheat2048Next(){
  const b=state.games.board||[], mx=Math.max(2,...b.filter(v=>v>0));
  const opts=[2,4,16,mx,0], cur=+state.games.next||0;
  let i=opts.indexOf(cur); if(i<0) i=3;
  state.games.next=opts[(i+1)%opts.length];
  saveGames(); renderCheat();
  gameSay(state.games.next?'下一块就给 '+state.games.next+'。':'下一块回到随机啦。');
}
/* 棋盘满了：清掉数值最小的两块（含空位优先腾），返回是否腾成功 */
function cheat2048Vent(){
  const b=state.games.board; if(!Array.isArray(b)) return false;
  const idx=b.map((v,i)=>({v,i})).filter(x=>x.v>0).sort((a,c)=>a.v-c.v).slice(0,2).map(x=>x.i);
  if(!idx.length) return false;
  idx.forEach(i=>b[i]=0); saveGames(); g2048Render();
  return true;
}

(function bind2048Swipe(){
  const el=document.getElementById('g2048Board'); if(!el||el.dataset.bound) return;
  el.dataset.bound='1'; let sx=0,sy=0,on=false;
  el.addEventListener('pointerdown',e=>{ on=true; sx=e.clientX; sy=e.clientY; });
  el.addEventListener('pointerup',e=>{
    if(!on) return; on=false;
    const dx=e.clientX-sx, dy=e.clientY-sy;
    if(Math.max(Math.abs(dx),Math.abs(dy))<22) return;
    g2048Move(Math.abs(dx)>Math.abs(dy) ? (dx>0?'right':'left') : (dy>0?'down':'up'));
  });
  el.addEventListener('pointercancel',()=>{on=false;});
})();

/* ============================================================
   2) 五子棋 15×15：本地启发式棋力，可选「让他真的想一步」
   ============================================================ */
const GOB_N=15;
function gobInit(){
  const g=state.games.gobang;
  if(!g || !Array.isArray(g.board) || g.board.length!==GOB_N*GOB_N || !Array.isArray(g.moves)){
    state.games.gobang={board:new Array(GOB_N*GOB_N).fill(0), moves:[], over:false, winner:0};
    saveGames();
  }
}
function gobBoard(){ return state.games.gobang.board; }
function gobDraw(){
  const cv=$('gobBoard'); if(!cv) return;
  const rect=cv.getBoundingClientRect(); if(!rect.width) return;
  const dpr=window.devicePixelRatio||1, W=rect.width;
  cv.width=Math.round(W*dpr); cv.height=Math.round(W*dpr);
  const c=cv.getContext('2d'); c.scale(dpr,dpr);
  const pad=W/32, step=(W-pad*2)/(GOB_N-1);
  c.fillStyle='#f6dfb8'; c.fillRect(0,0,W,W);
  c.strokeStyle='rgba(150,110,70,.55)'; c.lineWidth=1;
  for(let i=0;i<GOB_N;i++){
    const p=pad+i*step;
    c.beginPath(); c.moveTo(pad,p); c.lineTo(W-pad,p); c.stroke();
    c.beginPath(); c.moveTo(p,pad); c.lineTo(p,W-pad); c.stroke();
  }
  [[3,3],[11,3],[3,11],[11,11],[7,7]].forEach(([x,y])=>{
    c.beginPath(); c.arc(pad+x*step,pad+y*step,2.5,0,7); c.fillStyle='rgba(120,85,55,.6)'; c.fill();
  });
  const b=gobBoard(), last=state.games.gobang.moves.slice(-1)[0];
  b.forEach((v,i)=>{
    if(!v) return;
    const x=i%GOB_N,y=Math.floor(i/GOB_N), px=pad+x*step, py=pad+y*step, r=step*.42;
    const g=c.createRadialGradient(px-r*.3,py-r*.3,r*.15,px,py,r);
    if(v===1){ g.addColorStop(0,'#66606b'); g.addColorStop(1,'#2f2b34'); }
    else { g.addColorStop(0,'#ffffff'); g.addColorStop(1,'#ffc2d6'); }
    c.beginPath(); c.arc(px,py,r,0,7); c.fillStyle=g; c.fill();
    c.strokeStyle=v===1?'rgba(0,0,0,.25)':'rgba(220,140,170,.5)'; c.lineWidth=1; c.stroke();
    if(last&&last.x===x&&last.y===y){ c.beginPath(); c.arc(px,py,r*.32,0,7); c.fillStyle='#ff8fae'; c.fill(); }
  });
  // ★ 作弊「指一步」：粉虚线圈，只画不落子
  const h=state.games.gobang&&state.games.gobang.hint;
  if(cheatOn()&&Array.isArray(h)&&h.length===2&&!b[h[1]*GOB_N+h[0]]){
    const hx=pad+h[0]*step, hy=pad+h[1]*step;
    c.save(); c.setLineDash([4,3]); c.lineWidth=2.5; c.strokeStyle='#ff6f9c';
    c.beginPath(); c.arc(hx,hy,step*.46,0,7); c.stroke();
    c.setLineDash([]); c.fillStyle='#ff6f9c'; c.font='700 10px sans-serif'; c.textAlign='center';
    c.fillText('这里',hx,hy-step*.58); c.restore();
  }
}
function gobStatusMsg(t, tag){
  if(t) $('gobMsg').textContent=t;
  if(tag) $('gobTag').textContent=tag;
}
function gobWinAt(b,x,y,who){
  const dirs=[[1,0],[0,1],[1,1],[1,-1]];
  for(const [dx,dy] of dirs){
    let n=1;
    for(let s=1;s<5;s++){ const nx=x+dx*s,ny=y+dy*s; if(nx<0||ny<0||nx>=GOB_N||ny>=GOB_N||b[ny*GOB_N+nx]!==who) break; n++; }
    for(let s=1;s<5;s++){ const nx=x-dx*s,ny=y-dy*s; if(nx<0||ny<0||nx>=GOB_N||ny>=GOB_N||b[ny*GOB_N+nx]!==who) break; n++; }
    if(n>=5) return true;
  }
  return false;
}
function gobPush(x,y,who){
  const g=state.games.gobang, b=g.board;
  b[y*GOB_N+x]=who; g.moves.push({x,y,who});
  const win=gobWinAt(b,x,y,who);
  if(win){ g.over=true; g.winner=who; }
  saveGames(); gobDraw();
  return win;
}
function gobPlace(x,y){
  const g=state.games.gobang;
  if(g.over || g.board[y*GOB_N+x]) return;
  if(gobPush(x,y,1)){
    gobStatusMsg('你赢啦 🎉','本地棋力 · 不是 AI'+cheatTag());
    gameSay(gameLine('gobLose')); return;
  }
  gobStatusMsg('他在想…','本地棋力 · 不是 AI'+cheatTag());
  setTimeout(gobThink, 380+Math.random()*350);
}
/* 本地启发式：给每个空点算「我若下」的进攻分 + 「堵她」的防守分 */
function gobDirScore(b,x,y,who,dx,dy){
  let n=1, open=0;
  for(const s of [1,-1]){
    let k=1;
    for(;k<5;k++){
      const nx=x+dx*s*k, ny=y+dy*s*k;
      if(nx<0||ny<0||nx>=GOB_N||ny>=GOB_N) break;
      const v=b[ny*GOB_N+nx];
      if(v===who) n++; else { if(v===0) open++; break; }
    }
  }
  if(n>=5) return 100000;
  return n*n*12 + open*open*3;
}
function gobScore(x,y,who){
  const b=gobBoard(); let s=0;
  for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1]]) s+=gobDirScore(b,x,y,who,dx,dy);
  return s + (7-Math.abs(x-7)) + (7-Math.abs(y-7));
}
function gobLocalPick(){
  const b=gobBoard(), best=[], N=GOB_N;
  let top=-1;
  for(let y=0;y<N;y++) for(let x=0;x<N;x++){
    if(b[y*N+x]) continue;
    // 只看已有棋子附近两格，省得全盘 225 点都算
    let near=false;
    for(let dy=-2;dy<=2&&!near;dy++) for(let dx=-2;dx<=2;dx++){
      const nx=x+dx,ny=y+dy;
      if(nx>=0&&ny>=0&&nx<N&&ny<N&&b[ny*N+nx]){ near=true; break; }
    }
    if(!near && b.some(v=>v)) continue;
    const atk=gobScore(x,y,2), def=gobScore(x,y,1);
    const v=Math.max(atk*1.05, def*1.12) + Math.random()*6;
    if(v>top+1e-6){ top=v; best.length=0; best.push([x,y]); }
    else if(Math.abs(v-top)<1e-6) best.push([x,y]);
  }
  return best.length?pick(best):[7,7];
}
async function gobThink(){
  const g=state.games.gobang;
  if(!g || g.over || !$('app-games').classList.contains('active')) return;
  if(g.skip>0){
    g.skip--; saveGames();
    gobStatusMsg('他发呆了一手 · 轮到你 ⚫','✦ 作弊');
    gameSay(gameLine('cheat')); return;
  }
  let pt=null, tag='本地棋力 · 不是 AI'+cheatTag();
  if(state.api.key && state.games.gobangApi){
    tag='AI 想一步 · 每步 1 次请求';
    gobStatusMsg('他在认真想…',tag);
    const r=curRole(), b=gobBoard();
    const free=[]; b.forEach((v,i)=>{ if(!v) free.push(i%GOB_N+','+Math.floor(i/GOB_N)); });
    const extra='你在和她下五子棋（15×15，坐标 0~14）。她执黑先下，你执白。下面这些格子还空着：'+free.slice(0,225).join(' ')+'。只回答一个空位的坐标，格式严格是「x,y」两个数字，不要任何其他文字、不要解释、不要动作标记。';
    const out=await apiText(extra,'（轮到你落子，只回 x,y）',r,null,'game');
    const m=String(out||'').match(/(\d{1,2})\s*[,，\s]\s*(\d{1,2})/);
    if(m){ const x=+m[1],y=+m[2];
      if(x>=0&&y>=0&&x<GOB_N&&y<GOB_N&&!b[y*GOB_N+x]) pt=[x,y]; }
    if(!pt) tag='AI 没给合法落点 · 已回退本地棋力';
  }
  if(!pt){ pt=gobLocalPick(); if(tag.indexOf('回退')<0) tag='本地棋力 · 不是 AI'; }
  const [x,y]=pt;
  if(gobPush(x,y,2)){
    gobStatusMsg('他赢了，再来一局？',tag);
    gameSay(gameLine('gobWin')); return;
  }
  gobStatusMsg('轮到你 ⚫',tag+cheatTag());
  gameSay(gameLine('gobPut'));
}
function gobNew(){
  state.games.gobang={board:new Array(GOB_N*GOB_N).fill(0), moves:[], over:false, winner:0};
  saveGames(); gobDraw(); gobStatusMsg('你先下 ⚫','本地棋力 · 不是 AI'+cheatTag());
  gameSay('这局你先，我不急。');
}
function gobUndo(){
  const g=state.games.gobang, m=g.moves;
  if(!m.length) return;
  const n=Math.min(m.length, m.length%2 ? 1 : 2);   // 落回「轮到我」
  for(let k=0;k<n;k++){ const p=m.pop(); g.board[p.y*GOB_N+p.x]=0; }
  g.over=false; g.winner=0; g.hint=null; saveGames(); gobDraw();
  gobStatusMsg('轮到你 ⚫','本地棋力 · 不是 AI'+cheatTag());
  gameSay('悔一步，慢慢来。');
}
/* ---------- 五子棋作弊（全本地，0 请求） ---------- */
function cheatGobHint(){
  const g=state.games.gobang, b=gobBoard();
  if(g.over){ gameSay('这局已经结束啦'); return; }
  let best=null, top=-1;
  for(let y=0;y<GOB_N;y++) for(let x=0;x<GOB_N;x++){
    if(b[y*GOB_N+x]) continue;
    const v=gobScore(x,y,1)+Math.random()*2;   // 对她（黑）最有利的一手
    if(v>top){ top=v; best=[x,y]; }
  }
  if(!best) return;
  g.hint=best; saveGames(); gobDraw();
  gobStatusMsg('粉圈那一步不错','○ 指一步 · 不替你落子');
  gameSay('…我指一下，还是你自己下。');
}
/* 把他最后一子变成她的：同时修好 moves，悔棋不会乱 */
function cheatGobFlip(){
  const g=state.games.gobang;
  const i=g.moves.findLastIndex?g.moves.findLastIndex(m=>m.who===2):(()=>{for(let k=g.moves.length-1;k>=0;k--)if(g.moves[k].who===2)return k;return -1;})();
  if(i<0){ gameSay('他还没落子呢'); return; }
  const m=g.moves[i]; g.board[m.y*GOB_N+m.x]=1; m.who=1;
  g.hint=null;
  if(gobWinAt(g.board,m.x,m.y,1)){ g.over=true; g.winner=1;
    saveGames(); gobDraw(); gobStatusMsg('你赢啦 🎉','✦ 作弊'); gameSay(gameLine('gobLose')); return; }
  saveGames(); gobDraw(); gobStatusMsg('那颗子归你了','✦ 作弊'); gameSay(gameLine('cheat'));
}
function cheatGobUndoHis(){
  const g=state.games.gobang, m=g.moves;
  if(!m.length){ gameSay('还没有棋可悔'); return; }
  let n=0;
  if(m[m.length-1].who===2) n=1;
  else if(m.length>1&&m[m.length-2].who===2) n=2;
  if(!n){ gameSay('他还没落子呢'); return; }
  while(n--){ const p=m.pop(); g.board[p.y*GOB_N+p.x]=0; }
  g.over=false; g.winner=0; g.hint=null;
  saveGames(); gobDraw(); gobStatusMsg('只悔了他那手 · 轮到你 ⚫','✦ 作弊');
  gameSay('…当作他没下过。');
}
function cheatGobSkip(){
  const g=state.games.gobang;
  g.skip=(g.skip||0)+1; saveGames();
  gobStatusMsg('攒了 '+g.skip+' 手发呆','✦ 作弊'); gameSay(gameLine('cheat'));
}
/* 直接赢：找一条含她棋子最多的 5 连窗口，把这条线补齐成她的五连 */
function cheatGobWin(){
  const g=state.games.gobang, b=gobBoard();
  if(g.over){ gameSay('这局已经赢啦'); return; }
  const dirs=[[1,0],[0,1],[1,1],[1,-1]];
  let best=null, score=-1;
  for(let y=0;y<GOB_N;y++) for(let x=0;x<GOB_N;x++) for(const [dx,dy] of dirs){
    const ex=x+dx*4, ey=y+dy*4;
    if(ex<0||ey<0||ex>=GOB_N||ey>=GOB_N) continue;
    const cells=[]; let mine=0, blocked=0;
    for(let s=0;s<5;s++){ const i=(y+dy*s)*GOB_N+(x+dx*s); cells.push(i);
      if(b[i]===1) mine++; else if(b[i]===2) blocked++; }
    const sc=mine*3-blocked;
    if(sc>score){ score=sc; best=cells; }
  }
  if(!best) return;
  const added=[];
  best.forEach(i=>{ if(b[i]!==1){ b[i]=1; added.push(i); } });
  // 重建 moves：被顶掉/改色的旧记录按棋盘修正，新增的补在末尾
  g.moves=g.moves.filter(m=>b[m.y*GOB_N+m.x]!==0).map(m=>({x:m.x,y:m.y,who:b[m.y*GOB_N+m.x]}));
  const has=new Set(g.moves.map(m=>m.y*GOB_N+m.x));
  added.forEach(i=>{ if(!has.has(i)) g.moves.push({x:i%GOB_N,y:Math.floor(i/GOB_N),who:1}); });
  g.over=true; g.winner=1; g.hint=null; g.skip=0;
  saveGames(); gobDraw();
  gobStatusMsg('连成五个，你赢啦 🎉','★ 直接赢 · ✦ 作弊');
  gameSay(gameLine('gobLose'));
}

(function bindGobTap(){
  const cv=document.getElementById('gobBoard'); if(!cv||cv.dataset.bound) return;
  cv.dataset.bound='1';
  cv.addEventListener('click',e=>{
    const r=cv.getBoundingClientRect(); if(!r.width) return;
    const pad=r.width/32, step=(r.width-pad*2)/(GOB_N-1);
    const x=Math.round((e.clientX-r.left-pad)/step), y=Math.round((e.clientY-r.top-pad)/step);
    if(x>=0&&y>=0&&x<GOB_N&&y<GOB_N) gobPlace(x,y);
  });
})();

/* ============================================================
   3) 扫雷：每局随机布雷（首点后才生成），纯本机 0 请求，战绩随存档走
   ★ 每局重抽雷位，不复用上局图；可存/复用一张雷图，但默认永远随机
   ============================================================ */
const MINE_LEVELS={easy:{n:9,m:10},mid:{n:12,m:22},hard:{n:16,m:40}};
let mineTimer=null, minePress=null, mineLong=false;
function mineState(){
  if(!state.games.mine || typeof state.games.mine!=='object') state.games.mine={};
  const m=state.games.mine;
  if(!MINE_LEVELS[m.level]) m.level='easy';
  if(!Array.isArray(m.best)) { if(!m.best||typeof m.best!=='object') m.best={}; }
  return m;
}
function mineNeighbors(i,n){
  const x=i%n,y=Math.floor(i/n),out=[];
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
    if(!dx&&!dy) continue;
    const nx=x+dx,ny=y+dy;
    if(nx>=0&&nx<n&&ny>=0&&ny<n) out.push(ny*n+nx);
  }
  return out;
}
function mineLay(safe, fixed){
  const m=mineState(), n=m.n, total=n*n;
  let pos;
  if(fixed) pos=fixed.slice();
  else{
    const ban=new Set([safe].concat(mineNeighbors(safe,n)));
    const pool=[]; for(let i=0;i<total;i++) if(!ban.has(i)) pool.push(i);
    for(let i=pool.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=pool[i]; pool[i]=pool[j]; pool[j]=t; }
    pos=pool.slice(0,m.mines);
  }
  const set=new Set(pos);
  m.cells.forEach((c,i)=>{ c.m=set.has(i)?-1:mineNeighbors(i,n).filter(k=>set.has(k)).length; });
  m.laid=pos.slice();
  m.started=true; m.t0=Date.now();
}
function mineInit(){
  const m=mineState();
  const cfg=MINE_LEVELS[m.level];
  if(!Array.isArray(m.cells)||m.cells.length!==cfg.n*cfg.n||m.n!==cfg.n){ mineNew(m.level); }
  if(mineTimer) clearInterval(mineTimer);
  mineTimer=setInterval(()=>{
    if(state.games.tab!=='mine') return;
    const el=$('mineTime'); if(!el) return;
    const g=mineState();
    el.textContent=(g.started&&!g.over?Math.floor((Date.now()-g.t0)/1000):(g.elapsed||0))+'s';
  },250);
  bindMinePress();
}
function mineNew(level, useSaved){
  const m=mineState();
  const lv=MINE_LEVELS[level]?level:(m.level||'easy');
  const cfg=MINE_LEVELS[lv];
  m.level=lv; m.n=cfg.n; m.mines=cfg.m;
  m.cells=Array.from({length:cfg.n*cfg.n},()=>({m:0,o:false,f:false}));
  m.started=false; m.over=false; m.win=false; m.t0=0; m.elapsed=0; m.flagMode=false;
  m.laid=null; m.fixed=false; m.cheated=false;
  if(useSaved && m.saved && m.saved.level===lv && Array.isArray(m.saved.pos) && m.saved.pos.length===cfg.m){
    mineLay(null,m.saved.pos.slice());
    m.fixed=true; m.started=false; m.t0=0;   // 存图：等首点再计时，雷位不再重抽
  }
  saveGames(); mineRender();
  const rs=$('mineResult'); if(rs) rs.textContent='点第一格才布雷，每局都不一样';
}
function mineSaveLayout(){
  const m=mineState(), st=$('mineResult');
  if(!m.laid){ if(st) st.textContent='先点开第一格，布好雷才能存这张图'; return; }
  m.saved={level:m.level,pos:m.laid.slice()}; saveGames();
  if(st) st.textContent='这张雷图存好了（本机，可不用）';
}
function mineUseSaved(){
  const m=mineState(), st=$('mineResult');
  if(!m.saved){ if(st) st.textContent='还没存过雷图，先点「📌 存这张图」'; return; }
  mineNew(m.saved.level,true);
  if(st) st.textContent='用回了存的那张图，其他局照样随机';
}
function mineFlagMode(v){
  const m=mineState(); m.flagMode=!!v; saveGames(); mineRender();
}
function mineFlag(i){
  const m=mineState(),c=m.cells[i];
  if(!c||c.o||m.over) return;
  c.f=!c.f; saveGames(); mineRender();
}
function mineOpen(i){
  const m=mineState(),c=m.cells[i];
  if(!c||c.o||c.f||m.over) return;
  if(!m.started){
    if(m.fixed&&m.laid){ m.started=true; m.t0=Date.now(); }
    else mineLay(i);
  }
  c.o=true;
  if(c.m===-1){ mineLose(); return; }
  if(c.m===0){
    const stack=[i],seen=new Set([i]);
    while(stack.length){
      const k=stack.pop();
      mineNeighbors(k,m.n).forEach(nb=>{
        const cc=m.cells[nb];
        if(!cc.o&&!cc.f&&cc.m!==-1&&!seen.has(nb)){
          cc.o=true; seen.add(nb); if(cc.m===0) stack.push(nb);
        }
      });
    }
  }
  mineCheckWin(); saveGames(); mineRender();
}
function mineTap(i){
  const m=mineState(); if(m.over) return;
  const c=m.cells[i]; if(!c) return;
  if(c.o){ mineChord(i); return; }
  if(m.flagMode){ mineFlag(i); return; }
  mineOpen(i);
}
function mineChord(i){
  const m=mineState(),c=m.cells[i];
  if(!c.o||!c.m||m.over) return;
  const nb=mineNeighbors(i,m.n);
  if(nb.filter(k=>m.cells[k].f).length!==c.m) return;
  nb.forEach(k=>{ if(!m.cells[k].f&&!m.cells[k].o) mineOpen(k); });
}
function mineCheckWin(){
  const m=mineState();
  if(!m.started || m.over) return;
  if(!m.cells.every(c=>c.m===-1||c.o)) return;
  m.over=true; m.win=true; m.elapsed=Math.floor((Date.now()-m.t0)/1000);
  const prev=m.best[m.level], isBest=(!prev||m.elapsed<prev)&&!m.cheated;
  if(isBest) m.best[m.level]=m.elapsed;
  m.winN=(m.winN||0)+1; saveGames(); mineRender(); mineReact(true,isBest,m.elapsed);
}
function mineLose(){
  const m=mineState(); m.over=true; m.win=false;
  m.elapsed=Math.floor((Date.now()-(m.t0||Date.now()))/1000);
  m.cells.forEach(c=>{ if(c.m===-1) c.o=true; });
  m.loseN=(m.loseN||0)+1; saveGames(); mineRender(); mineReact(false,false,0);
}
function mineReact(win,isBest,sec){
  gameSay(gameLine(win?'mineWin':'mineLose')+(win?('（'+sec+' 秒'+(isBest?' · 新纪录':'')+'）'):''));
  const st=$('mineResult');
  if(st) st.textContent=win?('全清啦，'+sec+' 秒'+(isBest?' · 新纪录':'')):'踩到雷了，点「换一张图」再来';
  // 只在破纪录 + 开关开 + 接了 API 时，最多 1 次请求
  if(win&&isBest&&state.api.key&&state.games.recordApi) mineRecordApi(sec);
}
async function mineRecordApi(sec){
  const out=await apiText('她刚在扫雷里用 '+sec+' 秒破了自己这个难度的最快纪录。请用这个角色的人设、说话风格和口癖，轻轻接一句、一两句口语中文，别解释规则、别提 API、别用动作标记。',
    '（她在小游戏里破了纪录，轻轻接一句）',curRole(),null,'game');
  if(out) gameSay(String(out).replace(/\[\[[\s\S]*?\]\]/g,'').trim().slice(0,120));
}
function mineRender(){
  const box=$('mineBoard'); if(!box) return;
  const m=mineState();
  box.style.gridTemplateColumns='repeat('+m.n+',1fr)';
  box.className='mine-board lv'+m.level;
  box.innerHTML=m.cells.map((c,i)=>{
    const cls='mine-cell'+(c.o?' op':'')+(c.f?' fl':'')+(c.o&&c.m===-1?' boom':'')+(c.o&&c.m>0?' n'+c.m:'');
    let txt='';
    if(c.f) txt='✦';
    else if(c.o){ if(c.m===-1) txt='✕'; else if(c.m) txt=String(c.m); }
    return '<div class="'+cls+'" data-mi="'+i+'" onclick="mineTap('+i+')">'+txt+'</div>';
  }).join('');
  const st=$('mineStat');
  if(st) st.textContent='通关 '+(m.winN||0)+' · 踩雷 '+(m.loseN||0)+' · 最快 '+(m.best[m.level]?(m.best[m.level]+' 秒'):'—')
    +' · 旗 '+m.cells.filter(c=>c.f).length+'/'+m.mines+' · '+(m.flagMode?'标旗中':'点开中');
  const fm=$('mineFlagBtn'); if(fm) fm.textContent=m.flagMode?'点开中（点一下切回）':'标旗模式';
  const lv=$('mineLevel'); if(lv) lv.value=m.level;
  bindMinePress();
}
function bindMinePress(){
  const box=$('mineBoard'); if(!box||box.dataset.bound) return;
  box.dataset.bound='1';
  const clear=()=>{ if(minePress){ clearTimeout(minePress); minePress=null; } };
  box.addEventListener('touchstart',e=>{
    const el=e.target.closest&&e.target.closest('[data-mi]'); if(!el) return;
    mineLong=false; clear();
    minePress=setTimeout(()=>{ mineLong=true; mineFlag(+el.dataset.mi); },420);
  },{passive:true});
  ['touchmove','touchend','touchcancel'].forEach(ev=>box.addEventListener(ev,clear,{passive:true}));
  box.addEventListener('click',e=>{ if(mineLong){ e.stopPropagation(); e.preventDefault(); mineLong=false; } },true);
}
/* 作弊：只改本机雷图，不算纪录、不触发请求 */
function cheatMineFlag(){
  const m=mineState(); const cand=m.cells.map((c,i)=>({c,i})).filter(x=>x.c.m===-1&&!x.c.f&&!x.c.o);
  if(!cand.length) return; const t=pick(cand); t.c.f=true; m.cheated=true;
  saveGames(); mineRender(); gameSay('…这颗，我替你标了。');
}
function cheatMineOpen(){
  const m=mineState(); const cand=m.cells.map((c,i)=>({c,i})).filter(x=>x.c.m!==-1&&!x.c.o&&!x.c.f);
  if(!cand.length) return; m.cheated=true; mineOpen(pick(cand).i);
}
function cheatMineRevive(){
  const m=mineState(); if(!m.over||m.win) return;
  m.cells.forEach((c,i)=>{ if(c.m===-1){ c.o=false; c.f=false; } });
  m.over=false; m.win=false; m.cheated=true; saveGames(); mineRender();
  gameSay('…当没踩到，继续。');
}

/* ============================================================
   4) 一起养：每天一次互动，阶段按天数推进，断签不惩罚、不降温
   ★ 0 请求；阶段变化可选 1 次 API（默认关）；手动存回忆卡
   ============================================================ */
const GROW_STAGES=[{d:0,e:'🌰',name:'一颗小种子'},{d:1,e:'🌱',name:'发芽了'},{d:3,e:'🌿',name:'长叶了'},
  {d:6,e:'🌷',name:'结了花苞'},{d:10,e:'🌸',name:'开花了'},{d:16,e:'🍓',name:'结小果子'}];
const GROW_ACTS=[['water','✦ 浇点水'],['talk','♡ 说句话'],['song','♪ 听首歌']];
function growState(){
  if(!state.games.grow||typeof state.games.grow!=='object') state.games.grow={};
  const g=state.games.grow;
  if(typeof g.days!=='number') g.days=0;
  if(!Array.isArray(g.log)) g.log=[];
  return g;
}
function growStageOf(days){ let s=0; GROW_STAGES.forEach((x,i)=>{ if(days>=x.d) s=i; }); return s; }
function growToday(){ return dateKey(new Date()); }
let growLogAll=false;
function growRender(){
  const g=growState(), st=growStageOf(g.days), cur=GROW_STAGES[st], next=GROW_STAGES[st+1], done=g.today===growToday();
  const art=$('growArt'); if(art) art.textContent=cur.e;
  const tt=$('growTitle'); if(tt) tt.textContent='一起养了 '+g.days+' 天 · '+cur.name;
  const sub=$('growSub');
  if(sub) sub.textContent=next?('再陪它 '+(next.d-g.days)+' 天，就'+next.name):'已经长成我们的小果子啦';
  const bar=$('growBar');
  if(bar){ const a=GROW_STAGES[st].d, b=next?next.d:GROW_STAGES[st].d;
    bar.style.width=(next?Math.min(100,Math.round((g.days-a)/Math.max(1,b-a)*100)):100)+'%'; }
  const btn=$('growBtns');
  if(btn) btn.innerHTML=GROW_ACTS.map(([k,t])=>
    '<button class="btn '+(done?'ghost ':'')+'mini grow-care" '+(done?'disabled':'')+' onclick="growCare(\''+k+'\')">'+t+'</button>').join('');
  const day=$('growDay'); if(day) day.textContent=done?'今天已经陪过它啦，明天再来':'今天还没陪它，点一下就好';
  const log=$('growLog');
  if(log){
    const arr=growLogAll?g.log:g.log.slice(0,5);
    log.innerHTML=arr.length?arr.map(x=>{
      const a=GROW_ACTS.find(y=>y[0]===x.k)||GROW_ACTS[0];
      return '<div class="grow-line"><span>'+esc(x.d)+'</span><span>'+esc(a[1])+'</span><span>'+esc(GROW_STAGES[x.stage]?GROW_STAGES[x.stage].name:'')+'</span></div>';
    }).join(''):'<div class="grow-line"><span>还没有记录，今天开始吧</span></div>';
  }
  const more=$('growMore'); if(more) more.textContent=growLogAll?'收起':'展开全部（共 '+g.log.length+' 条）';
}
function growCare(kind){
  const g=growState(), today=growToday();
  if(g.today===today){ gameSay('今天已经陪过它啦，明天再来，不急。'); return; }
  const before=growStageOf(g.days);
  g.today=today; g.days++;
  const after=growStageOf(g.days);
  g.log.unshift({d:today,k:kind,stage:after}); if(g.log.length>60) g.log.length=60;
  saveGames(); growRender();
  const note=$('growStageNote');
  if(after>before){
    gameSay(gameLine('growStage')+'（'+GROW_STAGES[after].name+'）');
    if(note) note.textContent='✦ 今天'+GROW_STAGES[after].name+'了，想留一张回忆卡可以点下面';
    if(state.games.growApi&&state.api.key) growStageApi(GROW_STAGES[after].name);
  }else{
    gameSay(gameLine('growCare'));
    if(note) note.textContent='';
  }
}
async function growStageApi(name){
  const out=await apiText('她和你一起养的小盆栽今天'+name+'了，已经一起陪了 '+growState().days+' 天。请用这个角色的人设、说话风格和口癖，轻轻接一句、一两句口语中文，别提 API、别用动作标记。',
    '（一起养的小盆栽长大了，轻轻接一句）',curRole(),null,'game');
  if(out) gameSay(String(out).replace(/\[\[[\s\S]*?\]\]/g,'').trim().slice(0,120));
}
function growMemory(){
  const g=growState(), name=(curRole()&&curRole().name)||'他';
  state.memories.unshift({id:'m_'+Date.now()+'_grow', date:growToday(),
    text:'「'+name+'」和我的小盆栽：'+GROW_STAGES[growStageOf(g.days)].name+'（一起养了 '+g.days+' 天）', imgKey:''});
  save(LS.memories,state.memories); renderUs(); renderDeskWidgets();
  const st=$('growStageNote'); if(st) st.textContent='存好啦，回忆卡里多了一张';
}
function growToggleLog(){ growLogAll=!growLogAll; growRender(); }
function cheatGrowDay(){
  const g=growState(), before=growStageOf(g.days);
  g.days=Math.max(0,g.days+1); g.today=''; g.log.unshift({d:'作弊',k:'water',stage:growStageOf(g.days)});
  saveGames(); growRender(); gameSay('…悄悄多陪了一天。');
  const note=$('growStageNote'); if(note&&growStageOf(g.days)>before) note.textContent='✦ 用作弊推进到了'+GROW_STAGES[growStageOf(g.days)].name;
}
function cheatGrowBack(){
  const g=growState(); g.days=Math.max(0,g.days-1); g.today=''; g.log.shift();
  saveGames(); growRender(); gameSay('退回一天，慢慢来。');
}

/* ============================================================
   13g. ★ 批次9：桌面重构
   自由栅格（12 列、卡片尺寸/顺序自排、长按拖拽）、胶囊 dock、真机全屏。
   ★ 全部做成「开关 + 预设」，默认仍是原来的 4×4 分页；布局只存顺序与尺寸，
     用 grid dense 自动流排，不写死绝对坐标，天然不重叠、不照搬任何现成桌面。
   ============================================================ */
const FREE_DOCK_DEFAULT = ['chat','photos','music','settings'];
const FREE_SIZES = [[1,1],[2,1],[2,2]];   // 小卡 / 横卡 / 大卡
const FREE_ROWS = 10;                       // ★ 每页固定 10 行，刚好一屏，放不下自动去下一页
/* ============================================================
   ★ 文游 App：独立剧本本 / 独立提示词链 / 本机进度本
   世界观是入场券，进度与判定本机算；接了 API 才每回合 1 次请求。
   不读聊天人设、恒定亲密、口癖、相册记忆、连发规则，不进聊天提示词。
   ============================================================ */
const STORY_MODES=[['free','自由输入（文字冒险）'],['choices','旁白＋选项（攻略 / IF 分支）'],['mixed','混合（旁白＋选项，也能自己写）']];
function storyBooks(){ return state.storyScripts||[]; }
function storyCur(){ if(!state.storyState) return null; return storyBooks().find(x=>x.id===state.storyState.id)||null; }
function storyToggleAi(on){ state.opts.storyAi=!!on; save(LS.opts,state.opts); storyStatus(state.opts.storyAi?'已开：接了 API 才每回合 1 次请求，失败会明确回退本机模拟':'已关：全程本机模拟，0 请求'); }
function storyStatus(t){ const e=$('storyStatus'); if(e) e.textContent=t; }
function storyGoList(){
  $('storyList').classList.remove('off'); $('storyPlay').classList.add('off'); renderStoryList();
}
function renderStory(){
  renderStoryList();
  $('storyAiOn').checked=!!state.opts.storyAi;
  if(state.storyState && storyCur()) storyShowPlay(); else storyGoList();
}
function renderStoryList(){
  const box=$('storyBooks'); if(!box) return;
  const bs=storyBooks();
  box.innerHTML = bs.length ? bs.map(b=>`
    <div class="story-book"><div class="sb-hd"><span>${esc(b.name||'未命名剧本')}</span>
      <span class="sb-tag">${esc((STORY_MODES.find(m=>m[0]===(b.mode||'mixed'))||STORY_MODES[2])[1].split('（')[0])}</span></div>
      <div class="sb-desc">${esc((b.world||'（没写世界观，直接用开场开局）').slice(0,160))}</div>
      <div class="row" style="margin-top:8px;flex-wrap:wrap;gap:5px">
        <button class="btn mini" onclick="startStory('${esc(b.id)}')">▶ 开始</button>
        <button class="btn ghost mini" onclick="openStoryForm('${esc(b.id)}')">编辑</button>
        <button class="btn ghost mini" onclick="deleteStory('${esc(b.id)}')">删除</button>
        ${state.storyState&&state.storyState.id===b.id?'<span class="hint" style="font-size:10px">· 有进行中的进度</span>':''}</div></div>`).join('')
    : '<div class="hint">还没有剧本。点「✎ 新建剧本」，或「📖 从世界书生成」把已有的世界书一键变成剧本。</div>';
  const sel=$('storyWorldPick');
  if(sel) sel.innerHTML='<option value="">选一套世界书…</option>'+(state.worlds||[]).map(w=>`<option value="${esc(w.id)}">${esc(w.name)}</option>`).join('');
}
function openStoryForm(id){
  const b=id?storyBooks().find(x=>x.id===id):null;
  state.storyEdit=id||null;
  $('storyFormTitle').textContent=b?'编辑剧本':'新建剧本';
  $('sfName').value=b?(b.name||''):'';
  $('sfWorld').value=b?(b.world||''):'';
  $('sfRules').value=b?(b.rules||''):'';
  $('sfView').value=b?(b.view||''):'';
  $('sfOpen').value=b?(b.open||''):'';
  $('sfMode').value=b?(b.mode||'mixed'):'mixed';
  $('sfVars').value=b?((b.vars||[]).join('、')):'';
  $('storyFormBox').classList.add('on');
}
function closeStoryForm(){ $('storyFormBox').classList.remove('on'); }
function saveStoryForm(){
  const b={ id: state.storyEdit || ('st_'+Date.now()+Math.floor(Math.random()*1000)),
    name:($('sfName').value||'').trim()||'未命名剧本',
    world:($('sfWorld').value||'').trim(), rules:($('sfRules').value||'').trim(),
    view:($('sfView').value||'').trim(), open:($('sfOpen').value||'').trim(),
    mode:$('sfMode').value||'mixed',
    vars:($('sfVars').value||'').split(/[、,，\s]+/).map(x=>x.trim()).filter(Boolean).slice(0,10)};
  if(!state.storyScripts) state.storyScripts=[];
  if(state.storyEdit){ const i=state.storyScripts.findIndex(x=>x.id===state.storyEdit); if(i>=0) state.storyScripts[i]=b; }
  else state.storyScripts.push(b);
  save(LS.storyscripts,state.storyScripts); closeStoryForm(); renderStoryList();
  storyStatus('剧本「'+b.name+'」存好了');
}
function deleteStory(id){
  if(!confirm('删掉这个剧本？进行中的进度也会一起清掉。')) return;
  state.storyScripts=(state.storyScripts||[]).filter(x=>x.id!==id);
  if(state.storyState&&state.storyState.id===id){ state.storyState=null; save(LS.storystate,null); }
  save(LS.storyscripts,state.storyScripts); renderStoryList(); storyStatus('删掉了');
}
function storyFromWorldPrompt(){
  const ws=state.worlds||[]; if(!ws.length){ storyStatus('还没有世界书，去「设置 → API 与角色 → 世界书」加一套，或直接新建剧本'); return; }
  const pick=$('storyWorldPick');
  const w=(pick&&ws.find(x=>x.id===pick.value))||ws[0];
  if(pick&&pick.value) pick.value='';
  const b={id:'st_'+Date.now(),name:(w.name||'世界书')+' · 文游',world:(w.text||w.content||'').slice(0,1200),
    rules:'',view:(w.myRole?('我扮演：'+w.myRole):''),open:'',mode:'mixed',vars:[]};
  state.storyScripts.push(b); save(LS.storyscripts,state.storyScripts);
  renderStoryList(); storyStatus('已从世界书「'+(w.name||'')+'」生成一份剧本，可再编辑规则/视角/开场');
  openStoryForm(b.id);
}
function newStoryState(b){
  const vars={}; (b.vars||[]).forEach(v=>vars[v]=0);
  return {id:b.id, turn:0, vars, log:[], choices:[], narr:'', summary:'', checkpoint:null, roll:null};
}
function startStory(id){
  const b=storyBooks().find(x=>x.id===id); if(!b) return;
  const keep=state.storyState&&state.storyState.id===id&&state.storyState.log.length;
  if(!keep) state.storyState=newStoryState(b);
  save(LS.storystate,state.storyState);
  storyShowPlay();
  if(!state.storyState.log.length) storyAdvance('',true);
}
function storyShowPlay(){
  $('storyList').classList.add('off'); $('storyPlay').classList.remove('off');
  storyRenderPlay();
}
function storyRenderPlay(){
  const b=storyCur(), st=state.storyState; if(!b||!st) return;
  $('storyTitle').textContent=b.name||'未命名剧本';
  $('storyMeta').textContent='第 '+st.turn+' 回合 · '+(state.opts.storyAi&&state.api.key?'AI 叙事（每回合 1 次请求）':'本机模拟 · 0 请求')+(st.roll?(' · 上次掷点 '+st.roll):'');
  $('storyVars').innerHTML=Object.keys(st.vars||{}).length
    ? Object.entries(st.vars).map(([k,v])=>`<span>${esc(k)} ${v}</span>`).join('')
    : '<span class="hint" style="background:none">没设变量</span>';
  const stage=$('storyStage');
  stage.innerHTML=(st.narr?`<span class="s-narr">${esc(st.narr)}</span>`:'<span class="hint">还没开场，点「推进」或自己写一句。</span>')
    +(st.summary&&st.turn>1?`<span class="s-me">（前情：${esc(st.summary.slice(0,90))}）</span>`:'');
  $('storyChoices').innerHTML=(st.choices||[]).map((c,i)=>`<button onclick="storyPick(${i})">${String.fromCharCode(65+i)}. ${esc(c)}</button>`).join('');
}
/* 独立提示词：稳定前缀（世界观/规则/视角/格式）＋ 本轮补充（回合/变量/摘要/玩家动作） */
function storyStable(b){
  return [
    '【文游主持】你在主持一场文字游戏。只写这一回合的叙事，不解释规则、不提 AI、不跳出剧本、不复述本条指令。',
    '【世界观】'+(b.world||'自由世界，按开场自然展开。'),
    '【玩法规则】'+(b.rules||'按世界观自然推进，保持人物一致，不擅自替玩家做决定。'),
    '【视角】'+(b.view||'第二人称写玩家所见，其余角色由你扮演。'),
    '【输出格式】先写 2~4 句叙事；'+(b.mode==='free'?'不列选项。':'再另起一行写「选项：」并用 ||| 分隔 2~3 个简短选项，每项不超过 18 字。')
      +' 需要改变量时，在末尾另起一行写 {{变量:名:+1}}（只能改已列出的变量，可写多条），没有变化就不写。',
    '【变量清单】'+((b.vars||[]).length?(b.vars||[]).join('、'):'（无）')
  ].join('\n');
}
function storyTurnText(st,input,roll){
  const vs=Object.entries(st.vars||{}).map(([k,v])=>k+'='+v).join('，')||'无';
  return [
    '【当前状态】第 '+(st.turn+1)+' 回合。变量：'+vs+'。'+(roll!=null?('本回合本机掷点结果：'+roll+'（请把它当作判定依据之一）。'):''),
    st.summary?('【前情摘要】'+st.summary.slice(0,220)):'',
    input?('【玩家这一回合】'+String(input).slice(0,220)):'【玩家这一回合】开局，请从开场写起。',
    (st.narr&&input)?'【上一回合叙事】'+st.narr.slice(0,180):''
  ].filter(Boolean).join('\n');
}
async function storyFetch(sys,user){
  if(!state.api.key) return null;
  try{
    const base=(state.api.base||API_DEFAULT.base).replace(/\/+$/,'');
    const res=await fetch(base+'/chat/completions',{method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+state.api.key},
      body:JSON.stringify({model:state.api.model||API_DEFAULT.model,
        messages:[{role:'system',content:sys},{role:'user',content:user}],temperature:0.85})});
    const data=await res.json();
    const out=(data.choices&&data.choices[0]&&data.choices[0].message.content||'').trim()||'';
    usageLog('story',(sys+user).length,data,out);
    return out||null;
  }catch(e){ return null; }
}
const STORY_LOCAL=[
 '夜色慢慢压下来，风从半开的窗掠过。你还没想好先说什么，对方已经看过来。',
 '走廊尽头有盏灯忽明忽暗。你往前走了一步，脚步声比预想中更清楚。',
 '桌上的杯子还温着。他把话停在半句，像是在等你自己开口。',
 '雨停了一会儿，街面映着浅浅的光。这一回合，什么都没有被说破。',
 '翻开的那页纸上只写了一行字。你把它读了第二遍，才发觉语气不太一样。'
];
function storyLocalText(b,st,input){
  const line=STORY_LOCAL[st.turn%STORY_LOCAL.length];
  const ch=(b.mode==='free')?[]:['继续问下去','先不说话，看看他','换个话题'];
  return line+(input?('\n（你：'+String(input).slice(0,60)+'）'):'')+(ch.length?('\n选项：'+ch.join(' ||| ')):'');
}
function storyParse(out,b){
  let txt=String(out||'').trim(), vars={};
  txt=txt.replace(/\{\{变量[:：]([^:：}]+)[:：]([+-]?\d+)\}\}/g,(_,k,v)=>{ vars[String(k).trim()]=parseInt(v,10)||0; return ''; });
  let choices=[];
  const ix=txt.search(/(?:^|\n)\s*选项[:：]/);
  if(ix>=0){
    const seg=txt.slice(ix).replace(/^\s*\n?\s*选项[:：]\s*/,'');
    choices=seg.split(/\|\|\|/).map(x=>x.replace(/^\s*[A-Da-d0-9.、)\s]+/,'').trim()).filter(Boolean).slice(0,3);
    txt=txt.slice(0,ix).trim();
  }
  if(b.mode==='free') choices=[];
  return {narr:txt.slice(0,700)||'（这一回合没有写出叙事，换个说法再推进试试。）', choices, vars};
}
async function storyAdvance(input, opening){
  const b=storyCur(), st=state.storyState; if(!b||!st) return;
  const text=opening?'':((typeof input==='string'&&input)?input:($('storyInput').value||'').trim());
  if($('storyInput')) $('storyInput').value='';
  const sys=storyStable(b), user=storyTurnText(st,text,st.roll);
  let out=null, src='本机模拟';
  if(state.opts.storyAi && state.api.key){ out=await storyFetch(sys,user); if(out) src='AI 叙事'; }
  const parsed=storyParse(out||storyLocalText(b,st,text),b);
  st.turn++;
  if(text) st.log.push({t:st.turn,who:'me',text:String(text).slice(0,200)});
  st.log.push({t:st.turn,who:'narr',text:parsed.narr,src});
  if(st.log.length>120) st.log=st.log.slice(-120);
  st.narr=parsed.narr; st.choices=parsed.choices; st.roll=null;
  Object.entries(parsed.vars).forEach(([k,v])=>{ if(k in st.vars) st.vars[k]+=v; });
  st.summary=(st.summary+' '+parsed.narr).trim().slice(-240);
  save(LS.storystate,st); storyRenderPlay();
  storyStatus(src==='AI 叙事'?'这一回合 1 次请求 · 变量与判定本机算':'本机模拟 · 0 请求（没接 API / 没开开关 / 请求失败，明确回退）');
}
function storyPick(i){
  const st=state.storyState; if(!st||!st.choices[i]) return;
  storyAdvance(st.choices[i]);
}
function storyRoll(){
  const st=state.storyState; if(!st) return;
  st.roll=1+Math.floor(Math.random()*20); save(LS.storystate,st);
  storyStatus('掷出 '+st.roll+'（本机随机，不花请求）；下一回合会把结果交给叙事'); storyRenderPlay();
}
function storySaveCheckpoint(){
  const st=state.storyState; if(!st) return;
  st.checkpoint=JSON.parse(JSON.stringify({turn:st.turn,vars:st.vars,log:st.log.slice(),narr:st.narr,choices:st.choices,summary:st.summary}));
  save(LS.storystate,st); storyStatus('第 '+st.turn+' 回合存好了，回档会从这里重来');
}
function storyRewind(){
  const st=state.storyState; if(!st||!st.checkpoint){ storyStatus('还没有存档点，先点「📌 存档」'); return; }
  Object.assign(st,JSON.parse(JSON.stringify(st.checkpoint))); st.roll=null;
  save(LS.storystate,st); storyRenderPlay(); storyStatus('回到第 '+st.turn+' 回合');
}
function storyShowLog(){
  const st=state.storyState; if(!st) return;
  const txt=st.log.map(x=>(x.who==='me'?('【我 · 第'+x.t+'回合】'+x.text):('【第'+x.t+'回合 · '+(x.src||'')+'】'+x.text))).join('\n\n');
  alert(txt.slice(0,3500)||'还没有日志');
}

const BUILD_TAG = 'v73 · 特别日子的信';       // ★ 只用于设置里自查加载的是哪一版，不进提示词、不进存档
function freeCardKey(kind,id){ return kind+':'+id; }
function freeAppList(){ return iconCfg().filter(i=>!(i.app==='weather'&&state.wx.hidden)); }
function freeWdgList(){ return (state.widgets||[]).slice(0,3).filter(id=>WIDGETS.some(w=>w.id===id)); }
function normFreeLayout(raw){
  if(!raw || !Array.isArray(raw.order)) return normFreeLayout(defaultFreeLayout());
  const apps=freeAppList(), wdgs=freeWdgList();
  const valid=new Set(apps.map(i=>freeCardKey('app',i.app)).concat(wdgs.map(id=>freeCardKey('wdg',id))));
  const seen=new Set(), order=[];
  // 显式移走的卡记在 hidden 里，别在下面自动补齐时又冒出来
  const hidden=new Set((Array.isArray(raw&&raw.hidden)?raw.hidden:[]).filter(k=>typeof k==='string'&&valid.has(k)));
  (Array.isArray(raw&&raw.order)?raw.order:[]).forEach(o=>{
    if(!o||typeof o.key!=='string') return;
    if(o.key.startsWith('gap:')){ order.push({key:'gap:'+([1,2].includes(+o.h)?+o.h:1),w:12,h:[1,2].includes(+o.h)?+o.h:1}); return; }
    if(!valid.has(o.key)||seen.has(o.key)) return;
    const w=[1,2].includes(+o.w)?+o.w:1, h=[1,2].includes(+o.h)?+o.h:1;
    if(w===1&&h===2) return;                 // 不支持的竖长卡，回退小卡
    const item={key:o.key,w,h};
    // ★ 自由摆位：带合法固定坐标的卡保留 pos，其余仍按自动流排
    const pos=freePos(Object.assign({},item,{pos:o.pos}));
    if(pos) item.pos=pos;
    order.push(item); seen.add(o.key);
  });
  // 新装的 App / 新勾的小组件自动补到末尾，旧存档也不会丢东西
  wdgs.forEach(id=>{ const k=freeCardKey('wdg',id); if(!seen.has(k)&&!hidden.has(k)){ order.push({key:k,w:2,h:2}); seen.add(k); } });
  apps.forEach(i=>{ const k=freeCardKey('app',i.app); if(!seen.has(k)&&!hidden.has(k)){
    order.push({key:k,w:i.app==='chat'?2:1,h:i.app==='chat'?2:1}); seen.add(k); } });
  const dock=(Array.isArray(raw&&raw.dock)?raw.dock:FREE_DOCK_DEFAULT)
    .filter(a=>apps.some(i=>i.app===a)).slice(0,4);
  const round=[14,22,30].includes(+(raw&&raw.round))?+(raw.round):22;
  return {v:3, order, dock:dock.length?dock:FREE_DOCK_DEFAULT.filter(a=>apps.some(i=>i.app===a)), round, hidden:[...hidden]};
}
function freeLayout(){
  // ★ 旧版把卡片塞满的排法自动换成疏落分组（保留 dock / 圆角 / 移走的卡）
  const L=state.deskLayout;
  if(L && Array.isArray(L.order) && L.v!==3){
    const keys=(L.order||[]).map(o=>o&&o.key);
    if(!keys.some(k=>String(k).startsWith('gap:'))){
      // 最早那版「把缝隙全填满」的布局 → 换成疏落分组
      const d=defaultFreeLayout();
      state.deskLayout=Object.assign({},d,{dock:L.dock||d.dock,round:L.round||d.round,
        hidden:(L.hidden||[]).slice()});
    }else{
      state.deskLayout=Object.assign({},L,{v:3});   // 你自己排过的，一律不动
    }
    save(LS.desklayout,state.deskLayout);
  }
  return normFreeLayout(state.deskLayout);
}
function saveFreeLayout(L){
  state.deskLayout=normFreeLayout(L||state.deskLayout);
  save(LS.desklayout,state.deskLayout);
  return state.deskLayout;
}
/* ★ 默认排法：锚点大卡 → 留白 → 三三两两的小卡组 → 留白；横向也不铺满 12 列 */
function defaultFreeLayout(){
  const wdgs=freeWdgList(), apps=freeAppList(), order=[];
  const take=id=>{ const i=apps.findIndex(x=>x.app===id); return i>=0?apps.splice(i,1)[0]:null; };
  const gap=()=>order.push({key:'gap:1',w:12,h:1});
  const card=(i,w,h)=>{ if(i) order.push({key:freeCardKey('app',i.app),w:w||1,h:h||1}); };
  // 第一组：一张内容大卡当视觉锚，旁边留空
  if(wdgs[0]) order.push({key:freeCardKey('wdg',wdgs[0]),w:2,h:2});
  card(take('chat'),1,1);
  gap();
  // 每组 2~3 张小卡，夹一张横卡，行尾故意空出 3 列
  const fav=['phone','browser','photos','music','us','tarot','period','novel','games','bills'];
  fav.forEach(a=>card(take(a),1,1));
  if(wdgs[1]) order.push({key:freeCardKey('wdg',wdgs[1]),w:2,h:2});
  gap();
  apps.forEach(i=>card(i,1,1));
  if(wdgs[2]) order.push({key:freeCardKey('wdg',wdgs[2]),w:2,h:2});
  return {v:3, order,dock:FREE_DOCK_DEFAULT.slice(),round:22,hidden:[]};
}
function addFreeGap(){
  const L=freeLayout(), pages=freePagesOf(), p=pages[state.freePage]||[];
  // 加在「当前这一页」末尾，别的页不受影响
  const at=p.length?p[p.length-1].idx+1:L.order.length;
  L.order.splice(at,0,{key:'gap:1',w:12,h:1});
  saveFreeLayout(L); renderFreeGrid();
}
function removeFreeGap(idx){
  if(!document.body.classList.contains('freeEdit')) return;
  const L=freeLayout(), o=L.order[idx];
  if(!o||!String(o.key).startsWith('gap:')) return;
  if(o.h===1){ o.h=2; }        // 点一下变高，再点删掉
  else L.order.splice(idx,1);
  saveFreeLayout(L); renderFreeGrid();
}
function resetFreeLayout(){
  saveFreeLayout(defaultFreeLayout());
  applyDeskMode(); setSaveStatus('桌面布局已复位 ✦');
}
function freeOn(){ return state.opts.freeDesk===true; }
function fullOn(){ return state.opts.realFull===true; }
function applyDeskMode(){
  if(freeOn() && !state.deskLayout) saveFreeLayout(defaultFreeLayout());
  document.body.classList.toggle('freeDesk',freeOn());
  document.body.classList.toggle('realFull',fullOn());
  const g=$('deskFree'); if(g) g.scrollTop=0;
  if(!freeOn()) exitFreeEdit();
  renderFreeGrid(); renderDock(); renderIconCfg();
  const hint=$('freeHint');
  if(hint) hint.textContent=freeOn()?'左右滑换页 · 长按直接拖 · 拖到边缘/圆点可跨页':'';
  const bt=$('buildTag'); if(bt) bt.textContent='当前版本 '+BUILD_TAG;
}
/* ---------- ★ 分页装箱：把 order 按「每页 12 列 × 10 行」切成一页一屏 ----------
   模拟 CSS grid 的 auto-flow:row（非 dense）游标行为：
   从上一张卡结束处继续找空位，不回退、不填缝，所以故意留白会真的留着。
   每张卡显式给出 grid-column/grid-row 起点，浏览器不用再自己猜位置。 */
function freeSpan(o){
  const gap=String(o.key).startsWith('gap:');
  return {gap, cw:gap?12:(o.w===2?6:3), rh:gap?o.h:o.h*2};
}
/* ★ 自由摆位：卡片可以钉在「第 p 页、第 r 行、第 c 列」（12 列 × 10 行网格）
   逻辑网格里小卡占 3 列 2 行、大卡 6 列 4 行，所以起点吸附在
   c ∈ 1,4,7,10 / r ∈ 1,3,5,7,9，跟自动流的游标步调一致。
   不合法（越界、不对齐、留白条）一律当作没有，退回自动流。 */
function freePos(o){
  const q=o&&o.pos;
  if(!q||typeof q!=='object'||String(o.key).startsWith('gap:')) return null;
  const pi=+q.p, r=+q.r, c=+q.c;
  if(!Number.isInteger(pi)||pi<0||pi>20||!Number.isInteger(r)||!Number.isInteger(c)) return null;
  const {cw,rh}=freeSpan(o);
  if(r<1||c<1||r+rh-1>FREE_ROWS||c+cw-1>12) return null;
  if((c-1)%3!==0||(r-1)%2!==0) return null;
  return {p:pi,r,c};
}
/* ---------- ★ 分页装箱 ----------
   先摆「钉住坐标」的卡，占住那些格子；其余卡按 12 列 × 10 行自动流，
   游标遇到已占格就继续前进（非 dense，不回头），所以留白会真的留着。
   每张卡显式给出 grid-column/grid-row 起点，浏览器不用再自己猜位置。 */
function freePagesOf(){
  const order=freeLayout().order;
  const pages=[], cellsByPage=[];
  const k=(rr,cc)=>rr+'_'+cc;
  const ensure=p=>{ while(pages.length<=p){ pages.push([]); cellsByPage.push(new Set()); } };
  const occupied=(p,r,c,cw,rh)=>{
    const cells=cellsByPage[p];
    for(let rr=r;rr<r+rh;rr++) for(let cc=c;cc<c+cw;cc++) if(cells.has(k(rr,cc))) return true;
    return false;
  };
  const mark=(p,r,c,cw,rh)=>{
    const cells=cellsByPage[p];
    for(let rr=r;rr<r+rh;rr++) for(let cc=c;cc<c+cw;cc++) cells.add(k(rr,cc));
  };
  ensure(0);
  const pinnedOk=new Set();
  // ① 固定坐标卡先落位（冲突或越界的那张退回自动流，不会凭空消失）
  order.forEach((o,idx)=>{
    const pos=freePos(o); if(!pos) return;
    ensure(pos.p);
    const {cw,rh}=freeSpan(o);
    if(occupied(pos.p,pos.r,pos.c,cw,rh)) return;
    mark(pos.p,pos.r,pos.c,cw,rh);
    pages[pos.p].push({o,idx,r:pos.r,c:pos.c,cw,rh});
    pinnedOk.add(idx);
  });
  // ② 其余按游标自动流
  let p=0,r=0,c=0;
  const place=(o,idx)=>{
    const {cw,rh}=freeSpan(o);
    let guard=0;
    while(guard++<400){
      if(c+cw>12){ c=0; r++; }
      if(r+rh>FREE_ROWS){                 // 这一页放不下 → 收页，换一屏
        p++; r=0; c=0; ensure(p); continue;
      }
      if(!occupied(p,r+1,c+1,cw,rh)){
        mark(p,r+1,c+1,cw,rh);
        pages[p].push({o,idx,r:r+1,c:c+1,cw,rh});
        c+=cw; if(c>=12){ c=0; r++; }
        return;
      }
      c++; if(c+cw>12){ c=0; r++; }
    }
  };
  order.forEach((o,idx)=>{ if(!pinnedOk.has(idx)) place(o,idx); });
  // 每页按行、列排一下，渲染与「这页第一张卡」都稳定
  pages.forEach(pg=>pg.sort((a,b)=>a.r-b.r||a.c-b.c));
  return pages;
}
/* 把手指落点换算成吸附后的格子；不在当前页网格范围内返回 null */
function freeDropCellAt(x,y,o){
  const grid=$('freeGrid'); if(!grid) return null;
  const rect=grid.getBoundingClientRect();
  if(!rect.width||!rect.height||x<rect.left||x>rect.right||y<rect.top||y>rect.bottom) return null;
  const {cw,rh}=freeSpan(o);
  const colW=rect.width/12, rowH=rect.height/FREE_ROWS;
  let c=Math.round((x-rect.left)/colW-cw/2)+1;
  let r=Math.round((y-rect.top)/rowH-rh/2)+1;
  c=Math.max(1,Math.min(12-cw+1,c)); r=Math.max(1,Math.min(FREE_ROWS-rh+1,r));
  c=Math.floor((c-1)/3)*3+1; r=Math.floor((r-1)/2)*2+1;   // 吸附到 3 列 / 2 行
  return {p:state.freePage,r,c};
}
/* 这片格子当前页是否空着（排除被拖的那张自己） */
function freeCellFree(cell,from,o){
  const page=freePagesOf()[cell.p]||[], set=new Set(), {cw,rh}=freeSpan(o);
  page.forEach(it=>{ if(it.idx===from) return;
    for(let rr=it.r;rr<it.r+it.rh;rr++) for(let cc=it.c;cc<it.c+it.cw;cc++) set.add(rr+'_'+cc); });
  for(let rr=cell.r;rr<cell.r+rh;rr++) for(let cc=cell.c;cc<cell.c+cw;cc++) if(set.has(rr+'_'+cc)) return false;
  return true;
}
/* 把卡钉在那个格子：这才是真手机那种「放哪儿就留哪儿」 */
function freePinTo(from,cell){
  const L=freeLayout(), o=L.order[from];
  if(!o||!cell||freePos(Object.assign({},o,{pos:cell}))===null) return false;
  o.pos={p:cell.p,r:cell.r,c:cell.c};
  saveFreeLayout(L);
  state.freePage=cell.p; save(LS.freepage,state.freePage);
  renderFreeGrid();
  return true;
}
/* 整理态：取消固定，回到自动流 */
function freeUnpin(idx){
  const L=freeLayout(), o=L.order[idx];
  if(!o||!o.pos) return;
  delete o.pos; saveFreeLayout(L); renderFreeGrid();
  setSaveStatus('已回到自动排 ✦');
}
function freePageCount(){ return freePagesOf().length; }
function setFreePage(k){
  const n=freePageCount(); if(!n) return;
  state.freePage=((k%n)+n)%n; save(LS.freepage,state.freePage);
  renderFreeGrid();
}
/* ---------- 栅格卡片 ---------- */
function freeCardHTML(o, edit, idx, r, c, cw, rh){
  const [kind,id]=o.key.split(':');
  let inner='', cls='free-card '+(kind==='wdg'?'fc-wdg':'fc-app'), bg='';
  if(kind==='wdg'){
    // ★ 小组件 = 真正能读内容的大卡；应用图标一律小小一枚，两者才有大小对比
    const w=WIDGETS.find(x=>x.id===id); if(!w) return '';
    let v=''; try{ v=w.get(); }catch(e){ v='暂时读不到'; }
    inner=`${widgetMini(w.id,true)}<div class="fc-wdeco"></div><div class="fc-wtitle">${esc(w.e+' '+w.name)}</div>
      <div class="fc-wval">${esc(v)}</div><div class="fc-wfoot">✦ ${esc(w.name)}</div>`;
    bg='background:linear-gradient(155deg,rgba(255,255,255,.94),'+widgetAccent(w.id)+'55)';
  }else{
    // ★ 应用卡去掉大卡外壳，直接复用分页那枚小圆角方块（iconFace），图案永不放大
    const cfg=freeAppList().find(i=>i.app===id); if(!cfg) return '';
    cls+=' fc-bare';
    inner=iconFace(cfg)+`<div class="icon-name" title="${esc(cfg.name)}">${esc(cfg.name)}</div>`;
    if(state.unread&&cfg.app==='chat'){
      const n=Object.values(state.unread).reduce((a,b)=>a+b,0);
      if(n) inner+=`<div class="icon-badge">${n}</div>`;
    }
    bg='';
  }
  const size=FREE_SIZES.findIndex(s=>s[0]===o.w&&s[1]===o.h);
    const tools=`<div class="fc-tools">
      ${o.pos?`<button class="fc-tool" title="取消固定，回到自动排" onclick="event.stopPropagation();freeUnpin(${idx})">⤒</button>`:''}
      <button class="fc-tool" title="改大小" onclick="event.stopPropagation();cycleFreeSize(${idx})">⤢ ${size>=0?(o.w+'×'+o.h):'1×1'}</button>
      <button class="fc-tool" title="改图标" onclick="event.stopPropagation();editIconFromDesk('${id}')">✎</button>
      <button class="fc-tool" title="移到下一页" onclick="event.stopPropagation();moveFreeCardPage(${idx},1)">⇥</button>
      ${kind==='wdg'?`<button class="fc-tool" title="移走这张卡" onclick="event.stopPropagation();removeFreeCard(${idx})">×</button>`:''}
    </div>`;
  return `<div class="${cls}" data-key="${o.key}" data-idx="${idx}" data-w="${o.w}" data-h="${o.h}"
     data-app="${kind==='app'?id:''}" style="grid-column:${c} / span ${cw};grid-row:${r} / span ${rh};${bg};border-radius:${freeLayout().round}px"
     onclick="freeCardTap(${idx})">${inner}${tools}${o.pos?'<div class="fc-pin">⌖</div>':''}</div>`;
}
function freeGapHTML(o,edit,idx,r,c,cw,rh){
  return `<div class="free-gap" data-key="${o.key}" data-idx="${idx}"
    style="grid-column:${c} / span ${cw};grid-row:${r} / span ${rh}"
    onclick="event.stopPropagation();removeFreeGap(${idx})">${edit?'留白 · 点一下删掉/加高':''}</div>`;
}
function renderFreeGrid(){
  const host=$('freePages'); if(!host) return;
  if(!freeOn()){
    if(!document.body.classList.contains('freeEdit')) host.innerHTML='<div class="free-page"><div class="free-grid" id="freeGrid"></div></div>';
    const d0=$('freeDots'); if(d0) d0.innerHTML='';
    return;
  }
  const pages=freePagesOf(), n=pages.length;
  state.freePage=Math.min(Math.max(0,state.freePage),n-1);
  save(LS.freepage,state.freePage);
  const edit=document.body.classList.contains('freeEdit'), cur=state.freePage;
  host.innerHTML=pages.map((items,i)=>{
    const off=i-cur;
    return `<div class="free-page" data-page="${i}" style="transform:translateX(${off*100}%);
      ${Math.abs(off)>1?'visibility:hidden;':''}${i===cur?'':'pointer-events:none'}">
      <div class="free-grid" ${i===cur?'id="freeGrid"':''}>${items.map(it=>
        it.o.key.startsWith('gap:')?freeGapHTML(it.o,edit,it.idx,it.r,it.c,it.cw,it.rh)
          :freeCardHTML(it.o,edit,it.idx,it.r,it.c,it.cw,it.rh)).join('')}</div></div>`;
  }).join('');
  const dots=$('freeDots');
  if(dots){
    dots.innerHTML=Array.from({length:n},(_,k)=>
      `<div class="desk-dot ${k===cur?'on':''}" data-dp="${k}" onclick="setFreePage(${k})"></div>`).join('');
    dots.classList.toggle('dot-dropping',document.body.classList.contains('freeDragging'));
  }
}
function refreshFreeWdgValues(){
  if(!freeOn()||document.body.classList.contains('freeEdit')) return;
  document.querySelectorAll('#freePages .fc-wdg').forEach(el=>{
    const id=(el.dataset.key||'').split(':')[1], w=WIDGETS.find(x=>x.id===id);
    if(!w) return;
    const v=el.querySelector('.fc-wval'); if(!v) return;
    let s=''; try{ s=w.get(); }catch(e){ s='暂时读不到'; }
    v.textContent=s;
  });
}
function freeCardTap(idx){
  if(Date.now()-(window._freeDragEnd||0)<350) return;      // 刚拖完这一下不算点开
  if(document.body.classList.contains('freeEdit')) return;   // 编辑态点卡片只选中，不开 App
  const o=freeLayout().order[idx]; if(!o) return;
  const [kind,id]=o.key.split(':');
  if(kind==='app') openApp(id);
  else{ const w=WIDGETS.find(x=>x.id===id); if(w) openApp(w.app); }
}
function cycleFreeSize(idx){
  const L=freeLayout(), o=L.order[idx]; if(!o||o.key.startsWith('gap:')) return;
  const i=FREE_SIZES.findIndex(s=>s[0]===o.w&&s[1]===o.h);
  const [w,h]=FREE_SIZES[(i+1)%FREE_SIZES.length];
  o.w=w; o.h=h; delete o.pos; saveFreeLayout(L); renderFreeGrid();
}
function removeFreeCard(idx){
  const L=freeLayout(), o=L.order[idx]; if(!o) return;
  L.order.splice(idx,1);
  L.hidden=(L.hidden||[]).filter(k=>k!==o.key).concat([o.key]);
  saveFreeLayout(L); renderFreeGrid();
}
/* 编辑态：把这张卡挪到相邻一页的开头（最后一页再 ⇥ 就自然多出一页） */
function moveFreeCardPage(idx,dir){
  const L=freeLayout(), pages=freePagesOf();
  if(idx<0||idx>=L.order.length||!pages.length) return;
  const pi=pages.findIndex(p=>p.some(it=>it.idx===idx));
  const ti=pi+dir;
  let at;
  if(ti>=pages.length) at=L.order.length;
  else if(ti<0) at=0;
  else at=pages[ti].length?pages[ti][0].idx:L.order.length;
  const [it]=L.order.splice(idx,1); delete it.pos;
  if(at>idx) at--;
  L.order.splice(at,0,it);
  saveFreeLayout(L);
  state.freePage=Math.min(Math.max(0,ti),freePagesOf().length-1);
  renderFreeGrid();
}
function enterFreeEdit(){
  if(!freeOn()) return;
  document.body.classList.add('freeEdit'); renderFreeGrid();
}
function exitFreeEdit(){
  document.body.classList.remove('freeEdit');
  const bar=$('fcEditBar');
  document.querySelectorAll('#freePages .free-card').forEach(e=>e.classList.remove('drag','dropbefore'));
  if(bar) bar.style.display='';
  if(freeOn()) renderFreeGrid();
}
/* ---------- 胶囊 dock ---------- */
function renderDock(){
  const box=$('deskDock'); if(!box) return;
  const sty=curStyle();
  if(!freeOn() && !sty){ box.innerHTML=''; return; }
  const L=freeLayout(), apps=freeAppList();
  const dock = freeOn() ? L.dock : STYLE_DOCK_APPS;
  box.innerHTML=dock.map(a=>{
    const c=apps.find(i=>i.app===a); if(!c) return '';
    const u=iconImgUrl(a);
    const badge=(a==='chat'&&Object.values(state.unread||{}).reduce((x,y)=>x+y,0)>0)
      ?`<div class="icon-badge">${Object.values(state.unread||{}).reduce((x,y)=>x+y,0)}</div>`:'';
    return `<div class="dock-item" onclick="openApp('${a}')" style="background:${esc(c.bg)};border-radius:var(--dock-r)">
      ${u?`<div class="fc-img" style="background-image:url('${esc(u)}');border-radius:inherit"></div>`:esc(c.emoji)}${badge}</div>`;
  }).join('');
}
function setDockAt(i,app){
  const L=freeLayout();
  if(!freeAppList().some(x=>x.app===app)||i<0||i>=L.dock.length) return;
  L.dock[i]=app; saveFreeLayout(L); renderDock(); renderFreeModeCfg();
}
/* ---------- 设置面板 ---------- */
function renderFreeModeCfg(){
  const box=$('freeModeCfg'); if(!box) return;
  const L=freeLayout(), apps=freeAppList();
  box.innerHTML=`<div class="hint" style="margin:6px 0 8px">dock 固定 4 个常用，点开 App 时不用翻栅格；不参与拖动。</div>`
    + L.dock.map((a,i)=>`<div class="row" style="gap:6px;margin-bottom:6px">
        <span class="hint" style="margin:0;width:26px">${i+1}</span>
        <select class="inp" onchange="setDockAt(${i},this.value)">${apps.map(c=>
          `<option value="${c.app}" ${c.app===a?'selected':''}>${esc(c.emoji+' '+c.name)}</option>`).join('')}</select>
      </div>`).join('');
  const r=$('freeRoundSel'); if(r) r.value=String(L.round);
}
function applyFreeOpts(){
  state.opts.freeDesk=$('optFreeDesk')?!!$('optFreeDesk').checked:!!state.opts.freeDesk;
  state.opts.realFull=$('optRealFull')?!!$('optRealFull').checked:!!state.opts.realFull;
  save(LS.opts,state.opts);
  applyDeskMode(); renderFreeModeCfg();
}
function setFreeRound(v){
  const L=freeLayout(); L.round=[14,22,30].includes(+v)?+v:22;
  saveFreeLayout(L); renderFreeGrid(); renderDock();
}
/* ---------- 左右滑换页（跟一开始的分页桌面同一套手感） ---------- */
(function bindFreeSwipe(){
  const host=document.getElementById('deskFree'); if(!host||host.dataset.swipe) return;
  host.dataset.swipe='1';
  let x0=null,y0=null;
  host.addEventListener('touchstart',e=>{
    if(!freeOn()||document.body.classList.contains('freeEdit')||document.body.classList.contains('freeDragging')){ x0=null; return; }
    if(e.touches[0]){ x0=e.touches[0].clientX; y0=e.touches[0].clientY; }
  },{passive:true});
  host.addEventListener('touchend',e=>{
    if(x0==null||!e.changedTouches[0]) return;
    if(document.body.classList.contains('freeDragging')){ x0=null; return; }
    const dx=e.changedTouches[0].clientX-x0, dy=e.changedTouches[0].clientY-y0;
    x0=null;
    if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.3) setFreePage(state.freePage+(dx<0?1:-1));
  },{passive:true});
})();
/* ---------- ★ 批次17：跨页放置 ----------
   把 order 里 fromIdx 那张卡挪到第 pageK 页开头；页码会重新装箱，
   所以落完后再按 key 找它真正落在哪一页，并把当前页指过去。 */
function freeInsertToPage(fromIdx,pageK){
  const L=freeLayout(), pages=freePagesOf();
  if(fromIdx<0||fromIdx>=L.order.length) return false;
  const key=L.order[fromIdx].key;
  const [it]=L.order.splice(fromIdx,1); delete it.pos;
  const k=Math.max(0,Math.min(+pageK||0,Math.max(0,pages.length-1)));
  const p=pages[k]||[];
  // 插到这一页的第一张卡之前：卡就落在你看见的那屏，不会顺延溢出到下一页
  // pages 里的 idx 是「移除前」的 order 下标，splice 之后要往前挪一位
  let at=L.order.length;
  if(p.length){ at=p[0].idx; if(at>fromIdx) at--; }
  else if(k===0) at=0;
  L.order.splice(Math.max(0,Math.min(at,L.order.length)),0,it);
  saveFreeLayout(L);
  const np=freePagesOf();
  const pi=np.findIndex(pp=>pp.some(x=>x.o.key===key));
  state.freePage=Math.max(0,Math.min(pi<0?np.length-1:pi,np.length-1));
  save(LS.freepage,state.freePage);
  renderFreeGrid();
  return true;
}
/* 在最后一页往右拖到底：用整行留白把当前页余下的行占满，卡片自然落到新一页 */
function freeAppendNewPage(fromIdx){
  const L=freeLayout(), pages=freePagesOf();
  if(fromIdx<0||fromIdx>=L.order.length) return false;
  const key=L.order[fromIdx].key;
  const [it]=L.order.splice(fromIdx,1); delete it.pos;
  // 先把「移走这张卡之后」的装箱算一遍，看最后一页还剩几行
  const probe=normFreeLayout({v:3,order:L.order,dock:L.dock,round:L.round,hidden:(L.hidden||[]).concat([key])});
  const saved=state.deskLayout; state.deskLayout=probe;
  const pp=freePagesOf(); state.deskLayout=saved;
  const last=pp[pp.length-1]||[];
  let maxRow=0; last.forEach(x=>{ maxRow=Math.max(maxRow,x.r+x.rh-1); });
  let need=Math.max(0,FREE_ROWS-maxRow);
  while(need>0){ const h=Math.min(2,need); L.order.push({key:'gap:'+h,w:12,h}); need-=h; }
  L.order.push(it);
  saveFreeLayout(L);
  const np=freePagesOf();
  const pi=np.findIndex(p=>p.some(x=>x.o.key===key));
  state.freePage=Math.max(0,Math.min(pi<0?np.length-1:pi,np.length-1));
  save(LS.freepage,state.freePage);
  renderFreeGrid();
  return true;
}
/* 拖动时的视觉件：跟手影子、边缘感应带、圆点投放提示 */
function freeDragGhostOn(el){
  freeDragGhostOff();
  const r=el.getBoundingClientRect(), g=el.cloneNode(true);
  g.removeAttribute('id'); g.classList.add('free-drag-ghost');
  g.classList.remove('drag','dropbefore');
  g.style.width=r.width+'px'; g.style.height=r.height+'px';
  g.style.setProperty('background','linear-gradient(155deg,rgba(255,255,255,.96),rgba(255,240,246,.94))','important');
  g.style.border=getComputedStyle(el).border;
  g.style.borderRadius=el.style.borderRadius;
  document.body.appendChild(g);
  return {g,r};
}
function freeDragGhostOff(){
  document.querySelectorAll('.free-drag-ghost').forEach(x=>x.remove());
  const l=$('freeEdgeL'), r=$('freeEdgeR'), tip=$('freeDropTip'), d=$('freeDots');
  if(l) l.classList.remove('hot'); if(r) r.classList.remove('hot');
  if(tip){ tip.classList.remove('on'); tip.textContent=''; }
  if(d){ d.classList.remove('dot-dropping'); d.querySelectorAll('.dot-hot').forEach(x=>x.classList.remove('dot-hot')); }
}
function freeTip(txt){
  const tip=$('freeDropTip'); if(!tip) return;
  tip.textContent=txt||''; tip.classList.toggle('on',!!txt);
}

/* ---------- ★ 跟手机一样：长按 350ms 直接拖，松手即排好、即存盘 ----------
   不再要求先「进编辑态 / 点完成」；整屏晃动、工具条、‹›/⇥/＋留白
   收进设置里的「✎ 整理桌面」，只有想改尺寸/跨页/留白时才用。 */
(function bindFreeDrag(){
  const grid=document.getElementById('freePages'); if(!grid||grid.dataset.bound) return;
  grid.dataset.bound='1';
  let idx=null, sx=0, sy=0, timer=null, dragging=false, target=null;
  let ghost=null, gr=null, startPage=0, dotTarget=null, edgeNew=false, lastX=0, lastY=0;
  let edgeTimer=null, edgeAt=0, lastFlip=0;
  const EDGE=30, HOLD=520, COOL=760;
  const clearEdge=()=>{ if(edgeTimer){clearTimeout(edgeTimer);edgeTimer=null;} };
  const clear=()=>{
    if(timer){clearTimeout(timer);timer=null;} clearEdge();
    grid.querySelectorAll('.free-card,.free-gap').forEach(e=>e.classList.remove('drag','dropbefore'));
    document.body.classList.remove('freeDragging');
    grid.classList.remove('drag-active');
    freeDragGhostOff();
    dragging=false; target=null; idx=null; ghost=null; gr=null;
    dotTarget=null; edgeNew=false; startPage=0; lastX=0; lastY=0;
  };
  const card=e=>e.target&&e.target.closest?e.target.closest('.free-card'):null;
  /* 翻页会重绘 #freePages，但 pointer capture 挂在 grid 本身，事件不会断；
     重绘后把新页里的那张卡重新标成 .drag，影子继续跟手。 */
  const flip=(dir)=>{
    lastFlip=Date.now();
    if(dir>0 && state.freePage>=freePageCount()-1){ edgeNew=true; freeTip('松手 → 多出一页放它'); return; }
    if(dir<0 && state.freePage<=0) return;
    setFreePage(state.freePage+dir);
    const el=grid.querySelector('.free-card[data-idx="'+idx+'"]');
    if(el){ el.classList.add('drag'); el.style.opacity='.35'; el.style.transform='scale(.94)'; }
    freeTip('第 '+(state.freePage+1)+' / '+freePageCount()+' 页 · 松手落下');
  };
  const armEdge=(dir)=>{
    clearEdge();
    edgeTimer=setTimeout(()=>{
      edgeTimer=null;
      if(!dragging||Date.now()-lastFlip<COOL) return;
      flip(dir);
    },HOLD);
  };
  grid.addEventListener('pointerdown',e=>{
    if(!freeOn()) return;
    const c=card(e); if(!c) return;
    if(document.body.classList.contains('freeEdit')){
      // 整理桌面模式：沿用原来的全套工具
      idx=+c.dataset.idx; sx=e.clientX; sy=e.clientY; dragging=true;
      c.classList.add('drag');
      try{ grid.setPointerCapture(e.pointerId); }catch(_){ }
      return;
    }
    idx=+c.dataset.idx; sx=e.clientX; sy=e.clientY;
    timer=setTimeout(()=>{
      timer=null; if(idx==null) return;
      const keep=idx;
      const el=grid.querySelector('.free-card[data-idx="'+keep+'"]');
      if(!el){ clear(); return; }
      document.body.classList.add('freeDragging');
      grid.classList.add('drag-active');
      el.classList.add('drag');
      dragging=true; startPage=state.freePage; lastFlip=0;
      const q=freeDragGhostOn(el); ghost=q.g; gr=q.r;
      try{ grid.setPointerCapture(e.pointerId); }catch(_){ }
      const d=$('freeDots'); if(d) d.classList.add('dot-dropping');
      try{ if(navigator.vibrate) navigator.vibrate(8); }catch(_){ }
      freeTip('拖到左右边缘翻页 · 拖到圆点丢到那页');
    },350);
  });
  grid.addEventListener('pointermove',e=>{
    if(idx==null) return;
    if(!dragging){
      if(Math.abs(e.clientX-sx)>12||Math.abs(e.clientY-sy)>12) clear();  // 交给左右滑页
      return;
    }
    e.preventDefault();
    lastX=e.clientX; lastY=e.clientY;
    const me=grid.querySelector('.free-card[data-idx="'+idx+'"]');
    if(me){ me.style.opacity='.35'; me.style.transform='scale(.94)'; }
    if(ghost&&gr) ghost.style.transform='translate('+(e.clientX-gr.width/2)+'px,'+(e.clientY-gr.height/2-64)+'px) scale(.72)';
    grid.querySelectorAll('.free-card,.free-gap').forEach(c=>c.classList.remove('dropbefore'));
    target=null; dotTarget=null;
    const hit=document.elementFromPoint(e.clientX,e.clientY);
    // 圆点投放优先：手指落在某个圆点上
    const dot=hit&&hit.closest?hit.closest('.desk-dot[data-dp]'):null;
    if(dot){
      dotTarget=+dot.dataset.dp;
      const d=$('freeDots'); if(d) d.querySelectorAll('.dot-hot').forEach(x=>x.classList.remove('dot-hot'));
      dot.classList.add('dot-hot');
      freeTip('松手 → 丢到第 '+(dotTarget+1)+' 页');
      clearEdge(); edgeNew=false;
      const L=$('freeEdgeL'),R=$('freeEdgeR'); if(L)L.classList.remove('hot'); if(R)R.classList.remove('hot');
      return;
    }
    const d=$('freeDots'); if(d) d.querySelectorAll('.dot-hot').forEach(x=>x.classList.remove('dot-hot'));
    const c=hit&&hit.closest?hit.closest('.free-card,.free-gap'):null;
    if(c&&+c.dataset.idx!==idx){ c.classList.add('dropbefore'); target=+c.dataset.idx; }
    // 边缘感应带：相对桌面区域，停留 HOLD 毫秒自动翻页
    const r=grid.getBoundingClientRect(), L=$('freeEdgeL'), R=$('freeEdgeR');
    const inL=e.clientX<=r.left+EDGE, inR=e.clientX>=r.right-EDGE;
    if(L) L.classList.toggle('hot',inL); if(R) R.classList.toggle('hot',inR);
    if(inL||inR){
      const dir=inL?-1:1;
      if(!edgeTimer) armEdge(dir);
      if(dir>0 && state.freePage>=freePageCount()-1){
        edgeNew=true; freeTip('松手 → 多出一页放它');
      }else if(!target){
        freeTip(inL?'‹ 停一下翻到上一页':'停一下翻到下一页 ›');
      }
    }else{
      clearEdge(); edgeNew=false;
      if(!target) freeTip('拖到左右边缘翻页 · 拖到圆点丢到那页');
    }
  });
  const done=()=>{
    if(idx==null) return;
    const from=idx, sp=startPage, dt=dotTarget, tg=target, np=edgeNew;
    let moved=false, msg='';
    if(dragging){
      clearEdge();
      if(dt!=null){ moved=freeInsertToPage(from,dt); msg='已丢到第 '+(dt+1)+' 页 ✦'; }
      else if(np && state.freePage>=freePageCount()-1){ moved=freeAppendNewPage(from); msg='已多出一页放好 ✦'; }
      else if(state.freePage!==sp){ moved=freeInsertToPage(from,state.freePage); msg='已放到第 '+(state.freePage+1)+' 页 ✦'; }
      else{
        // ★ 像真手机：先把手指落点吸附成格子，那格空着就钉住，不再「自动回来」
        const o=freeLayout().order[from], cell=o&&freeDropCellAt(lastX,lastY,o);
        if(cell && freeCellFree(cell,from,o)){
          moved=freePinTo(from,cell); msg='已放在第 '+(cell.p+1)+' 页 · 第 '+cell.r+' 行 · 其他卡自动让位 ✦';
        }
        else if(tg!=null && tg!==from){
          const L=freeLayout(), t=L.order[tg];
          if(t){
            const [it]=L.order.splice(from,1);
            let at=L.order.indexOf(t);
            // 拖到「紧挨着的下一张」前面本来等于没动：改成放到它后面，两卡互换
            if(tg===from+1) at=at+1;
            L.order.splice(at,0,it);
            saveFreeLayout(L); moved=true; msg='位置已排好 ✦';
          }
        }
        else if(cell) msg='那儿已经有卡了，换个空位 ✦';
      }
    }
    if(dragging) window._freeDragEnd=Date.now();   // 只有真长按过才冷却，短按后立刻点开不受影响
    clear();
    if(!moved) renderFreeGrid();
    if(msg) setSaveStatus(msg);
  };
  grid.addEventListener('pointerup',done);
  grid.addEventListener('pointercancel',()=>{ if(dragging) window._freeDragEnd=Date.now(); clear(); renderFreeGrid(); });
})();

/* ============================================================
   13h. ★ 批次10 收尾
   小组件原创视觉皮肤 / 全局搜索（纯本地 0 请求） / 歌单分组与 m3u 文本
   ============================================================ */

/* ---------- 小组件视觉皮肤 ----------
   每个 id 一套纯 CSS 几何小图形：颜色、圆光、方块点阵、弧线、波形柱，
   不引图片、不靠系统 emoji 字体，任何手机长一样（也不照搬任何现成卡面）。 */
const WIDGET_SKINS = {
  weather:{a:'#ffdca8',c:'wm-weather',h:'<div class="wm-glow"></div><div class="wm-sun"></div><div class="num" data-wxnum></div>'},
  todo:{a:'#d9f2d5',c:'wm-todo',h:'<i></i><i class="on"></i><i></i><i class="on"></i><i></i><i class="on"></i><i></i><i></i><i class="on"></i>'},
  diary:{a:'#ffe1ee',c:'wm-diary',h:'<div class="dbar"></div><div class="dnum">26</div>'},
  music:{a:'#e6ddff',c:'wm-music',h:'<i></i><i></i><i></i><i></i>'},
  tarot:{a:'#e8ddff',c:'wm-tarot',h:'<div class="tcard">✦</div>'},
  memory:{a:'#ffdfe9',c:'wm-memory',h:'<div class="frame">♡</div>'},
  together:{a:'#ffd2e0',c:'wm-together',h:'<div class="rings"></div><div class="rings r2"></div>'},
  countdown:{a:'#dcecff',c:'wm-countdown',h:'<div class="arc"></div>'},
  period:{a:'#ffd9e6',c:'wm-period',h:'<div class="ring"></div><div class="dot"></div>'},
  chat:{a:'#ffe3ef',c:'wm-chat',h:'<div class="cb a"></div><div class="cb b"></div>'},
  fortune:{a:'#ffe8cf',c:'wm-fortune',h:'<div class="stick"></div>'}
};
function widgetSkin(id){ return WIDGET_SKINS[id]||WIDGET_SKINS.chat; }
function widgetMini(id, big){
  const sk=widgetSkin(id);
  let h=sk.h;
  if(id==='weather'){
    // 皮肤上的数字必须与卡片正文同源，不再留一个写死的装饰温度
    let t=null;
    try{ const d=wxCurrent()[0]; if(d) t=(d.now!=null?d.now:d.t); }catch(e){}
    h = (t!=null && t!=='') ? h.replace('<div class="num" data-wxnum></div>','<div class="num" data-wxnum>'+Math.round(t)+'°</div>')
                            : h.replace('<div class="num" data-wxnum></div>','');
  }
  return `<div class="wmini ${sk.c}${big?' big':''}" style="--wm-a:${sk.a}">${h}</div>`;
}
function widgetAccent(id){ return widgetSkin(id).a; }

/* ---------- 🔍 全局搜索：一次搜遍本机所有内容，纯本地 0 请求 ---------- */
function gsCollect(q){
  const ql=q.toLowerCase(), out=[];
  const push=(kind,text,jump)=>{
    if(text==null) return;
    const s=String(text);
    if(s.toLowerCase().indexOf(ql)>=0) out.push({kind,text:s.slice(0,240),jump});
  };
  (state.roles||[]).forEach(r=>push('角色',r.name+' · '+(r.persona||'').slice(0,120),'role|'+r.id));
  Object.keys(state.chats||{}).forEach(rid=>{
    const r=(state.roles||[]).find(x=>x.id===rid), nm=r?(r.name||'他'):'他';
    (state.chats[rid]||[]).forEach(m=>push('聊天',nm+'：'+(m.text||msgDigest(m)||''),'role|'+rid));
  });
  (state.groups||[]).forEach(g=>push('群聊',g.name||'群聊','group|'+g.id));
  // ★ 设置项：搜卡标题，点结果直接切到那一类并滚到那张卡
  (typeof setCards==='function'?setCards():[]).forEach(c=>{
    const h=c.querySelector('h3');
    if(h) push('设置项',h.textContent.trim().replace(/\s+/g,' '),'set|'+c.id);
  });
  Object.keys(state.groupChats||{}).forEach(gid=>{
    const g=(state.groups||[]).find(x=>x.id===gid);
    (state.groupChats[gid]||[]).forEach(m=>{
      const r=(state.roles||[]).find(x=>x.id===m.who), nm=m.who==='me'?'我':(r?r.name||'他':'他');
      push('群消息','['+(g?g.name:'群')+'] '+nm+'：'+(m.text||''),'group|'+gid);
    });
  });
  (state.notes||[]).forEach((n,i)=>push('备忘录',n,'app|notes'));
  Object.keys(state.diary||{}).forEach(k=>push('日历小记',k+' · '+state.diary[k],'app|calendar'));
  (state.hisDiary||[]).forEach(d=>push('他的日记',d.date+' · '+(d.text||''),'app|us'));
  (state.memories||[]).forEach(m=>push('回忆卡',m.date+' · '+(m.text||''),'app|us'));
  (state.todos||[]).forEach(t=>push('待办',t.text,'app|todo'));
  (state.bills||[]).forEach(b=>push('小金库',(b.note||b.title||'')+' '+(b.amt!=null?b.amt:''),'app|bills'));
  SONGS.forEach((s,i)=>push('曲库',s.title+' · '+(s.artist||''),'app|music'));
  (state.playlists||[]).forEach(p=>{ push('歌单',p.name,'app|music');
    (p.songs||[]).forEach(x=>push('歌单曲目',x.title+' · '+(x.artist||''),'app|music')); });
  (state.novels||[]).forEach(n=>push('小说',n.title,'app|novel'));
  (state.worlds||[]).forEach(w=>push('世界书',w.name+' · '+(w.text||w.content||'').slice(0,120),'app|settings'));
  (state.moments||[]).forEach(m=>push('朋友圈',(m.text||''),'app|moments'));
  (state.calls||[]).forEach(c=>{
    (c.dialog||[]).forEach(d=>push('通话字幕',(d.who==='me'?'我':(c.name||'他'))+'：'+(d.text||''),'app|chat'));
  });
  (state.tarotLog||[]).forEach(t=>push('塔罗记录',(t.q||'')+' · '+(t.read||t.interpret||''),'app|tarot'));
  tracesAll().forEach(x=>push('他的痕迹','['+traceTypeName(x.type)+'] '+(x.text||'')+' · '+(x.note||''),'app|browser'));
  return out;
}
function gsMark(s,q){
  const e=esc(s), eq=esc(q);
  if(!eq) return e;
  return e.split(eq).join('<span class="gs-mark">'+eq+'</span>');
}
function globalSearch(q){
  const box=$('gsRes'), stat=$('gsStat'); if(!box) return [];
  q=(q||'').trim();
  if(!q){
    box.innerHTML='<div class="hint" style="text-align:center;padding:14px">输入关键词，一次搜遍角色、聊天、群聊、备忘录、回忆卡、日记、歌单、小说、通话字幕、设置项…<br>全部只在本机查找，<b>0 请求、不联网</b>。</div>';
    if(stat) stat.textContent=''; return [];
  }
  const all=gsCollect(q), show=all.slice(0,60);
  const kinds={}; all.forEach(x=>kinds[x.kind]=(kinds[x.kind]||0)+1);
  if(stat) stat.textContent='共 '+all.length+' 条'+(all.length>60?'，先显示 60 条':'')+' · '+Object.keys(kinds).map(k=>k+' '+kinds[k]).join(' / ');
  box.innerHTML=show.length ? show.map(x=>
    `<div class="gs-item" data-jump="${esc(x.jump)}"><span class="gs-kind">${esc(x.kind)}</span>
      <span class="gs-txt">${gsMark(x.text,q)}</span><span class="gs-go">›</span></div>`).join('')
    : '<div class="hint" style="text-align:center;padding:14px">没有找到，换个词试试 🌷</div>';
  if(!box.dataset.bound){
    box.dataset.bound='1';
    box.addEventListener('click',e=>{
      const it=e.target.closest&&e.target.closest('.gs-item');
      if(it&&it.dataset.jump) gsExec(it.dataset.jump);
    });
  }
  return all;
}
/* jump 是「类型|键」的纯数据，不用 eval，也不碰你的 API */
function gsExec(code){
  const i=String(code||'').indexOf('|'); if(i<0) return;
  const t=code.slice(0,i), k=code.slice(i+1);
  if(t==='role'){
    openChatDirect(k);
  }else if(t==='group'){
    openGroupDirect(k);
  }else if(t==='app'){
    openApp(k);
  }else if(t==='set'){
    if(typeof gotoSetCard==='function') gotoSetCard(k);
  }
}

/* ---------- 🎼 歌单分组 / m3u 文本（只生成本机清单，不下载、不抓平台） ---------- */
function playlistSongs(){ return state.playlists||[]; }
function savePlaylists(){ save(LS.playlists,state.playlists); }
function playlistById(id){ return (state.playlists||[]).find(p=>p.id===id); }
function newPlaylist(){
  const el=$('plName'), name=(el&&el.value||'').trim()||('我的歌单 '+((state.playlists||[]).length+1));
  state.playlists=(state.playlists||[]).concat([{id:'pl_'+Date.now()+'_'+Math.random().toString(36).slice(2,6),name,songs:[]}]);
  if(el) el.value='';
  savePlaylists(); renderPlaylists(); setImportStatus('已建歌单「'+name+'」，可以导入 m3u 或从曲库加歌');
}
function delPlaylist(id){
  state.playlists=(state.playlists||[]).filter(p=>p.id!==id);
  savePlaylists(); renderPlaylists();
}
function renamePlaylist(id,v){
  const p=playlistById(id); if(!p) return;
  p.name=(v||'').trim()||p.name; savePlaylists();
}
function plAddFromSongs(id){
  const p=playlistById(id); if(!p) return;
  let n=0;
  SONGS.filter(s=>s.custom).forEach(s=>{
    if(!(p.songs||[]).some(x=>x.title===s.title)){ p.songs.push({title:s.title,artist:s.artist||'本机歌曲'}); n++; }
  });
  savePlaylists(); renderPlaylists(); setImportStatus('从曲库加进 '+n+' 首到「'+p.name+'」');
}
function plRemoveSong(id,i){
  const p=playlistById(id); if(!p) return;
  p.songs.splice(i,1); savePlaylists(); renderPlaylists();
}
function plPlay(id,i){
  const p=playlistById(id); if(!p||!p.songs[i]) return;
  const t=p.songs[i].title, k=SONGS.findIndex(s=>s.title===t);
  if(k>=0){ selectSong(k); setImportStatus('▶ 正在播《'+t+'》'); }
  else setImportStatus('《'+t+'》只是清单条目：本机曲库里没有同名音频，不会去联网下载',true);
}
/* m3u / m3u8 / 纯文本歌单：#EXTINF:,艺人 - 歌名；其余行取文件名或 URL 末段 */
function parseM3u(text){
  const out=[], lines=String(text||'').split(/\r?\n/);
  let pending=null;
  lines.forEach(raw=>{
    const l=raw.trim(); if(!l) return;
    if(/^#EXTINF/i.test(l)){
      const c=l.replace(/^#EXTINF\s*:\s*[^,]*,/i,'').trim();
      const m=c.match(/^(.+?)\s+-\s+(.+)$/);
      pending={title:(m?m[2]:c)||'未命名', artist:m?m[1]:'歌单导入'};
      return;
    }
    if(l[0]==='#') return;
    let title=l;
    if(/^https?:\/\//i.test(l)){ try{ title=decodeURIComponent(new URL(l).pathname.split('/').pop()||l); }catch(e){ title=l.split('/').pop(); } }
    else title=l.split(/[\\/]/).pop()||l;
    title=title.replace(/\.[^.]+$/,'').trim();
    if(!title) return;
    const obj=pending||{title,artist:'歌单导入'};
    if(!out.some(x=>x.title===obj.title)) out.push(obj);
    pending=null;
  });
  return out.slice(0,500);
}
function m3uInto(name,text){
  const songs=parseM3u(text);
  if(!songs.length){ setImportStatus('没解析出曲目，检查是不是 m3u / 一行一个歌名的文本',true); return null; }
  state.playlists=(state.playlists||[]).concat([{
    id:'pl_'+Date.now()+'_'+Math.random().toString(36).slice(2,6),
    name:name||'导入的歌单', songs
  }]);
  savePlaylists(); renderPlaylists(); globalRefreshGs();
  setImportStatus('已导入 '+songs.length+' 条曲目到「'+(name||'导入的歌单')+'」。清单只是看得见的歌名，本机曲库有同名文件才能播，不会联网抓歌');
  return songs.length;
}
function importM3uFile(input){
  const f=(input.files||[])[0]; input.value='';
  if(!f){ setImportStatus('已取消，没有改动'); return; }
  const r=new FileReader();
  r.onload=()=>m3uInto(f.name.replace(/\.[^.]+$/,''),r.result);
  r.onerror=()=>setImportStatus('读不出来这个文件',true);
  r.readAsText(f);
}
function importM3uText(){
  const el=$('plText'); if(!el||!el.value.trim()){ setImportStatus('先粘贴 m3u 内容或一行一个歌名',true); return; }
  const n=m3uInto(($('plName')&&$('plName').value||'').trim(),el.value);
  if(n) el.value='';
}
function renderPlaylists(){
  const box=$('plList'); if(!box) return;
  const arr=state.playlists||[];
  box.innerHTML=arr.length ? arr.map(p=>`
    <div class="pl-card">
      <div class="pl-head">
        <span>♪</span>
        <input class="inp" value="${esc(p.name)}" onchange="renamePlaylist('${p.id}',this.value)">
        <button class="btn ghost mini" onclick="plAddFromSongs('${p.id}')">从曲库加</button>
        <button class="btn ghost mini" onclick="delPlaylist('${p.id}')">✕</button>
      </div>
      <div class="hint" style="margin:4px 0">${p.songs.length} 首 · 点歌名，本机曲库有同名文件才播</div>
      ${p.songs.slice(0,40).map((s,i)=>`
        <div class="pl-song ${SONGS.some(x=>x.title===s.title)?'':'pl-none'}" onclick="plPlay('${p.id}',${i})">
          <span class="pn">${esc(s.title)}</span><span class="pd">${esc(s.artist||'')}</span>
          <button class="btn ghost mini" onclick="event.stopPropagation();plRemoveSong('${p.id}',${i})">✕</button>
        </div>`).join('')}
      ${p.songs.length>40?'<div class="hint">…还有 '+(p.songs.length-40)+' 首</div>':''}
    </div>`).join('') : '<div class="hint">还没有歌单。可以新建一个，或把 m3u / 歌名清单粘进来 📥</div>';
}
function globalRefreshGs(){
  const el=$('gsInput'); if(el&&el.value.trim()) globalSearch(el.value);
}

/* ============================================================
   ★ v57 帮我选（决策卡） + 我们的地图（地点本）
   两者都是本机状态；AI 只写建议/叙事，判定与坐标全在本机。
   默认 0 请求；位置共享只给城市名，坐标永不出设备。
   ============================================================ */
const DECIDE_LOCAL = {
  shy:['我…其实有点偏向{top}，说不上来为什么，就是想你别太累。不过{other}也很好，真的。最后还是你说了算，我都陪着。',
       '要是只按你在意的「{care}」来想，我会轻轻推{top}一下。可你要是选了{other}，我也立刻站你这边。你定就好。',
       '我偷偷把两边都想了一遍…更想让你选{top}。但也怕自己偏心，最后还是你定就好，不管哪个我都跟着。'],
  cool:['按「{care}」排，{top}更稳。{other}不是不行，是代价你自己清楚。决定你下，我不替你扛。',
        '{top}。理由就一条：你最在意的是{care}。另一边想试也行，我陪你收拾。'],
  sun:['我投{top}一票！感觉会好玩一点～当然{other}也不错啦，你选哪个我都蹦着去！',
       '{care}最重要的话，那肯定是{top}呀！不过你要是突然改主意，我更好奇了，快说快说～'],
  tsun:['…哼，非要我说，{top}吧。才不是替你决定，只是看不下去你纠结这么久。{other}也随你。',
        '按「{care}」看就是{top}，这还用问？别误会，我只是顺口。最后你自己拍板。'],
  gentle:['慢慢来。若把「{care}」放在最前面，{top}会让你松一点。{other}也留着，什么时候想走都不迟。我不催你，也不替你选。',
          '我陪你把两边都摊开了：{top}更贴你现在的状态，{other}也有它舍不得的地方。听你自己的就好，我在。'],
  playful:['闭眼数三下…我猜你会选{top}！不过你偏要选{other}逗我也行，反正最后赢的都是我陪你。',
           '把「{care}」当骰子一扔——{top}！好啦开玩笑，真要换{other}我也立刻改口，你说了算～']
};
function dcStatus(t,bad){ const e=$('dcStatus'); if(e){ e.textContent=t||''; e.classList.toggle('warn',!!bad); } }
function mpStatus(t,bad){ const e=$('mpStatus'); if(e){ e.textContent=t||''; e.classList.toggle('warn',!!bad); } }
function dcRole(){ return state.roles.find(x=>x.id===state.cur)||state.roles[0]||{id:'',name:'他',persona:'',voice:'shy'}; }
function dcVoicePool(){ return DECIDE_LOCAL[dcRole().voice]||DECIDE_LOCAL.shy; }
function dcNew(){
  const q=($('dcQ').value||'').trim(); if(!q){ dcStatus('先写一下在纠结什么吧',true); return; }
  const opts=($('dcOpts').value||'').split(/[\n,，、]/).map(x=>x.trim()).filter(Boolean).slice(0,4);
  if(opts.length<2){ dcStatus('至少写 2 个选项（一行一个）',true); return; }
  const c={id:'d_'+Date.now(), date:dateKey(new Date()), roleId:dcRole().id,
    q:q.slice(0,120), opts, care:($('dcCare').value||'').trim().slice(0,80),
    verdict:'', source:'', asked:false, choice:-1, feel:''};
  state.decisions.unshift(c); save(LS.decisions,state.decisions);
  $('dcQ').value=''; $('dcOpts').value=''; $('dcCare').value='';
  dcStatus('存好啦 · 本机模拟 0 请求，最后你自己拍板');
  renderDecide();
}
function dcVerdictLocal(c){
  const pool=dcVoicePool();
  const idx=Math.floor(Math.random()*Math.min(c.opts.length,2));
  const top=c.opts[idx], other=c.opts[(idx+1)%c.opts.length];
  return pick(pool).replace(/\{top\}/g,top).replace(/\{other\}/g,other)
    .replace(/\{care\}/g,c.care||'自己舒服');
}
function dcLocal(id){
  const c=state.decisions.find(x=>x.id===id); if(!c) return;
  c.verdict=dcVerdictLocal(c); c.source='本机模拟 · 0 请求';
  save(LS.decisions,state.decisions); renderDecide();
}
function dcLuck(id){
  const c=state.decisions.find(x=>x.id===id); if(!c) return;
  const i=Math.floor(Math.random()*c.opts.length);
  c.verdict='🎲 交给运气：抽到「'+c.opts[i]+'」。要不要听它的，还是你说了算。';
  c.source='本机随机 · 0 请求';
  save(LS.decisions,state.decisions); renderDecide();
}
/* ★ 独立短提示词：不套聊天的连发/括号/世界观，也不套文游那条。每件事最多 1 次请求。 */
async function dcAskAI(id){
  const c=state.decisions.find(x=>x.id===id); if(!c||c.asked||!state.api.key) return;
  const r=state.roles.find(x=>x.id===c.roleId)||dcRole();
  c.asked=true; save(LS.decisions,state.decisions); renderDecide();
  const sys='【角色】你现在扮演「'+(r.name||'他')+'」。'+(r.persona||'')+'\n'
    +'【关系】你们一直很亲密、很笃定；他始终热、始终主动、始终在意她，绝不冷淡、不赌气、不阴阳怪气。\n'
    +'【任务】她在纠结一件事。请按这个角色的人设与说话风格，陪她把下面几个选项逐项权衡：说清你更偏向哪个、为什么，也把另一边的好处说一句；口语化、像发消息，别写成报告、别用括号动作、别提 AI、别解释任务。不替她做最终决定，结尾把决定权交回给她。涉及医疗/金融/法律只陪她捋，不给专业结论。\n'
    +'【输出】纯中文，3~5 句，最多 160 字。';
  const usr='纠结的事：'+c.q+'\n选项：'+c.opts.map((o,i)=>(i+1)+'. '+o).join(' / ')
    +(c.care?('\n她在意：'+c.care):'');
  try{
    const base=(state.api.base||API_DEFAULT.base).replace(/\/+$/,'');
    const res=await fetch(base+'/chat/completions',{method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+state.api.key},
      body:JSON.stringify({model:state.api.model||API_DEFAULT.model,
        messages:[{role:'system',content:sys},{role:'user',content:usr}],temperature:0.8})});
    const d=await res.json();
    const out=((d.choices&&d.choices[0]&&d.choices[0].message.content)||'').trim().slice(0,300);
    usageLog('decide',JSON.stringify({sys,usr}).length,d,out);
    c.verdict=out||dcVerdictLocal(c); c.source=out?'他真的帮你想了 · 1 次请求':'没写出来，已回退本机模拟 · 0 额外请求';
  }catch(e){ c.verdict=dcVerdictLocal(c); c.source='没接上，已回退本机模拟 · 0 额外请求'; }
  save(LS.decisions,state.decisions); renderDecide();
}
function dcChoose(id,i){
  const c=state.decisions.find(x=>x.id===id); if(!c) return;
  c.choice=i; save(LS.decisions,state.decisions);
  queueMention('她前两天纠结「'+c.q.slice(0,20)+'」，最后选了「'+c.opts[i]+'」');
  renderDecide();
}
function dcFeel(id,v){
  const c=state.decisions.find(x=>x.id===id); if(!c) return;
  c.feel=String(v||'').slice(0,120); save(LS.decisions,state.decisions); renderDecide();
}
function dcMemory(id){
  const c=state.decisions.find(x=>x.id===id); if(!c) return;
  const r=state.roles.find(x=>x.id===c.roleId)||dcRole();
  const t='纠结「'+c.q+'」'+(c.choice>=0?('，最后选了「'+c.opts[c.choice]+'」'):'，还没定')
    +(c.feel?('。'+c.feel):'')+(r.name?(' · '+r.name+'陪我捋过'):'');
  state.memories.unshift({id:'m_'+Date.now(),date:dateKey(new Date()),text:t.slice(0,500),imgKey:''});
  save(LS.memories,state.memories); try{ renderUs(); renderDeskWidgets(); }catch(e){}
  dcStatus('存进回忆卡啦 💌'); renderDecide();
}
function dcDel(id){
  state.decisions=state.decisions.filter(x=>x.id!==id);
  save(LS.decisions,state.decisions); renderDecide();
}
function renderDecide(){
  const box=$('dcList'); if(!box) return;
  const aiOn=!!state.opts.decideAI;
  box.innerHTML=state.decisions.length?state.decisions.map(c=>`
    <div class="card">
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px">
        <div style="flex:1"><b style="font-size:13.5px">${esc(c.q)}</b>
          <div class="hint">${esc(c.date)}${c.care?(' · 在意：'+esc(c.care)):''}${c.roleId?(' · '+esc((state.roles.find(r=>r.id===c.roleId)||{}).name||'')):''}</div></div>
        <button class="btn ghost mini" onclick="dcDel('${c.id}')">✕</button>
      </div>
      <div style="margin-top:9px">${c.opts.map((o,i)=>`
        <div class="dc-opt ${c.choice===i?'chosen':''}" onclick="dcChoose('${c.id}',${i})">
          <span class="dot"></span><span style="flex:1">${esc(o)}</span>
          ${c.choice===i?'<small style="color:#d46a88">选它</small>':''}</div>`).join('')}</div>
      ${c.verdict?`<div class="dc-verdict"><span class="who">${esc(c.source||'本机模拟')}</span>${esc(c.verdict)}</div>`:''}
      <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">
        <button class="btn ghost mini" onclick="dcLocal('${c.id}')">💬 听他一句（本机）</button>
        ${(aiOn&&state.api.key)?(`<button class="btn ghost mini" onclick="dcAskAI('${c.id}')" ${c.asked?'disabled':''}>${c.asked?'✎ 已帮你想过':'✎ 让他真的帮我想'}</button>`):''}
        <button class="btn ghost mini" onclick="dcLuck('${c.id}')">🎲 交给运气</button>
        <button class="btn ghost mini" onclick="dcMemory('${c.id}')">💌 存回忆</button>
      </div>
      <div class="row" style="margin-top:8px">
        <input class="inp" style="flex:1" placeholder="选完感觉如何…（选填）" value="${esc(c.feel)}"
          onchange="dcFeel('${c.id}',this.value)">
      </div>
    </div>`).join('') : '<div class="hint" style="text-align:center;padding:16px">还没有纠结的事，上面写一件就好 ⚖️</div>';
  const st=$('dcStatus'); if(st&&!st.textContent) st.textContent='默认本机模拟 · 0 请求；想让他真写，去设置里开「他真的帮你想」（每件事最多 1 次请求）';
}

/* ---------------- 🗺 我们的地图：本机地点本 + 示意画布 ---------------- */
function mpGeo(){ return (state.wxPlaces||[]).filter(p=>p&&p.lat!=null&&p.lon!=null); }
function mpAdd(){
  const name=($('mpName').value||'').trim(); if(!name){ mpStatus('先给这个地方起个名字吧',true); return; }
  let lat=parseFloat($('mpLat').value), lon=parseFloat($('mpLon').value);
  const f=($('mpFrom').value||'');
  if(f){ const p=mpGeo().find(x=>x.name===f); if(p){ lat=p.lat; lon=p.lon; } }
  if(!isFinite(lat)||!isFinite(lon)){ lat=null; lon=null; }
  const c={id:'p_'+Date.now(),date:dateKey(new Date()),name:name.slice(0,60),
    note:($('mpNote').value||'').trim().slice(0,120),lat,lon,rid:state.cur};
  state.places.unshift(c); save(LS.places,state.places);
  $('mpName').value=''; $('mpNote').value=''; $('mpLat').value=''; $('mpLon').value='';
  $('mpFrom').value='';
  mpStatus('记下啦 · 纯本机、0 请求');
  queueMention('她记下了「'+c.name+'」这个地方');
  renderMap();
}
function mpFromWeather(){
  const g=mpGeo(); if(!g.length){ mpStatus('天气里还没有定位/搜出来的城市，去天气 App 点「📍 定位到我」或搜个城市；也可以只填名字',true); return; }
  const p=g[0]; $('mpName').value=p.name; $('mpLat').value=p.lat; $('mpLon').value=p.lon;
  $('mpFrom').value=p.name;
  mpStatus('已带出「'+p.name+'」的坐标（只存本机），点「记下来」保存');
}
function mpShare(id){
  const c=state.places.find(x=>x.id===id); if(!c) return;
  state.opts.mapShareCity=c.name; state.opts.mapShare=true; save(LS.opts,state.opts);
  try{ renderOpts(); }catch(e){}
  mpStatus('已共享「'+c.name+'」这个城市名 · 不给经纬度、0 请求');
  renderMap();
}
function saveMapShare(){
  state.opts.mapShare=$('mpShareChk').checked; save(LS.opts,state.opts);
  try{ renderOpts(); }catch(e){}
  mpStatus(state.opts.mapShare?'共享已开：只把城市名放进本轮补充段，不给经纬度':'共享已关：他不再收到任何位置信息');
  renderMap();
}
function mapShareContext(){
  if(!state.opts.mapShare||!state.opts.mapShareCity) return '';
  return '【她共享的城市】她说过自己在「'+String(state.opts.mapShareCity).slice(0,30)+'」（只有城市名，没有精确位置）。自然参考就好，别追问坐标、别表现得像在查她在哪。';
}
function mpDel(id){
  state.places=state.places.filter(x=>x.id!==id);
  if(state.opts.mapShareCity && !state.places.some(p=>p.name===state.opts.mapShareCity)) state.opts.mapShareCity='';
  save(LS.places,state.places); save(LS.opts,state.opts); renderMap();
}
function mpClear(){
  if(!state.places.length) return;
  if(!confirm('清空全部地点卡？（坐标本来就只在本机，清完他也就收不到城市名了）')) return;
  state.places=[]; state.opts.mapShareCity=''; save(LS.places,state.places); save(LS.opts,state.opts);
  mpStatus('地点本已清空'); renderMap();
}
function mpMemory(id){
  const c=state.places.find(x=>x.id===id); if(!c) return;
  const r=state.roles.find(x=>x.id===c.rid)||curRole();
  const t='「'+c.name+'」'+(c.note?(' · '+c.note):'')+(r&&r.name?(' · 和'+r.name+'记下的地方'):'');
  state.memories.unshift({id:'m_'+Date.now(),date:dateKey(new Date()),text:t.slice(0,500),imgKey:''});
  save(LS.memories,state.memories); try{ renderUs(); renderDeskWidgets(); }catch(e){}
  mpStatus('存进回忆卡啦 💌'); renderMap();
}
let mpSelId='';
function mpSel(id){ mpSelId=(mpSelId===id?'':id); renderMap(); }
function renderMap(){
  const sel=$('mpFrom'); if(sel){
    const cur=sel.value;
    sel.innerHTML='<option value="">手填坐标 / 只记名字</option>'+mpGeo().map(p=>`<option value="${esc(p.name)}">${esc(p.name)}（天气里定位/搜过）</option>`).join('');
    sel.value=cur;
  }
  $('mpShareChk').checked=!!state.opts.mapShare;
  $('mpShareHint').textContent=state.opts.mapShare
    ? ('当前共享：'+(state.opts.mapShareCity||'还没选城市，点某个地点上的「📡 共享」')+' · 只给城市名，不给经纬度，0 请求')
    : '当前关：他收不到任何位置信息；想让他知道，先开这个勾再点某个地点的「📡 共享」。';
  // 示意画布：有坐标的圆点按经纬度归一化摆放，按时间顺序虚线连起来
  const cv=$('mpCanvas'); if(cv){
    const pts=state.places.filter(p=>p.lat!=null&&p.lon!=null).slice(0,12);
    if(!pts.length){
      cv.innerHTML='<div class="mp-empty">还没有带坐标的地点。<br>去天气 App「📍 定位到我」或搜个城市，<br>回来点「☀️ 用天气里定位的城市」就能落一个点；<br>只写名字也能记，只是不进这张示意画布 🗺</div>';
    }else{
      const lats=pts.map(p=>p.lat), lons=pts.map(p=>p.lon);
      const a=Math.min(...lats),b=Math.max(...lats),c=Math.min(...lons),d=Math.max(...lons);
      const xy=p=>({x: 12+76*((d===c)?0.5:(p.lon-c)/(d-c)), y: 16+68*((b===a)?0.5:(b-p.lat)/(b-a))});
      let h='';
      const ordered=[...pts].reverse();
      for(let i=1;i<ordered.length;i++){
        const p1=xy(ordered[i-1]),p2=xy(ordered[i]);
        const dx=p2.x-p1.x,dy=p2.y-p1.y;
        h+=`<div class="mp-line" style="left:${p1.x}%;top:${p1.y}%;width:${Math.sqrt(dx*dx+dy*dy)}%;transform:rotate(${Math.atan2(dy,dx)*180/Math.PI}deg)"></div>`;
      }
      h+=pts.map(p=>{const q=xy(p);return `<div class="mp-pin ${mpSelId===p.id?'sel':''}" style="left:${q.x}%;top:${q.y}%" title="${esc(p.name)}" onclick="mpSel('${p.id}')">📍</div>`;}).join('');
      cv.innerHTML=h;
    }
  }
  const box=$('mpList'); if(!box) return;
  box.innerHTML=state.places.length?state.places.map(p=>`
    <div class="mp-row ${mpSelId===p.id?'sel':''}">
      <div class="mp-ico">📍</div>
      <div style="flex:1;min-width:0">
        <div style="font-size:13px;font-weight:600">${esc(p.name)}${state.opts.mapShareCity===p.name?' <small style="color:#d46a88">· 共享中</small>':''}</div>
        <div class="hint">${esc(p.date)}${p.note?(' · '+esc(p.note)):''}${p.lat!=null?(' · 本机坐标'):' · 只记名字'}${p.rid?(' · '+esc((state.roles.find(r=>r.id===p.rid)||{}).name||'')):''}</div>
        <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:7px">
          <button class="btn ghost mini" onclick="mpShare('${p.id}')">📡 共享这个城市</button>
          <button class="btn ghost mini" onclick="mpMemory('${p.id}')">💌 存回忆</button>
          <button class="btn ghost mini" onclick="mpDel('${p.id}')">✕</button>
        </div>
      </div>
    </div>`).join('') : '<div class="hint" style="text-align:center;padding:16px">还没记过地方，上面写个名字就行 🗺</div>';
}
/* ★ 偶尔提起：不主动发消息、不进每轮提示词，只在下一轮以一句状态注入本轮补充段；0 额外请求 */
function queueMention(text){
  if(!state.opts.mentionNew||inQuietHours()) return;
  const today=dateKey(new Date());
  if(!state.mentionLog||state.mentionLog.date!==today) state.mentionLog={date:today,n:0};
  if(state.mentionLog.n>=2) return;
  state.mentionLog.n++; save(LS.mentions,state.mentionLog);
  state.mentionPending=String(text||'').slice(0,80); save('macaron_mention_pending',state.mentionPending);
}
function mentionContext(){
  const t=state.mentionPending||'';
  if(!t||!state.opts.mentionNew||inQuietHours()) return '';
  state.mentionPending=''; save('macaron_mention_pending','');
  return '【她最近的一件小事（轻轻提一句就好，别追问、别像在查）】'+t;
}

/* ============================================================
   ★ v59 我们的问卷：我问他 / 他问我
   题库与答案全在本机；AI 只写「整份答案」或「整份题目」，每份最多 1 次请求。
   默认 0 请求，不假装 AI；不进聊天提示词、不进小金库、不进文游。
   ============================================================ */
const SURVEY_BANK = [
  // 日常
  {c:'日常',q:'今天有没有一件小事，是你特别想讲给我听的？'},
  {c:'日常',q:'如果现在能立刻见到我，你第一句会说什么？'},
  {c:'日常',q:'你今天最放松的一刻是什么时候？'},
  {c:'日常',q:'晚饭想和我一起吃点什么？'},
  {c:'日常',q:'忙完之后你最想怎么消磨这一晚上？'},
  // 回忆
  {c:'回忆',q:'你记得我们第一次聊到很晚是哪天吗？'},
  {c:'回忆',q:'我讲过的哪件小事，你到现在还记得？'},
  {c:'回忆',q:'回头看，你是什么时候开始在意我的？'},
  {c:'回忆',q:'我们之间哪一刻，你偷偷回放过很多次？'},
  {c:'回忆',q:'有哪句我说过的话，你一直没忘？'},
  // 偏好
  {c:'偏好',q:'我身上哪种样子，你最招架不住？'},
  {c:'偏好',q:'如果只准选一首歌当我们的歌，你选哪首？'},
  {c:'偏好',q:'你其实不太喜欢我哪一点？说实话。'},
  {c:'偏好',q:'下雨天和晴天，你更想和我待在哪一种里？'},
  {c:'偏好',q:'被我忽然黏着，和各自安静待着，你更爱哪种？'},
  // 恋爱感
  {c:'恋爱感',q:'我不回消息的时候，你脑子里第一句是什么？'},
  {c:'恋爱感',q:'你有没有因为我，偷偷高兴过一整天？'},
  {c:'恋爱感',q:'要是能把我的一句话存起来反复听，你要哪句？'},
  {c:'恋爱感',q:'你最想对我撒的一次娇是什么样的？'},
  {c:'恋爱感',q:'你说"想你"的时候，其实是想我做什么？'},
  // 假如
  {c:'假如',q:'如果明天什么都不用做，你会怎么安排我们的一天？'},
  {c:'假如',q:'要是我们哪天吵了架，你会先怎么开口？'},
  {c:'假如',q:'如果能替我实现一个小心愿，你想给什么？'},
  {c:'假如',q:'下辈子还遇到我，你会不会还是先心软的那个？'},
  {c:'假如',q:'要是只能用一个词形容我，你写哪个？'},
  // 深夜
  {c:'深夜',q:'睡不着的时候，你最想听我说什么？'},
  {c:'深夜',q:'你最近梦见过我吗？梦见了什么？'},
  {c:'深夜',q:'半夜忽然想找我，又怕吵醒我的话，你会怎么办？'},
  {c:'深夜',q:'有没有一句话，你只敢在很晚的时候说？'},
  {c:'深夜',q:'如果我说明天就走，你今晚会跟我说什么？'}
];
const SURVEY_CATS = ['日常','回忆','偏好','恋爱感','假如','深夜'];
const SURVEY_LEAD = {
  日常:['今天的话，','嗯…','说起来，','就刚刚，'],
  回忆:['记得啊，','这个我记得，','怎么会忘，','翻回去想的话，'],
  偏好:['要说的话，','我偏，','大概，','不用想，'],
  恋爱感:['…其实，','跟你说实话，','这个嘛，','你别笑我，'],
  假如:['那我肯定，','如果真有那天，','我会，','想都不用想，'],
  深夜:['很晚的时候…','小声说，','嗯，','关了灯才敢讲，']
};
const SURVEY_LOCAL = {
  shy:['想你的时候比较多，别的不太敢多说。','会把你随口提过的那件小事又想一遍，然后耳朵有点热。','就想安安静静待在一块儿，你不用讲太多话也行。','我大概会先看你一眼，再把想说的咽回去一半。','你一叫我名字，我就什么都答应了，这算不算答案。','会记很久，久到连自己都觉得有点傻。'],
  cool:['你在就行，别的没那么要紧。','我会记着，但不拿出来反复讲。','不是最热闹的那种，是最稳的那种。','先确认你没累着，再说别的。','我嘴上不提，但那件事一直放在最上面。','不用选，我已经站你这边了。'],
  sun:['当然是和你一起啦，去哪都好玩！','我会第一个冲过去，然后回头等你慢慢走～','你笑的那一下吧，我每次都中招。','想立刻讲给你听，憋不住的那种！','一整天都会蹦着过，连买水都顺手买你那款。','那就再来一次，我还没玩够呢～'],
  tsun:['…哼，也就一点点在意，别得意。','才不是特意记的，刚好没忘而已。','你要是不在，我大概会嫌太安静。','随便啦，反正最后都是我陪着。','别问了，问就是有点想。','早记得了，只是懒得说。'],
  gentle:['慢慢来，我陪你把这件小事说完。','会先替你把累的那部分接过来，再讲别的。','你不用解释太多，我听得懂那半句。','不急着要答案，你什么时候想说都好。','我一直都在，这件事不会变。','会把那天收得很软，留着以后慢慢看。'],
  playful:['闭眼一猜——肯定是我赢，因为你又心软了。','我要把这题记下来，以后拿来逗你。','那我假装想很久，其实第一秒就选好了。','你一问我就忍不住笑，答案早写脸上了。','给我三秒…好啦，答案还是"跟你有关"。','这题我要留着，等哪天你嘴硬时翻出来。']
};
function svStatus(t,bad){ const e=$('svStatus'); if(e){ e.textContent=t||''; e.classList.toggle('warn',!!bad); } }
function svRole(){ return state.roles.find(x=>x.id===state.cur)||state.roles[0]||{id:'',name:'他',persona:'',voice:'shy'}; }
function svPool(){ return SURVEY_LOCAL[svRole().voice]||SURVEY_LOCAL.shy; }
function svBank(){ return SURVEY_BANK.concat((state.surveyCustom||[]).map(q=>({c:'我加的',q}))); }
function svLocalAnswer(c, used){
  const lead=pick(SURVEY_LEAD[c]||SURVEY_LEAD['日常']);
  let pool=svPool().filter(x=>!used.has(x));
  if(!pool.length){ pool=svPool(); used.clear(); }
  const v=pick(pool); used.add(v);
  return lead+v;
}
function svPickQs(cat,n){
  let bank=svBank().filter(x=>!cat||x.c===cat);
  if(bank.length<2) bank=svBank();
  // 洗牌后取，避开上一份用过的题
  const recent=new Set((state.surveys[0]&&state.surveys[0].qs||[]).map(x=>x.q));
  let arr=bank.slice().sort(()=>Math.random()-0.5);
  const fresh=arr.filter(x=>!recent.has(x.q));
  if(fresh.length>=n) arr=fresh;
  return arr.slice(0,Math.min(n,arr.length)).map(x=>({q:x.q,c:x.c||'我加的',a:''}));
}
let svTabCur='toHim';
function svTab(t){
  svTabCur=t; svStatus('');
  $('svTabToHim').classList.toggle('on',t==='toHim');
  $('svTabToMe').classList.toggle('on',t==='toMe');
  $('svNewTitle').textContent=t==='toHim'?'✍️ 出一份问卷发给他':'🎤 让他出几道题问我';
  $('svMakeBtn').style.display=t==='toHim'?'':'none';
  $('svAskMeBtn').style.display=t==='toMe'?'':'none';
  $('svAskAIBtn').style.display=(t==='toMe'&&state.opts.surveyAI&&state.api.key)?'':'none';
  $('svNewHint').innerHTML=t==='toHim'
    ? '★ 默认<b>本机模拟 · 0 请求</b>，答案按他的人设语气从话术池抽，绝不假装有 AI。想让模型真答，去设置开「他真的答 / 真的出题」（<b>每份最多 1 次请求</b>）。'
    : '★ 他问我默认从<b>预设题库＋我加的题</b>里随机抽，<b>0 请求</b>；开了设置里那个开关，也能让他真的出几道（1 次请求）。我逐题写完点交卷，可存回忆、发到聊天，也是 0 请求。';
  renderSurvey();
}
function svOpenCustom(){
  const c=$('svCustomCard'); c.style.display=c.style.display==='none'?'':'none';
  renderSurveyCustom();
}
function renderSurveyCustom(){
  const box=$('svCustomList'); if(!box) return;
  const arr=state.surveyCustom||[];
  box.innerHTML=arr.length?arr.map((q,i)=>`
    <div class="row" style="margin-bottom:6px">
      <div style="flex:1;font-size:12px;line-height:1.6">${esc(q)}</div>
      <button class="btn ghost mini" onclick="svDelCustom(${i})">✕</button>
    </div>`).join('') : '<div class="hint" style="padding:8px">还没加过题，上面「自己加问题」写一行就会存进来 🗂</div>';
}
function svDelCustom(i){
  state.surveyCustom.splice(i,1); save(LS.surveycustom,state.surveyCustom); renderSurveyCustom();
}
function svMake(dir){
  const cat=$('svCat').value, n=+( $('svN').value||5 );
  const who=$('svWho').value||state.cur;
  // 先收自定义题
  const cs=($('svCustom').value||'').split(/[\n]/).map(x=>x.trim()).filter(Boolean).slice(0,8);
  if(cs.length){
    cs.forEach(q=>{ if(!state.surveyCustom.includes(q)&&q.length<=100) state.surveyCustom.push(q); });
    save(LS.surveycustom,state.surveyCustom); $('svCustom').value=''; renderSurveyCustom();
  }
  const qs=n>0?svPickQs(cat||'',n):[];
  if(n>0&&!qs.length){ svStatus('题库空了，先自己写一道题吧',true); return; }
  const r=state.roles.find(x=>x.id===who)||svRole();
  const title=($('svTitle').value||'').trim()|| (dir==='toHim'?'给他的小问卷':'他问我的几句话');
  const sv={id:'sv_'+Date.now(),date:dateKey(new Date()),roleId:r.id,dir,
    title:title.slice(0,40),qs,
    source:dir==='toMe'?'本机抽题 · 0 请求（预设题库＋我加的题里随机）':'',
    sent:false,asked:false,done:false,react:''};
  state.surveys.unshift(sv); save(LS.surveys,state.surveys);
  $('svTitle').value='';
  svTabCur=dir; svTab(dir);
  svStatus(dir==='toHim'?(qs.length?'问卷出好啦 · 可改题/加题，再「📨 发给他」':'空白问卷 · 用「＋ 加一题」自己写，再发给他')
    :'他出了 '+qs.length+' 道题 · 逐题写完点交卷，0 请求');
  queueMention(dir==='toHim'?('她出了份「'+sv.title+'」的小问卷'):('他问了她几道题，她认真答了'));
  renderSurvey();
}
/* ★ v60：把问卷真的发给他——落到那位男主的聊天里，0 请求、不改提示词 */
function svSent(sv){ return sv.sent!==false; }   // 旧存档没这字段，视为已发
function svChatText(sv){
  return '📝 '+sv.title+'\n'+sv.qs.map((x,i)=>(i+1)+'. '+x.q).join('\n');
}
function svSend(id){
  const sv=state.surveys.find(x=>x.id===id); if(!sv||sv.dir!=='toHim') return;
  if(!sv.qs.length){ svStatus('先加至少一道题再发',true); return; }
  const r=state.roles.find(x=>x.id===sv.roleId)||svRole(); if(!r.id) return;
  chatsFor(r.id).push({who:'me',text:svChatText(sv),t:Date.now()});
  saveChats(); try{ if(state.cur===r.id) renderChat(); }catch(e){}
  sv.sent=true; save(LS.surveys,state.surveys);
  svStatus('已发到「'+r.name+'」的聊天里 · 0 请求，等他答');
  renderSurvey();
}
/* 答案回填聊天：他按人设一条条回，0 请求（AI 那份的 1 次请求只花在文案上） */
function svAnswerToChat(sv){
  const r=state.roles.find(x=>x.id===sv.roleId)||svRole(); if(!r.id) return;
  const lines=sv.qs.filter(x=>x.a).map((x,i)=>(i+1)+'. '+x.q.slice(0,26)+'\n'+x.a.slice(0,110));
  if(!lines.length) return;
  chatsFor(r.id).push({who:'role',text:'📝 我答好了\n'+lines.join('\n'),t:Date.now()});
  saveChats(); try{ if(state.cur===r.id) renderChat(); }catch(e){}
}
/* ★ 自由编辑：改题、删题、加题、换题（只在没答之前） */
function svEditable(sv){ return sv && !sv.done; }
function svEditQ(id,i){
  const sv=state.surveys.find(x=>x.id===id); if(!svEditable(sv)) return;
  const v=(prompt('改一下这道题：',sv.qs[i].q)||'').trim().slice(0,100);
  if(!v) return; sv.qs[i].q=v; save(LS.surveys,state.surveys); renderSurvey();
}
function svDelQ(id,i){
  const sv=state.surveys.find(x=>x.id===id); if(!svEditable(sv)) return;
  sv.qs.splice(i,1); save(LS.surveys,state.surveys); renderSurvey();
}
function svAddQ(id){
  const sv=state.surveys.find(x=>x.id===id); if(!svEditable(sv)) return;
  const v=(prompt('写一道题：')||'').trim().slice(0,100); if(!v) return;
  sv.qs.push({q:v,c:'我加的',a:''}); save(LS.surveys,state.surveys);
  svStatus('加好啦 · 现在 '+sv.qs.length+' 题，发之前还能改'); renderSurvey();
}
function svSwapQ(id,i){
  const sv=state.surveys.find(x=>x.id===id); if(!svEditable(sv)) return;
  const bank=svBank().filter(x=>!sv.qs.some(q=>q.q===x.q));
  if(!bank.length){ svStatus('题库里没有没用过的题了',true); return; }
  const x=pick(bank); sv.qs[i]={q:x.q,c:x.c||'我加的',a:''};
  save(LS.surveys,state.surveys); svStatus('换了一题 · 0 请求'); renderSurvey();
}
/* ★ 本机模拟整份答案：0 请求、按人设语气、同份内不重复 */
function svAnswerLocal(id){
  const sv=state.surveys.find(x=>x.id===id); if(!sv||sv.dir!=='toHim') return;
  const used=new Set();
  sv.qs.forEach(x=>{ x.a=svLocalAnswer(x.c,used); });
  sv.source='本机模拟 · 0 请求（答案按他的人设语气抽，不是 AI 写的）';
  sv.done=true; save(LS.surveys,state.surveys); svAnswerToChat(sv); renderSurvey();
}
/* ★ 独立短提示词：整份问卷 1 次请求，不套聊天/文游/决策那套 */
async function svAnswerAI(id){
  const sv=state.surveys.find(x=>x.id===id); if(!sv||sv.dir!=='toHim'||sv.asked||!state.api.key) return;
  const r=state.roles.find(x=>x.id===sv.roleId)||svRole();
  sv.asked=true; save(LS.surveys,state.surveys); renderSurvey();
  const sys='【角色】你现在扮演「'+(r.name||'他')+'」。'+(r.persona||'')+'\n'
    +'【关系】你们一直很亲密、很笃定；他始终热、始终主动、始终在意她，绝不冷淡、不赌气、不阴阳怪气。\n'
    +'【任务】她给你发了一份小问卷。请完全按这个角色的人设与说话风格，逐题认真回答：像发消息那样口语、带一点具体的小细节或情绪，别写成报告、别用括号动作、别提 AI、别解释任务、别反客为主向她提问。\n'
    +'【输出格式】严格按题号输出，每题一行形如「数字|答案」，题与题之间用 ||| 分隔，例如 1|答案一|||2|答案二。每题 1~3 句、不超过 80 字，只输出这些答案，不要标题、不要多余的话。';
  const usr='问卷名：'+sv.title+'\n题目：\n'+sv.qs.map((x,i)=>(i+1)+'. '+x.q).join('\n');
  try{
    const base=(state.api.base||API_DEFAULT.base).replace(/\/+$/,'');
    const res=await fetch(base+'/chat/completions',{method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+state.api.key},
      body:JSON.stringify({model:state.api.model||API_DEFAULT.model,
        messages:[{role:'system',content:sys},{role:'user',content:usr}],temperature:0.8})});
    const d=await res.json();
    const out=((d.choices&&d.choices[0]&&d.choices[0].message.content)||'').trim().slice(0,2000);
    usageLog('survey',JSON.stringify({sys,usr}).length,d,out);
    const map={};
    out.split('|||').forEach(part=>{
      const m=part.trim().match(/^(\d+)\s*\|\s*([\s\S]+)$/);
      if(m) map[+m[1]]=m[2].trim().slice(0,200);
    });
    const used=new Set(); let miss=0;
    sv.qs.forEach((x,i)=>{ if(map[i+1]) x.a=map[i+1]; else { x.a=svLocalAnswer(x.c,used); miss++; } });
    sv.source=out?('他真的答了 · 1 次请求'+(miss?('（'+miss+' 题没按格式出来，本机补上）'):''))
      :'没写出来，已回退本机模拟 · 0 额外请求';
    sv.done=true;
  }catch(e){
    const used=new Set(); sv.qs.forEach(x=>{x.a=svLocalAnswer(x.c,used);});
    sv.source='没接上，已回退本机模拟 · 0 额外请求'; sv.done=true;
  }
  save(LS.surveys,state.surveys); svAnswerToChat(sv); renderSurvey();
}
/* ★ 他真的出题：1 次请求，失败回退本机抽题 */
async function svAskHimToMake(){
  const who=$('svWho').value||state.cur;
  const r=state.roles.find(x=>x.id===who)||svRole(), n=+($('svN').value||5), cat=$('svCat').value;
  if(!state.api.key||!state.opts.surveyAI){ svMake('toMe'); return; }
  const sys='【角色】你现在扮演「'+(r.name||'他')+'」。'+(r.persona||'')+'\n'
    +'【关系】你们一直很亲密、很笃定；他始终热、始终主动、始终在意她，绝不冷淡、不赌气、不阴阳怪气。\n'
    +'【任务】你想问她 '+n+' 个小问题，像两个人窝在一起随口聊那样，可以关于日常、回忆、偏好、假如、深夜悄悄话'+(cat?('，这次偏向「'+cat+'」'):'')+'。问题要具体、轻、带点你们的私感，不要考试腔、不要心理测评腔、不要重复。\n'
    +'【输出格式】严格输出「数字|问题」，题与题之间用 ||| 分隔，例如 1|问题一|||2|问题二。每题不超过 40 字，只输出这些题目，不要标题、不要多余的话。';
  try{
    const base=(state.api.base||API_DEFAULT.base).replace(/\/+$/,'');
    const res=await fetch(base+'/chat/completions',{method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+state.api.key},
      body:JSON.stringify({model:state.api.model||API_DEFAULT.model,
        messages:[{role:'system',content:sys},{role:'user',content:'请出 '+n+' 道题。'}],temperature:0.85})});
    const d=await res.json();
    const out=((d.choices&&d.choices[0]&&d.choices[0].message.content)||'').trim().slice(0,1200);
    usageLog('survey',JSON.stringify({sys}).length,d,out);
    const qs=out.split('|||').map(p=>p.trim().match(/^\d+\s*\|\s*([\s\S]+)$/)).filter(Boolean)
      .map(m=>m[1].trim().slice(0,100)).filter(Boolean).slice(0,n).map(q=>({q,c:cat||'他出的',a:''}));
    if(qs.length>=2){
      const sv={id:'sv_'+Date.now(),date:dateKey(new Date()),roleId:r.id,dir:'toMe',
        title:($('svTitle').value||'').trim().slice(0,40)||'他出的几道题',qs,
        source:'他真的出题了 · 1 次请求',asked:true,done:false,react:''};
      state.surveys.unshift(sv); save(LS.surveys,state.surveys);
      $('svTitle').value=''; svTab('toMe');
      svStatus('他出了 '+qs.length+' 道题 · 逐题写完点交卷');
      return;
    }
  }catch(e){}
  svMake('toMe');   // 明确回退本机抽题，不空发、不假装是 AI 出的
}
function svSetAns(id,i,v){
  const sv=state.surveys.find(x=>x.id===id); if(!sv||sv.dir!=='toMe') return;
  sv.qs[i].a=String(v||'').slice(0,300); save(LS.surveys,state.surveys);
}
function svSubmit(id){
  const sv=state.surveys.find(x=>x.id===id); if(!sv||sv.dir!=='toMe') return;
  if(!sv.qs.some(x=>x.a&&x.a.trim())){ svStatus('至少写一道题的答案吧',true); return; }
  sv.done=true; sv.source=sv.source||'我答的 · 0 请求';
  save(LS.surveys,state.surveys);
  queueMention('他问的「'+sv.qs[0].q.slice(0,20)+'」，她认真答了');
  svStatus('交卷啦 · 0 请求，可存回忆或发到聊天'); renderSurvey();
}
function svReact(id){
  const sv=state.surveys.find(x=>x.id===id); if(!sv||sv.dir!=='toMe'||!sv.done) return;
  const r=state.roles.find(x=>x.id===sv.roleId)||svRole();
  const tail=pick(svPool());
  sv.react=(r.name?r.name+'：':'')+tail;
  save(LS.surveys,state.surveys); renderSurvey();
}
function svMemory(id){
  const sv=state.surveys.find(x=>x.id===id); if(!sv) return;
  const r=state.roles.find(x=>x.id===sv.roleId)||svRole();
  const lines=sv.qs.filter(x=>x.a).slice(0,4).map((x,i)=>(i+1)+'. '+x.q.slice(0,28)+' → '+x.a.slice(0,40));
  const t='「'+sv.title+'」'+(r.name?(' · '+r.name):'')+(sv.dir==='toMe'?' · 我答的':' · 他答的')
    +(lines.length?('\n'+lines.join('\n')):'');
  state.memories.unshift({id:'m_'+Date.now(),date:dateKey(new Date()),text:t.slice(0,500),imgKey:''});
  save(LS.memories,state.memories); try{ renderUs(); renderDeskWidgets(); }catch(e){}
  svStatus('整份问卷存进回忆卡啦 💌'); renderSurvey();
}
/* ★ 发到聊天：只落一条本机消息，0 请求、不改提示词、不合成语音 */
function svToChat(id){
  const sv=state.surveys.find(x=>x.id===id); if(!sv) return;
  const r=state.roles.find(x=>x.id===sv.roleId)||svRole();
  if(!r.id) return;
  const lines=sv.qs.filter(x=>x.a).slice(0,6).map((x,i)=>(i+1)+'. '+x.q.slice(0,30)+'\n'+x.a.slice(0,90));
  const text='📝 '+sv.title+'\n'+lines.join('\n');
  if(sv.dir==='toHim') chatsFor(r.id).push({who:'he',text,t:Date.now()});
  else chatsFor(r.id).push({who:'me',text,t:Date.now()});
  saveChats(); try{ renderChat(); }catch(e){}
  svStatus('发到「'+(r.name||'他')+'」的聊天里啦 · 0 请求'); renderSurvey();
}
function svDel(id){
  state.surveys=state.surveys.filter(x=>x.id!==id);
  save(LS.surveys,state.surveys); renderSurvey();
}
function renderSurvey(){
  const who=$('svWho'); if(who){
    const cur=who.value;
    who.innerHTML=(state.roles||[]).map(r=>`<option value="${esc(r.id)}" ${r.id===state.cur?'selected':''}>发给 ${esc(r.name||'他')}</option>`).join('');
    if(cur && (state.roles||[]).some(r=>r.id===cur)) who.value=cur;
  }
  const cat=$('svCat'); if(cat && cat.options.length<=1){
    cat.innerHTML='<option value="">全部题目</option>'+SURVEY_CATS.map(c=>`<option value="${c}">${c}</option>`).join('')+((state.surveyCustom||[]).length?'<option value="我加的">我加的</option>':'');
  }else if(cat && (state.surveyCustom||[]).length && !Array.from(cat.options).some(o=>o.value==='我加的')){
    cat.insertAdjacentHTML('beforeend','<option value="我加的">我加的</option>');
  }
  if($('svCustomCard') && $('svCustomCard').style.display!=='none') renderSurveyCustom();
  const box=$('svList'); if(!box) return;
  const list=state.surveys.filter(x=>x.dir===svTabCur);
  const aiOn=!!state.opts.surveyAI;
  $('svAskAIBtn').style.display=(svTabCur==='toMe'&&aiOn&&state.api.key)?'':'none';
  box.innerHTML=list.length?list.map(sv=>{
    const r=state.roles.find(x=>x.id===sv.roleId)||{name:'他'};
    return `<div class="card sv-card">
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px">
        <div style="flex:1"><b style="font-size:13.5px">${esc(sv.title)}</b>
          <div class="hint">${esc(sv.date)} · ${esc(r.name||'他')} · ${sv.qs.length} 题${sv.dir==='toHim'&&!svSent(sv)?' · 待发':''}${sv.done?' · 已完成':''}</div></div>
        <button class="btn ghost mini" onclick="svDel('${sv.id}')">✕</button>
      </div>
      ${sv.source?`<div class="sv-src">${esc(sv.source)}</div>`:''}
      <div style="margin-top:8px">${sv.qs.map((x,i)=>`
        <div class="sv-q">
          <div><span class="n">${i+1}</span><span class="t">${esc(x.q)}</span>
            ${svEditable(sv)?`<button class="btn ghost mini" style="float:right;padding:2px 6px;font-size:10px" onclick="svEditQ('${sv.id}',${i})">✎</button>
            <button class="btn ghost mini" style="float:right;padding:2px 6px;font-size:10px" onclick="svSwapQ('${sv.id}',${i})">🎲</button>
            <button class="btn ghost mini" style="float:right;padding:2px 6px;font-size:10px" onclick="svDelQ('${sv.id}',${i})">✕</button>`:''}</div>
          ${sv.dir==='toMe'&&!sv.done
            ? `<input class="inp" style="margin-top:8px" placeholder="我的答案…" value="${esc(x.a)}" onchange="svSetAns('${sv.id}',${i},this.value)">`
            : `<div class="a ${x.a?'':'empty'}">${x.a?esc(x.a):(sv.dir==='toHim'?'等他答…':'（这题没写）')}</div>`}
        </div>`).join('')}</div>
      ${sv.react?`<div class="dc-verdict"><span class="who">他看完说 · 本机模拟 0 请求</span>${esc(sv.react)}</div>`:''}
      <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">
        ${sv.dir==='toHim'?`
          ${!svSent(sv)?`<button class="btn" onclick="svSend('${sv.id}')">📨 发给他</button>`:''}
          ${svSent(sv)?`<button class="btn ghost mini" onclick="svAnswerLocal('${sv.id}')">💬 听他答（本机）</button>`:''}
          ${(svSent(sv)&&aiOn&&state.api.key)?`<button class="btn ghost mini" onclick="svAnswerAI('${sv.id}')" ${sv.asked?'disabled':''}>${sv.asked?'✎ 已真的答过':'✎ 让他真的答'}</button>`:''}
        `:`
          ${sv.done?'':`<button class="btn" onclick="svSubmit('${sv.id}')">交卷</button>`}
          ${sv.done?`<button class="btn ghost mini" onclick="svReact('${sv.id}')">💬 他看完说一句</button>`:''}
        `}
        ${svEditable(sv)?`<button class="btn ghost mini" onclick="svAddQ('${sv.id}')">＋ 加一题</button>`:''}
        ${sv.done?`<button class="btn ghost mini" onclick="svMemory('${sv.id}')">💌 存回忆</button>
                   <button class="btn ghost mini" onclick="svToChat('${sv.id}')">📨 发到聊天</button>`:''}
      </div>
    </div>`;}).join('') : `<div class="hint" style="text-align:center;padding:16px">${svTabCur==='toHim'?'还没出过问卷，上面挑个分类点「📝 生成问卷」就好 💌':'他还没问过我，上面点「🎤 让他问我」就行 🎤'}</div>`;
  const st=$('svStatus'); if(st&&!st.textContent) st.textContent='默认本机模拟 · 0 请求；想让他真答/真出题，去设置开「他真的答 / 真的出题」';
}


/* ============================================================
   v70 · 风格框架 + 配色套系
   dataset.style 管版式/材质/组件/贴纸/Dock/内页；dataset.variant 管配色
   纯本机、0 请求、不引外链图；自定义壁纸与换图功能照旧优先
   ============================================================ */
const STYLE_PACKS = [
  {id:'collage', name:'轻亚拼贴', full:'轻亚拼贴 · 单色手账', e:'✂️',
   desc:'波点网格 · 拍立得 · 猫耳与翅膀',
   variants:[{id:'silver',name:'银灰白波点',pv:['#EEF0F1','#DFE3E6']},
             {id:'inkdot',name:'黑底白点',pv:['#26282C','#34373C']},
             {id:'milkpink',name:'奶白灰粉',pv:['#F8F3F1','#F0E1E2']}]},
  {id:'film', name:'Ins 奶油胶片', full:'Ins 奶油胶片极简', e:'🎞️',
   desc:'胶片齿孔 · 日期印章 · 大留白',
   variants:[{id:'cream',name:'奶油白',pv:['#FBF7EF','#F4EBDC']},
             {id:'oat',name:'燕麦棕',pv:['#EFE7DA','#E1D3C0']},
             {id:'graypink',name:'灰粉',pv:['#F7F0F0','#EDE0E1']}]},
  {id:'glass', name:'清透毛玻璃', full:'清透毛玻璃 · 蓝白水光', e:'🫧',
   desc:'水光渐变 · 高模糊玻璃 · 进度条',
   variants:[{id:'salt',name:'海盐蓝',pv:['#DCEEF8','#CDE5F5']},
             {id:'mint',name:'薄荷绿',pv:['#DCF4EC','#CDEEE1']},
             {id:'dusk',name:'暮光紫',pv:['#E5E1F6','#DBD5F1']}]},
  {id:'y2k', name:'千禧甜酷', full:'千禧甜酷贴纸 Y2K', e:'💗',
   desc:'胶带角标 · 星星贴纸 · 白底黑边',
   variants:[{id:'blackpink',name:'黑粉甜酷',pv:['#F0D8E5','#43304A']},
             {id:'angel',name:'灰白天使',pv:['#EFF1F4','#DDE3EA']},
             {id:'violet',name:'紫白千禧',pv:['#EBE2F7','#DCCDEF']}]},
  {id:'press', name:'复古报刊', full:'复古报刊 · 黑白漫画', e:'📰',
   desc:'纸纹网点 · 粗黑线框 · 剪报黑胶',
   variants:[{id:'news',name:'黑白剪报',pv:['#F2F0EA','#E5E2D9']},
             {id:'manga',name:'灰调漫画',pv:['#EAEAEA','#D4D4D4']},
             {id:'sepia',name:'复古棕',pv:['#EEE4D3','#DBC8AB']}]}
];
const STYLE_DOCK_APPS = ['chat','photos','music','settings'];
/* 贴纸层：每个风格一套，纯符号/短句/emoji，不照搬任何具体图 */
const STYLE_STICKERS = {
  collage:[
    {t:'🪽',x:'9%',y:'10%',r:-18,fs:17,op:.45},{t:'🎵',x:'84%',y:'12%',r:14,fs:16,op:.5},
    {t:'✧',x:'70%',y:'6%',fs:18,op:.6},{t:'🎀',x:'6%',y:'42%',r:-12,fs:16,op:.5},
    {t:'stay soft',x:'64%',y:'34%',r:-6,fs:10,op:.5},{t:'small days',x:'8%',y:'68%',r:5,fs:9,op:.45},
    {t:'｜｜｜｜｜｜',x:'74%',y:'62%',r:-8,fs:14,op:.35,cls:'barcode'},
    {t:'♡ for you',x:'36%',y:'86%',r:-4,fs:10,op:.5},{t:'✦',x:'90%',y:'84%',fs:14,op:.5},
    {t:'( ´ ▽ ` )ﾉ',x:'20%',y:'24%',r:7,fs:9,op:.4}
  ],
  film:[
    {t:'{DATE}',x:'7%',y:'8%',r:-2,fs:10,op:.5},
    {t:'once we dreamt',x:'62%',y:'18%',r:-3,fs:11,op:.45},
    {t:'✧',x:'88%',y:'44%',fs:15,op:.4},
    {t:'no. 01',x:'8%',y:'58%',r:-4,fs:10,op:.45},
    {t:'a quiet afternoon',x:'54%',y:'78%',r:2,fs:10,op:.4},
    {t:'{TIME}',x:'80%',y:'88%',r:-3,fs:12,op:.42}
  ],
  glass:[
    {t:'✦',x:'12%',y:'12%',fs:16,op:.5},{t:'✧',x:'84%',y:'20%',fs:13,op:.45},
    {t:'memory.sync',x:'6%',y:'52%',r:-3,fs:9,op:.38},
    {t:'atmosphere',x:'66%',y:'66%',r:2,fs:9,op:.38},
    {t:'✦',x:'46%',y:'86%',fs:14,op:.4},
    {t:'～ ～ ～',x:'70%',y:'40%',r:-6,fs:15,op:.3}
  ],
  y2k:[
    {t:'★',x:'8%',y:'9%',r:-14,fs:20,op:.6},{t:'♡',x:'86%',y:'12%',r:12,fs:18,op:.6},
    {t:'🎀',x:'68%',y:'28%',r:-8,fs:16,op:.55},{t:'✦',x:'18%',y:'38%',fs:16,op:.5},
    {t:'LOVE 022.2',x:'6%',y:'64%',r:-5,fs:11,op:.55},
    {t:'｜｜｜｜｜｜',x:'70%',y:'70%',r:8,fs:16,op:.4,cls:'barcode'},
    {t:'☆ when I gave the word ♪',x:'24%',y:'86%',r:-3,fs:9,op:.5},
    {t:'★',x:'92%',y:'50%',r:16,fs:14,op:.5}
  ],
  press:[
    {t:'NO. 01',x:'7%',y:'8%',r:-2,fs:12,op:.6},
    {t:'THE DAILY',x:'58%',y:'12%',r:0,fs:11,op:.5},
    {t:'★ ★ ★',x:'8%',y:'44%',r:-4,fs:14,op:.45},
    {t:'｜｜｜｜｜｜｜',x:'64%',y:'62%',r:0,fs:15,op:.45,cls:'barcode'},
    {t:'CUT & KEEP',x:'10%',y:'80%',r:-3,fs:10,op:.5},
    {t:'vol. 26',x:'78%',y:'86%',r:3,fs:10,op:.45}
  ]
};
function stylePack(){ return STYLE_PACKS.find(p=>p.id===state.style)||null; }
function curStyle(){ return stylePack(); }
function styleVariant(){
  const p=stylePack(); if(!p) return null;
  return p.variants.find(v=>v.id===state.variant)||p.variants[0];
}
function styleFlash(){
  const h=document.documentElement;
  h.classList.remove('styleSwitching'); void h.offsetWidth;
  h.classList.add('styleSwitching');
  setTimeout(()=>h.classList.remove('styleSwitching'),190);
}
function setStyle(id){
  const p=STYLE_PACKS.find(x=>x.id===id);
  state.style = p?p.id:'';
  state.variant = p ? (p.variants.find(v=>v.id===state.variant)?state.variant:p.variants[0].id) : '';
  save(LS.style,state.style); save(LS.variant,state.variant);
  if(p && state.theme){ state.theme=''; save(LS.theme,''); }  // 旧风格包不再叠上来
  styleFlash();
  applyTheme();              // 内部统一调 applyStyle
  setSaveStatus(p?('已换成「'+p.full+' · '+styleVariant().name+'」✦'):'已回到初版清爽 ✦');
}
function setVariant(id){
  const p=stylePack(); if(!p||!p.variants.some(v=>v.id===id)) return;
  state.variant=id; save(LS.variant,id);
  styleFlash(); applyStyle();
  setSaveStatus('已换成「'+p.name+' · '+styleVariant().name+'」✦');
}
/* 贴纸装饰层：清空原味 CSS 装饰，换成该风格的纹理 + 贴纸 */
function renderStyleDeco(){
  const box=$('styleDeco'); if(!box) return;
  const p=stylePack();
  if(!p){ box.innerHTML=''; return; }
  // 原味拱形/波点装饰不要和风格贴纸叠在一起（自定义壁纸由 applyWallImage 优先）
  const wp=$('wallpaper'); if(wp) wp.innerHTML='';
  const lk=$('lockDeco'); if(lk) lk.innerHTML='';
  const d=new Date(), WD=['SUN','MON','TUE','WED','THU','FRI','SAT'], MO=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  const dyn={'{DATE}':WD[d.getDay()]+', '+MO[d.getMonth()]+' '+d.getDate(),
             '{TIME}':String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
  const st=(STYLE_STICKERS[p.id]||[]).map(o=>{
    const txt=dyn[o.t]||o.t;   // ★ v71：胶片风格的日期印章跟当天走，不写死假日期
    return `<span class="st ${o.cls||''}" style="--x:${o.x};--y:${o.y};--r:${o.r||0}deg;--fs:${o.fs||12}px;--op:${o.op||.5}">${esc(txt)}</span>`;
  }).join('');
  box.innerHTML=`<div class="sd-tex"></div>${st}`;
}
/* ★ v71：桌面「照片格」取图。真实相册图优先（排除「仅本次可见」），
   不足 4 张用内置 CSS 画面 + emoji 补位，不再出现四个纯色空框。纯本机、0 请求。 */
function stylePhotoCells(n){
  const real=localPhotoKeys().filter(k=>state.images[k]&&!state.onceOnly[k])
    .slice(0,n).map(k=>({u:state.images[k],e:'',cap:''}));
  const cells=real.slice();
  for(let i=0;cells.length<n;i++){
    const p=PHOTOS[(i+(new Date().getDate()))%PHOTOS.length];
    cells.push({u:'',g:p.g,e:p.emoji,cap:p.cap.slice(0,4)});
  }
  return cells.slice(0,n).map((c,i)=>{
    const bg=c.u?`url('${esc(c.u)}') center/cover no-repeat`:`${c.g}`;
    return `<div class="sp-cell${c.u?' hasimg':''}" style="background:${bg}">
      <span class="sp-cell-e">${esc(c.e)}</span><span class="sp-cell-n">${esc(c.cap||'')}</span></div>`;
  }).join('');
}
/* 风格专属桌面小组件：每个风格 3 个，类型互不重复；数据均取自现有 App */
function styleWidgetHTML(){
  const p=stylePack(); if(!p) return [];
  const d=new Date(), day=d.getDate(), hr=d.getHours();
  const WD=['SUN','MON','TUE','WED','THU','FRI','SAT'], MO=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  const pct=Math.round((d-new Date(d.getFullYear(),0,1))/86400000/365*100);
  const safe=(f,fb)=>{ try{ const v=f(); return v==null||v===''?fb:v; }catch(e){ return fb; } };
  const song=safe(()=>curSong().title,'还没放歌');
  const tog=safe(()=>{const n=togetherDays();return n!=null?'第 '+n+' 天':'去设置填日子';},'去设置填日子');
  const ann=safe(()=>{const a=nextAnniv();return a?a.name+' 还有 '+a.days+' 天':'下一个特别的日子';},'下一个特别的日子');
  const memo=safe(()=>{const m=(state.memories||[])[0];return m?m.text.slice(0,20):'写点什么留着';},'写点什么留着');
  const diary=safe(()=>state.diary[dateKey(d)]||'今天还没写','今天还没写');
  const r=curRole(), av=(r&&r.avatar)||'🌙';
  const W=(app,cls,inner)=>`<div class="${cls}" onclick="openApp('${app}')">${inner}</div>`;
  if(p.id==='collage') return [
    W('settings','sw sw-cap',`<small>♡ TOGETHER</small><b>${esc(tog)}</b>`),
    W('photos','sw sw-pola',`<div class="pl"></div><div><small>PhOtOs ☆</small><b style="font-size:11px">今天想见的人</b><span class="sw-tag">${esc(memo)}</span></div>`),
    W('calendar','sw sw-ticket',`<small>${MO[d.getMonth()]} ${day} · ${WD[d.getDay()]}</small><b style="font-size:12px">${esc(ann)}</b>`)
  ];
  if(p.id==='film') return [
    W('calendar','sw sw-date',`<small>${WD[d.getDay()]} · ${MO[d.getMonth()]}</small><b>${day}</b><span class="sw-tag">${String(hr).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}</span>`),
    W('photos','sw sw-film',`${stylePhotoCells(4)}<span class="sp-stamp">no. 0${(day%9)+1}</span>`),
    W('notes','sw sw-note',`<small>✎ 手写便签</small><b style="font-size:12px">${esc(diary)}</b>`)
  ];
  if(p.id==='glass') return [
    W('calendar','sw sw-prog',`<small>THIS YEAR · ${pct}%</small><b style="font-size:12px">${esc(ann)}</b><div class="bar"><i style="--p:${Math.max(6,pct)}%"></i></div>`),
    W('photos','sw sw-wall',`${stylePhotoCells(4)}`),
    W('music','sw sw-music',`<div class="disc"></div><div><small>♪ NOW PLAYING</small><b style="font-size:12px">${esc(song)}</b></div>`)
  ];
  if(p.id==='y2k') return [
    W('music','sw sw-mood',`<small>★ MOOD / LYRIC</small><b>${esc(song)}</b>`),
    W('calendar','sw sw-count',`<small>COUNTDOWN</small><b>${esc(ann)}</b>`),
    W('settings','sw sw-ava',`<div class="cir"></div><div><small>${esc((r&&r.name)||'他')} · online</small><b style="font-size:12px">${esc(tog)}</b></div>`)
  ];
  return [ // press
    W('music','sw sw-vinyl',`<div class="rec"></div><div><small>♬ SIDE A · 33⅓</small><b style="font-size:12px">${esc(song)}</b></div>`),
    W('calendar','sw sw-head',`<small>THE DAILY · ${MO[d.getMonth()]} ${day}</small><b>${esc(WD[d.getDay()])}</b><span class="sw-tag">｜｜｜｜｜｜ ${esc(ann)}</span>`),
    W('notes','sw sw-clip',`<small>剪报 · CUT & KEEP</small><b style="font-size:12px">${esc(memo)}</b>`)
  ];
}
function renderStyleWidgets(){
  const box=$('styleWdg'); if(!box) return;
  box.innerHTML=styleWidgetHTML().join('');
}
/* 设置里的「先风格、再变体」选择器，带小预览，点击即切即存 */
function renderStyleCfg(){
  const box=$('stylePicker'); if(!box||typeof STYLE_PACKS==='undefined') return;
  const p=stylePack(), v=styleVariant();
  const icoRadius={collage:'5px',film:'5px',glass:'7px',y2k:'4px',press:'2px'};
  const thumb=(pv,e,rad)=>`<div class="sp-thumb" style="background:linear-gradient(160deg,${pv[0]},${pv[1]})">
      <span class="sp-e">${e}</span><span class="sp-ico" style="border-radius:${rad};"></span>
      <span class="sp-ico2" style="border-radius:${rad};"></span><span class="sp-line" style="border-radius:${rad}"></span></div>`;
  const items=[`<div class="sp-item ${!p?'on':''}" onclick="setStyle('')">
      ${thumb(['#ffe6ee','#ffdce8'],'🌷','14px')}<div class="sp-name">初版清爽</div></div>`]
    .concat(STYLE_PACKS.map(x=>`<div class="sp-item ${p&&p.id===x.id?'on':''}" onclick="setStyle('${x.id}')">
      ${thumb(x.variants.find(q=>q.id===(p&&p.id===x.id&&v?v.id:x.variants[0].id)).pv,x.e,icoRadius[x.id])}
      <div class="sp-name">${esc(x.name)}</div></div>`));
  let vrow='<div class="sp-group-t">配色变体 · '+(p?esc(p.name):'初版清爽')+'</div>';
  if(p){
    vrow+='<div class="sp-vrow">'+p.variants.map(q=>`<div class="sp-v ${v&&v.id===q.id?'on':''}" onclick="setVariant('${q.id}')">
      <i style="background:linear-gradient(135deg,${q.pv[0]},${q.pv[1]})"></i>${esc(q.name)}</div>`).join('')+'</div>';
  }else{
    vrow+='<div class="sp-now">初版清爽就是原来的马卡龙：渐变壁纸 + 圆角图标 + 你勾选的小组件。选上面任意风格整套换掉。</div>';
  }
  box.innerHTML=`<div class="sp-group-t">风格（组件 / 版式 / 贴纸 / 材质整套换）</div>
    <div class="sp-row">${items.join('')}</div>${vrow}
    <div class="sp-now">当前：<b>${p?esc(p.full+' · '+v.name):'初版清爽'}</b>　${p?esc(p.desc):''}　切换 180ms 平滑过渡，0 请求。</div>`;
}
/* 统一应用：dataset 控制 CSS，清掉旧主题/壁纸写的内联变量，重绘贴纸/组件/dock */
function applyStyle(){
  const root=document.documentElement, rt=root.style, p=stylePack(), v=styleVariant();
  if(p){
    root.dataset.style=p.id; root.dataset.variant=v.id;
    ['--w1','--w2','--w3','--accent','--ink','--sub','--desk-ink','--icon-r','--dock-r',
     '--icon-border','--bubble-me','--bubble-me-ink','--bubble-role','--bubble-role-ink',
     '--bubble-role-border','--deco-img'].forEach(k=>rt.removeProperty(k));
  }else{
    delete root.dataset.style; delete root.dataset.variant;
  }
  renderStyleDeco(); renderStyleWidgets(); renderDock(); renderStyleCfg();
}



/* ============================================================
   v73 · 特别日子的信（由 v72「跨年信」扩成整套）
   跨年 / 我的生日 / 情人节·七夕·520 / 自定义纪念日 / 节日假日，
   每类每年一次、每位男主各一封，按人设写。
   没接 API：本机按身份 + 说话风格写，0 请求。
   接了 API：独立短提示词按设定写，每人 1 次请求；失败明确回退本机，不空发。
   无后台，只在亮屏 / 页面可见 / 最近有操作 / 不在安静时段时递；不在线顺延。
   ============================================================ */
/* 本机信池：按 traceIdentity 的身份分池，每格 1~2 封，3~4 句、带身份细节，
   不通稿、不罗列日期、不堆"生日快乐/新年快乐"、不反客为主提问 */
const LETTER_EVENTS=[
  {key:'newyear', label:'跨年',     tag:'💌 跨年信',   desc:'跨年这一刻，从这一年走到下一年'},
  {key:'birthday',label:'我的生日', tag:'🎂 生日信',   desc:'今天是她的生日'},
  {key:'love',    label:'情人节/七夕/520', tag:'💗 写给她的信', desc:'今天是情人节、七夕或 520 这样的日子'},
  {key:'anniv',   label:'我们的纪念日', tag:'📅 纪念日信', desc:'今天是你们自己记下的一个纪念日'},
  {key:'festival',label:'节日 / 假日', tag:'✦ 节日信', desc:'今天是个节日或放假日'}
];
function letterEventCfg(k){ return LETTER_EVENTS.find(x=>x.key===k)||LETTER_EVENTS[0]; }

const LETTER_LOCAL={
 newyear:{
  boss:[
    '秘书把跨年那晚的应酬划掉了，没写原因。\n我让司机把车停在你楼下那条街，也没说是什么事。\n明年那些会还是会很长，我大概还是会中途走神看一眼手机。\n这一年，谢谢你肯让我把行程表留出空格。',
    '今晚的董事会提前散了。有人问我是不是赶着去哪儿，我说不赶。\n其实只是想在你还醒着的时候，把这一年到头压着没说的一句话写下来。\n明年的并购、报表、航班改签都还在，但那些不归这封信管。\n你归。',
    '我很少写这种东西，签字笔还是从会议室顺出来的。\n今年最不像计划的一件事，是你。\n明年我不打算把它写进任何一份计划里，就放在这儿。\n——想见你的时候，我会自己过来。'],
  doctor:[
    '刚下手术，走廊的钟刚好跳过去。\n洗手的时候想起你总问我今天有没有好好吃饭，其实那台间隙我没吃。\n明年排班表还会贴满墙，但值完夜班回家那条路，我想还是会先给你发一句。\n别熬夜等我，困了就睡。',
    '科室里有人倒数，我在写最后一份病程记录。\n写到"情况稳定"这四个字时，忽然很想把这个词也给你一份。\n明年还有无数个夜班、无数次术后复查，我不保证都在。\n但我保证，只要能回消息，就一定回。'],
  lawyer:[
    '卷宗合上了，窗外有人在放烟花。\n我这一整年都在替别人把话说得滴水不漏，今晚想说一句不留凭据的。\n明年还会有开庭、质证、改到第七版的意见书；那些我都能扛。\n只有你这边，我不想留任何一条"以书面为准"。',
    '所里跨年聚餐我提前走了，理由写的是"有约"。\n不算撒谎。\n明年该争的我还去争，该熬的夜照样熬，但时间表上那一格我不再让出来。\n这封信不盖章，也算数。'],
  star:[
    '收工的时候外面还在倒数，经纪人把手机递过来，我按掉了。\n这一年被拍到太多次，只有今晚这几行是自己写给一个人的。\n明年通告、热搜、镜头都还会来，我不敢承诺每一场都躲得开。\n但镜头没在的时候，我一直在。',
    '舞台灯一灭，后台安静得能听见外面放烟花。\n想起你上次说"别总在别人看得见的地方才笑"，这句我记了一年。\n明年我还是会被很多人看见，但有几句话只留给你。\n别嫌写得短，怕被看见。'],
  campus:[
    '宿舍熄灯了，我蹲在楼梯间借着安全出口的绿灯写这个。\n期末那两周你陪我复习到图书馆赶人，我一直没好意思说谢谢。\n明年还有课表、社团、考试周，可能还是忙得回消息很慢。\n但放学那条路，我想继续一起走。',
    '烟花从操场那边升起来，我这边刚好把最后一科的重点合上。\n今年最好的事不在成绩单上，在靠窗那排位子。\n明年课少了，我有更多时间。先说好，别把位子让给别人。'],
  creator:[
    '画到一半停了笔，窗外刚好零点。\n这一年攒了好多没发出去的草稿，都是些不像成品的小东西：你低头看手机的侧脸、半杯凉掉的茶。\n明年大概还是画不完、改不完、拖稿。\n但这本速写第一页，我想留给你。',
    '稿子交了，编辑说跨年可以歇一晚。\n我这一年写了那么多别人的对白，最想留的却是没写进任何一版的一句。\n明年还会反复删改、反复推翻。\n这句不删。'],
  tech:[
    '部署完最后一条，日志里刚好跳到新的一年。\n这一年我修过很多 bug，唯独有个"一闲下来就想点开你对话框"的没打算修。\n明年照样有告警、有值班、有凌晨的回滚。\n但只要状态是绿的，我就来找你。',
    '屏幕右下滑出跨年提醒的时候，我正把最后一个 commit 推上去。\n不太会写长句子，就一句：今年最稳的一次上线，是认识你。\n明年版本还会迭代，我不删这条。'],
  food:[
    '打烊了，后厨那盏灯我还留着。\n给你留了一份没写名字的甜点，放在靠窗那张桌子，明天来还是热的。\n明年也会有忙到顾不上说话的晚上，但那份我都会留。\n不用敲门，进来坐就行。',
    '今年最后一批面团发好了，厨房里全是热气。\n我这一整年都在记别人忌口什么，只把你爱吃的记成了习惯。\n明年菜单会换几轮，这一条不换。'],
  default:[
    '窗外的动静刚过去，屋里一下就静了。\n没准备什么像样的话，只是忽然想在这一年最后一分钟，把没说出口的写下来。\n明年日子大概还是一天一天过，有忙的、有累的、有没什么可说的。\n但只要有想说的，我都会来找你。',
    '我把手机扣在桌上，还是忍不住翻过来看了一眼。\n这一年没什么惊天动地的事，倒是攒了很多很小的：你回消息的时间、你笑的那一下。\n明年我不求别的，就想继续攒下去。\n这封不用回，我知道你在。',
    '这一年过得比想象中快。\n今晚没别的事，就是想让你知道，跨过这一分钟的时候我想的是你。\n明年也会有很多普通的日子，我不着急，慢慢来。\n困了就睡，我在这儿。']
 },
 birthday:{
  boss:['秘书问今天要不要把晚上的会推了，我说推了。\n订的那家店没写进日程表，只写了你名字。\n蛋糕上我没让他们写字，有些话不用裱花的人替我说。\n今年也别许愿许太久，我等得起。'],
  doctor:['今天排班表上我画了个圈，提前跟主任换的。\n下手术的时候蛋糕店刚好还没打烊。\n明年不一定每次都换得成班，但今年这一趟我没让给谁。\n蜡烛别吹太急，我先看完你这一下。'],
  lawyer:['今天没开庭，是我自己排开的。\n礼物没留发票，也不打算归档。\n这一年我替很多人写过祝福，今晚这句不进任何卷宗。\n吹蜡烛吧，我在这儿，不举证。'],
  star:['通告表今天空了一格，经纪人问了两次我都没解释。\n蛋糕是收工后自己绕过去拿的，没让谁拍。\n明年可能还是会被镜头围着，但今晚这张只在我们这儿。\n许愿小声点，我不录音。'],
  campus:['早八那节课我翘了，别学我。\n食堂门口那家小蛋糕只剩最后一个，抢到了。\n明年课表会更满，但今天这格我先占了。\n蜡烛就一根，凑合吹一下～'],
  creator:['画了一整页，最后只留了最不像成品的那张。\n没写贺词，怕一写就像明信片。\n明年大概还是画不完、改不完，但这一页不进 portfolio。\n给你。'],
  tech:['今天把告警静音了两小时，值班同事替我盯的。\n给自己放了个假，理由栏填的是「有约」。\n明年版本还会迭代，这条不改。\n蜡烛不用许愿，我先把这个 commit 留着。'],
  food:['今天没接单，后厨只做了一个。\n没插牌子，也没写名字，端上桌你就知道。\n明年菜单会换几轮，这一款只在今天。\n慢慢吃，不打烊。'],
  default:['今天没安排别的事，就等着这一下。\n蛋糕很小，蜡烛也只点了一根，不铺张。\n明年日子还是一天一天过，我不着急。\n许愿吧，我不偷听。',
    '路过那家店的时候忽然想起今天，就拐进去了。\n没挑很久，因为知道你会喜欢哪一个。\n这一年没什么惊天动地，倒是把你的日子记得很牢。\n吹蜡烛吧，我看着。']
 },
 love:{
  boss:['助理把今晚所有应酬都撤了，没给理由。\n花是让司机顺路带的，没挑最贵的那束。\n我这一年在会议室里说过太多"按计划"，今晚不按。\n下来吧，车在楼下。'],
  doctor:['交班的时候同事笑我，说今天走得比谁都快。\n白大褂口袋里塞了张没写完的纸条，字丑，别笑。\n明天还有夜班，今晚这两个小时不排给医院。\n就在楼下，不催。'],
  lawyer:['今天没有庭，也没有意见书。\n我这一年都在把话说得滴水不漏，今晚想留一句不措辞的。\n不用回执，不用签章。\n就在老位置。'],
  star:['今天热搜上挂了一堆别人的告白，我一条没转。\n收工后把手机关了半小时，只给你发了那一句。\n镜头拍不到的地方，我比较会说话。\n慢慢来，我等。'],
  campus:['宿舍楼下那棵树今天被人系了一堆彩带，我从旁边绕过去的。\n给你留了图书馆靠窗那个位子，占座用的还是我那本旧书。\n不写小作文了，下课见。\n……早点下来。'],
  creator:['今天没画约稿，画了一张不像稿子的。\n配色改了三遍，最后还是用了你上次说好看的那版。\n这句不写在配文里，写在画背面。\n翻过来看。'],
  tech:['今天没上线，也没值班。\n把「想见你」这件事从待办里挪到了已完成，只此一次。\n明年版本号会变，这条不回滚。\n楼下，风有点大，我等你。'],
  food:['今天店里只留了两张桌子，另一张摆了「已订」但没写名字。\n甜点做了一对，多出来的那份我自己吃了，别笑。\n打烊会早一点。\n不用敲门。'],
  default:['今天外面挺热闹的，我没凑。\n给你留了靠窗那个位子，东西不贵重，就是顺手看见觉得像你。\n这种日子我平时不太会过，今年想试一下。\n慢慢来，不赶。',
    '街上都在卖花，我绕了一圈才挑到那束不太用力的。\n没写卡片，怕一写就变客套。\n今晚没什么安排，就坐着说说话。\n你到了我再下楼。']
 },
 anniv:{
  boss:['秘书问今天日历上那个圈是什么，我说不归她管。\n那天的行程我其实还记得，连天气都记得，没跟人提过。\n往后该开的会照样开，这一格不让人挪。\n晚上别排别的。'],
  doctor:['值班表换到了今天，我盯了一眼没说话。\n从那天算起，我大概值了不知道多少个夜班，只有这个日子一直没被排班盖掉。\n今晚不加班，病历也不带回家。\n就坐一会儿。'],
  lawyer:['卷宗里夹的那张旧票根，今天翻东西又看见了。\n没扔，也不打算解释为什么留着。\n这一年我改过很多版意见书，这一条没改过。\n晚上留给你。'],
  star:['今天翻相册翻到一张没修过的，角度还挺差。\n没删。\n通告换了几轮，助理也换过，只有那张一直在。\n今晚不直播，也不发。'],
  campus:['日历上那个圈是我自己画的，还歪了。\n从那天到现在，图书馆靠窗那排位子换过人，我们没换。\n今天没课，也不复习。\n就走一走。'],
  creator:['速写本翻回第一页，纸边都有点毛了。\n那天画得很潦草，后来一直没舍得撕。\n今年攒的草稿又厚了一叠，第一页还是它。\n给你看看。'],
  tech:['翻日志翻到那天第一条记录，时间戳还挺早。\n中间修过很多次、回滚过几次，这条一直在。\n今晚不部署、不值班。\n就当给它留个 milestone。'],
  food:['今天把那天剩下的那张单子又找出来了，字都淡了。\n菜单换过好几轮，那一页我一直夹着。\n今晚不做新菜。\n老样子，行不行。'],
  default:['我把那天记在日历里了，没写具体是什么，就画了个圈。\n今天翻到才想起来已经过了这么久。\n也没准备什么，就是想跟你说一声：我记得。\n晚上别安排别的了。',
    '今天路过那天走的那条路，灯换了新的。\n别的都没怎么变。\n这一年过得比想象中快，倒是没把这天弄丢。\n慢慢走回去吧。']
 },
 festival:{
  boss:['公司群里发了一轮祝福，我一条没回。\n今晚的行程空着，秘书没敢问。\n这种日子我以前都当成普通一天过，今年不太想。\n你要是也没安排，就别安排了。'],
  doctor:['科室今天比平时还忙，走廊里全是人。\n换班的空隙看了眼手机，想着你那边应该也放假。\n我这边走不开，但那句还是得说。\n别等我，早点睡。'],
  lawyer:['所里放假，我把卷宗也留在了办公室。\n这一年替别人争的东西够多了，今晚不争。\n窗外挺吵的，屋里挺静。\n就坐着。'],
  star:['今天晚会那边叫我录一段，我推了。\n灯亮起来的时候后台反而最安静。\n这种日子被很多人看着，我倒只想让一个人看见。\n散场了给你发消息。'],
  campus:['宿舍楼今天空了一半，食堂也只开一个窗口。\n我没回家，留着那张靠窗的桌子。\n要是不忙，就过来坐坐。\n带杯热的。'],
  creator:['今天没接稿，窗外的光挺好，画了半页就停了。\n这种日子不用非得产出点什么。\n桌上那张留着，等你来看。\n不急。'],
  tech:['今天没告警，监控一片绿，难得。\n我盯着看了一会儿，什么也没修。\n这种清闲不太常有，就用来想你了。\n不值班，真的。'],
  food:['今天店里比平时早一点亮灯，人多，但留了一张桌子。\n没写「已订」，怕别人问是谁。\n忙完这轮我就过来坐。\n给我留句话就行。'],
  default:['今天外面比平时热闹，屋里倒是安静。\n没准备什么，也没特意安排。\n就是忽然想在这种日子里跟你说一句：我在。\n不用回，忙着就忙着。',
    '放假第一天，睡到自然醒，窗外有动静。\n没出门，也没觉得该去哪儿。\n这种空着的日子，反倒最适合想你。\n晚点再说。']
 }
};
/* v72 兼容别名 */
const NY_LOCAL=LETTER_LOCAL.newyear;
function nyPool(role){ return LETTER_LOCAL[nyEventKey()]?.[traceIdentity(role)] || LETTER_LOCAL.newyear.default; }
function letterPool(ev, role){
  const p=LETTER_LOCAL[ev]||LETTER_LOCAL.newyear;
  return p[traceIdentity(role)]||p.default||LETTER_LOCAL.newyear.default;
}
function nyEventKey(){ return (letterEventNow()||{}).key||'newyear'; }
function letterLocalWrite(ev, role){
  const pool=letterPool(ev,role), used=(state.nyRecent||[]).slice(0,2);
  let t=pick(pool.filter(x=>!used.includes(x))); if(!t) t=pick(pool);
  state.nyRecent=[t].concat(used).slice(0,2);
  const v=voiceOf(role), ticks=role.catchphrase?[role.catchphrase]:(v.tails||[]);
  if(ticks.length && Math.random()<0.45) t += '\n'+pick(ticks);
  return t;
}
function nyLocalLetter(role){ return letterLocalWrite(nyEventKey(),role); }

/* ---- 事件判定 ----
   跨年：12/31 18:00 之后 + 1/1 全天（算同一次跨年）
   其他：当天 8:00~23:00；次日中午前可补一次（标"迟到的信"），过时不再补 */
/* ★ v73：一次回来可能同时遇到「今天的事件」和「昨天没来得及递的事件」，两个都要递到 */
function letterEventsNow(){
  const d=new Date(), h=d.getHours();
  if((d.getMonth()===11&&d.getDate()===31&&h>=18)||(d.getMonth()===0&&d.getDate()===1))
    return [{key:'newyear',eid:'newyear@'+(d.getMonth()===0?d.getFullYear()-1:d.getFullYear()),
      year:d.getMonth()===0?d.getFullYear()-1:d.getFullYear(),label:'跨年',late:false,win:true}];
  if(h<8) return [];
  const md=two(d.getMonth()+1)+'-'+two(d.getDate()), inf=dayInfo(d), out=[];
  let ev=null;
  if(inf.birthday) ev={key:'birthday',label:'我的生日'};
  else if(inf.names.some(n=>/情人节|七夕|520/.test(n))) ev={key:'love',label:'情人节 / 七夕 / 520'};
  else if(inf.mine.some(n=>n!=='我的生日')) ev={key:'anniv',label:inf.mine.find(n=>n!=='我的生日')||'我们的纪念日'};
  else if(inf.names.length) ev={key:'festival',label:inf.names.join('、')};
  else if(inf.holiday) ev={key:'festival',label:'假日'};
  if(ev){ ev.eid=ev.key+'@'+d.getFullYear()+'-'+md; ev.year=d.getFullYear(); ev.late=false; ev.win=true; out.push(ev); }
  if(d.getHours()<12){
    const y=new Date(d.getTime()-86400000), ymd=two(y.getMonth()+1)+'-'+two(y.getDate()), yi=dayInfo(y);
    let k=null, lab='';
    if(yi.birthday){k='birthday';lab='我的生日';}
    else if(yi.names.some(n=>/情人节|七夕|520/.test(n))){k='love';lab='情人节 / 七夕 / 520';}
    else if(yi.mine.some(n=>n!=='我的生日')){k='anniv';lab=yi.mine.find(n=>n!=='我的生日');}
    else if(yi.names.length){k='festival';lab=yi.names.join('、');}
    else if(yi.holiday){k='festival';lab='假日';}
    if(k){ const e={key:k,eid:k+'@'+y.getFullYear()+'-'+ymd,year:y.getFullYear(),label:lab,late:true,win:true};
      if(!out.some(x=>x.eid===e.eid)) out.push(e); }
  }
  return out;
}
function letterEventNow(){ return letterEventsNow()[0]||null; }
function nyYear(){ const e=letterEventNow(); return e?e.year:null; }
function nyWindow(){ return !!(letterEventNow()||{}).win; }
function letterOn(k){ return state.opts.nyLetter!==false && state.opts['letterEv_'+k]!==false; }

/* ---- 存档（兼容 v72 的 {year,letters,seen}） ---- */
function nyLog(){
  let l=state.nyLetters;
  if(!l||typeof l!=='object') l={eids:{},letters:[],seen:{}};
  if(!Array.isArray(l.letters)) l.letters=[];
  if(!l.eids||typeof l.eids!=='object'){
    l.eids={}; l.letters.forEach(x=>{ x.event=x.event||'newyear'; x.eid=x.eid||('newyear@'+(x.year||l.year||new Date().getFullYear())); l.eids[x.eid]=1; });
  }
  if(!l.seen||typeof l.seen!=='object'){ const o={}; if(typeof l.seen==='number'&&l.seen) o['newyear@'+(l.year||'')]=l.seen; l.seen=o; }
  state.nyLetters=l;
  return l;
}
function nySave(){ save(LS.nyletters,nyLog()); }
function nyLetterOf(rid){ return nyLog().letters.find(x=>x.rid===rid)||null; }
function nyPhotoFor(rid){
  const ks=localPhotoKeys().filter(k=>state.images[k]&&!state.onceOnly[k]&&
    (albumOf(k)===rid||albumOf(k)==='all'));
  return ks.length?pick(ks):'';
}
function nyAvatar(role){ const a=role&&role.avatar; return (a&&String(a).length<=4)?esc(a):'🌙'; }

/* ---- 独立短提示词：只写一封信，不套聊天/文游/问卷/痕迹那套 ---- */
async function nyWriteByAPI(role, year, evKey){
  const ev=letterEventCfg(evKey);
  const sys='【角色】你现在扮演「'+(role.name||'他')+'」。'+String(role.persona||'')+'\n'
    +'【关系】你们一直很亲密、很笃定；他始终热、始终主动、始终在意她，绝不冷淡、不赌气、不阴阳怪气。'
    +(role.catchphrase?('你的说话习惯里常有这一句或这种口气：「'+role.catchphrase+'」。'):'')+'\n'
    +'【任务】'+ev.desc+'，你给她留一封信（不是聊天消息、不是贺卡模板、不是年度总结）。'
    +'完全按你的身份、职业、说话方式写：带一个只有你这个身份才会有的具体小细节，可以有一句没写完的半句，'
    +'像真的在纸上留几行字。别罗列日期、别总结这一年、别用"生日快乐/新年快乐/节日快乐"开头、别通稿腔、'
    +'别写括号动作、别提 AI、别解释任务、别反客为主向她提问，也别写一堆"以后要怎样"的许愿清单。\n'
    +'【输出】只输出信的正文，120 字以内，可以带一句像落款的话；不要标题、不要引号、不要多余说明。';
  const usr='今天是「'+ev.label+'」，你想给她留一封信。'
    +(state.myName?('她的名字/称呼：'+state.myName+'。'):'')
    +(state.memory?('关于她你一直记得：'+String(state.memory).slice(0,80)+'。'):'');
  const base=(state.api.base||API_DEFAULT.base).replace(/\/+$/,'');
  const res=await fetch(base+'/chat/completions',{method:'POST',
    headers:{'Content-Type':'application/json','Authorization':'Bearer '+state.api.key},
    body:JSON.stringify({model:state.api.model||API_DEFAULT.model,
      messages:[{role:'system',content:sys},{role:'user',content:usr}],temperature:0.85})});
  const d=await res.json();
  const out=((d.choices&&d.choices[0]&&d.choices[0].message.content)||'').trim().slice(0,600);
  usageLog('letter',JSON.stringify({sys,usr}).length,d,out);
  if(!out||out.length<12||/作为AI|语言模型|系统提示|祝您|此致\s*敬礼/.test(out)) return null;
  return out;
}
/* ---- 生成并落信：一次事件每人一封，接了 API 才真写 ---- */
async function nyDeliver(ev, opt){
  opt=opt||{};
  if(typeof ev==='number'||typeof ev==='string'){ // 兼容 v72 旧签名 nyDeliver(year,{...})
    const old=opt; ev=letterEventNow()||{key:'newyear',eid:'newyear@'+ev,year:+ev||new Date().getFullYear(),label:'跨年',late:false}; opt=old;
  }
  ev=ev||letterEventNow(); if(!ev) return 0;
  const l=nyLog(); l.eids[ev.eid]=1; nySave();
  const roles=(state.roles||[]).filter(r=>r&&r.id);
  let made=0;
  for(const r of roles){
    if(l.letters.some(x=>x.rid===r.id&&x.eid===ev.eid)) continue;
    let text=letterLocalWrite(ev.key,r), source='本机按人设写 · 0 请求';
    if(!opt.localOnly && state.api.key){
      try{
        const out=await nyWriteByAPI(r,ev.year,ev.key);
        if(out){ text=out; source='他按设定写的 · 1 次请求'; }
        else source='没写出来，已回退本机按人设写 · 0 额外请求';
      }catch(e){ source='没接上（跨域/网络），已回退本机按人设写 · 0 额外请求'; }
    }
    const first=String(text).split('\n')[0].slice(0,28);
    l.letters.push({rid:r.id,name:r.name||'他',text,imgKey:nyPhotoFor(r.id),t:Date.now(),
      source,year:ev.year,event:ev.key,eid:ev.eid,label:ev.label,late:!!ev.late});
    nySave(); made++;
    chatsFor(r.id).push({who:'role',type:'nyletter',nyRid:r.id,nyEid:ev.eid,nyEvent:ev.key,
      text:first,t:Date.now()});
    saveChats(); try{ if(state.cur===r.id) renderChat(); }catch(e){}
    try{ markProDone(r.id); }catch(e){}
  }
  if(made){
    const c=letterEventCfg(ev.key);
    state.notice={rid:(roles[0]||{}).id||state.cur,name:c.tag,kind:'nyletter',
      text:c.tag+' · 他给你留了一封信，点开拆开看',t:Date.now(),eid:ev.eid};
    save(LS.notice,state.notice); try{ renderLock(); }catch(e){}
  }
  l.seen[ev.eid]=Date.now(); nySave();
  if(opt.show!==false) nyShow(l.letters.filter(x=>x.eid===ev.eid),0);
  nyCfg();
  return made;
}
async function checkLetter(){
  if(state.opts.nyLetter===false || !callOnline()) return;
  const l=nyLog(); let made=0, lastEid='';
  for(const ev of letterEventsNow()){
    if(!letterOn(ev.key) || l.seen[ev.eid]) continue;   // 这次事件已经递过
    const n=await nyDeliver(ev,{show:false});
    if(n){ made+=n; lastEid=ev.eid; }
  }
  // 同时遇到两类事件也只弹一次，落在最后收到的那批，不叠两个弹层
  if(made) nyShow(l.letters.filter(x=>x.eid===lastEid),0);
}
function checkNY(){ checkLetter(); }   // v72 旧名保留

/* ---------- 信页 ---------- */
let nyList=[], nyIdx=0, nyPreviewMode=false;
function nyShow(list, idx){
  if(!list||!list.length){ nyStatus('还没有信'); return; }
  nyList=list.slice(); nyIdx=Math.max(0,Math.min(idx|0,nyList.length-1));
  nyPreviewMode=false; renderNYLetter(); $('nyLetter').classList.add('on');
}
function nyShowSaved(){
  const l=nyLog();
  if(!l.letters.length){ nyStatus('还没有收到信 · 特别日子那天，你在线时他会递过来'); return; }
  nyShow(l.letters,0);
}
function nyShowEvent(eid){
  const l=nyLog(), list=l.letters.filter(x=>x.eid===eid);
  if(!list.length){ nyShowSaved(); return; }
  nyShow(list,0);
}
function nyClose(){ $('nyLetter').classList.remove('on'); nyPreviewMode=false; }
function nyFlip(d){ if(nyList.length<2) return; nyIdx=(nyIdx+d+nyList.length)%nyList.length; renderNYLetter(); }
function renderNYLetter(){
  const x=nyList[nyIdx]; if(!x) return;
  const r=(state.roles||[]).find(q=>q.id===x.rid)||{}, c=letterEventCfg(x.event);
  $('nyTag').textContent=c.tag+(nyPreviewMode?' · 预览':(x.late?' · 迟到的信':''));
  $('nyAv').innerHTML=nyAvatar(r);
  $('nyFrom').textContent=x.name;
  $('nyDate').textContent=nyPreviewMode?'（预览 · 不是那天那封）':((x.label||c.label)+' · '+x.year);
  const ph=$('nyPhoto');
  if(x.imgKey&&state.images[x.imgKey]){ ph.style.backgroundImage=`url('${esc(state.images[x.imgKey])}')`; ph.classList.add('on'); }
  else { ph.style.backgroundImage=''; ph.classList.remove('on'); }
  $('nyBody').textContent=x.text;
  $('nySign').textContent='— '+(r.name||x.name);
  $('nySource').textContent=x.source+(nyPreviewMode?' · 只是预览，没落档、没发消息':'');
  $('nyIdx').textContent=(nyIdx+1)+' / '+nyList.length;
  const api=!!state.api.key;
  $('nyBtns').innerHTML=`<button class="btn ghost mini" onclick="nyMem()">💌 存回忆</button>`
    +`<button class="btn ghost mini" onclick="nyReply()">💬 回他一句</button>`
    +(api&&!nyPreviewMode?`<button class="btn ghost mini" onclick="nyRewrite()">✎ 让他重写这封</button>`:'')
    +`<button class="btn mini" onclick="nyClose()">收好</button>`;
}
/* 预览：选哪类日子就预览哪类的本机话术，0 请求、不落档、不发消息 */
function nyPreviewEv(){ return ($('nyEvSel')&&$('nyEvSel').value)||nyEventKey()||'newyear'; }
function nyPreview(){
  const key=nyPreviewEv(), r=curRole()||{}, ev=letterEventCfg(key), e=letterEventNow();
  nyList=[{rid:r.id,name:r.name||'他',text:letterLocalWrite(key,r),imgKey:nyPhotoFor(r.id),
    t:Date.now(),source:'本机按人设写 · 0 请求',year:e?e.year:new Date().getFullYear(),
    event:key,eid:'',label:ev.label,late:false}];
  nyIdx=0; nyPreviewMode=true; renderNYLetter(); $('nyLetter').classList.add('on');
  nyStatus('「'+ev.label+'」的预览 · 0 请求、没落档、没发消息');
}
function nyMem(){
  const x=nyList[nyIdx]; if(!x||nyPreviewMode) return;
  const c=letterEventCfg(x.event);
  const t=c.tag+' · '+(x.label||c.label)+' · '+x.name+'\n'+String(x.text).slice(0,420);
  state.memories.unshift({id:'m_'+Date.now()+'_ny',date:dateKey(new Date()),text:t,imgKey:x.imgKey||''});
  save(LS.memories,state.memories); nyStatus('已存进「我们的」回忆卡 💌');
}
function nyReply(){
  const x=nyList[nyIdx]; if(!x) return;
  nyClose(); state.cur=x.rid; save(LS.cur,state.cur);
  try{ openApp('chat'); openChatDirect(x.rid,true); }catch(e){ try{ openApp('chat'); }catch(e2){} }
  setTimeout(()=>{ const i=$('chatInput'); if(i) i.focus(); },260);
}
async function nyRewrite(){
  const x=nyList[nyIdx]; if(!x||nyPreviewMode||!state.api.key) return;
  const r=(state.roles||[]).find(q=>q.id===x.rid); if(!r) return;
  nyStatus('正在让他按设定重写…（1 次请求）');
  let out=null; try{ out=await nyWriteByAPI(r,x.year,x.event); }catch(e){}
  if(!out){ nyStatus('没写出来，已保留原来那封 · 0 额外请求'); return; }
  x.text=out; x.source='他按设定重写 · 1 次请求';
  const hit=nyLog().letters.find(q=>q.rid===x.rid&&q.eid===x.eid);
  if(hit){ hit.text=out; hit.source=x.source; nySave(); }
  renderNYLetter(); nyStatus('重写好了 ✦');
}
/* ---------- 设置卡 ---------- */
function nyStatus(t){ const el=$('nyStatus'); if(el) el.textContent=t; }
function setNYOn(on){
  state.opts.nyLetter=!!on; save(LS.opts,state.opts); nyCfg();
  nyStatus(on?'已打开 · 特别日子你在线时他会递一封':'已关掉 · 不再自动递信（已收到的信仍可回看）');
}
function setLetterEv(k,on){ state.opts['letterEv_'+k]=!!on; save(LS.opts,state.opts); nyCfg(); }
function nyCfg(){
  const el=$('nyOn'); if(el) el.checked=state.opts.nyLetter!==false;
  const sel=$('nyEvSel');
  if(sel && !sel.options.length) sel.innerHTML=LETTER_EVENTS.map(e=>`<option value="${e.key}">${e.label}</option>`).join('');
  LETTER_EVENTS.forEach(e=>{ const c=$('nyEv_'+e.key); if(c) c.checked=state.opts['letterEv_'+e.key]!==false; });
  const d=$('nyDesc'), l=nyLog(), ev=letterEventNow();
  if(!d) return;
  const api=!!state.api.key;
  d.innerHTML='· <b>哪些日子</b>：跨年（12/31 傍晚起）、我的生日、情人节/七夕/520、'+
    '你在日历里记的纪念日、节日与假日。每类每年一次，每位男主各一封；'+
    '当天你亮屏、页面在前台、最近有操作、不在安静时段时，解锁后 8~20 秒递一次，'+
    '没在线就顺延到次日中午前补一封（标「迟到的信」）。<b>纯静态页没有后台，做不到准点推送</b>。<br>'+
    '· <b>符合人设</b>：本机话术按身份/职业分池（总裁、医生、律师、明星、校园、创作、技术、餐饮…），'+
    '再轻轻带他的口癖，不通稿、不罗列日期、不堆"生日快乐/新年快乐"，0 请求。'+
    (api?'<b>接了 API：直接按设定写</b>，每封 1 次请求（共 '+state.roles.length+' 次，只在那一次事件）；没写出来、跨域或断网明确回退本机，不空发、不假装成功。'
        :'没接 API 就一直用本机按人设写，0 请求、不花钱。')+
    '<br>· 信里可配一张他相册/共用相册的图，「仅本次可见」的图不会翻出来；可存回忆卡、可回他一句、可让他重写这封。'+
    '落信后不与普通主动消息撞车，不进提示词、不进小金库。<br>'+
    '· <b>现在</b>：'+(ev?('在「'+ev.label+'」窗口内'+(ev.late?'（补昨天的）':'')):'不在特别日子的窗口')+
    ' · 已收到 '+l.letters.length+' 封信 / '+Object.keys(l.eids).length+' 次事件';
}

/* ============================================================
   14. 初始化
   ============================================================ */
normalizeRoleTels(true);   // ★ 批次21：老存档没号码的按顺序补 1、2…
renderWxTabs(); applyClLogin();        // ★ 批次23：微信式四栏 / 批次24：会话列表装饰条
renderIcons(); applyWall(); applyTheme(); renderDeskClock(); bindCallSlide();
applyDeskMode(); renderFreeModeCfg();   // ★ 批次9：桌面模式、自由栅格与胶囊 dock
renderPlaylists(); globalSearch('');   // ★ 批次10：歌单卡片与全局搜索空态
syncChatFoot();   // ★ 输入栏初始态：右边是笑脸，打了字才出「发送」
if($('chatPortraitSel')) $('chatPortraitSel').value = chatPortraitMode();  // ★ 进设置之前下拉也和存档一致
updateAsrUi();             // ★ v55：进设置之前就把「只有兼容 API 才显示」的状态摆好
$('listenTogether').checked = state.opts.listenTogether!==false;   // 开关初始态与提示词行为一致
ensureGreeting(state.cur);
initStatusLayer();
renderLock(); goHome();
// 本次标签页会话解锁过就不再重复锁屏；关掉重开会看到锁屏
let unlocked = false;
try{ unlocked = sessionStorage.getItem('macaron_unlocked')==='1'; }catch(e){}
nyCfg();   // ★ v73：初始就把事件选择器/开关状态填好，不依赖用户先打开设置页
if(unlocked){ $('lockscreen').classList.add('unlocked'); setTimeout(checkProactive,2200); setTimeout(checkLetter,2600); }
setTimeout(checkDiaryAuto, 6000);
restoreSongs();   // 异步恢复上次保存的歌曲
restoreImages();  // 异步恢复自定义背景 / 头像 / 立绘
restoreStickers(); // 异步恢复自定义表情包（独立表）
restoreNovels();   // 异步恢复小说正文并重新切分章节
// 导入存档后刷新，把"导入完成"的提示带过来（sessionStorage 仅本次标签页有效）
try{ const m=sessionStorage.getItem('macaron_save_msg');
     if(m){ setSaveStatus(m); sessionStorage.removeItem('macaron_save_msg'); } }catch(e){}
