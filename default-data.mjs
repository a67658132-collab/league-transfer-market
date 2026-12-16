export const DEFAULT_DATA = {
  league: { name: "리그 이적시장", windowOpen: true, windowNote: "이적 시장 개방 중 · 마감 12월 31일" },
  dealsDone: 2,
  teams: [
    { id: "t1", name: "블루윙즈", budget: 42 },
    { id: "t2", name: "레드파이어", budget: 28 },
    { id: "t3", name: "그린타이거", budget: 15 },
    { id: "t4", name: "골든이글", budget: 33 },
    { id: "t5", name: "시티스타", budget: 9 }
  ],
  players: [
    { id: "p1", name: "김도윤", pos: "FW", age: 24, team: "t1", value: 18, status: "avail" },
    { id: "p2", name: "이서준", pos: "MF", age: 27, team: "t2", value: 12, status: "loan" },
    { id: "p3", name: "박지호", pos: "DF", age: 22, team: "t3", value: 7, status: "avail" },
    { id: "p4", name: "최민재", pos: "GK", age: 30, team: "t4", value: 5, status: "lock" },
    { id: "p5", name: "정하준", pos: "MF", age: 25, team: "t1", value: 10, status: "lock" },
    { id: "p6", name: "강태오", pos: "FW", age: 21, team: "t5", value: 14, status: "avail" },
    { id: "p7", name: "윤시우", pos: "DF", age: 29, team: "t2", value: 6, status: "loan" },
    { id: "p8", name: "조은우", pos: "MF", age: 23, team: "t4", value: 9, status: "avail" }
  ],
  news: [
    { id: "n1", date: "12.12", text: "블루윙즈, 레드파이어에서 이서준 영입 확정 (12억 원)" },
    { id: "n2", date: "12.10", text: "골든이글, 조은우 이적 시장에 공개 등록" },
    { id: "n3", date: "12.05", text: "그린타이거, 박지호 완전 이적 합의 (7억 원)" }
  ]
};
