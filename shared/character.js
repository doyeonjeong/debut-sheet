// THE CHARACTER. New art? Change this file and nothing else.
// 캐릭터 그림을 바꾸는 자리예요. 새 그림이 오면 이 파일만 고치면 돼요.
//
// Every picture sits on one sheet of `sheet` size. List them from back to front (뒤에서 앞 순서).
//   img   file in shared/img, without ".webp"
//   at    [x, y, width, height] on the sheet. Leave it out if the picture is as big as the sheet
//   show  only visible when this is chosen: 'ears' 'wings' 'outfit' 'prop'
//   hide  goes away when this is chosen (practice clothes hide when the stage outfit is on)
//   body  true for the pictures that show the body or a hand. The 3D mesh is drawn on them
//   sway  [x, y, degrees] hinge point on the sheet, for the "sway" feature
//
// Only `sheet` and `layers` are needed. With one picture of your own, this is the whole file:
// 꼭 적어야 하는 것은 `sheet`와 `layers`뿐이에요. 내 그림 한 장만 있다면 파일 전체가 이것으로 끝나요.
//
//   window.CHARACTER = {
//     sheet: [1000, 1500],                       // width and height of your picture / 그림의 가로, 세로 크기
//     layers: [{ img: 'me', body: true }],       // shared/img/me.webp
//   };
//
// The rest can be added later. 나머지는 나중에 더해도 돼요.
//   face, view, thumb, alt: see below. Without `face` nothing is drawn over the face,
//   without `view` the whole picture is shown, without `thumb` the small pictures are made from the layers.
//   face가 없으면 얼굴 위 표시가 안 나오고, view가 없으면 그림 전체를, thumb가 없으면 층의 그림을 작게 보여 줘요.
// Long hair: the back of the hair comes after the wings and before the body, so it falls over the wings and behind the clothes.
// The locks beside the face are part of the body pictures, so they lie on top of the clothes.
// 긴 머리: 뒷머리는 날개보다 뒷줄, 몸보다 앞줄에 적어요. 그러면 날개 앞, 옷 뒤로 흘러요. 얼굴 옆 머리는 몸 그림에 들어 있어요.
window.CHARACTER = {
  sheet: [2400, 3200],
  layers: [
    { img: 'lav-wingl', at: [483, 162, 697, 894], show: 'wings', sway: [1166, 739, 2] },
    { img: 'lav-wingr', at: [1221, 162, 697, 894], show: 'wings', sway: [1234, 739, -2] },
    { img: 'lav-tail', at: [1261, 1188, 692, 993], show: 'ears', sway: [1284, 1202, -4] },
    { img: 'lav-hair', at: [654, 171, 1087, 1461], sway: [1200, 470, 1.3] },
    { img: 'lav-plain', at: [737, 174, 967, 2971], body: true, hide: 'outfit' },
    { img: 'lav-stage', at: [710, 174, 1007, 2935], body: true, show: 'outfit' },
    { img: 'lav-hand', at: [684, 1443, 209, 291], body: true, hide: ['prop', 'outfit'] },
    { img: 'lav-mic', at: [683, 1445, 210, 368], body: true, show: 'prop', hide: 'outfit' },
    { img: 'lav-hand-stage', at: [675, 1462, 153, 198], body: true, show: 'outfit', hide: 'prop' },
    { img: 'lav-mic-stage', at: [663, 1461, 163, 278], body: true, show: ['prop', 'outfit'] },
    { img: 'lav-ears', at: [1013, 90, 372, 239], show: 'ears' },
    { img: 'lav-horns', at: [1105, 184, 181, 108], show: 'wings' },
  ],
  // Face without hair: [x, y, width, height]. Face tracking and expressions are drawn from this box.
  // 머리카락을 뺀 얼굴 상자예요. 얼굴 추적과 표정 표시가 이 상자에 맞춰 그려져요.
  face: [1060, 336, 270, 240],
  // What each answer shows: [centre x, top, bottom, width that must fit] / 답마다 보여 줄 범위
  view: { bust: [1200, 70, 1110, 900], half: [1200, 60, 1840, 1180], full: [1200, 60, 3170, 1240], wings: [1212, 60, 3170, 1540] },
  // Small pictures in the layer list / 레이어 목록의 작은 그림: [img, background-size, background-position]
  thumb: { body: ['lav-plain', '150%', '50% 0'], outfit: ['lav-stage', '125%', '50% 19%'], ears: ['lav-ears', 'contain', '50% 50%'], wings: ['lav-wingr', 'contain', '50% 50%'], prop: ['lav-mic', '170%', '20% 100%'] },
  alt: { en: 'Illustration of a woman with long lilac hair and violet eyes', ko: '긴 연보라 머리에 보라색 눈을 한 여성 그림' },
};
