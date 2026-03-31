# 🍅 PomoFlow — Pomodoro App with Task Tracking

A clean, minimal Pomodoro timer with task management and progress tracking, built with React + Tailwind and powered by Back4App (Parse Server).

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
npm install
```

### 2. Configure Back4App

Open `src/parseConfig.js` and replace the placeholder values:

```js
const PARSE_APP_ID = 'YOUR_BACK4APP_APP_ID';
const PARSE_JS_KEY = 'YOUR_BACK4APP_JS_KEY';
```

To get these values:
1. Go to [back4app.com](https://www.back4app.com) and create a free account
2. Create a new app (e.g. "PomoFlow")
3. Go to **App Settings → Security & Keys**
4. Copy your **Application ID** and **JavaScript Key**

### 3. Set Up the Database (Back4App)

In your Back4App dashboard, go to the **Database** section and create the following classes:

#### `Task`
| Column | Type |
|---|---|
| user | Pointer<_User> |
| title | String |
| description | String |
| status | String (`pending` / `in-progress` / `completed`) |
| pomodoroCount | Number |

#### `PomodoroSession`
| Column | Type |
|---|---|
| user | Pointer<_User> |
| task | Pointer<Task> (optional) |
| startTime | Date |
| endTime | Date |
| duration | Number (minutes) |
| status | String |

#### `Stats`
| Column | Type |
|---|---|
| user | Pointer<_User> |
| totalPomodoros | Number |
| completedTasks | Number |

> **Note:** The `_User` class is built-in to Parse Server — no setup needed.

### 4. Set Class-Level Permissions (CLP)

For each class (`Task`, `PomodoroSession`, `Stats`), go to **Security → Class Level Permissions** and set:
- **Read**: Authenticated users only
- **Write**: Authenticated users only

### 5. Run the App
```bash
npm start
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation bar with theme toggle
│   ├── ThemeToggle.jsx     # Light/dark mode switch button
│   ├── TimerRing.jsx       # SVG circular progress timer
│   ├── TaskCard.jsx        # Individual task card with actions
│   ├── TaskModal.jsx       # Create/edit task modal
│   └── StatsCard.jsx       # Stat metric card
├── pages/
│   ├── TimerPage.jsx       # Main Pomodoro timer page
│   ├── TasksPage.jsx       # Task management page
│   ├── StatsPage.jsx       # Progress & analytics page
│   └── LoginPage.jsx       # Sign in / Sign up page
├── context/
│   ├── AuthContext.js      # Authentication state (Parse User)
│   └── ThemeContext.js     # Dark/light theme state
├── hooks/
│   └── useTimer.js         # Timer logic hook
├── utils/
│   └── parseHelpers.js     # Back4App helper functions
├── parseConfig.js          # Parse SDK initialization
├── App.jsx                 # Root component with routing
└── index.css               # Global styles + Tailwind
```

---

## 🎨 Color Palette

| Name | Hex |
|---|---|
| Deep | `#091413` |
| Forest | `#285A48` |
| Sage | `#408A71` |
| Mint | `#B0E4CC` |

---

## ✨ Features

- **Customizable Timer** — Set your own duration, switch between Focus / Short Break / Long Break
- **Task Management** — Create, edit, delete tasks and link them to active Pomodoro sessions
- **Progress Tracking** — Session dots, 7-day bar chart, stats overview
- **User Authentication** — Sign up / login via Back4App
- **Dark / Light Theme** — Toggle with persistent preference
- **Responsive Design** — Works on mobile and desktop

---

## 🛠 Tech Stack

- **Frontend:** React 18, React Router v6, Tailwind CSS
- **Backend:** Back4App (Parse Server)
- **Database:** Back4App (MongoDB via Parse)
- **Fonts:** Playfair Display, DM Sans, JetBrains Mono
