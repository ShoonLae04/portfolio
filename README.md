# Shoon Lae Zayyar's Desk

This is my portfolio website, designed as an interactive desk. Each pixel sticker on the desk opens a window, like a tiny computer, that shows my projects, experience and skills.

**Live site:** [shoonlaezayyar.netlify.app](https://shoonlaezayyar.netlify.app)

![My Portfolio Desk](assets/images/preview.png)

## About me

I'm Shoon Lae Zayyar, a Computer Engineering student at Temasek Polytechnic in Singapore. I've worked on IoT, embedded systems, automation, data analytics and machine learning projects, and I enjoy building software most.

## What's on the desk

- **Hand-drawn pixel stickers.** I drew every sticker on the desk myself, pixel by pixel, in [Piskel](https://www.piskelapp.com), using one small colour palette so they all look like they belong together. Each sticker opens its own window, like a tiny computer:
  - **The CD opens my projects** as a tracklist, with a numbered list on the left and the chosen project on the right, showing photos, what it does and showing photos, what it does and, for team projects, my part in it. Filter buttons show only one kind of project at a time, such as IoT, embedded, AI or data.
  - **The stack of windows opens my experience**, with a tab for each role covering what the work was, what I did and the tech I used.
  - **The MP3 player opens my skills** as a playlist, grouped into languages, frameworks, databases, hardware, protocols and tools.
  - **The phone opens my contact details.**
- **Windows that behave like a real desktop.** They can be dragged by their title bar on a laptop, minimised, closed and brought to the front, and each open window gets a button in the taskbar.
- **A live Singapore weather widget.** It shows the current temperature and forecast for a chosen area of Singapore, using the free public weather data from data.gov.sg, and remembers the selected area for the next visit.
- **A Notepad welcome note** with a short introduction about me.

## Built with

Plain HTML, CSS and JavaScript, with no frameworks and no build step. 

- **Layout:** CSS grid and flexbox, with a separate layout for phones
- **Windows:** each window's content is a JavaScript template literal built from the data in `content.js`
- **Weather:** `fetch` with `async` / `await` to call the data.gov.sg API, and `localStorage` to remember the chosen area
- **Icons:** small pixel-style SVG icons (the window buttons, arrows, ticks and weather symbols), stored as code in `icons.js` and drawn onto the page by JavaScript
- **Stickers:** drawn in Piskel and shown with `image-rendering: pixelated`, so the pixels stay sharp instead of going blurry when they're scaled up

## Project structure

```
portfolio/
├── index.html     the page: desk, stickers, Notepad and taskbar
├── desk.css       styles for the desk, stickers and weather widget
├── desk.js        the weather widget, clock and sticker clicks
├── windows.css    styles for every pop-up window
├── windows.js     what each window shows, and how windows open, close and move
├── content.js     all my text: about me, projects, experience, skills, contact
├── icons.js       the small SVG icons used in the windows and weather widget
└── assets/
    └── images/    pixel stickers, project photos and screenshots
```

To change what the site says, I only need to edit `content.js`. The windows read their text and photos from there, so adding a project is just one more `{ … }` in the `PROJECTS` list.

## Deployment

The site is hosted on Netlify and connected to this repository, so every push to `main` updates the live site automatically.

## Still to come

- Achievements and certifications
- Extra-curricular activities
- A downloadable resume in the taskbar

## Credits

- Pixel stickers drawn by me in [Piskel](https://www.piskelapp.com), a free online pixel art editor
- Icons from [Pixelarticons](https://pixelarticons.com) by Gerrit Halfmann, used under the [MIT License](https://github.com/halfmage/pixelarticons/blob/master/LICENSE)
- Rain icon (cloud-rain) from the [HackerNoon Pixel Icon Library](https://pixeliconlibrary.com), used unchanged under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- Weather data from [data.gov.sg](https://data.gov.sg) (two-hour forecast and air temperature APIs)
- Fonts from [Google Fonts](https://fonts.google.com)

## Contact

- LinkedIn: [Shoon Lae Zayyar](https://www.linkedin.com/in/shoon-lae-zayyar-2775ab346/)
- Email: [zayarshoonlae@gmail.com](mailto:zayarshoonlae@gmail.com)