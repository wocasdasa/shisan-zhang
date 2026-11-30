// 全局游戏状态与常量
// 说明：状态只在 app.js 里推进；views 层自己的共享绘制状态在 views/base.js 的 state 中。
const SEAT_NAMES = ['你', '西家', '北家', '东家'];
const SUIT = ['♦', '♣', '♥', '♠'];
const RANK_TXT = { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
const TURN_SECONDS = 20;

function createState(cfg) {
  return {
    cfg: cfg,
    rounds: 8,
    roomCfg: { tributeTier: 'heavy', turnSeconds: 20, teamHint: 'none' },
    round: 0,
    scores: [0, 0, 0, 0],
    game: null,
    lastResult: null,
    phase: 'idle',
    selected: [],
    hint: '',
    tribute: null,
    busy: false,
    timer: { id: null, left: 0 },
    toast: '',
    summary: false,
    resetPending: 0,
    hits: [],
    deal: null,
    fx: {},
    audioOn: true,
    // 联机
    mode: 'menu',
    lobby: null,
    waitRoom: false,
    room: '',
    isHost: false,
    myReady: false,
    seats: [],
    netStatus: '',
    netView: null,
    prevPlays: 0,
    // 昵称 / 发言
    myName: '',
    chats: [],
    chatOpen: false,
    chatTab: 'emoji',
    chatT0: 0,
    chatTarget: 1,
    propMenu: null,
    propFxs: [],
    // 辅助与面板
    auto: false,
    autoPending: false,
    hintIdx: 0,
    recordOpen: false,
    toolsOpen: false,
    pauseOpen: false,
    statsOpen: false,
    replayOpen: false,
    guideOpen: false,
    guidePage: 0,
    vibOn: true,
    skin: 0,
    stats: null,
    replay: [],
    rejoin: null,
    reconnecting: false,
    leaving: false,
    reconnectTries: 0,
    lastChatTs: 0,
    streakNow: 0,
    lastSettleKey: '',
    guideDone: false,
    musicOn: false,
    ask: null,
    // 仅浏览器预览 / 无头测试使用；正式联机不暴露
    testDeck: false
  };
}

module.exports = {
  SEAT_NAMES: SEAT_NAMES,
  SUIT: SUIT,
  RANK_TXT: RANK_TXT,
  TURN_SECONDS: TURN_SECONDS,
  createState: createState
};
