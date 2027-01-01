# 🇬🇧 React English Platform — MyEnglish Journey

A clean, gamified **English learning app** built with React, TypeScript and Tailwind CSS. 📚 A learner follows step-by-step lessons (reading, video, grammar, vocabulary, practice tasks), reviews words in a personal vocabulary book, earns XP and coins 🪙, and watches progress on a dashboard with progress rings and an IELTS countdown ⏳.

It is a **front-end demo**: all data (lessons, words, rewards, the learner's stats) is mock data kept in React state, so it runs with no backend, no account and no API keys. ⚡

<p align="left">
  <img src="https://img.shields.io/badge/React-18-61DAFB.svg?style=for-the-badge&logo=react&logoColor=black" alt="React 18">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6.svg?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-5-646CFF.svg?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/React_Router-6-CA4245.svg?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 6">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🧭 Pages](#-pages)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🏠 **Home screen** with XP, streak, level and lessons cards, a level progress ring and a big "Start Today's Lesson" button.
- 📖 **Five-part lessons:** a reading text, a video block, grammar rules with examples, a vocabulary list and practice tasks, with a progress bar and Previous / Next navigation.
- ✅ **Practice tasks** (fill in the blank, translate, match); a wrong option or translation shows "Not quite. Try again!", a right one awards **+10 XP and +2 coins** per task, and **+50 XP and +10 coins** for finishing a lesson.
- 🔤 **Vocabulary book** with live search over words and meanings, a ⭐ "saved words" tab and an empty state.
- 📊 **Dashboard** with stat cards, level and course progress rings (180-lesson course), learning statistics and a "Time to IELTS Goal" countdown.
- 🏆 **Rewards page:** achievements, a coin-based reward store (buttons turn off when you can't afford an item) and the A1 → C2 level system.
- 🛠 **Admin panel** (UI only) with tabs for lessons and vocabulary and a "Create New Lesson" form.
- 🌗 **Light and dark theme**, remembered in `localStorage`.
- 🧭 **Top navigation bar** on desktop and a 📱 **bottom tab bar** on phones and tablets.

## 📸 Screenshots

### 🏠 Home and dashboard

| Home | Dashboard |
| :---: | :---: |
| ![Home](./screenshots/01-home.webp) | ![Dashboard](./screenshots/02-dashboard.webp) |

### 📖 A lesson, section by section

| Reading | Video |
| :---: | :---: |
| ![Lesson reading](./screenshots/03-lesson-reading.webp) | ![Lesson video](./screenshots/04-lesson-video.webp) |

| Grammar | Vocabulary |
| :---: | :---: |
| ![Lesson grammar](./screenshots/05-lesson-grammar.webp) | ![Lesson vocabulary](./screenshots/06-lesson-vocabulary.webp) |

| A wrong answer | A right answer (+10 XP) |
| :---: | :---: |
| ![Lesson tasks](./screenshots/07-lesson-tasks.webp) | ![Lesson task done](./screenshots/08-lesson-task-done.webp) |

### 🔤 Vocabulary book

| All words | Saved words |
| :---: | :---: |
| ![Vocabulary](./screenshots/09-vocabulary.webp) | ![Saved words](./screenshots/10-vocabulary-saved.webp) |

| No results |
| :---: |
| ![No results](./screenshots/11-vocabulary-no-results.webp) |

### 🏆 Rewards

![Rewards](./screenshots/12-rewards.webp)

### 🛠 Admin panel

| Lessons | New lesson form | Vocabulary |
| :---: | :---: | :---: |
| ![Admin lessons](./screenshots/13-admin-lessons.webp) | ![Admin new lesson](./screenshots/14-admin-new-lesson.webp) | ![Admin vocabulary](./screenshots/15-admin-vocabulary.webp) |

### 🌙 Dark theme

| Home | Dashboard |
| :---: | :---: |
| ![Home dark](./screenshots/16-home-dark.webp) | ![Dashboard dark](./screenshots/17-dashboard-dark.webp) |

### 📱 Mobile (390 px)

| Home | Dashboard | Vocabulary | Rewards (dark) | Lesson |
| :---: | :---: | :---: | :---: | :---: |
| ![Mobile home](./screenshots/18-mobile-home.webp) | ![Mobile dashboard](./screenshots/19-mobile-dashboard.webp) | ![Mobile vocabulary](./screenshots/20-mobile-vocabulary.webp) | ![Mobile rewards](./screenshots/21-mobile-rewards-dark.webp) | ![Mobile lesson](./screenshots/22-mobile-lesson.webp) |

## 🧭 Pages

| Route | Page |
| --- | --- |
| `/` | 🏠 Home |
| `/dashboard` | 📊 Learning dashboard |
| `/lesson/:id` | 📖 Lesson player |
| `/vocabulary` | 🔤 Vocabulary book |
| `/rewards` | 🏆 Achievements, reward store and levels |
| `/admin` | 🛠 Admin panel (demo UI) |

## 🚀 Getting Started

You need **Node.js 18+** and npm.

```bash
git clone https://github.com/Iqbolshoh/react-english-platform.git
cd react-english-platform
npm ci
npm run dev        # dev server on http://localhost:5173
```

Production build:

```bash
npm run build      # outputs to dist/
npm run preview    # serves dist/ on http://localhost:4173
```

Lint:

```bash
npm run lint
```

> ℹ️ The app uses `BrowserRouter`, so a static host must send every unknown path to `index.html` (SPA fallback). `vite preview` already does this.

## 🗂 Structure

```
react-english-platform/
├── index.html
├── src/
│   ├── App.tsx                  # routes
│   ├── main.tsx                 # entry point
│   ├── index.css                # Tailwind layers
│   ├── contexts/
│   │   ├── ThemeContext.tsx     # light / dark theme
│   │   └── UserContext.tsx      # XP, coins, level, streak (mock learner)
│   ├── components/
│   │   ├── Layout/              # Header, bottom Navigation, Layout
│   │   └── UI/                  # StatsCard, ProgressRing, CountdownTimer
│   └── pages/                   # Home, Dashboard, Lesson, Vocabulary, Gamification, Admin
├── screenshots/
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## 🛠 Tech Stack

- ⚛️ **React 18** + **TypeScript**
- ⚡ **Vite 5** for dev server and build
- 🎨 **Tailwind CSS 3** with custom color scales and class-based dark mode
- 🧭 **React Router 6**
- 🖼 **lucide-react** icons
- 🧹 **ESLint 9** with typescript-eslint

## 🤝 Contributing

Ideas that would make a good pull request:

- 💾 Keep XP, coins and saved words in `localStorage` so progress survives a reload.
- 🗃 Move lessons and words into JSON files or a small API instead of inline mock data.
- 🔊 Real audio for vocabulary words (for example the Web Speech API).
- 🛠 Make the admin forms actually save and edit content.

1. Fork the repository
2. Create a branch: `git checkout -b feature/my-idea`
3. Commit your changes: `git commit -m "feat: my idea"`
4. Push and open a pull request

## 📄 License

This project is licensed under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
