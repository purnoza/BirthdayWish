# Mehu's birthday website: your step-by-step guide 🎀

These steps are for a Mac. You don't need any coding experience.

## What goes where

```
mehu-birthday/
├── index.html        the page itself
├── style.css         colours, fonts and layout
├── script.js         your letter, your photo list and the animations
├── images/           welcome.jpg, photo1.jpg to photo8.jpg, and the 3D pictures (.webp)
└── audio/            birthday-music.mp3
```

`index.html`, `style.css` and `script.js` must sit side by side, next to the `images` and `audio` folders. Keep the names exactly as they are, in small letters.

## 1. Open the project in VS Code

1. Double-click `mehu-birthday-website.zip` in Downloads. A `mehu-birthday` folder appears.
2. Drag that folder to your Desktop or Documents.
3. Install VS Code from https://code.visualstudio.com and open it.
4. Choose **File > Open Folder…**, pick `mehu-birthday` and click **Open**. If it asks, choose **Yes, I trust the authors**.

The files are already in the right places, so there is nothing to copy and paste.

## 2. Add your photographs

1. Pick 6 to 10 photos. Square ones fit best. Other shapes are cropped on the card but show in full when tapped.
2. In the **Photos** app, select them and choose **File > Export > Export Photos…**. Set **Photo Kind** to **JPEG** and **Size** to **Medium** or **Large**, so the website loads quickly. (iPhone HEIC photos don't show in every browser.)
3. Rename them `photo1.jpg`, `photo2.jpg` and so on.
4. Drag them into the `images` folder in Finder and click **Replace**.
5. In VS Code, open `script.js`. Near the top, find `const PHOTOS`. Change each `caption` (the words on the card) and `alt` (what the picture shows, for screen readers).

The photos appear in the order of that list, not in number order.

**Add more memories:** copy a whole line, paste it below, and change the three parts:

```js
{ file: "photo9.jpg", caption: "Our February", alt: "Mehu and me at the park" },
```

**The welcome page:** the first three photos in the list also hang on the string behind the balloons.

The big pink room is `images/welcome.jpg`. The title, "Happy Birthday, Mehu!", is a picture too: `images/title.webp`. The words "For Mehu" and "You make life brighter" are part of the room picture.

## 3. Edit the letter

In `script.js`, find `const LETTER` near the top. Write between the two `` ` `` marks and leave an empty line between paragraphs.

### The locked counter, friendship counter and hidden surprises

These are near the top of `script.js` too:

- **The opening day:** `const OPENS_ON = "2027-01-22";` is year, month, day. Every page stays locked until midnight at the start of that day, using the clock on Mehu's phone. It stays open afterwards.
- **Look inside early:** add `?open=now` to the end of the address to skip the wait, or `?open=soon` to count down from 10 seconds. With Live Server that is `http://127.0.0.1:5500/index.html?open=now`. Don't send Mehu a link with this on the end!
- **What the bunny says:** edit the lines in `const BUNNY_SAYS`.
- The lock is for fun, not security. The files on GitHub are public, so someone who looks there can read the letter early. For a real surprise, publish it but only send the link when you're ready.
- **When you met:** `const FRIENDS_SINCE = "2026-02";` counts the months since February 2026. If you know the exact day, write it like `"2026-02-14"` to count days.
- **What the kitty says:** edit the lines in `const KITTY_SAYS`.
- **The wish and the fortunes:** tap the candles in the picture to make a wish, and the big gift to open a fortune. Their words are in `const WISH_WORDS` and `const FORTUNES`.

### The memory gifts and scratch cards

- **Memory gifts:** `const MEMORY_GIFTS` is the list of boxes. Each has a `title`, your `words`, and a `photo` from the `images` folder. Use `""` for no photo. Check that each photo fits its memory after you swap in your own.
- **The golden gift:** it unlocks when every box has been opened. Its award is in `const AWARD_TITLE` and `const AWARD_WORDS`.
- **Scratch cards:** `const COUPONS` holds three promises to Mehu. Change any you don't want to keep!

## 4. Change the background music

A music-box "Happy Birthday" is already included. To use another song:

1. Get an MP3 you're allowed to share, because the website will be public. YouTube Audio Library and Pixabay Music have free ones.
2. Name it `birthday-music.mp3`.
3. Drag it into the `audio` folder and click **Replace**.

Music starts when Mehu taps **Start Your Surprise** or **Play music**, and the button at the top right pauses it.

## 5. Change colours and fonts

- **Colours:** open `style.css`. The main colours are listed at the very top, for example `--hot: #d92a70;` for buttons and headings. The 3D pictures keep their own pink.
- **Fonts:** choose new ones at https://fonts.google.com, replace the Google Fonts link in `index.html`, then change the three font names at the top of `style.css`. The big birthday title is a picture, so it keeps its lettering.

## 6. Run it on your Mac

1. In VS Code, click the **Extensions** icon on the left (four squares).
2. Search for **Live Server** by Ritwick Dey and click **Install**.
3. Right-click `index.html` in the file list and choose **Open with Live Server**.
4. The website opens in your browser. It refreshes each time you save with **Cmd + S**.

You can also just double-click `index.html` in Finder.

## 7. Upload it to GitHub

**Please read first:** a GitHub Pages website is public. On a free account the repository is public too, so anyone who finds it can see the photos and the letter. The page asks search engines not to list it, but that isn't a lock. Only use pictures that you and Mehu would be happy to have online.

1. Sign in at https://github.com, or create a free account and confirm your email.
2. Click **+** at the top right, then **New repository**.
3. Name it `for-mehu`, choose **Public**, and click **Create repository**.
4. Click the **uploading an existing file** link.
5. In Finder, open the `mehu-birthday` folder and press **Cmd + A** to select everything inside. Drag it all onto the GitHub page. (Drag what's *inside* the folder, not the folder itself.)
6. Wait until every file is listed, including the ones in `images/` and `audio/`. Then click **Commit changes**. If the folders don't upload in Safari, use Chrome.

## 8. Publish it and get your link

1. In the repository, click **Settings**, then **Pages** on the left.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set the branch to **main** and the folder to **/ (root)**. Click **Save**.
4. Wait a few minutes (it can take up to 10), then refresh the page. Your link appears at the top:

   `https://YOUR-USERNAME.github.io/for-mehu/`

5. Open it on your own phone first. Then send it to Mehu. 💗

**To update it later:** open the repository, go into the right folder, choose **Add file > Upload files**, and upload the new version with the same name.

**To take it down later:** go to **Settings > General**, scroll to the bottom and choose **Delete this repository**.

## If something looks wrong

| Problem | Try this |
| --- | --- |
| A card says "Add this picture to the images folder" | The name in `script.js` doesn't match the file. `Photo1.JPG` and `photo1.jpg` are different names online. |
| The page is stuck or empty after an edit | A quote mark, comma or `` ` `` was probably deleted in `script.js`. Press **Cmd + Z** until it works again. |
| No music | Tap **Play music**, and check the phone isn't on silent. |
| Nothing moves | That device has reduced motion switched on. Press **Play motion** in the corner of the screen. |
