# Reading Tracker

A personal reading management app that helps users organize their reading history, track their progress, and discover books based on their reading preferences.

Live Demo: https://leafnote-eta.vercel.app/

## Overview

This project is a portfolio project built with React and TypeScript. It focuses on creating a user-friendly reading experience where users can manage their book collections, record their thoughts, and explore personalized book recommendations.

## Planned Features

- **Book Search** — Search for books using an external book API.
- **Reading Tracker** — Manage books by reading status, such as Want to Read, Currently Reading, and Finished.
- **Reading Journal** — Record reading start and finish dates, ratings, and short reviews.
- **Reading Statistics** — Track yearly reading activity and view reading insights.
- **Book Recommendations** — Discover books based on reading history and preferences.

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- CSS

## Design Reference

Initial UI design created with Lovable.

<img width="1512" height="740" alt="Screenshot 2026-12-24 at 9 57 36 PM" src="https://github.com/user-attachments/assets/b5b2b956-4ad4-46cc-aaba-0db88f987235" />

## Project Status

Currently in development.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
