# Countdown Timer

A simple browser-based countdown timer application built with React, TypeScript, and modern UI tools.

[Live Demo →](https://logwithjo.github.io/Countdown-Timer)

![App screenshot](./preview.png)

![React](https://img.shields.io/badge/React-19.2-blue)
![HTML](https://img.shields.io/badge/HTML-5-orange)
![CSS](https://img.shields.io/badge/CSS-3-blue)
![Tailwind](https://img.shields.io/badge/TailwindCSS-4-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-7-yellow)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## About

This is my first mini project in my React learning roadmap.

The main goal of this project was to understand how React works and learn how to use hooks.

I'm really surprised by the result because I didn't expect to build something like this within my first three days of learning React. I spent most of my time focusing only on learning React and building this project.

I also experimented with some libraries such as React Icons and Shadcn UI.

---

## Features

* Start a countdown with a custom name
* Pause and continue the timer
* Stop the timer
* Sound notification when the timer finishes

---

## Built With

* **HTML5** — page structure
* **CSS3** — styling
* **TailwindCSS** — UI design
* **TypeScript** — type safety and application logic
* **React** — component-based UI development
* **JavaScript** — core language functionality

---

## Getting Started

Just open the live version:

[Launch App →](https://logwithjo.github.io/Countdown-Timer)

---

## Project Structure

```text
CountDown/
├── .gitignore
├── .prettierignore
├── .prettierrc
├── components.json
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── preview.svg
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── public/
│   ├── react.svg
│   └── vite.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── theme-provider.tsx
│   │   ├── Context/
│   │   │   └── AppContext.tsx
│   │   ├── Header/
│   │   │   └── Header.tsx
│   │   ├── setTime/
│   │   │   ├── ActionButtons.tsx
│   │   │   ├── EventNameInput.tsx
│   │   │   ├── NumButtons.tsx
│   │   │   └── SetTime.tsx
│   │   ├── Timer/
│   │   │   ├── ActionButtons.tsx
│   │   │   ├── Timer.tsx
│   │   │   └── TimerPage.tsx
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── dialog.tsx
│   │       ├── input.tsx
│   │       └── sonner.tsx
│   └── lib/
│       ├── soundNotification.ts
│       └── utils.ts
└── README.md
```

---

## What I Learned

* Using `useEffect`, `useState`, `useRef`, Context API, and state management
* Creating cleaner UI for a better user experience
* Using external libraries
* Writing cleaner and more maintainable code for future improvements

> Tomorrow will be better.
