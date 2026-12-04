// 해카 입장권 매장의 온라인 예매 링크 — 손으로 고치지 말 것. tools/mrt/book-*.js 가 만든다(매달 자동 실행).
// 열쇠는 매장 좌표(위도,경도 소수 5자리). u 는 마이리얼트립 홍보 링크(파트너 코드 포함), t 는 그 상품 이름. n·c·k 는 매장 이름·도시·나라(관리자 목록용).
// 만든 날 2026-12-03 · 0곳
window.HK_BOOK = {};
window.HK_BOOK_DATE = "2026-12-03";
// 매장에 맞는 예매 링크를 돌려준다(없으면 null)
window.haekaBook = function (s) { if (!s || typeof s.lat !== 'number' || typeof s.lng !== 'number') return null; return window.HK_BOOK[s.lat.toFixed(5) + ',' + s.lng.toFixed(5)] || null; };
