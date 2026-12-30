# Debut Sheet

**써 보기: https://doyeonjeong.github.io/debut-sheet/#ko**

질문 여덟 개에 답하면 화면 속 캐릭터가 답에 맞춰 바뀌어요.\
다 답하면 예상 가격과, 작가에게 보낼 한 장짜리 의뢰서가 나와요.

<p align="center"><img src="docs/demo.webp" width="640" alt="휴대폰에서 질문에 답하는 모습. 캐릭터가 옷을 갈아입고 귀와 날개가 생긴 뒤 한 장짜리 의뢰서가 나와요"></p>

[Read in English](README.md)

## 왜 만들었나요

버튜버 캐릭터를 만드는 지인에게 의뢰 상담 페이지를 무료로 만들어 준 적이 있어요.\
이번에는 누구나 쓸 수 있게 처음부터 다시 만들었어요.

## 내 의뢰 페이지로 쓰기

1. 이 저장소를 포크(fork)해요.
2. `shared/prices.js`를 열어 숫자를 바꿔요.\
   가격은 달러로 적고, 한국어 화면의 원화는 자동으로 계산돼요.\
   예산 질문의 칸만은 달러와 원화를 따로 적어요.\
   꾸밈(extras)이나 기능(features)에서 한 줄을 지우면 화면에서도 사라져요.
3. 내 그림을 넣어요. 캐릭터(아래 설명), 탭 아이콘 `site/icon-64.png`와 `site/icon-180.png`,\
   링크를 보냈을 때 나오는 그림 `docs/og.jpg`예요. `index.html` 맨 위의 주소 두 개도 내 주소로 바꿔요.\
   써 보는 동안에는 내 캐릭터를 그대로 두어도 되지만, 의뢰를 받기 전에는 자기 그림으로 바꿔 주세요.
4. 포크한 저장소의 **Settings → Pages**에서 **Deploy from a branch**를 고르고, `main`과 `/ (root)`를 선택해 저장해요.

1~2분 뒤 `https://<내 아이디>.github.io/debut-sheet/`에서 내 페이지가 열려요.

더 바꾸고 싶다면 여기를 보세요.

- **페이지 이름:** `shared/config.js`에 있어요.\
  이 저장소로 오는 작은 링크도 같은 파일에서 바꾸거나 없앨 수 있어요.\
  링크를 보냈을 때 나오는 제목과 설명은 `index.html` 맨 위에 있어요.
- **캐릭터:** 배경이 투명한 WebP 그림을 `shared/img`에 넣고, `shared/character.js`에 뒤에서 앞 순서로 적어요.\
  그림 한 장만 있어도 되고, 적는 법은 파일 안에 있어요.
- **화면 글:** `site/copy.js`에 영어와 한국어가 함께 있어요.\
  실제 가격을 적었다면 '예시 가격'이라는 글도 여기서 바꿔 주세요.
- **글꼴:** 지금 화면에 나오는 글자만 들어 있어요.\
  한국어 글을 바꿨다면 이 폴더에서 아래 명령을 돌려 주세요.\
  `python3 -m venv .venv && .venv/bin/pip install fonttools brotli && .venv/bin/python tools/fonts.py`\
  영어 알파벳은 이미 다 들어 있어요.

내 컴퓨터에서 먼저 보려면 이 폴더에서 `python3 -m http.server`를 실행하고 `http://localhost:8000`을 열어요.\
`node tests/prices.test.cjs`는 바꾼 가격으로 모든 답 조합을 계산해 확인해요.

## 알아 두면 좋아요

- 적은 내용은 어디로도 보내지 않아요.\
  지금 연 브라우저 탭 안에만 남아요.
- 방문자는 계정이 필요 없어요. 빌드 도구와 API 키도 없어요.
- 작가는 GitHub 계정이 필요해요. Python은 글꼴을 다시 줄일 때만, Node는 가격 시험에만 써요.
- 가격은 예시예요.\
  실제 시세가 아니에요.

## 어떻게 만들었나요

캐릭터 그림은 Grok으로 만들었고, 코드는 Claude와 함께 썼어요.

## 라이선스

- **코드:** [MIT](LICENSE)
- **글꼴:** SIL Open Font License예요.\
  Gowun Dodum([조건](shared/fonts/OFL-gowundodum.txt))과, 글자를 줄인 IBM Plex Sans KR([조건](shared/fonts/OFL-ibmplexsanskr.txt))을 써요.\
  'Plex'라는 이름은 고친 글꼴에 쓸 수 없어서 Debut Sans로 바꿨어요.
- **캐릭터 그림:** MIT 라이선스 대상이 아니에요. 탭 아이콘과 `docs/`의 그림도 마찬가지예요.\
  써 보는 동안에는 그대로 두어도 되지만, 의뢰를 받기 전에는 자기 그림으로 바꿔 주세요.
