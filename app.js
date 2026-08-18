const app = document.querySelector('#app');
const overlayRoot = document.querySelector('#overlay-root');

const iconPaths = {
  back: '<path d="m15 18-6-6 6-6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.3 2.3 0 1 1 3.4 2c-.8.5-1.2 1-1.2 2"/><path d="M12 17h.01"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M9 22h6"/>',
  walk: '<circle cx="13" cy="4" r="2"/><path d="m7 21 3-7 2 2v5M10 14l2-5 4 3 3 1M9 9l-3 3"/>',
  camera: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="m7 7 2-3h6l2 3"/><circle cx="12" cy="13" r="3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v5h18v-5a2 2 0 0 0 0-4V3H3Z"/><path d="M13 5v2M13 10v2M13 15v2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  heartFill: '<path fill="currentColor" stroke="currentColor" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  refresh: '<path d="M20 6v5h-5"/><path d="M4 18v-5h5"/><path d="M18.5 9A7 7 0 0 0 6 6.5L4 11M5.5 15A7 7 0 0 0 18 17.5l2-4.5"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z"/>',
  external: '<path d="M15 3h6v6M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  text: '<path d="M4 6V4h16v2M9 20h6M12 4v16"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>'
};

function icon(name, cls = '') {
  return `<svg class="icon ${cls}" aria-hidden="true" viewBox="0 0 24 24">${iconPaths[name] || iconPaths.info}</svg>`;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  })[character]);
}

const activities = [
  {
    id: 'photo-walk', title: '銀髮手機攝影散步', category: '散步・課程', organizer: '大安樂活學堂（示意）',
    image: 'assets/activity-photo-walk.jpg', date: '8 月 19 日・週三', time: '15:00–16:30', location: '大安森林公園',
    transit: '大安森林公園站・步行 6 分鐘', price: '免費', eligibility: '60 歲以上，不限戶籍',
    exertion: '輕鬆', seats: '尚有 8 名', companions: 3, tags: ['免費', '有座位', '少樓梯'],
    fit: '免費、有座位，從捷運站步行約 6 分鐘。慢走途中會安排休息。',
    activity: '慢走約 40 分鐘，中途可休息', access: '5 號出口有電梯；園區有座位、廁所與遮雨處',
    bring: '身分證、手機、飲用水', deadline: '8 月 18 日 18:00', rule: '線上示範報名；優惠不可與其他方案併用',
    weather: '小雨移至遊客中心；大雨取消並通知', cancel: '活動前一天可取消', updated: '2026/8/17 09:00'
  },
  {
    id: 'singalong', title: '午後經典老歌歡唱', category: '唱歌・才藝', organizer: '大安區樂活中心（示意）',
    image: 'assets/activity-singalong.jpg', date: '8 月 19 日・週三', time: '14:00–16:00', location: '大安區活動中心',
    transit: '信義安和站・步行 8 分鐘', price: '免費', eligibility: '需設籍台北市', exertion: '輕鬆',
    seats: '尚有 5 名', companions: 2, tags: ['你符合資格', '有電梯', '全程有座位'],
    fit: '你的戶籍資料符合。場地有電梯與座位，從捷運站步行約 8 分鐘。',
    activity: '坐著唱歌，可自由休息', access: '2 樓，有電梯、無門檻廁所', bring: '身分證、飲用水',
    deadline: '8 月 18 日 12:00', rule: '現場出示證件', weather: '室內活動，照常舉行', cancel: '活動前 3 小時可取消', updated: '2026/8/16 16:20'
  },
  {
    id: 'museum', title: '美術館慢慢看導覽', category: '展覽・藝文', organizer: '城北美術館（示意）',
    image: 'assets/activity-museum.jpg', date: '8 月 19 日・週三', time: '13:30–15:00', location: '圓山藝文館',
    transit: '圓山站・步行 9 分鐘', price: '65+ 免費', originalPrice: '原價 NT$80', eligibility: '65 歲以上免費',
    exertion: '普通', seats: '尚有 12 名', companions: 4, tags: ['室內', '有座椅', '敬老優惠'],
    fit: '你符合 65+ 免費資格。室內有座椅，從圓山站步行約 9 分鐘。',
    activity: '館內步行約 50 分鐘，可中途坐下', access: '全館有電梯與無障礙廁所', bring: '身分證或敬老卡',
    deadline: '8 月 19 日 10:00', rule: '現場出示證件；不可與團體票併用', weather: '室內活動，照常舉行', cancel: '開始前皆可取消', updated: '2026/8/17 08:30'
  },
  {
    id: 'fraud-class', title: '社區手機防詐小教室', category: '學習・課程', organizer: '大安社區大學（示意）',
    image: 'assets/activity-singalong.jpg', date: '8 月 21 日・週五', time: '10:00–11:30', location: '大安社區教室',
    transit: '大安站・步行 4 分鐘', price: '免費', eligibility: '60 歲以上', exertion: '輕鬆', seats: '尚有 6 名', companions: 1,
    tags: ['室內', '有座位', '捷運近'], fit: '免費、全程有座位，離大安站只要步行約 4 分鐘。', activity: '全程坐席', access: '一樓無門檻', bring: '自己的手機', deadline: '8 月 20 日', rule: '電話或線上報名', weather: '照常舉行', cancel: '請提前通知', updated: '2026/8/15'
  },
  {
    id: 'river-walk', title: '河濱晨間健走團', category: '散步・運動', organizer: '河濱好朋友（示意）',
    image: 'assets/activity-photo-walk.jpg', date: '8 月 22 日・週六', time: '08:00–09:20', location: '大佳河濱公園',
    transit: '圓山站轉公車・步行 12 分鐘', price: '免費', eligibility: '不限資格', exertion: '普通', seats: '尚有 10 名', companions: 5,
    tags: ['戶外', '團體同行'], fit: '免費且有帶隊者，但步行距離超過你設定的 10 分鐘。', activity: '健走約 60 分鐘', access: '平坦步道，休息座位有限', bring: '帽子、飲用水', deadline: '8 月 21 日', rule: '線上報名', weather: '雨天取消', cancel: '活動前可取消', updated: '2026/8/14'
  },
  {
    id: 'library-volunteer', title: '圖書館故事志工說明會', category: '志工・學習', organizer: '市立圖書館（示意）',
    image: 'assets/activity-museum.jpg', date: '8 月 24 日・週一', time: '14:30–16:00', location: '總圖多功能室',
    transit: '大安森林公園站・步行 7 分鐘', price: '免費', eligibility: '不限資格', exertion: '輕鬆', seats: '尚有 16 名', companions: 2,
    tags: ['室內', '有座位', '志工'], fit: '離你常活動的地區近，全程有座位。', activity: '全程坐席', access: '有電梯與無障礙廁所', bring: '筆', deadline: '8 月 23 日', rule: '線上報名', weather: '照常舉行', cancel: '活動前可取消', updated: '2026/8/13'
  }
];

const promotions = [
  { id: 'venue-free', title: '市立場館 65+ 免費入場', provider: '台北市文化場館（示意）', emoji: '🏛️', original: 'NT$80', price: '免費', eligibility: '你符合資格', match: 'eligible', ends: '2026/12/31', urgency: '長期適用', method: '現場出示證件，不需預約', transit: '多個捷運沿線場館', image: 'assets/activity-museum.jpg', detailId: 'museum', updated: '2026/8/17 08:30' },
  { id: 'phone-class', title: '社區手機課程免費名額', provider: '大安社區大學（示意）', emoji: '📱', original: 'NT$600', price: '60+ 免費', eligibility: '你符合資格', match: 'eligible', ends: '本週五截止', urgency: '剩 4 天', method: '線上報名・需台北市民', transit: '大安站步行 4 分鐘', image: 'assets/activity-singalong.jpg', detailId: 'fraud-class', updated: '2026/8/16 15:00' },
  { id: 'tea', title: '平日下午茶敬老組合', provider: '暖日茶房（合作示意）', emoji: '🍵', original: 'NT$320', price: 'NT$260', eligibility: '你符合資格', match: 'eligible', ends: '2026/9/30', urgency: '合作優惠', method: '14:00–17:00 現場出示敬老卡', transit: '信義安和站步行 5 分鐘', image: 'assets/activity-photo-walk.jpg', detailId: 'singalong', updated: '2026/8/15 10:00', sponsor: true },
  { id: 'exhibition', title: '捷運沿線展覽敬老票', provider: '城北展覽館（示意）', emoji: '🎨', original: 'NT$350', price: 'NT$175', eligibility: '你符合 65+ 資格', match: 'eligible', ends: '2026/8/31', urgency: '剩 14 天', method: '現場出示證件', transit: '圓山站步行 9 分鐘', image: 'assets/activity-museum.jpg', detailId: 'museum', updated: '2026/8/17 08:30' }
];

const friendProfiles = [
  { id: 'meiling', name: '陳美玲', avatar: '美玲', relation: '攝影散步認識', sharing: true, activityId: 'singalong', note: '想找人一起唱老歌' },
  { id: 'ade', name: '林阿德', avatar: '阿德', relation: '同行小組認識', sharing: false, activityId: '', note: '' },
  { id: 'yulan', name: '王玉蘭', avatar: '玉蘭', relation: '美玲推薦的朋友', sharing: true, activityId: 'museum', note: '第一次參加美術館導覽' },
  { id: 'lihua', name: '張麗華', avatar: '麗華', relation: '參加過同一場手機課', sharing: true, activityId: 'fraud-class', note: '想一起學手機防詐' },
  { id: 'shufen', name: '許淑芬', avatar: '淑芬', relation: '玉蘭推薦的朋友', sharing: false, activityId: '', note: '' }
];

const defaultState = {
  screen: 'welcome', onboardingStep: 1, onboarded: false,
  prefs: { areas: ['大安區'], interests: ['散步', '展覽'], mobility: ['少樓梯', '步行 10 分鐘內'] },
  bookmarks: [], registered: false, companionJoined: false, regStep: 1, consent: false,
  selectedActivity: 'photo-walk', exploreTab: 'all', scheduleTab: 'upcoming',
  voiceStatus: 'idle', scanCase: 'risk', scanStage: 'input', scanStep: 0,
  familyRecommend: true, familySafeNotify: false, afterEventNotify: false,
  friendActivitySharing: false, friendIds: ['meiling', 'ade'],
  incomingFriendRequestIds: ['yulan', 'shufen'], outgoingFriendRequestIds: [], blockedFriendIds: [],
  sharedActivityIds: [], activityInviteFriendIds: [],
  officialActivities: [], officialSource: null, officialStatus: 'idle', officialError: '',
  llmConnected: false, llmProvider: 'openai', llmModel: 'gpt-5.6-luna', llmStatus: 'checking',
  llmResult: null, llmError: '', recommendationIds: [],
  lastQuery: '這個星期三下午，有沒有免費、不要走太多路的活動？'
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem('leban-prototype-state') || '{}');
    const validFriendIds = new Set(friendProfiles.map(friend => friend.id));
    const friendIds = (Array.isArray(saved.friendIds) ? saved.friendIds : defaultState.friendIds).filter(id => validFriendIds.has(id));
    const blockedFriendIds = (Array.isArray(saved.blockedFriendIds) ? saved.blockedFriendIds : defaultState.blockedFriendIds).filter(id => validFriendIds.has(id) && !friendIds.includes(id));
    const incomingFriendRequestIds = (Array.isArray(saved.incomingFriendRequestIds) ? saved.incomingFriendRequestIds : defaultState.incomingFriendRequestIds).filter(id => validFriendIds.has(id) && !friendIds.includes(id) && !blockedFriendIds.includes(id));
    const outgoingFriendRequestIds = (Array.isArray(saved.outgoingFriendRequestIds) ? saved.outgoingFriendRequestIds : defaultState.outgoingFriendRequestIds).filter(id => validFriendIds.has(id) && !friendIds.includes(id) && !blockedFriendIds.includes(id) && !incomingFriendRequestIds.includes(id));
    const validActivityIds = new Set(activities.map(activity => activity.id));
    const sharedActivityIds = (Array.isArray(saved.sharedActivityIds) ? saved.sharedActivityIds : defaultState.sharedActivityIds).filter(id => validActivityIds.has(id));
    const activityInviteFriendIds = (Array.isArray(saved.activityInviteFriendIds) ? saved.activityInviteFriendIds : defaultState.activityInviteFriendIds).filter(id => friendIds.includes(id));
    return {
      ...defaultState, ...saved, prefs: { ...defaultState.prefs, ...(saved.prefs || {}) },
      friendIds, blockedFriendIds, incomingFriendRequestIds, outgoingFriendRequestIds,
      sharedActivityIds, activityInviteFriendIds,
      screen: saved.onboarded ? 'home' : 'welcome'
    };
  } catch { return { ...defaultState }; }
}

let state = loadState();
let timers = [];
let llmAbortController = null;

function persist() {
  const {
    screen, voiceStatus, scanStage, scanStep, officialActivities, officialSource, officialStatus, officialError,
    llmConnected, llmProvider, llmModel,
    llmStatus, llmResult, llmError, recommendationIds, lastQuery, ...saved
  } = state;
  localStorage.setItem('leban-prototype-state', JSON.stringify(saved));
}

function clearTimers() { timers.forEach(clearTimeout); timers = []; }

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'instant' });
  app.scrollTop = 0;
}

function go(screen, updates = {}) {
  clearTimers();
  state = { ...state, ...updates, screen };
  render();
  scrollTop();
}

function getActivity(id = state.selectedActivity) { return activities.find(item => item.id === id) || activities[0]; }
function getFriend(id) { return friendProfiles.find(friend => friend.id === id); }
function isSaved(id) { return state.bookmarks.includes(id); }

function topbar(title, back = '', help = true) {
  return `<header class="topbar">
    <div class="topbar-side">${back ? `<button class="icon-btn" data-action="go" data-to="${back}" aria-label="返回">${icon('back')}</button>` : `<span class="brand-mark small" aria-hidden="true"></span>`}</div>
    <div class="topbar-title">${title}</div>
    <div class="topbar-side">${help ? `<button class="icon-btn" data-action="help" aria-label="需要幫忙">${icon('help')}</button>` : ''}</div>
  </header>`;
}

function bottomNav(active) {
  const items = [
    ['home', '首頁', 'home'], ['explore', '活動優惠', 'search'], ['safety', '安心查', 'shield'], ['schedule', '行程', 'calendar'], ['profile', '我的', 'user']
  ];
  return `<nav class="bottom-nav" aria-label="主要導覽">${items.map(([to, label, ico]) => `
    <button class="nav-item ${active === to ? 'active' : ''}" data-action="go" data-to="${to}" ${active === to ? 'aria-current="page"' : ''}>
      ${state.registered && to === 'schedule' ? '<span class="nav-dot" aria-hidden="true"></span>' : ''}${icon(ico)}<span>${label}</span>
    </button>`).join('')}</nav>`;
}

function demoRibbon() { return `<div class="demo-ribbon">${icon('info', 'sm')} Prototype 示意資料</div>`; }

function activityCard(activity, compact = false, aiReason = '') {
  return `<article class="card activity-card ${activity.id === 'museum' ? 'museum-card' : ''}">
    <div class="activity-image-wrap">
      <img src="${activity.image}" alt="${activity.title}活動情境示意照" />
      <span class="image-badge">${activity.price}</span>
      <button class="save-btn ${isSaved(activity.id) ? 'saved' : ''}" data-action="save" data-id="${activity.id}" aria-label="${isSaved(activity.id) ? '取消收藏' : '收藏'}${activity.title}">${icon(isSaved(activity.id) ? 'heartFill' : 'heart')}</button>
    </div>
    <div class="activity-body">
      <div class="eyebrow">${activity.category}</div>
      <h2>${activity.title}</h2>
      <div class="activity-meta">
        <div class="meta-row">${icon('clock', 'sm')}<span><strong>${activity.date}</strong><br>${activity.time}</span></div>
        <div class="meta-row">${icon('pin', 'sm')}<span>${activity.location}<br>${activity.transit}</span></div>
        ${compact ? '' : `<div class="meta-row">${icon('walk', 'sm')}<span>活動量：${activity.exertion}・${activity.seats}</span></div>`}
      </div>
      <div class="price-row"><span class="price">${activity.price}</span>${activity.originalPrice ? `<span class="original-price">${activity.originalPrice}</span>` : ''}</div>
      <div class="tags">${activity.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
      ${aiReason ? `<div class="ai-reason">${icon('check', 'sm')}<span><strong>為什麼推薦</strong><br>${escapeHtml(aiReason)}</span></div>` : ''}
      <div class="card-footer">
        <span class="companion-count">${icon('users', 'sm')} ${activity.companions} 人想同行</span>
        <button class="btn btn-primary btn-sm" data-action="detail" data-id="${activity.id}">查看活動</button>
      </div>
    </div>
  </article>`;
}

function promoCard(promo) {
  return `<article class="card activity-card">
    <div class="activity-image-wrap">
      <img src="${promo.image}" alt="${promo.title}情境示意照" />
      <span class="image-badge">${promo.sponsor ? '合作優惠' : promo.urgency}</span>
    </div>
    <div class="activity-body">
      <div class="eyebrow">${promo.provider}</div>
      <h2>${promo.title}</h2>
      <div class="price-row"><span class="original-price">原價 ${promo.original}</span><span class="price">${promo.price}</span></div>
      <div class="tags"><span class="pill">✓ ${promo.eligibility}</span><span class="pill amber">期限：${promo.ends}</span></div>
      <div class="activity-meta">
        <div class="meta-row">${icon('ticket', 'sm')}<span>${promo.method}</span></div>
        <div class="meta-row">${icon('pin', 'sm')}<span>${promo.transit}</span></div>
      </div>
      <div class="card-footer"><span class="small muted">最後確認 ${promo.updated}</span><button class="btn btn-primary btn-sm" data-action="detail" data-id="${promo.detailId}">查看詳情</button></div>
    </div>
  </article>`;
}

function officialActivityImage(category) {
  if (/音樂|表演|講座/.test(category)) return 'assets/activity-singalong.jpg';
  if (/戶外|城市|運動/.test(category)) return 'assets/activity-photo-walk.jpg';
  return 'assets/activity-museum.jpg';
}

function officialActivityCard(activity) {
  return `<article class="card activity-card official-activity-card">
    <div class="activity-image-wrap">
      <img src="${officialActivityImage(activity.category)}" alt="${escapeHtml(activity.title)}類型示意照" />
      <span class="image-badge">官方公開資料</span>
    </div>
    <div class="activity-body">
      <div class="eyebrow">${escapeHtml(activity.category)}・${escapeHtml(activity.area)}</div>
      <h2>${escapeHtml(activity.title)}</h2>
      <div class="activity-meta">
        <div class="meta-row">${icon('clock', 'sm')}<span><strong>${escapeHtml(activity.date)}</strong><br>${escapeHtml(activity.time)}</span></div>
        <div class="meta-row">${icon('pin', 'sm')}<span>${escapeHtml(activity.venue)}<br>${escapeHtml(activity.address)}</span></div>
        <div class="meta-row">${icon('ticket', 'sm')}<span>${escapeHtml(activity.price)}・${escapeHtml(activity.organizer)}</span></div>
      </div>
      <div class="unknown-fields"><strong>還要向主辦單位確認</strong><span>${escapeHtml(activity.eligibility)}；${escapeHtml(activity.accessibility)}。</span></div>
      <div class="card-footer"><span class="small muted">資料建立 ${escapeHtml(activity.sourceUpdatedAt)}</span><a class="btn btn-primary btn-sm" href="${escapeHtml(activity.officialSourceUrl)}" target="_blank" rel="noopener noreferrer">查看主辦資訊</a></div>
    </div>
  </article>`;
}

function renderWelcome() {
  return `<main class="welcome">
    <div class="brand-lockup"><span class="brand-mark"></span>樂伴</div>
    <div class="welcome-visual">
      <img src="assets/activity-photo-walk.jpg" alt="三位熟齡朋友在公園一起用手機拍照" />
      <div class="welcome-badge">找喜歡的活動，也把每一步看清楚</div>
    </div>
    <p class="eyebrow">一起出門，剛剛好</p>
    <h1>想去哪裡走走？<br>說給我聽就好。</h1>
    <div class="value-list" aria-label="樂伴提供的功能">
      <div class="value-item"><span>⌕</span><span>找活動優惠</span></div>
      <div class="value-item"><span>✓</span><span>看懂報名</span></div>
      <div class="value-item"><span>☺</span><span>有人一起去</span></div>
      <div class="value-item"><span>♢</span><span>可疑訊息安心查</span></div>
    </div>
    <div class="welcome-actions">
      <button class="btn btn-primary btn-block" data-action="start-onboarding">開始設定</button>
      <button class="btn btn-ghost btn-block" data-action="skip-onboarding">我先逛逛</button>
    </div>
  </main>`;
}

const onboardingContent = {
  1: { title: '平常喜歡去哪一帶？', copy: '先選一個常活動的地區，之後也能再改。', group: 'areas', choices: [['大安區', '📍'], ['信義區', '🏙️'], ['捷運紅線沿線', '🚇'], ['其他地區', '＋']] },
  2: { title: '你對什麼有興趣？', copy: '可以多選，我們會讓推薦更貼近你。', group: 'interests', choices: [['散步', '🌿'], ['展覽', '🎨'], ['唱歌', '🎤'], ['課程', '📖'], ['志工', '🙌'], ['聚餐', '🍲']] },
  3: { title: '怎樣走起來比較舒服？', copy: '只會用來整理適合的活動，不會代替你決定。', group: 'mobility', choices: [['少樓梯', '↗'], ['步行 10 分鐘內', '👟'], ['需要座位', '🪑'], ['其他', '＋']] }
};

function renderOnboarding() {
  const content = onboardingContent[state.onboardingStep];
  return `<main class="screen no-nav">
    ${topbar('快速設定', state.onboardingStep > 1 ? 'onboarding-back' : 'welcome', false)}
    <div class="progress-wrap">
      <div class="progress-meta"><span>只問最需要的</span><span>${state.onboardingStep} / 3</span></div>
      <div class="progress-track"><div class="progress-fill" style="width:${state.onboardingStep / 3 * 100}%"></div></div>
    </div>
    <p class="eyebrow">第 ${state.onboardingStep} 步</p>
    <h1>${content.title}</h1>
    <p class="muted">${content.copy}</p>
    <div class="choice-grid ${state.onboardingStep === 2 ? 'two' : ''}">
      ${content.choices.map(([value, emoji]) => `<button class="choice-card ${(state.prefs[content.group] || []).includes(value) ? 'selected' : ''}" data-action="toggle-pref" data-group="${content.group}" data-value="${value}" aria-pressed="${(state.prefs[content.group] || []).includes(value)}"><span class="choice-emoji">${emoji}</span><span>${value}</span></button>`).join('')}
    </div>
    <div class="button-stack" style="margin-top:28px">
      <button class="btn btn-primary btn-block" data-action="onboarding-next">${state.onboardingStep === 3 ? '完成設定' : '下一步'}</button>
      <button class="btn btn-ghost btn-block" data-action="onboarding-next">稍後再說</button>
    </div>
  </main>`;
}

function nextTripCard() {
  if (!state.registered) return '';
  return `<div class="card card-pad schedule-card">
    <div class="tags"><span class="pill coral">下一個行程</span><span class="pill">示範報名完成</span></div>
    <div class="schedule-date" style="margin-top:13px">
      <div class="date-block"><span>週三</span><strong>19</strong></div>
      <div><h2>銀髮手機攝影散步</h2><span class="small muted">14:20 集合・大安森林公園站</span></div>
    </div>
    <button class="btn btn-outline btn-block" data-action="go" data-to="schedule">查看集合與提醒</button>
  </div>`;
}

function renderHome() {
  return `<main class="screen">
    <header class="home-header">
      <div><div class="brand-lockup"><span class="brand-mark small"></span>樂伴</div><h1>秀英，下午好</h1></div>
      <button class="avatar" data-action="go" data-to="profile" aria-label="前往我的設定">秀英</button>
    </header>
    <button class="search-box" data-action="voice" aria-label="用語音或文字找活動">
      ${icon('search')}<span>想找什麼活動或優惠？</span><span class="mic-orb">${icon('mic')}</span>
    </button>
    <button class="ai-connection ${state.llmConnected ? 'connected' : ''}" data-action="llm-config">
      <span class="ai-connection-dot"></span>
      <span>${state.llmStatus === 'checking' ? '正在確認 LLM 連線' : state.llmConnected ? `${state.llmModel} 已連線` : '目前使用示意推薦・點此連線 LLM'}</span>
      ${icon('arrow', 'sm')}
    </button>
    <div class="task-grid">
      <button class="task-card activity" data-action="voice"><span class="task-icon">${icon('camera')}</span><h2>找活動優惠</h2><p>說出時間、預算與體力需求</p></button>
      <button class="task-card safety" data-action="go" data-to="safety"><span class="task-icon">${icon('shield')}</span><h2>安心查訊息</h2><p>貼文字、網址或放入截圖</p></button>
    </div>
    <div class="quick-prompts" aria-label="快速搜尋句型">
      ${['今天附近有什麼？', '找免費或敬老優惠', '不要走太多路'].map(text => `<button class="prompt-chip" data-action="quick-search">${text}</button>`).join('')}
    </div>
    <button class="friend-preview" data-action="go" data-to="friends">
      <span class="friend-preview-avatars"><span>美玲</span><span>阿德</span></span>
      <span><strong>好友動態</strong><small>看看好友最近想參加什麼活動</small></span>
      ${icon('arrow', 'sm')}
    </button>
    ${state.registered ? `<div class="section-title"><h2>下一個行程</h2></div>${nextTripCard()}` : ''}
    <div class="section-title"><h2>本週優惠</h2><button class="btn btn-ghost btn-sm" data-action="go" data-to="explore">看全部</button></div>
    <div class="mini-promo"><div class="mini-visual museum">🏛️</div><div><h3>市立場館 65+ 免費</h3><p><strong>你符合資格</strong>・現場出示證件</p></div>${icon('arrow')}</div>
    <div class="mini-promo"><div class="mini-visual class">📱</div><div><h3>手機課程免費名額</h3><p><strong>本週五截止</strong>・剩 6 名</p></div>${icon('arrow')}</div>
    <div class="section-title"><h2>為你挑的</h2><span class="small muted">共 3 個</span></div>
    ${activities.slice(0, 3).map(item => activityCard(item, true)).join('')}
    <div class="notice notice-safe" style="margin-top:18px">${icon('shield')}<div><strong>平台不會請你私下匯款</strong><br><span class="small">收到可疑訊息？<button class="btn btn-ghost btn-sm" style="padding-left:0" data-action="go" data-to="safety">立即查查看</button></span></div></div>
    ${bottomNav('home')}
  </main>`;
}

function renderVoice() {
  const recognized = state.voiceStatus === 'recognized';
  return `<main class="voice-screen">
    <div class="back-row"><button class="icon-btn" data-action="go" data-to="home" aria-label="返回首頁">${icon('back')}</button></div>
    <div class="voice-content">
      <div class="voice-orb ${recognized ? '' : 'listening'}">${icon(recognized ? 'check' : 'mic', 'lg')}</div>
      <p class="eyebrow">${recognized ? '我聽懂了' : '語音找活動'}</p>
      <h1>${recognized ? '這些條件對嗎？' : '請說，我在聽'}</h1>
      ${recognized ? `
        <div class="transcript">「${escapeHtml(state.lastQuery)}」<button class="btn btn-ghost btn-sm" data-action="voice-type">${icon('edit', 'sm')} 修改</button></div>
        <div class="conditions"><span class="pill">星期三下午</span><span class="pill">免費</span><span class="pill">步行少</span><span class="pill">大安區附近</span></div>
        <p class="muted" style="margin-top:24px">我找到 3 個適合的活動，先從最符合的開始。</p>
      ` : '<p class="muted">試著說出時間、地點、預算和走路需求。</p>'}
    </div>
    <div class="button-stack" style="width:100%">
      ${recognized ? '<button class="btn btn-primary btn-block" data-action="llm-search">看看推薦</button>' : '<button class="btn btn-outline btn-block" data-action="voice-recognize">停止</button>'}
      <button class="btn btn-ghost btn-block" data-action="voice-type">改用打字</button>
    </div>
  </main>`;
}

function renderResults() {
  const llm = state.llmResult;
  const recommendationMap = new Map((llm?.recommendations || []).map(item => [item.id, item.reason]));
  const ordered = state.recommendationIds.length
    ? state.recommendationIds.map(id => activities.find(item => item.id === id)).filter(Boolean)
    : activities.slice(0, 3);
  const conditionValues = llm ? Object.values(llm.conditions || {}).filter(Boolean) : ['週三下午', '免費', '步行少'];
  return `<main class="screen">
    ${topbar(`為你找到 ${ordered.length} 個`, 'home')}
    ${state.llmError ? `<div class="notice notice-demo" style="margin-top:14px">${icon('info')}<span><strong>LLM 暫時無法完成</strong><br>${escapeHtml(state.llmError)}<br>以下改用原本的示意推薦。</span></div>` : ''}
    <div class="result-summary">
      <div class="tags" style="margin-bottom:10px">${conditionValues.map(value => `<span class="pill">${escapeHtml(value)}</span>`).join('')}</div>
      <p>${escapeHtml(llm?.understoodQuery || '這 3 個都在星期三下午、免費，而且從捷運站步行 10 分鐘內。')}</p>
      ${llm?.clarifyingQuestion ? `<div class="small" style="margin-top:10px"><strong>還想確認：</strong>${escapeHtml(llm.clarifyingQuestion)}</div>` : ''}
    </div>
    ${llm ? `<div class="notice notice-safe">${icon('check')}<span><strong>${llmProviderName(state.llmProvider)}・${state.llmModel} 已整理推薦順序</strong><br>LLM 只從示意活動清單選擇，時間、費用與資格仍以卡片資料為準。</span></div>` : ''}
    ${demoRibbon()}
    ${ordered.map(item => activityCard(item, false, recommendationMap.get(item.id) || '')).join('')}
    <div class="result-actions"><button class="btn btn-outline" data-action="shuffle">換一批</button><button class="btn btn-secondary" data-action="voice-type">調整條件</button></div>
    ${bottomNav('explore')}
  </main>`;
}

function renderLlmLoading() {
  return `<main class="screen no-nav">
    ${topbar('正在整理推薦', 'home', false)}
    <div class="list-header" style="text-align:center;padding-top:42px">
      <div class="voice-orb listening" style="width:86px;height:86px;margin:0 auto 30px">${icon('search','lg')}</div>
      <p class="eyebrow">${llmProviderName(state.llmProvider)}・${state.llmModel}</p><h1>正在理解你的條件</h1>
      <p class="muted">只會從目前的示意活動中選擇，不會自行新增活動。</p>
    </div>
    <div class="scan-progress"><div class="scan-step done"><span class="scan-check">${icon('check','sm')}</span><span>讀取時間、地點與預算</span></div><div class="scan-step current"><span class="scan-check">2</span><span>比較活動條件</span></div><div class="scan-step"><span class="scan-check">3</span><span>整理推薦理由</span></div></div>
    <button class="btn btn-ghost btn-block" data-action="cancel-llm">取消，使用示意推薦</button>
  </main>`;
}

function renderExplore() {
  let list;
  if (state.exploreTab === 'free') list = [activities[0], activities[1], activities[3]];
  else if (state.exploreTab === 'senior') list = promotions.filter(item => ['venue-free', 'exhibition', 'tea'].includes(item.id));
  else if (state.exploreTab === 'limited') list = promotions.filter(item => ['phone-class', 'exhibition'].includes(item.id));
  else list = [activities[0], promotions[0], promotions[1], activities[2]];
  let officialContent = '';
  if (state.exploreTab === 'official') {
    if (state.officialStatus === 'loading') {
      officialContent = `<div class="official-source-summary"><span class="source-mark">北市</span><span><strong>正在讀取臺北市官方活動</strong><small>由本機 server 連線，不會傳送你的 API key 或個人資料。</small></span></div><div class="source-skeleton" aria-label="正在載入官方活動"><span></span><span></span><span></span></div>`;
    } else if (state.officialStatus === 'error') {
      officialContent = `<div class="notice notice-demo">${icon('info')}<span><strong>官方來源暫時無法讀取</strong><br>${escapeHtml(state.officialError)}；現有示意活動仍可正常使用。</span></div><button class="btn btn-outline btn-block" style="margin-top:14px" data-action="refresh-official-activities">再試一次</button>`;
    } else {
      const source = state.officialSource;
      officialContent = `<div class="official-source-summary"><span class="source-mark">北市</span><span><strong>${escapeHtml(source?.name || '臺北市官方活動')}</strong><small>${escapeHtml(source?.area || state.prefs.areas[0] || '臺北市')}・共 ${state.officialActivities.length} 筆；活動前仍請查看主辦資訊。</small></span><button class="icon-btn" data-action="refresh-official-activities" aria-label="重新整理官方活動">${icon('refresh')}</button></div>
        ${source?.cache === 'stale' ? `<div class="notice notice-demo">${icon('info')}<span>目前顯示上次成功讀取的資料，官方來源暫時沒有回應。</span></div>` : ''}
        ${state.officialActivities.length ? state.officialActivities.map(officialActivityCard).join('') : `<div class="empty-state"><div class="empty-icon">${icon('calendar','lg')}</div><h2>這個地區目前沒有可顯示的官方活動</h2><p class="muted">可先查看其他示意活動，或稍後重新整理。</p></div>`}`;
    }
  }
  return `<main class="screen">
    ${topbar('活動與優惠')}
    <div class="list-header">
      <h1>找到真正適合你的選擇</h1>
      <p class="muted">先看資格、期限、交通，再決定。</p>
      <div class="search-compact">${icon('search')}<input aria-label="搜尋活動或優惠" placeholder="想找哪一種優惠？" /><button class="icon-btn" data-action="voice" aria-label="用語音搜尋">${icon('mic')}</button></div>
    </div>
    <div class="tabs" role="tablist" aria-label="活動優惠分類">
      ${[['all','全部'],['free','免費'],['senior','敬老'],['limited','限時'],['official','官方活動']].map(([id,label]) => `<button class="tab ${state.exploreTab === id ? 'active' : ''}" data-action="explore-tab" data-tab="${id}" role="tab" aria-selected="${state.exploreTab === id}">${label}</button>`).join('')}
    </div>
    ${state.exploreTab === 'official' ? officialContent : `<div class="quick-prompts" style="margin-bottom:14px"><span class="prompt-chip">✓ 60+</span><span class="prompt-chip">✓ 65+</span><span class="prompt-chip">✓ 台北市民</span><span class="prompt-chip">捷運可到</span></div><div class="filter-row"><span class="filter-summary">找到 ${list.length} 個適用選擇</span><button class="select-button" data-action="toast" data-message="目前依照「最適合我」排序。">最適合我⌄</button></div>${demoRibbon()}${list.map(item => item.provider ? promoCard(item) : activityCard(item)).join('')}`}
    ${bottomNav('explore')}
  </main>`;
}

async function loadOfficialActivities(force = false) {
  state.officialStatus = 'loading';
  state.officialError = '';
  render();
  try {
    const area = state.prefs.areas[0] || '';
    const params = new URLSearchParams({ area });
    if (force) params.set('refresh', '1');
    const response = await fetch(`/api/activities?${params}`, { headers: { Accept: 'application/json' } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || '讀取失敗');
    state.officialActivities = Array.isArray(data.activities) ? data.activities : [];
    state.officialSource = { ...data.source, area: data.area, fetchedAt: data.fetchedAt, cache: data.cache };
    state.officialStatus = 'ready';
  } catch (error) {
    state.officialActivities = [];
    state.officialSource = null;
    state.officialStatus = 'error';
    state.officialError = error.message || '請稍後再試';
  }
  if (state.screen === 'explore' && state.exploreTab === 'official') render();
}

function renderDetail() {
  const a = getActivity();
  const canRegister = a.id === 'photo-walk' || a.id === 'singalong' || a.id === 'museum';
  return `<main class="screen has-cta">
    ${topbar('活動詳情', state.fromScreen || 'results')}
    <div class="hero-image"><img src="${a.image}" alt="${a.title}活動情境示意照"><button class="save-btn ${isSaved(a.id) ? 'saved' : ''}" data-action="save" data-id="${a.id}" aria-label="${isSaved(a.id) ? '取消收藏' : '收藏'}">${icon(isSaved(a.id) ? 'heartFill' : 'heart')}</button></div>
    ${demoRibbon()}
    <p class="eyebrow">${a.category}</p>
    <h1 class="detail-title">${a.title}</h1>
    <p class="organizer">主辦單位：${a.organizer}</p>
    <div class="price-row"><span class="price">${a.price}</span>${a.originalPrice ? `<span class="original-price">${a.originalPrice}</span>` : ''}<span class="pill">✓ ${a.eligibility}</span></div>
    <div class="card card-pad">
      <div class="activity-meta">
        <div class="meta-row">${icon('clock', 'sm')}<span><strong>${a.date}・${a.time}</strong><br>報名截止：${a.deadline}</span></div>
        <div class="meta-row">${icon('pin', 'sm')}<span><strong>${a.location}</strong><br>${a.transit}</span></div>
        <div class="meta-row">${icon('walk', 'sm')}<span>活動量：${a.exertion}・${a.seats}</span></div>
      </div>
    </div>
    <div class="fit-box"><h3>${icon('check')} 為什麼適合你</h3><p>${a.fit}</p></div>
    <section class="detail-section"><h2>參加前，先看這些</h2><div class="detail-list">
      <div class="detail-item"><span class="detail-item-icon">${icon('ticket','sm')}</span><div><strong>資格與優惠方式</strong><p>${a.eligibility}。${a.rule}。</p></div></div>
      <div class="detail-item"><span class="detail-item-icon">${icon('pin','sm')}</span><div><strong>交通與場地</strong><p>${a.transit}。${a.access}。</p></div></div>
      <div class="detail-item"><span class="detail-item-icon">${icon('walk','sm')}</span><div><strong>活動量</strong><p>${a.activity}。</p></div></div>
      <div class="detail-item"><span class="detail-item-icon">${icon('calendar','sm')}</span><div><strong>要帶什麼</strong><p>${a.bring}。</p></div></div>
      <div class="detail-item"><span class="detail-item-icon">${icon('info','sm')}</span><div><strong>取消與下雨規則</strong><p>${a.cancel}。${a.weather}。</p></div></div>
    </div></section>
    <section class="detail-section"><h2>想有人一起去？</h2><div class="soft-card"><strong>${a.companions} 人有興趣同行</strong><p class="small" style="margin:5px 0 0">完成報名後再決定。小組在公開場所集合，不會公開電話或住址。</p></div></section>
    <section class="detail-section"><h2>資料來源</h2><div class="source-card"><strong>主辦單位官方活動頁（Prototype 示意）</strong><p>最後確認：${a.updated}</p><p>資訊完整度：已提供資格、交通、費用與取消規則</p><button class="btn btn-ghost btn-sm" data-action="official">${icon('external','sm')} 查看官方來源</button></div></section>
    <div class="sticky-cta"><button class="btn btn-outline" data-action="share">${icon('share')}<span class="tiny">分享</span></button><button class="btn btn-primary" data-action="register" ${canRegister ? '' : 'disabled'}>${canRegister ? '開始報名' : '目前無法報名'}</button></div>
    ${bottomNav('explore')}
  </main>`;
}

function regProgress() {
  return `<div class="step-dots" aria-label="報名進度">${[1,2,3].map(n => `<span class="step-dot ${n <= state.regStep ? 'active' : ''}"></span>`).join('')}</div>`;
}

function renderRegistration() {
  const a = getActivity();
  let content = '';
  if (state.regStep === 1) content = `<p class="eyebrow">步驟 1・資格確認</p><h1>你的資料符合</h1><p class="muted">這場活動限 60 歲以上，且不限戶籍。</p><div class="card card-pad confirm-grid"><div class="field-row"><span>活動資格</span><strong>${a.eligibility}</strong></div><div class="field-row"><span>你的示意資料</span><strong>68 歲・台北市</strong></div><div class="field-row"><span>確認結果</span><strong style="color:var(--teal)">✓ 符合</strong></div></div>`;
  if (state.regStep === 2) content = `<p class="eyebrow">步驟 2・資料確認</p><h1>請看看資料對不對</h1><p class="muted">送出前都還能返回修改。</p><div class="card card-pad confirm-grid"><div class="field-row"><span>姓名</span><strong>林秀英</strong></div><div class="field-row"><span>手機</span><strong>09•• ••• 123</strong></div><div class="field-row"><span>出生年份</span><strong>1958</strong></div><div class="field-row"><span>緊急聯絡人</span><strong>不填（選填）</strong></div></div><button class="btn btn-ghost btn-sm" data-action="privacy">查看個資使用說明</button>`;
  if (state.regStep === 3) content = `<p class="eyebrow">步驟 3・送出前確認</p><h1>最後確認一次</h1><div class="card card-pad"><h2>${a.title}</h2><div class="activity-meta"><div class="meta-row">${icon('clock','sm')}<span>${a.date}<br>${a.time}</span></div><div class="meta-row">${icon('ticket','sm')}<span>${a.price}・${a.cancel}</span></div></div></div><label class="checkbox-row" style="margin-top:14px"><input id="reg-consent" type="checkbox" ${state.consent ? 'checked' : ''}><span>我確認以上資料正確，也了解這是示範報名。</span></label>`;
  return `<main class="screen no-nav">
    ${topbar('AI 報名協助', 'detail')}
    <div class="step-header">${regProgress()}${demoRibbon()}</div>
    <div class="notice notice-demo">${icon('info')}<span>這是示範報名，不會將資料送給主辦單位。</span></div>
    <div style="margin-top:22px">${content}</div>
    <div class="button-stack" style="margin-top:26px">
      <button class="btn btn-primary btn-block" data-action="reg-next" ${state.regStep === 3 && !state.consent ? 'disabled' : ''}>${state.regStep === 3 ? '確認送出報名' : '確認，下一步'}</button>
      ${state.regStep > 1 ? '<button class="btn btn-ghost btn-block" data-action="reg-back">返回修改</button>' : ''}
    </div>
  </main>`;
}

function renderSuccess() {
  return `<main class="screen no-nav">
    ${topbar('示範報名完成', '', false)}
    <div class="success-hero"><div class="success-icon">${icon('check','lg')}</div><p class="eyebrow">資料沒有送到真實主辦單位</p><h1>報名完成</h1><p class="muted">接下來，把集合和提醒準備好。</p></div>
    <div class="card card-pad schedule-card"><div class="schedule-date"><div class="date-block"><span>週三</span><strong>19</strong></div><div><h2>銀髮手機攝影散步</h2><span class="small muted">15:00–16:30</span></div></div><div class="activity-meta"><div class="meta-row">${icon('clock','sm')}<span>14:50 前報到</span></div><div class="meta-row">${icon('calendar','sm')}<span>帶手機、身分證、飲用水</span></div><div class="meta-row">${icon('bell','sm')}<span>前一天上午 9:00 提醒你</span></div></div></div>
    <div class="soft-card" style="margin-top:16px"><h2>想找幾個人一起去嗎？</h2><p>4 人小組、公開場所集合，成員皆完成基本示意驗證。</p><div class="tags"><span class="pill">公開集合</span><span class="pill">不分享電話</span><span class="pill">隨時退出</span></div></div>
    <div class="button-stack" style="margin-top:18px"><button class="btn btn-primary btn-block" data-action="go" data-to="companion">看看同行小組</button><button class="btn btn-ghost btn-block" data-action="go" data-to="schedule">我自己去</button></div>
  </main>`;
}

function renderCompanion() {
  if (state.companionJoined) return `<main class="screen no-nav">${topbar('同行小組', 'schedule')}<div style="padding-top:20px">${demoRibbon()}<div class="notice notice-safe">${icon('check')}<span><strong>你已加入這一組</strong><br>只分享名字、頭像與共同興趣。</span></div><div class="card card-pad" style="margin-top:14px"><h2>週三攝影散步｜4 人同行</h2><div class="meta-row">${icon('pin','sm')}<span><strong>大安森林公園站 5 號出口</strong><br>14:20 集合</span></div></div><div class="section-title"><h2>傳一句話給大家</h2></div><div class="message-options">${['大家好，星期三見！','我會搭捷運過去。','我可能會慢慢走。'].map(text => `<button class="message-option" data-action="send-message">${text}</button>`).join('')}</div><button class="btn btn-primary btn-block" style="margin-top:22px" data-action="go" data-to="schedule">查看我的行程</button></div></main>`;
  return `<main class="screen no-nav">
    ${topbar('同行小組', 'success')}
    <div style="padding-top:20px">${demoRibbon()}<p class="eyebrow">公開小組・還有 1 個位置</p><h1>週三攝影散步｜4 人同行</h1><div class="soft-card"><div class="meta-row">${icon('pin','sm')}<span><strong>大安森林公園站 5 號出口</strong><br>8 月 19 日 14:20 集合</span></div><div class="meta-row" style="margin-top:11px">${icon('walk','sm')}<span>慢慢走、沿途會休息</span></div></div>
    <div class="section-title"><h2>一起去的成員</h2></div><div class="member-list">
      <div class="member"><div class="member-avatar">美玲</div><div class="member-copy"><strong>美玲・65–69 歲</strong><p>攝影、散步・✓ 基本驗證</p></div><span class="host-badge">主持人<br>同行 8 次</span></div>
      <div class="member"><div class="member-avatar">阿德</div><div class="member-copy"><strong>阿德・70–74 歲</strong><p>公園、手機攝影・✓ 基本驗證</p></div></div>
      <div class="member"><div class="member-avatar">玉蘭</div><div class="member-copy"><strong>玉蘭・65–69 歲</strong><p>散步、展覽・✓ 基本驗證</p></div></div>
    </div>
    <div class="notice notice-safe">${icon('shield')}<span><strong>同行安全原則</strong><br>不私下匯款、不臨時改到私人場所，可以隨時退出或檢舉。</span></div>
    <div class="card card-pad" style="margin-top:14px"><h2>加入後分享的資料</h2><p class="small">只分享名字、頭像與共同興趣。不分享電話、住址或即時位置。</p><label class="checkbox-row"><input id="companion-consent" type="checkbox"><span>我知道可以隨時退出或檢舉。</span></label></div>
    <button id="join-companion" class="btn btn-primary btn-block" style="margin-top:18px" data-action="join-companion" disabled>加入這一組</button><button class="btn btn-ghost btn-block" data-action="go" data-to="schedule">我先自己去</button></div>
  </main>`;
}

function renderSchedule() {
  const savedActivities = activities.filter(item => isSaved(item.id));
  let content = '';
  if (state.scheduleTab === 'saved') {
    content = savedActivities.length ? savedActivities.map(item => activityCard(item, true)).join('') : `<div class="empty-state"><div class="empty-icon">${icon('heart','lg')}</div><h2>還沒有收藏活動</h2><p class="muted">看到喜歡的活動時，按下愛心就會放在這裡。</p><button class="btn btn-primary" data-action="go" data-to="explore">去看看活動</button></div>`;
  } else if (state.scheduleTab === 'past') {
    content = `<div class="empty-state"><div class="empty-icon">${icon('calendar','lg')}</div><h2>還沒有結束的行程</h2><p class="muted">參加過的活動之後會整理在這裡。</p></div>`;
  } else if (!state.registered) {
    content = `<div class="empty-state"><div class="empty-icon">${icon('calendar','lg')}</div><h2>還沒有即將參加的活動</h2><p class="muted">找到喜歡的活動後，可以在這裡看集合與提醒。</p><button class="btn btn-primary" data-action="voice">開始找活動</button></div>`;
  } else {
    content = `<article class="card card-pad schedule-card">
      <div class="tags"><span class="pill">✓ 示範報名完成</span><span class="pill coral">還有 2 天</span></div>
      <div class="schedule-date" style="margin-top:15px"><div class="date-block"><span>週三</span><strong>19</strong></div><div><h2>銀髮手機攝影散步</h2><span class="small muted">15:00–16:30・大安森林公園</span></div></div>
      <div class="timeline">
        <div class="timeline-item"><strong>14:20 集合</strong><p>大安森林公園站 5 號出口${state.companionJoined ? '・同行小組' : ''}</p></div>
        <div class="timeline-item"><strong>14:50 前報到</strong><p>公園服務中心前</p></div>
        <div class="timeline-item"><strong>15:00 活動開始</strong><p>請帶手機、身分證、飲用水</p></div>
      </div>
      <div class="notice notice-safe" style="margin-top:14px">${icon('bell')}<span>前一天上午 9:00 提醒你</span></div>
      <div class="trip-sharing-summary"><span>${icon(state.friendActivitySharing && state.sharedActivityIds.includes('photo-walk') ? 'eye' : 'lock','sm')}</span><span><strong>${state.friendActivitySharing && state.sharedActivityIds.includes('photo-walk') ? '已向好友公開這場活動' : '好友目前看不到這場活動'}</strong><small>${state.activityInviteFriendIds.length ? `已邀請 ${state.activityInviteFriendIds.length} 位好友一起參加` : '可逐場設定分享，或只邀請指定好友'}</small></span></div>
      <div class="button-stack" style="margin-top:14px"><button class="btn btn-primary btn-block" data-action="detail" data-id="photo-walk">查看活動</button><button class="btn btn-outline btn-block" data-action="invite-friends" data-id="photo-walk">${icon('users','sm')} 邀請好友一起去</button><button class="btn btn-outline btn-block" data-action="go" data-to="friends">${icon('eye','sm')} 管理好友分享</button>${state.companionJoined ? '<button class="btn btn-secondary btn-block" data-action="go" data-to="companion">查看同行小組</button>' : '<button class="btn btn-secondary btn-block" data-action="go" data-to="companion">看看同行小組</button>'}<button class="btn btn-ghost btn-block" data-action="cancel-registration">取消示範報名</button></div>
    </article>`;
  }
  return `<main class="screen">
    ${topbar('我的行程')}
    <div class="list-header"><h1>要出門的事，都在這裡</h1><p class="muted">集合、攜帶物和提醒一次看清楚。</p></div>
    <div class="tabs" role="tablist">${[['upcoming','即將參加'],['past','已結束'],['saved','收藏']].map(([id,label]) => `<button class="tab ${state.scheduleTab === id ? 'active' : ''}" data-action="schedule-tab" data-tab="${id}" role="tab" aria-selected="${state.scheduleTab === id}">${label}${id === 'saved' && savedActivities.length ? ` ${savedActivities.length}` : ''}</button>`).join('')}</div>
    ${demoRibbon()}${content}${bottomNav('schedule')}
  </main>`;
}

function renderFriends() {
  const friends = state.friendIds.map(id => friendProfiles.find(friend => friend.id === id)).filter(Boolean);
  const sharedCount = friends.filter(friend => friend.sharing && friend.activityId).length;
  const incomingCount = state.incomingFriendRequestIds.length;
  const ownActivities = state.registered ? [getActivity('photo-walk')] : [];
  const visibleOwnCount = state.friendActivitySharing ? ownActivities.filter(activity => state.sharedActivityIds.includes(activity.id)).length : 0;
  return `<main class="screen">
    ${topbar('好友動態', 'profile')}
    <div class="list-header"><p class="eyebrow">只看彼此願意分享的內容</p><h1>好友最近想去哪裡？</h1><p class="muted">你有 ${friends.length} 位好友，其中 ${sharedCount} 位分享了活動。</p></div>
    ${demoRibbon()}
    <div class="sharing-control ${state.friendActivitySharing ? 'enabled' : ''}">
      <span class="setting-icon">${icon(state.friendActivitySharing ? 'eye' : 'lock','sm')}</span>
      <span class="setting-copy"><strong>允許活動分享</strong><span>${state.friendActivitySharing ? `已開啟・目前公開 ${visibleOwnCount} 場活動` : '總開關已關閉，所有活動都會隱藏'}</span></span>
      <button class="switch ${state.friendActivitySharing ? 'on' : ''}" data-action="toggle-setting" data-key="friendActivitySharing" role="switch" aria-checked="${state.friendActivitySharing}" aria-label="分享我的參與活動"></button>
    </div>
    <p class="privacy-hint">不論是否開啟，都不會分享電話、住址、即時位置或私人訊息。</p>
    <div class="section-title"><h2>我的活動分享</h2><span class="small muted">逐場選擇</span></div>
    ${ownActivities.length ? `<div class="own-share-list">${ownActivities.map(activity => {
      const selected = state.sharedActivityIds.includes(activity.id);
      const visible = state.friendActivitySharing && selected;
      return `<article class="own-share-card ${visible ? 'visible' : ''}"><img src="${activity.image}" alt="${activity.title}活動情境示意照"><div><strong>${activity.title}</strong><p>${activity.date}・${activity.location}</p><span class="pill ${visible ? '' : 'neutral'}">${visible ? '好友看得到' : state.friendActivitySharing ? '僅自己可見' : '總開關關閉'}</span></div><button class="switch ${visible ? 'on' : ''}" data-action="toggle-activity-share" data-id="${activity.id}" role="switch" aria-checked="${visible}" aria-label="向好友分享${activity.title}" ${state.friendActivitySharing ? '' : 'disabled'}></button></article>`;
    }).join('')}</div>` : '<div class="empty-inline">完成示範報名後，可在這裡逐場選擇是否讓好友看到。</div>'}
    <p class="privacy-hint">好友只會看到活動名稱、日期與一般場地；不會看到報到時間或集合點。</p>
    ${incomingCount ? `<button class="friend-request-banner" data-action="go" data-to="friendManage"><span class="member-avatar">${getFriend(state.incomingFriendRequestIds[0])?.avatar || '新'}</span><span><strong>有 ${incomingCount} 個好友邀請</strong><small>接受後才能彼此看到公開活動</small></span>${icon('arrow','sm')}</button>` : ''}
    <div class="section-title"><h2>好友活動</h2><button class="btn btn-outline btn-sm" data-action="go" data-to="friendManage">管理好友</button></div>
    <div class="friend-feed">
      ${friends.map(friend => {
        if (!friend.sharing || !friend.activityId) return `<article class="friend-activity private">
          <div class="friend-head"><div class="member-avatar">${friend.avatar}</div><div><strong>${friend.name}</strong><p>${friend.relation}</p></div></div>
          <div class="private-activity">${icon('lock','sm')}<span><strong>沒有分享活動</strong><br>這位好友目前關閉活動分享。</span></div>
        </article>`;
        const activity = getActivity(friend.activityId);
        return `<article class="friend-activity">
          <div class="friend-head"><div class="member-avatar">${friend.avatar}</div><div><strong>${friend.name}</strong><p>${friend.relation}</p></div><span class="pill">好友分享</span></div>
          <div class="friend-activity-body"><img src="${activity.image}" alt="${activity.title}活動情境示意照"><div><p class="eyebrow">${activity.date}</p><h3>${activity.title}</h3><p>${friend.note}</p><button class="btn btn-ghost btn-sm" data-action="detail" data-id="${activity.id}">查看活動 ${icon('arrow','sm')}</button></div></div>
        </article>`;
      }).join('')}
    </div>
    <div class="notice notice-safe" style="margin-top:16px">${icon('shield')}<span><strong>分享由每個人自己決定</strong><br>好友關閉分享後，原本的活動內容會立即隱藏。</span></div>
    ${bottomNav('profile')}
  </main>`;
}

function renderFriendManage() {
  const incoming = state.incomingFriendRequestIds.map(getFriend).filter(Boolean);
  const outgoing = state.outgoingFriendRequestIds.map(getFriend).filter(Boolean);
  const friends = state.friendIds.map(getFriend).filter(Boolean);
  const blocked = state.blockedFriendIds.map(getFriend).filter(Boolean);
  return `<main class="screen">
    ${topbar('好友管理', 'friends')}
    <div class="list-header"><p class="eyebrow">雙方確認後才是好友</p><h1>管理邀請與好友</h1><p class="muted">不會用電話號碼公開搜尋，也不會自動加入聯絡人。</p></div>
    ${demoRibbon()}
    <button class="btn btn-primary btn-block" style="margin-top:14px" data-action="show-add-friend">＋ 邀請好友</button>
    <div class="settings-group"><h2>收到的邀請 ${incoming.length ? `<span class="count-badge">${incoming.length}</span>` : ''}</h2>
      ${incoming.length ? `<div class="request-list">${incoming.map(friend => `<article class="request-card"><div class="friend-head"><div class="member-avatar">${friend.avatar}</div><div><strong>${friend.name}</strong><p>${friend.relation}</p></div></div><p class="small">接受後，你們只能看到彼此主動公開的活動。</p><div class="request-actions"><button class="btn btn-primary btn-sm" data-action="accept-friend-request" data-id="${friend.id}">接受</button><button class="btn btn-outline btn-sm" data-action="decline-friend-request" data-id="${friend.id}">婉拒</button></div></article>`).join('')}</div>` : '<div class="empty-inline">目前沒有待處理的好友邀請。</div>'}
    </div>
    ${outgoing.length ? `<div class="settings-group"><h2>等待對方確認</h2><div class="settings-card">${outgoing.map(friend => `<div class="setting-row"><span class="member-avatar small-avatar">${friend.avatar}</span><span class="setting-copy"><strong>${friend.name}</strong><span>${friend.relation}</span></span><span class="pill neutral">已送出</span></div>`).join('')}</div></div>` : ''}
    <div class="settings-group"><h2>我的好友（${friends.length}）</h2><div class="settings-card">
      ${friends.map(friend => `<button class="setting-row" data-action="manage-friend" data-id="${friend.id}"><span class="member-avatar small-avatar">${friend.avatar}</span><span class="setting-copy"><strong>${friend.name}</strong><span>${friend.sharing ? '有分享活動' : '目前沒有分享活動'}</span></span>${icon('arrow','sm')}</button>`).join('') || '<div class="empty-inline">目前還沒有好友。</div>'}
    </div></div>
    ${blocked.length ? `<div class="settings-group"><h2>已封鎖（${blocked.length}）</h2><div class="settings-card">${blocked.map(friend => `<div class="setting-row"><span class="member-avatar small-avatar blocked-avatar">${friend.avatar}</span><span class="setting-copy"><strong>${friend.name}</strong><span>彼此無法查看活動或送出邀請</span></span><button class="btn btn-outline btn-sm" data-action="unblock-friend" data-id="${friend.id}">解除</button></div>`).join('')}</div></div>` : ''}
    <div class="notice notice-safe" style="margin-top:18px">${icon('shield')}<span><strong>安全優先</strong><br>解除好友或封鎖不會通知對方；Prototype 只在這台裝置保存狀態。</span></div>
    ${bottomNav('profile')}
  </main>`;
}

const scanCases = {
  risk: {
    label: '補助登記', title: '這則訊息有 3 個需要留意的風險訊號', tone: 'high',
    text: '【最後通知】政府敬老補助今天截止！請立即點 bit.ly/樂齡補助，輸入身分證與銀行帳號，逾期不補發。',
    summary: '先不要點連結或提供資料。', factStatus: '部分資訊可確認',
    factTitle: '官方未公告透過短網址登記這項補助', factMeta: '台北市社會局（Prototype 示意）・2026/8/16',
    factCopy: '目前可找到的官方公告沒有這項登記方式。這不等於單靠 AI 宣布訊息真假。',
    signals: [
      ['使用短網址', '短網址看不出真正網站。政府申辦頁通常會使用可辨認的官方網域。'],
      ['要求今天內完成', '刻意製造時間壓力，容易讓人來不及向官方確認。'],
      ['索取銀行與身分資料', '一般補助不會用陌生連結一次索取完整的銀行與身分資料。']
    ]
  },
  sourced: {
    label: '健康傳言', title: '這則訊息已有可信來源的查核結果', tone: 'neutral',
    text: '群組轉傳：每天喝大量鹽水可以預防所有流感，醫師都不願意告訴你，快轉給家人。',
    summary: '查核資料指出這項說法缺乏根據，請查看原始來源。', factStatus: '已有查核結果',
    factTitle: '大量喝鹽水不能預防流感，且可能造成身體負擔', factMeta: '健康資訊查核中心（Prototype 示意）・2026/7/28',
    factCopy: '查核來源引用公開衛教資料說明，沒有證據支持這種預防方式。此為情境示意，不構成醫療建議。',
    signals: [['要求大量轉傳', '「快轉給所有人」是常見的未經查證訊息特徵。'], ['模糊權威說法', '只說「醫師」卻沒有姓名、機構或原始資料。']]
  },
  unknown: {
    label: '不明轉傳', title: '目前無法確認這則訊息', tone: 'neutral',
    text: '朋友轉傳：聽說下個月里民有一個新的補助，詳細辦法之後會公布，大家先準備資料。',
    summary: '沒有足夠來源判斷真假，先不要急著轉傳或提供資料。', factStatus: '目前無法確認',
    factTitle: '尚未找到可對應的官方公告或可信查核資料', factMeta: '最後查找（Prototype 示意）・2026/8/17',
    factCopy: '訊息沒有說明補助名稱、主辦單位與原始網址，因此目前不能確認。',
    signals: [['沒有原始來源', '訊息沒有提供補助正式名稱、發布單位或可核對的公告。']]
  }
};

function renderSafety() {
  return `<main class="screen">
    ${topbar('安心查')}
    <div class="list-header"><p class="eyebrow">不急著相信，也不用自己猜</p><h1>收到不確定的訊息？</h1><p class="muted">放進來看看有哪些風險訊號。</p></div>
    ${demoRibbon()}
    <div class="demo-cases" aria-label="選擇示範案例">${Object.entries(scanCases).map(([id,item]) => `<button class="case-btn ${state.scanCase === id ? 'selected' : ''}" data-action="scan-case" data-case="${id}"><span>${id === 'risk' ? '⚠️' : id === 'sourced' ? '🔎' : '❔'}</span><br>${item.label}</button>`).join('')}</div>
    <div class="scan-methods">
      <button class="upload-card" data-action="scan-input">${icon('upload','lg')}<strong>上傳截圖或照片</strong><span class="small muted">Prototype 會載入固定示意內容</span></button>
      <button class="scan-method" data-action="scan-input"><span class="scan-icon">${icon('text')}</span><span><strong>貼上文字或網址</strong><span>複製 LINE 訊息後貼在這裡</span></span>${icon('arrow')}</button>
      <button class="scan-method" data-action="scan-input"><span class="scan-icon">${icon('mic')}</span><span><strong>用說的告訴我</strong><span>簡單描述收到什麼</span></span>${icon('arrow')}</button>
    </div>
    <div class="soft-card coral-card" style="margin-top:18px"><h3>這些都可以查</h3><p class="small" style="margin:0">投資獲利、補助登記、帳號停用、親友借錢、健康偏方。</p></div>
    <div class="notice notice-safe" style="margin-top:13px">${icon('lock')}<span>請先遮住身分證號、帳號、電話與住址。掃描紀錄預設只保留在本機。</span></div>
    <button class="btn btn-ghost btn-block" data-action="toast" data-message="iPhone：同時按側邊鍵與音量增加鍵。Android：通常同時按電源鍵與音量降低鍵。">如何截圖？</button>
    ${bottomNav('safety')}
  </main>`;
}

function renderScanConfirm() {
  const scan = scanCases[state.scanCase];
  return `<main class="screen no-nav">
    ${topbar('確認訊息內容', 'safety', false)}
    <div class="list-header"><p class="eyebrow">系統讀到的內容</p><h1>請先看看有沒有讀錯</h1><p class="muted">這是固定的 Prototype 示意訊息。</p></div>
    <div class="extracted-message">${scan.text}</div>
    <button class="btn btn-ghost btn-sm" data-action="toast" data-message="Prototype 使用固定內容，正式版會讓你修改辨識錯誤。">${icon('edit','sm')} 修改文字</button>
    <div class="notice notice-safe" style="margin-top:18px">${icon('shield')}<span>我們不會聯絡對方、不會開啟訊息中的連結，也不會自動轉傳給家人。</span></div>
    <button class="btn btn-primary btn-block" style="margin-top:24px" data-action="start-scan">開始安心查</button>
  </main>`;
}

function renderScanning() {
  const labels = ['讀取內容', '比對風險訊號', '尋找查核來源'];
  return `<main class="screen no-nav">
    ${topbar('安心查分析中', '', false)}
    <div class="list-header" style="text-align:center;padding-top:42px"><div class="voice-orb listening" style="width:86px;height:86px;margin:0 auto 30px">${icon('shield','lg')}</div><h1>正在幫你分開查清楚</h1><p class="muted">不會開啟訊息中的連結。</p></div>
    <div class="scan-progress">${labels.map((label, index) => `<div class="scan-step ${index < state.scanStep ? 'done' : index === state.scanStep ? 'current' : ''}"><span class="scan-check">${index < state.scanStep ? icon('check','sm') : index + 1}</span><span>${label}</span></div>`).join('')}</div>
    <button class="btn btn-ghost btn-block" data-action="cancel-scan">取消</button>
  </main>`;
}

function renderSafetyResult() {
  const scan = scanCases[state.scanCase];
  const factClass = state.scanCase === 'risk' ? 'amber' : state.scanCase === 'sourced' ? '' : 'neutral';
  return `<main class="screen">
    ${topbar('安心查結果', 'safety')}
    <div class="risk-summary ${scan.tone}"><span class="pill ${state.scanCase === 'risk' ? 'amber' : 'neutral'}">${state.scanCase === 'risk' ? '建議先停一下' : scan.factStatus}</span><h2 style="margin-top:10px">${scan.title}</h2><p>${scan.summary}</p></div>
    ${demoRibbon()}
    <section class="result-section"><div class="result-section-title"><span class="number-icon">1</span><h2 style="margin:0">詐騙風險訊號</h2></div>
      ${scan.signals.map(([title,copy], index) => `<div class="accordion ${index === 0 ? 'open' : ''}"><button class="accordion-trigger" data-action="accordion" aria-expanded="${index === 0}"><span>⚑ ${title}</span>${icon('chevron','sm chevron')}</button><div class="accordion-content">${copy}</div></div>`).join('')}
    </section>
    <section class="result-section"><div class="result-section-title"><span class="number-icon">2</span><h2 style="margin:0">假消息／事實查核</h2></div>
      <span class="pill ${factClass}">${scan.factStatus}</span>
      <div class="evidence-card" style="margin-top:10px"><strong>${scan.factTitle}</strong><p>${scan.factMeta}</p><p class="small">${scan.factCopy}</p><button class="btn btn-ghost btn-sm" data-action="official">${icon('external','sm')} 查看查核來源</button></div>
    </section>
    <section class="result-section"><div class="result-section-title"><span class="number-icon">3</span><h2 style="margin:0">建議下一步</h2></div>
      <div class="button-stack"><button class="btn btn-primary btn-block" data-action="safe-stop">${icon('shield')} 停止互動，不開啟連結</button><button class="btn btn-outline btn-block" data-action="official">前往官方網站確認</button><button class="btn btn-outline btn-block" data-action="call-165">${icon('phone')} 撥打 165</button><button class="btn btn-outline btn-block" data-action="share-family">${icon('users')} 請女兒一起看</button></div>
    </section>
    <div class="limitation"><strong>安心查的能力限制</strong><br>掃描結果只能提示風險，不能保證訊息安全。沒有發現風險也不代表一定可信。</div>
    <button class="btn btn-ghost btn-block" style="margin-top:14px" data-action="delete-scan">${icon('trash','sm')} 刪除這筆本機紀錄</button>
    ${bottomNav('safety')}
  </main>`;
}

function renderProfile() {
  return `<main class="screen">
    ${topbar('我的')}
    <div class="list-header"><div style="display:flex;align-items:center;gap:13px"><div class="avatar" style="width:62px;height:62px">秀英</div><div><h1 style="margin:0">林秀英</h1><span class="pill">✓ 基本資料已確認（示意）</span></div></div></div>
    <div class="settings-group"><h2>我的偏好</h2><div class="settings-card">
      <button class="setting-row" data-action="edit-interests"><span class="setting-icon">${icon('heart','sm')}</span><span class="setting-copy"><strong>我的興趣</strong><span>${state.prefs.interests.join('、') || '尚未設定'}</span></span>${icon('arrow','sm')}</button>
      <button class="setting-row" data-action="edit-mobility"><span class="setting-icon">${icon('walk','sm')}</span><span class="setting-copy"><strong>地區與行動偏好</strong><span>${state.prefs.areas.join('、')}・${state.prefs.mobility.join('、')}</span></span>${icon('arrow','sm')}</button>
    </div></div>
    <div class="settings-group"><h2>AI 推薦（本機測試）</h2><div class="settings-card">
      <button class="setting-row" data-action="llm-config"><span class="setting-icon">${icon('search','sm')}</span><span class="setting-copy"><strong>LLM 連線</strong><span>${state.llmStatus === 'checking' ? '正在確認本機 server' : state.llmConnected ? `${llmProviderName(state.llmProvider)}・${state.llmModel}・只保留在 server 記憶體` : '可連線 OpenAI 或 Gemini・目前使用示意推薦'}</span></span><span class="pill ${state.llmConnected ? '' : 'neutral'}">${state.llmConnected ? '已連線' : '未設定'}</span></button>
    </div><div class="notice notice-safe" style="margin-top:10px">${icon('lock','sm')}<span>API key 不會存入瀏覽器、Git 或檔案；關閉本機 server 後會消失。</span></div></div>
    <div class="settings-group"><h2>好友與活動分享</h2><div class="settings-card">
      <button class="setting-row" data-action="go" data-to="friends"><span class="setting-icon">${icon('users','sm')}</span><span class="setting-copy"><strong>好友與好友動態</strong><span>${state.friendIds.length} 位好友・查看好友公開的活動</span></span>${icon('arrow','sm')}</button>
      <div class="setting-row"><span class="setting-icon">${icon('eye','sm')}</span><span class="setting-copy"><strong>允許活動分享</strong><span>${state.friendActivitySharing ? `總開關已開啟・已選 ${state.sharedActivityIds.length} 場` : '已關閉，所有活動都對好友隱藏'}</span></span><button class="switch ${state.friendActivitySharing ? 'on' : ''}" data-action="toggle-setting" data-key="friendActivitySharing" role="switch" aria-checked="${state.friendActivitySharing}" aria-label="允許活動分享"></button></div>
    </div></div>
    <div class="settings-group"><h2>家人協助權限</h2><div class="settings-card">
      <div class="setting-row"><span class="setting-icon">${icon('bell','sm')}</span><span class="setting-copy"><strong>活動結束後通知女兒我已平安</strong><span>預設關閉，由你決定</span></span><button class="switch ${state.afterEventNotify ? 'on' : ''}" data-action="toggle-setting" data-key="afterEventNotify" role="switch" aria-checked="${state.afterEventNotify}" aria-label="活動結束後通知女兒"></button></div>
      <div class="setting-row"><span class="setting-icon">${icon('calendar','sm')}</span><span class="setting-copy"><strong>允許女兒推薦活動</strong><span>她看不到你的完整活動紀錄</span></span><button class="switch ${state.familyRecommend ? 'on' : ''}" data-action="toggle-setting" data-key="familyRecommend" role="switch" aria-checked="${state.familyRecommend}" aria-label="允許女兒推薦活動"></button></div>
      <div class="setting-row"><span class="setting-icon">${icon('pin','sm')}</span><span class="setting-copy"><strong>分享即時位置</strong><span>樂伴不提供這項功能</span></span><span class="pill neutral">不提供</span></div>
    </div></div>
    <div class="settings-group"><h2>安心查與隱私</h2><div class="settings-card">
      <div class="setting-row"><span class="setting-icon">${icon('shield','sm')}</span><span class="setting-copy"><strong>高風險時詢問是否通知女兒</strong><span>不會自動分享訊息或截圖</span></span><button class="switch ${state.familySafeNotify ? 'on' : ''}" data-action="toggle-setting" data-key="familySafeNotify" role="switch" aria-checked="${state.familySafeNotify}" aria-label="高風險時詢問是否通知女兒"></button></div>
      <button class="setting-row" data-action="toast" data-message="掃描紀錄預設只保留在這台裝置，可逐筆刪除。"><span class="setting-icon">${icon('lock','sm')}</span><span class="setting-copy"><strong>掃描紀錄</strong><span>只保留在本機</span></span>${icon('arrow','sm')}</button>
      <button class="setting-row" data-action="privacy"><span class="setting-icon">${icon('eye','sm')}</span><span class="setting-copy"><strong>隱私與封鎖名單</strong><span>管理資料與互動對象</span></span>${icon('arrow','sm')}</button>
    </div></div>
    <div class="settings-group"><h2>協助</h2><div class="settings-card"><button class="setting-row" data-action="help"><span class="setting-icon">${icon('help','sm')}</span><span class="setting-copy"><strong>需要幫忙？</strong><span>客服、家人協助與 165 防騙資源</span></span>${icon('arrow','sm')}</button></div></div>
    <button class="btn btn-ghost btn-block" style="margin-top:22px" data-action="reset-demo">重設 Prototype 示範資料</button>
    ${bottomNav('profile')}
  </main>`;
}

function render() {
  const screens = {
    welcome: renderWelcome, onboarding: renderOnboarding, home: renderHome, voice: renderVoice, llmLoading: renderLlmLoading,
    results: renderResults, explore: renderExplore, detail: renderDetail, registration: renderRegistration,
    success: renderSuccess, companion: renderCompanion, schedule: renderSchedule, safety: renderSafety,
    scanConfirm: renderScanConfirm, scanning: renderScanning, safetyResult: renderSafetyResult, profile: renderProfile,
    friends: renderFriends, friendManage: renderFriendManage
  };
  app.innerHTML = (screens[state.screen] || renderHome)();
  document.title = `${document.querySelector('h1')?.textContent?.trim() || '樂伴'}｜樂伴 Prototype`;
}

function showToast(message) {
  document.querySelector('.toast')?.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  document.body.appendChild(toast);
  timers.push(setTimeout(() => toast.remove(), 2600));
}

function showSheet(content) {
  overlayRoot.innerHTML = `<div class="overlay" data-action="close-sheet"><div class="sheet" role="dialog" aria-modal="true" aria-label="操作視窗" data-sheet><div class="sheet-handle"></div>${content}</div></div>`;
  overlayRoot.querySelector('button')?.focus();
}

function closeSheet() { overlayRoot.innerHTML = ''; }

function helpSheet() {
  showSheet(`<div class="sheet-header"><div><p class="eyebrow">需要幫忙？</p><h2>選一個最方便的方式</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div><div class="button-stack"><button class="btn btn-outline btn-block" data-action="toast" data-message="Prototype 不會真的撥出電話。">${icon('phone')} 打電話給客服</button><button class="btn btn-outline btn-block" data-action="share-family">${icon('users')} 請女兒協助</button><button class="btn btn-outline btn-block" data-action="toast" data-message="操作說明：先從首頁選「找活動優惠」或「安心查訊息」。">${icon('info')} 查看操作說明</button><button class="btn btn-secondary btn-block" data-action="call-165">165 防騙資源</button></div>`);
}

function showPreferenceSheet(group, title, choices) {
  showSheet(`<div class="sheet-header"><div><p class="eyebrow">隨時都能修改</p><h2>${title}</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div><div class="choice-grid two">${choices.map(choice => `<button class="choice-card ${(state.prefs[group] || []).includes(choice) ? 'selected' : ''}" data-action="sheet-pref" data-group="${group}" data-value="${choice}">${choice}</button>`).join('')}</div><button class="btn btn-primary btn-block" style="margin-top:18px" data-action="finish-pref">儲存設定</button>`);
}

function showOfficialSheet() {
  showSheet(`<div class="sheet-header"><div><p class="eyebrow">Prototype 官方來源示意</p><h2>先確認網址與發布單位</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div><div class="source-card"><strong>台北市政府官方資訊頁（示意）</strong><p>網域：gov.taipei</p><p>最後確認：2026/8/17</p></div><div class="notice notice-demo" style="margin-top:14px">${icon('info')}<span>這是 Prototype，不會真的開啟外部網站。</span></div><button class="btn btn-primary btn-block" style="margin-top:16px" data-action="close-sheet">我知道了</button>`);
}

const llmProviderOptions = {
  openai: {
    name: 'OpenAI',
    keyLabel: 'OpenAI API key',
    keyPlaceholder: 'sk-...',
    keyUrl: 'https://platform.openai.com/api-keys',
    keyLink: '前往 OpenAI 建立 API key',
    models: [
      ['gpt-5.6-luna', 'GPT-5.6 Luna・快速省量'],
      ['gpt-5.6-terra', 'GPT-5.6 Terra・平衡'],
      ['gpt-5.6-sol', 'GPT-5.6 Sol・品質優先']
    ]
  },
  gemini: {
    name: 'Google Gemini',
    keyLabel: 'Gemini API key',
    keyPlaceholder: '貼上 Google AI Studio API key',
    keyUrl: 'https://aistudio.google.com/apikey',
    keyLink: '前往 Google AI Studio 建立 API key',
    models: [['gemini-2.5-flash', 'Gemini 2.5 Flash・穩定快速']]
  }
};

function llmProviderName(provider) {
  return llmProviderOptions[provider]?.name || llmProviderOptions.openai.name;
}

function llmModelOptions(provider, selectedModel = '') {
  const config = llmProviderOptions[provider] || llmProviderOptions.openai;
  return config.models.map(([value, label]) => `<option value="${value}" ${selectedModel === value ? 'selected' : ''}>${label}</option>`).join('');
}

function updateLlmProviderFields(provider) {
  const config = llmProviderOptions[provider] || llmProviderOptions.openai;
  const keyLabel = document.querySelector('#llm-key-label');
  const keyInput = document.querySelector('#llm-api-key');
  const modelSelect = document.querySelector('#llm-model');
  const keyLink = document.querySelector('#llm-key-link');
  if (keyLabel) keyLabel.textContent = config.keyLabel;
  if (keyInput) keyInput.placeholder = config.keyPlaceholder;
  if (modelSelect) modelSelect.innerHTML = llmModelOptions(provider);
  if (keyLink) {
    keyLink.href = config.keyUrl;
    keyLink.textContent = config.keyLink;
  }
}

function showLlmConfigSheet() {
  const provider = llmProviderOptions[state.llmProvider] ? state.llmProvider : 'openai';
  const config = llmProviderOptions[provider];
  showSheet(`<div class="sheet-header"><div><p class="eyebrow">本機 Prototype 設定</p><h2>連線 LLM</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div>
    <div class="notice ${state.llmConnected ? 'notice-safe' : 'notice-demo'}">${icon(state.llmConnected ? 'check' : 'info')}<span>${state.llmConnected ? `<strong>${llmProviderName(provider)}・${state.llmModel} 已連線</strong><br>輸入新 key 可取代目前設定。` : '尚未設定 API key，目前搜尋會使用固定示意推薦。'}</span></div>
    <label class="form-label" for="llm-provider">供應商</label>
    <select id="llm-provider" class="form-input">
      <option value="openai" ${provider === 'openai' ? 'selected' : ''}>OpenAI</option>
      <option value="gemini" ${provider === 'gemini' ? 'selected' : ''}>Google Gemini</option>
    </select>
    <label id="llm-key-label" class="form-label" for="llm-api-key">${config.keyLabel}</label>
    <input id="llm-api-key" class="form-input" type="password" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${config.keyPlaceholder}" aria-describedby="llm-key-help" />
    <p id="llm-key-help" class="small muted">只傳到這台電腦的 Node server，保留於記憶體；不寫入瀏覽器、檔案或 Git。</p>
    <label class="form-label" for="llm-model">模型</label>
    <select id="llm-model" class="form-input">${llmModelOptions(provider, state.llmModel)}</select>
    <div id="llm-config-error" class="form-error" role="alert"></div>
    <div class="notice notice-danger" style="margin-top:14px">${icon('lock')}<span><strong>只適合本機測試</strong><br>正式部署時不可讓使用者在網頁輸入平台共用 key，應改用後端 secret 與個別帳戶權限。</span></div>
    <p class="small" style="margin:14px 0"><a id="llm-key-link" href="${config.keyUrl}" target="_blank" rel="noopener noreferrer">${config.keyLink}</a></p>
    <div class="button-stack"><button class="btn btn-primary btn-block" data-action="save-llm-config">儲存並啟用</button>${state.llmConnected ? '<button class="btn btn-outline btn-block" data-action="clear-llm-config">清除這次連線</button>' : ''}</div>`);
}

function showAddFriendSheet() {
  const unavailableIds = new Set([...state.friendIds, ...state.incomingFriendRequestIds, ...state.outgoingFriendRequestIds, ...state.blockedFriendIds]);
  const suggestions = friendProfiles.filter(friend => !unavailableIds.has(friend.id));
  showSheet(`<div class="sheet-header"><div><p class="eyebrow">Prototype 示意</p><h2>加入好友</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div>
    <label class="form-label" for="friend-code">好友邀請碼</label>
    <div class="inline-form"><input id="friend-code" class="form-input" inputmode="text" placeholder="例如：LEBAN-1234"><button class="btn btn-outline" data-action="send-friend-invite">加入</button></div>
    <p class="small muted">正式版需經對方確認後才會成為好友；不會用電話號碼公開搜尋。</p>
    <div class="section-title"><h2>你可能認識</h2></div>
    ${suggestions.length ? suggestions.map(friend => `<div class="member"><div class="member-avatar">${friend.avatar}</div><div class="member-copy"><strong>${friend.name}</strong><p>${friend.relation}</p></div><button class="btn btn-primary btn-sm" data-action="send-friend-request" data-id="${friend.id}">送出邀請</button></div>`).join('') : '<div class="notice notice-safe">目前沒有新的示意好友。</div>'}
    <div class="notice notice-safe" style="margin-top:14px">${icon('shield')}<span>加好友後仍只能看到對方主動分享的活動。</span></div>`);
}

function showManageFriendSheet(friend) {
  showSheet(`<div class="sheet-header"><div><p class="eyebrow">好友管理</p><h2>${friend.name}</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div>
    <div class="member"><div class="member-avatar">${friend.avatar}</div><div class="member-copy"><strong>${friend.name}</strong><p>${friend.relation}</p></div></div>
    <p class="small muted" style="margin-top:14px">解除好友後不會再看到彼此的好友活動；封鎖後也不能再次送出邀請。</p>
    <div class="button-stack"><button class="btn btn-outline btn-block" data-action="confirm-unfriend" data-id="${friend.id}">解除好友</button><button class="btn btn-danger btn-block" data-action="confirm-block" data-id="${friend.id}">封鎖這位使用者</button><button class="btn btn-ghost btn-block" data-action="close-sheet">取消</button></div>`);
}

function showInviteFriendsSheet(activityId) {
  const activity = getActivity(activityId);
  const friends = state.friendIds.map(getFriend).filter(Boolean);
  showSheet(`<div class="sheet-header"><div><p class="eyebrow">指定好友・不是公開貼文</p><h2>邀請好友一起去</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div>
    <div class="invite-activity-preview"><img src="${activity.image}" alt="${activity.title}活動情境示意照"><div><strong>${activity.title}</strong><p>${activity.date}<br>${activity.location}</p></div></div>
    <p class="small muted" style="margin-top:14px">選擇要邀請的人。按下確認前不會送出任何內容。</p>
    <div class="invite-friend-list">${friends.map(friend => `<label class="invite-friend-option"><input type="checkbox" name="invite-friend" value="${friend.id}" ${state.activityInviteFriendIds.includes(friend.id) ? 'checked' : ''}><span class="member-avatar small-avatar">${friend.avatar}</span><span><strong>${friend.name}</strong><small>${friend.relation}</small></span></label>`).join('') || '<div class="empty-inline">目前沒有可以邀請的好友。</div>'}</div>
    <div id="invite-friends-error" class="form-error" role="alert"></div>
    <div class="share-preview"><strong>將分享：</strong><br>活動名稱、日期與一般場地<br><strong>不分享：</strong>電話、報到時間、集合點與即時位置</div>
    <div class="button-stack"><button class="btn btn-primary btn-block" data-action="send-activity-invites" data-id="${activity.id}" ${friends.length ? '' : 'disabled'}>確認送出示意邀請</button><button class="btn btn-outline btn-block" data-action="close-sheet">取消</button></div>`);
}

async function refreshLlmStatus() {
  try {
    const response = await fetch('/api/llm/status', { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('status unavailable');
    const data = await response.json();
    state.llmConnected = Boolean(data.connected);
    state.llmProvider = data.provider || 'openai';
    state.llmModel = data.model || 'gpt-5.6-luna';
    state.llmStatus = 'ready';
  } catch {
    state.llmConnected = false;
    state.llmStatus = 'unavailable';
  }
  if (['home', 'profile'].includes(state.screen)) render();
}

function llmCatalog() {
  return activities.map(({ id, title, date, time, location, transit, price, eligibility, exertion, tags }) => ({
    id, title, date, time, location, transit, price, eligibility, exertion, tags
  }));
}

async function runLlmSearch(query = state.lastQuery) {
  state.lastQuery = String(query || '').trim().slice(0, 500) || defaultState.lastQuery;
  state.llmResult = null;
  state.llmError = '';
  state.recommendationIds = [];
  closeSheet();
  if (!state.llmConnected) {
    go('results');
    showToast(state.llmStatus === 'unavailable' ? '請用 npm run dev 啟動本機 server；目前顯示示意推薦。' : '尚未連線 LLM，目前顯示示意推薦。');
    return;
  }
  go('llmLoading');
  llmAbortController = new AbortController();
  try {
    const response = await fetch('/api/llm/recommend', {
      method: 'POST', signal: llmAbortController.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ query: state.lastQuery, preferences: state.prefs, activities: llmCatalog() })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'LLM 請求失敗。');
    const recommendations = Array.isArray(data.result?.recommendations) ? data.result.recommendations : [];
    if (!recommendations.length) throw new Error('LLM 沒有選出可顯示的活動。');
    state.llmProvider = data.provider || state.llmProvider;
    state.llmModel = data.model || state.llmModel;
    state.llmResult = data.result;
    state.recommendationIds = recommendations.map(item => item.id);
    go('results');
  } catch (error) {
    if (error.name === 'AbortError') return;
    state.llmError = error.message || 'LLM 請求失敗。';
    state.llmResult = null;
    state.recommendationIds = [];
    go('results');
  } finally {
    llmAbortController = null;
  }
}

document.addEventListener('click', async (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  if (action === 'close-sheet') {
    if (target.classList.contains('overlay') && event.target.closest('[data-sheet]')) return;
    closeSheet(); return;
  }

  if (action === 'go') {
    const to = target.dataset.to;
    if (to === 'onboarding-back') {
      state.onboardingStep = Math.max(1, state.onboardingStep - 1);
      render(); scrollTop(); return;
    }
    go(to);
    return;
  }

  if (action === 'start-onboarding') { go('onboarding', { onboardingStep: 1 }); return; }
  if (action === 'skip-onboarding') {
    state.onboarded = true; persist(); go('home'); showToast('先用大安區的示意設定帶你逛逛。'); return;
  }

  if (action === 'toggle-pref') {
    const { group, value } = target.dataset;
    const values = state.prefs[group] || [];
    state.prefs[group] = values.includes(value) ? values.filter(item => item !== value) : [...values, value];
    render(); return;
  }

  if (action === 'onboarding-next') {
    if (state.onboardingStep < 3) { state.onboardingStep += 1; render(); scrollTop(); }
    else { state.onboarded = true; persist(); go('home'); showToast('記好了！之後會告訴你每個推薦為什麼適合。'); }
    return;
  }

  if (action === 'voice' || action === 'quick-search') {
    state.lastQuery = action === 'quick-search' ? target.textContent.trim() : defaultState.lastQuery;
    go('voice', { voiceStatus: 'listening' });
    timers.push(setTimeout(() => { if (state.screen === 'voice') { state.voiceStatus = 'recognized'; render(); } }, 1500));
    return;
  }
  if (action === 'voice-recognize') { state.voiceStatus = 'recognized'; clearTimers(); render(); return; }
  if (action === 'voice-type') {
    showSheet(`<div class="sheet-header"><div><p class="eyebrow">改用打字</p><h2>想找什麼活動？</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div><textarea id="search-text" rows="4" style="width:100%;padding:14px;border:2px solid #d8d3cb;border-radius:15px;font-size:18px;line-height:1.5">這個星期三下午，免費、不要走太多路</textarea><button class="btn btn-primary btn-block" style="margin-top:14px" data-action="typed-search">整理條件</button>`);
    return;
  }
  if (action === 'typed-search') { await runLlmSearch(document.querySelector('#search-text')?.value); return; }
  if (action === 'llm-search') { await runLlmSearch(); return; }
  if (action === 'cancel-llm') {
    llmAbortController?.abort();
    state.llmResult = null; state.llmError = ''; state.recommendationIds = [];
    go('results'); showToast('已取消 LLM 請求，改用示意推薦。'); return;
  }
  if (action === 'shuffle') { showToast('這 3 個已是最符合的示意結果。你也可以調整條件。'); return; }

  if (action === 'detail') {
    state.selectedActivity = target.dataset.id;
    state.fromScreen = state.screen === 'home' ? 'home' : state.screen === 'schedule' ? 'schedule' : state.screen === 'explore' ? 'explore' : 'results';
    go('detail'); return;
  }
  if (action === 'save') {
    const id = target.dataset.id;
    state.bookmarks = isSaved(id) ? state.bookmarks.filter(item => item !== id) : [...state.bookmarks, id];
    persist(); render(); showToast(isSaved(id) ? '已收藏，可在「行程」裡查看。' : '已取消收藏。'); return;
  }
  if (action === 'explore-tab') {
    state.exploreTab = target.dataset.tab;
    render(); scrollTop();
    if (state.exploreTab === 'official' && state.officialStatus === 'idle') await loadOfficialActivities();
    return;
  }
  if (action === 'refresh-official-activities') { await loadOfficialActivities(true); return; }
  if (action === 'register') { state.regStep = 1; state.consent = false; go('registration'); return; }
  if (action === 'reg-next') {
    if (state.regStep < 3) { state.regStep += 1; render(); scrollTop(); }
    else if (state.consent) { state.registered = true; persist(); go('success'); }
    return;
  }
  if (action === 'reg-back') { state.regStep = Math.max(1, state.regStep - 1); render(); scrollTop(); return; }
  if (action === 'join-companion') { state.companionJoined = true; persist(); render(); scrollTop(); return; }
  if (action === 'send-message') { target.disabled = true; target.textContent = `✓ 已傳送：「${target.textContent}」`; showToast('示範訊息已顯示在小組中。'); return; }
  if (action === 'schedule-tab') { state.scheduleTab = target.dataset.tab; render(); scrollTop(); return; }
  if (action === 'invite-friends') { showInviteFriendsSheet(target.dataset.id); return; }
  if (action === 'send-activity-invites') {
    const selectedIds = [...document.querySelectorAll('input[name="invite-friend"]:checked')].map(input => input.value).filter(id => state.friendIds.includes(id));
    const errorBox = document.querySelector('#invite-friends-error');
    if (!selectedIds.length) { if (errorBox) errorBox.textContent = '請至少選擇一位好友。'; return; }
    state.activityInviteFriendIds = selectedIds;
    persist(); closeSheet(); render(); showToast(`已送出 ${selectedIds.length} 份示意邀請。`); return;
  }
  if (action === 'cancel-registration') {
    showSheet(`<div class="sheet-header"><div><p class="eyebrow">取消前再確認</p><h2>要取消示範報名嗎？</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div><p>這只會清除 Prototype 的行程，不會聯絡任何真實主辦單位。</p><div class="button-stack"><button class="btn btn-danger btn-block" data-action="confirm-cancel">確認取消示範報名</button><button class="btn btn-outline btn-block" data-action="close-sheet">保留行程</button></div>`); return;
  }
  if (action === 'confirm-cancel') { state.registered = false; state.companionJoined = false; state.sharedActivityIds = state.sharedActivityIds.filter(id => id !== 'photo-walk'); state.activityInviteFriendIds = []; persist(); closeSheet(); render(); showToast('示範報名已取消。'); return; }

  if (action === 'scan-case') { state.scanCase = target.dataset.case; render(); return; }
  if (action === 'scan-input') { go('scanConfirm'); return; }
  if (action === 'start-scan') {
    go('scanning', { scanStep: 0 });
    [1,2].forEach((step, index) => timers.push(setTimeout(() => { if (state.screen === 'scanning') { state.scanStep = step; render(); } }, 750 * (index + 1))));
    timers.push(setTimeout(() => { if (state.screen === 'scanning') go('safetyResult', { scanStage: 'result' }); }, 2400));
    return;
  }
  if (action === 'cancel-scan') { go('safety'); return; }
  if (action === 'accordion') {
    const accordion = target.closest('.accordion');
    accordion.classList.toggle('open');
    target.setAttribute('aria-expanded', accordion.classList.contains('open'));
    return;
  }
  if (action === 'safe-stop') {
    showSheet(`<div class="success-hero" style="padding:10px 0"><div class="success-icon" style="width:70px;height:70px">${icon('check','lg')}</div><h2>這一步做得很好</h2><p>先不點連結、不回覆，也不要提供個人資料。需要時再從官方管道確認。</p></div><button class="btn btn-primary btn-block" data-action="close-sheet">我知道了</button>`); return;
  }
  if (action === 'call-165') {
    showSheet(`<div class="sheet-header"><div><p class="eyebrow">165 防騙資源</p><h2>要撥打 165 嗎？</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div><p>正式版會在你確認後開啟電話功能。Prototype 不會真的撥號。</p><div class="button-stack"><button class="btn btn-primary btn-block" data-action="confirm-165">確認撥打（示意）</button><button class="btn btn-outline btn-block" data-action="close-sheet">先不要</button></div>`); return;
  }
  if (action === 'confirm-165') { closeSheet(); showToast('Prototype 不會真的撥號。正式版會撥打 165。'); return; }
  if (action === 'share-family') {
    const scan = scanCases[state.scanCase];
    showSheet(`<div class="sheet-header"><div><p class="eyebrow">分享前先確認</p><h2>請女兒一起看</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div><p>只分享你選擇的內容，不會開放完整掃描紀錄。</p><div class="share-preview"><strong>將分享：</strong><br>${scan.label}示意訊息摘要<br>安心查狀態：${scan.factStatus}<br>不包含電話、帳號與其他活動紀錄</div><div class="button-stack"><button class="btn btn-primary btn-block" data-action="confirm-share">確認分享示意摘要</button><button class="btn btn-outline btn-block" data-action="close-sheet">取消</button></div>`); return;
  }
  if (action === 'confirm-share') { closeSheet(); showToast('已完成示意分享，不會真的傳送給家人。'); return; }
  if (action === 'delete-scan') { go('safety', { scanStage: 'input' }); showToast('已刪除這筆本機示意紀錄。'); return; }

  if (action === 'help') { helpSheet(); return; }
  if (action === 'show-add-friend') { showAddFriendSheet(); return; }
  if (action === 'send-friend-request') {
    const id = target.dataset.id;
    if (!state.friendIds.includes(id) && !state.outgoingFriendRequestIds.includes(id) && getFriend(id)) state.outgoingFriendRequestIds = [...state.outgoingFriendRequestIds, id];
    persist(); closeSheet(); render(); showToast('好友邀請已送出，需等待對方確認。'); return;
  }
  if (action === 'send-friend-invite') {
    const code = document.querySelector('#friend-code')?.value.trim();
    if (!code) { showToast('請先輸入好友邀請碼。'); return; }
    const unavailableIds = new Set([...state.friendIds, ...state.incomingFriendRequestIds, ...state.outgoingFriendRequestIds, ...state.blockedFriendIds]);
    const candidate = friendProfiles.find(friend => !unavailableIds.has(friend.id));
    if (!candidate) { showToast('目前沒有可使用此示意邀請碼加入的好友。'); return; }
    state.outgoingFriendRequestIds = [...state.outgoingFriendRequestIds, candidate.id];
    persist(); closeSheet(); render(); showToast('已送出示意好友邀請，等待對方確認。'); return;
  }
  if (action === 'accept-friend-request') {
    const id = target.dataset.id;
    state.incomingFriendRequestIds = state.incomingFriendRequestIds.filter(item => item !== id);
    if (!state.friendIds.includes(id) && getFriend(id)) state.friendIds = [...state.friendIds, id];
    persist(); render(); showToast('已接受好友邀請，現在可以看到對方公開的活動。'); return;
  }
  if (action === 'decline-friend-request') {
    state.incomingFriendRequestIds = state.incomingFriendRequestIds.filter(item => item !== target.dataset.id);
    persist(); render(); showToast('已婉拒邀請，不會通知對方原因。'); return;
  }
  if (action === 'manage-friend') { const friend = getFriend(target.dataset.id); if (friend) showManageFriendSheet(friend); return; }
  if (action === 'confirm-unfriend') {
    state.friendIds = state.friendIds.filter(item => item !== target.dataset.id);
    state.activityInviteFriendIds = state.activityInviteFriendIds.filter(item => item !== target.dataset.id);
    persist(); closeSheet(); render(); showToast('已解除好友，不會通知對方。'); return;
  }
  if (action === 'confirm-block') {
    const id = target.dataset.id;
    state.friendIds = state.friendIds.filter(item => item !== id);
    state.incomingFriendRequestIds = state.incomingFriendRequestIds.filter(item => item !== id);
    state.outgoingFriendRequestIds = state.outgoingFriendRequestIds.filter(item => item !== id);
    state.activityInviteFriendIds = state.activityInviteFriendIds.filter(item => item !== id);
    if (!state.blockedFriendIds.includes(id) && getFriend(id)) state.blockedFriendIds = [...state.blockedFriendIds, id];
    persist(); closeSheet(); render(); showToast('已封鎖這位示意使用者。'); return;
  }
  if (action === 'unblock-friend') {
    state.blockedFriendIds = state.blockedFriendIds.filter(item => item !== target.dataset.id);
    persist(); render(); showToast('已解除封鎖；不會自動恢復好友關係。'); return;
  }
  if (action === 'llm-config') { showLlmConfigSheet(); return; }
  if (action === 'save-llm-config') {
    const provider = document.querySelector('#llm-provider')?.value || 'openai';
    const apiKey = document.querySelector('#llm-api-key')?.value || '';
    const model = document.querySelector('#llm-model')?.value || (provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-5.6-luna');
    const errorBox = document.querySelector('#llm-config-error');
    target.disabled = true; target.textContent = '正在儲存…';
    try {
      const response = await fetch('/api/llm/config', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ provider, apiKey, model })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || '無法儲存 LLM 設定。');
      state.llmConnected = true; state.llmProvider = data.provider; state.llmModel = data.model; state.llmStatus = 'ready';
      closeSheet(); render(); showToast(`${llmProviderName(data.provider)} 已連線。下一次搜尋會使用即時推薦。`);
    } catch (error) {
      target.disabled = false; target.textContent = '儲存並啟用';
      if (errorBox) errorBox.textContent = error.message;
    }
    return;
  }
  if (action === 'clear-llm-config') {
    target.disabled = true;
    try { await fetch('/api/llm/config', { method: 'DELETE', headers: { Accept: 'application/json' } }); } catch {}
    state.llmConnected = false; state.llmProvider = 'openai'; state.llmModel = 'gpt-5.6-luna'; state.llmStatus = 'ready'; state.llmResult = null; state.recommendationIds = [];
    closeSheet(); render(); showToast('本機 server 記憶體中的 API key 已清除。'); return;
  }
  if (action === 'official') { showOfficialSheet(); return; }
  if (action === 'share') { showToast('已準備 LINE 分享預覽（Prototype 不會真的送出）。'); return; }
  if (action === 'privacy') {
    showSheet(`<div class="sheet-header"><div><p class="eyebrow">資料由你決定</p><h2>個資與隱私說明</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div><div class="notice notice-safe">${icon('lock')}<span>Prototype 只使用固定假資料，不蒐集真實身分證、付款、醫療或登入資料。</span></div><p style="margin-top:14px">好友活動分享預設關閉。開啟總開關後仍要逐場選擇；好友只會看到活動名稱、日期與一般場地，不會看到報到時間、集合點或即時位置。關閉總開關後，所有活動會立即隱藏並清除逐場選擇。</p><button class="btn btn-primary btn-block" data-action="close-sheet">我知道了</button>`); return;
  }
  if (action === 'toggle-activity-share') {
    if (!state.friendActivitySharing) { showToast('請先開啟活動分享總開關。'); return; }
    const id = target.dataset.id;
    state.sharedActivityIds = state.sharedActivityIds.includes(id) ? state.sharedActivityIds.filter(item => item !== id) : [...state.sharedActivityIds, id];
    persist(); render(); showToast(state.sharedActivityIds.includes(id) ? '好友現在可以看到這場活動。' : '這場活動已改為僅自己可見。'); return;
  }
  if (action === 'toggle-setting') {
    const key = target.dataset.key; state[key] = !state[key];
    if (key === 'friendActivitySharing' && !state[key]) state.sharedActivityIds = [];
    persist(); render();
    showToast(key === 'friendActivitySharing' ? (state[key] ? '已開啟總開關，請再逐場選擇要分享的活動。' : '已關閉分享並清除逐場選擇，所有活動立即隱藏。') : '設定已儲存在這台裝置。'); return;
  }
  if (action === 'edit-interests') { showPreferenceSheet('interests', '我的興趣', ['散步','展覽','唱歌','課程','志工','聚餐']); return; }
  if (action === 'edit-mobility') { showPreferenceSheet('mobility', '行動偏好', ['少樓梯','步行 10 分鐘內','需要座位','捷運可到']); return; }
  if (action === 'sheet-pref') {
    const { group, value } = target.dataset; const values = state.prefs[group] || [];
    state.prefs[group] = values.includes(value) ? values.filter(item => item !== value) : [...values, value];
    const choices = group === 'interests' ? ['散步','展覽','唱歌','課程','志工','聚餐'] : ['少樓梯','步行 10 分鐘內','需要座位','捷運可到'];
    showPreferenceSheet(group, group === 'interests' ? '我的興趣' : '行動偏好', choices); return;
  }
  if (action === 'finish-pref') { persist(); closeSheet(); render(); showToast('偏好已更新，推薦會依照新條件整理。'); return; }
  if (action === 'reset-demo') {
    showSheet(`<div class="sheet-header"><div><p class="eyebrow">重新開始</p><h2>重設所有示範資料？</h2></div><button class="icon-btn" data-action="close-sheet" aria-label="關閉">${icon('close')}</button></div><p>會清除收藏、示範報名與偏好，回到歡迎畫面。</p><div class="button-stack"><button class="btn btn-danger btn-block" data-action="confirm-reset">確認重設</button><button class="btn btn-outline btn-block" data-action="close-sheet">取消</button></div>`); return;
  }
  if (action === 'confirm-reset') { localStorage.removeItem('leban-prototype-state'); state = { ...defaultState, prefs: { ...defaultState.prefs } }; closeSheet(); go('welcome'); return; }
  if (action === 'toast') { showToast(target.dataset.message || 'Prototype 示意功能'); return; }
});

app.addEventListener('change', (event) => {
  if (event.target.id === 'reg-consent') { state.consent = event.target.checked; render(); }
  if (event.target.id === 'companion-consent') {
    const button = document.querySelector('#join-companion');
    if (button) button.disabled = !event.target.checked;
  }
});

overlayRoot.addEventListener('change', (event) => {
  if (event.target.id === 'llm-provider') {
    updateLlmProviderFields(event.target.value);
    const errorBox = document.querySelector('#llm-config-error');
    if (errorBox) errorBox.textContent = '';
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && overlayRoot.innerHTML) closeSheet();
});

render();
refreshLlmStatus();
