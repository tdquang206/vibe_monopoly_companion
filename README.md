# Monopoly Companion 🎲

A modern, high-performance web application designed to manage your Monopoly game transactions, balances, and history with ease. Built with a focus on speed, aesthetics, and mobile-first usability.

## 🛠 Tech Stack

The project leverages cutting-edge web technologies to ensure a smooth and responsive experience:

- **Framework**: [Svelte 5](https://svelte.dev/) - Utilizing the latest **Runes API** (`$state`, `$derived`, `$effect`) for efficient reactivity.
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Ensuring type safety and robust code architecture.
- **Build Tool**: [Vite](https://vitejs.dev/) - For lightning-fast development and optimized production builds.
- **UI Components**: [Svelte Material UI (SMUI)](https://sveltematerialui.com/) - Providing a polished, Material Design-compliant interface.
- **Styling**: 
  - [Sass/SCSS](https://sass-lang.com/) for advanced style management.
  - Modern CSS features including **Glassmorphism**, Flexbox/Grid, and responsive design tokens.
- **State Management**: Custom Svelte Stores combined with local storage for seamless **Game Persistence**.

## ✨ Key Functions & Features

### 1. Robust Game Setup
- **Player Management**: Support for 2 to 8 players with customizable names and unique color identities.
- **Custom Economy**: Set your own initial starting balance and Salary per GO to match your house rules.
- **Game Recovery**: Automatically saves game state, allowing you to resume exactly where you left off after a refresh or accidental tab closure.

### 2. Live Game Dashboard
- **Real-time Monitoring**: At-a-glance view of all player balances via interactive player cards.
- **Efficient Transactions**: A unified "Event Form" to quickly process payments between players, to the bank, or from the bank.
- **Transaction History**: A detailed, scrollable log of every financial movement in the game, providing transparency and auditability.

### 3. Premium UI/UX
- **Mobile-First Approach**: Optimized specifically for phone screens with touch-friendly elements and mobile-optimized navigation (like bottom-sheet logs).
- **Modern Aesthetics**: A stunning dark-mode interface featuring vibrant color palettes, smooth transitions, and a clean, premium layout.
- **Responsive Layout**: Adapts seamlessly from a multi-column desktop dashboard to a focused mobile experience.

---

## 🚀 Getting Started

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run in development mode**:
   ```bash
   npm run dev
   ```
4. **Build for production**:
   ```bash
   npm run build
   ```
