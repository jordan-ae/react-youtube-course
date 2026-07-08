# Intro to React 🚀

This is a **React + Vite** app. Follow these steps to get it running on your own computer.

---

## 1. Install the tools you need (one time only)

You need **Node.js** installed. It comes with a helper called **npm** that we use to install and run everything.

- Download it here: **https://nodejs.org** (choose the "LTS" version).
- After installing, check it worked. Open a terminal and type:

```bash
node --version
npm --version
```

If you see version numbers (for example `v22.0.0`), you're good to go. ✅

---

## 2. Open the project folder in a terminal

You need to be *inside* the project folder before running any commands.

- In **VS Code**: open the `intro-react` folder, then open a terminal with **Terminal → New Terminal**. It automatically starts in the right place.
- Or in a normal terminal, type `cd ` (with a space) and drag the `intro-react` folder onto the window, then press **Enter**.

To double-check you're in the right spot, run:

```bash
ls
```

You should see files like `package.json`, `index.html`, and a `src` folder.

---

## 3. Install the project's packages (one time per project)

This downloads all the code libraries the app depends on (like React itself).

```bash
npm install
```

This creates a `node_modules` folder. It can take a minute — that's normal. You only need to do this **once** (or again if a teacher tells you the packages changed).

---

## 4. Start the app 🎉

```bash
npm run dev
```

You'll see a message with a link, something like:

```
  ➜  Local:   http://localhost:5173/
```

**Hold Ctrl (or Cmd on Mac) and click that link**, or copy it into your web browser. The app will open!

### Live editing (the fun part)
While `npm run dev` is running, open any file in the `src` folder and change some text. When you save, the browser updates **instantly** — no need to refresh. This is called *hot reloading*.

---

## 5. Stopping the app

Go back to the terminal and press **Ctrl + C**. This shuts down the server.

To start it again later, just run `npm run dev` again.

---

## Handy commands

| Command | What it does |
| --- | --- |
| `npm install` | Download the project's packages (run once) |
| `npm run dev` | Start the app for development (use this most) |
| `npm run build` | Create a final, optimized version in a `dist` folder |
| `npm run preview` | Preview that built version locally |
| `npm run lint` | Check the code for common mistakes |

---

## Where to write your code

- **`src/`** — this is where all your work happens.
  - `main.jsx` — the entry point that starts the app.
  - `App.jsx` — the main component; a good place to start editing.
  - Other `.jsx` files are individual pieces (components) of the page.
  - `.css` files control how things look.
- **`public/`** — images and files served as-is.
- **`index.html`** — the single HTML page the app loads into. You usually don't need to touch this.

---

## Troubleshooting 🛠️

**`npm: command not found`**
Node.js isn't installed (or the terminal needs restarting). Go back to Step 1, then close and reopen your terminal.

**`command not found: node` after installing**
Fully quit and reopen your terminal so it picks up the new install.

**"Port 5173 is already in use"**
The app is probably already running in another terminal tab. Either use that one, or press **Ctrl + C** to stop it and try again. Vite may also just offer you a different port — that's fine, use the link it shows.

**A wall of red errors after `npm install`**
Try deleting the `node_modules` folder and the `package-lock.json` file, then run `npm install` again.

**The page is blank**
Check the terminal for red error messages, and open your browser's developer console (**F12**) to see what went wrong. Most errors point to the exact file and line.

---

Happy coding! If you get stuck, read the error message carefully — it almost always tells you which file and line to look at. 💜
# react-youtube-course
