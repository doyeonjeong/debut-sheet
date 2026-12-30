# Debut Sheet

**Try it: https://doyeonjeong.github.io/debut-sheet/**

Answer eight questions and the character on screen changes with you.\
At the end you get a rough price and a one-page brief to send to an artist.

<p align="center"><img src="docs/demo.webp" width="640" alt="Answering the questions on a phone: the character changes clothes, gains ears and wings, and a one-page brief comes out"></p>

[한국어로 읽기](README.ko.md)

## Why I made it

I once made a free commission inquiry page for someone I know who creates VTuber characters.\
This is a new version, written from scratch so that anyone can use it.

## Use it as your own commission page

1. Fork this repository.
2. Open `shared/prices.js` and change the numbers.\
   Prices are in US dollars, and the Korean page works out the won.\
   The budget choices are the exception: the dollar and won lines are written separately.\
   Delete a line under extras or features and it leaves the page.
3. Put in your own pictures: the character (see below), the tab icons `site/icon-64.png` and `site/icon-180.png`,\
   and the picture for shared links, `docs/og.jpg`. Change the two addresses at the top of `index.html` to yours.\
   You can keep my character while you try the page out, but please use your own art before you take commissions.
4. In your fork, go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.

After a minute or two, your page is at `https://<your-name>.github.io/debut-sheet/`.

Other things you may want to change:

- **Page name:** `shared/config.js`.\
  The link that leads back here is in the same file.\
  The title and text for shared links are at the top of `index.html`.
- **Character:** put your own transparent WebP pictures in `shared/img` and list them in `shared/character.js`, from back to front.\
  One picture is enough, and the notes in that file show how.
- **Words:** `site/copy.js`, in English and Korean.\
  If your prices are real, change the "Sample prices" lines here too.
- **Fonts:** they only contain the letters the page uses now.\
  After changing Korean text, run this in the folder:\
  `python3 -m venv .venv && .venv/bin/pip install fonttools brotli && .venv/bin/python tools/fonts.py`\
  Plain English letters are already included.

To look at it on your own computer, run `python3 -m http.server` in this folder and open `http://localhost:8000`.\
`node tests/prices.test.cjs` adds up every combination of answers with your prices.

## Good to know

- Nothing you type is sent anywhere.\
  It stays in your browser tab.
- Visitors need no account. There is no build step and no API key.
- You need a GitHub account. Python is only for rebuilding the fonts, and Node only for the price test.
- The prices are examples.\
  Please don't read them as market rates.

## How it was made

The character was drawn with Grok, and I wrote the code together with Claude.

## License

- **Code:** [MIT](LICENSE)
- **Fonts:** SIL Open Font License.\
  Gowun Dodum ([license](shared/fonts/OFL-gowundodum.txt)), and a reduced copy of IBM Plex Sans KR ([license](shared/fonts/OFL-ibmplexsanskr.txt)).\
  Its license reserves the name "Plex", so the copy here is called Debut Sans.
- **Character art:** not covered by the MIT license, and neither are the tab icons and the pictures in `docs/`.\
  You can keep them while you try the page out, but please use your own art before you take commissions.
