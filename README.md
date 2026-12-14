# Canteen Cashier Console Application (v1.1)

A terminal-based Canteen Cashier management and point-of-sale system built with **TypeScript** (`node:readline/promises`) for the **Fundamentals of Programming (Pemrograman Dasar)** Final Project — **Class T1A, Group 04**, Information Technology Study Program, Faculty of Vocational Studies, Universitas Brawijaya.

- **Public Repository:** [https://github.com/FadhelNaiemSuper/UAS-Pemdas](https://github.com/FadhelNaiemSuper/UAS-Pemdas)

## Team Members & Contributions (Synced with Chapter 3.2)

| Name & NIM | GitHub Account | Features / Code Sections Worked On | Main Pull Request Link |
| :--- | :--- | :--- | :--- |
| **Fadhel Naiem Azziqri**<br>NIM: `263140700111011` | [@FadhelNaiemSuper](https://github.com/FadhelNaiemSuper) | Repository setup, `MenuItem` & `TransactionItem` data structures, Main Menu loop, and full CRUD + Search + Cashier Transaction implementation (`createMenuItem`, `readAllMenuItems`, `updateMenuItemById`, `deleteMenuItemById`, `searchMenuItems`, `processTransaction`) in `src/index.ts`; documented Chapters I–III and Screenshots 1–8. | [PR #1](https://github.com/FadhelNaiemSuper/UAS-Pemdas/pull/1)<br>[PR #4](https://github.com/FadhelNaiemSuper/UAS-Pemdas/pull/4)<br>[PR #5](https://github.com/FadhelNaiemSuper/UAS-Pemdas/pull/5) |
| **Valen Abiyyu Robiansyah**<br>NIM: `263140700111033` | [@Ilukato](https://github.com/Ilukato) | Cascading binary (`Yes/No`) Main Menu Flowchart & execution flow description (Chapter II), Read & Update feature verification, input validation testing, Pull Request reviews, and `README.md` updates. | [PR #2](https://github.com/FadhelNaiemSuper/UAS-Pemdas/pull/2) |
| **Firdaus Ivan Maulana**<br>NIM: `263140700111005` | [@ivanyourbea](https://github.com/ivanyourbea) | Typed function verification, Delete (`Y/N` confirmation), Search (keyword + category filter), & Transaction receipt/stock deduction testing, Pull Request reviews, and `README.md` updates. | [PR #3](https://github.com/FadhelNaiemSuper/UAS-Pemdas/pull/3) |

## Key Features
1. **Add New Menu Item — Create (`1`):** Adds new canteen menu records with sequential auto-ID generation (`M001`, `M002`, ...) and defensive validation (non-empty name, valid category, numeric price `> 0`, non-negative integer stock).
2. **View All Menu Items — Read (`2`):** Renders all registered menu items in a formatted terminal table (`console.table()`) and supports single-item detail inspection by ID using `.find()`.
3. **Update Menu Item — Update (`3`):** Modifies existing items by ID while displaying current values, allowing blank inputs to keep unchanged fields, and validating updated inputs.
4. **Delete Menu Item — Delete (`4`):** Removes menu items by ID via `.findIndex()` and `.splice()` protected by a `y/n` confirmation prompt.
5. **Search Menu Items — Search (`5`):** Performs case-insensitive keyword matching (ID or Name) with an optional Category filter (`Food`, `Beverage`, `Snack`), displaying total matched records and combined stock.
6. **Process Transaction — Cashier (`6`):** Supports multi-item customer orders (`TransactionItem[]`), real-time stock validation, total bill calculation, cash payment verification, automatic stock deduction (`-=`), and formatted receipt generation.
0. **Exit Application (`0`):** Cleanly exits the `while (isRunning)` loop and closes the `readline` interface.

## Project Structure

```text
UAS-Pemdas/
├── docs/
│   └── UAS_T1A_Kelompok-04.docx   # Final Project Report (Chapters I–III)
├── src/
│   └── index.ts                   # Main TypeScript source code (v1.1)
├── package.json
├── tsconfig.json
└── README.md
```

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the application:
   ```bash
   npx tsx src/index.ts
   ```