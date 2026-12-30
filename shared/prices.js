// PRICE LIST. This is the only file you need to change to make the page yours.
// 가격표예요. 이 파일의 숫자만 바꾸면 내 의뢰 페이지가 돼요.
//
// - Prices are in US dollars. The Korean page turns them into won for you.
//   가격은 달러로 적어요. 한국어 화면의 원화는 자동으로 계산돼요.
// - A minus number (-40) is a discount. 0 means the answer does not change the price.
//   빼기 숫자(-40)는 깎아 주는 값이에요. 0이면 가격이 그대로예요.
// - "times" multiplies: 1 = same price, 1.2 = 20% more.
//   times는 곱하는 수예요. 1은 그대로, 1.2는 20% 더 받는다는 뜻이에요.
// - Delete a line under extras or features and it leaves the page.
//   extras나 features에서 한 줄을 지우면 화면에서도 사라져요.
window.PRICES = {
  // 1. The drawing, by how much of the body it shows / 그림 값, 몸을 어디까지 그리는지에 따라
  body: { bust: 240, half: 420, full: 680 },

  // 2. How it is made. The drawing price is multiplied by this / 만드는 방식. 그림 값에 곱해요
  way: { live2d: 1, rework: 1.4, new3d: 2.6 },

  // 3. What the client already has / 의뢰하는 사람이 이미 가진 자료
  //    ready = file you can use right away, art = a picture, refs = photos or notes, nothing = none
  //    ready = 바로 쓸 수 있는 파일, art = 캐릭터 그림, refs = 참고 사진이나 메모, nothing = 없음
  have: { ready: -40, art: 0, refs: 60, nothing: 120 },

  // 4. Things to add to the look / 꾸밈
  extras: { ears: 60, wings: 90, outfit: 140, prop: 45 },

  // 5. Extra features / 추가 기능: 표정, 얼굴 추적, 여벌 옷, 흔들림
  features: { faces: 45, tracking: 120, spare: 130, sway: 55 },

  // 6. Where it will be used (times). Applied to everything above / 쓰임새. 위의 합계에 곱해요
  use: { personal: 1, stream: 1.2, sell: 1.6 },

  // 7. Rush work: closer than this many days costs more (times) / 급한 의뢰: 이 날짜보다 가까우면 더 받아요
  rush: { days: 30, times: 1.25 },

  // 8. Choices on the budget question. The dollar and won lines are written separately (won is not worked out), with the same number of steps
  //    예산 질문의 칸. 달러와 원화를 따로 적어요(원화는 자동 계산이 아니에요). 두 줄의 개수를 맞춰요
  budget: { dollars: [500, 1000, 2000], won: [700000, 1300000, 2700000] },

  // Won: exchange rate, and the unit prices are rounded to / 원화: 환율과 반올림 단위
  wonPerDollar: 1335,
  wonRoundTo: 10000,
};
