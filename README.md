# Wooli - Safety Checklist

A specialized web application for managing and validating safety checklists for events. Wooli helps organizers ensure compliance with essential safety protocols through an intuitive wizard interface.

## 🚀 Features

- **Progressive Wizard Interface:** Break down complex compliance tasks into manageable steps.
- **Dynamic Safety Items:** Validate critical safety measures (e.g., Emergency Exits, Fire Extinguishers, First Aid).
- **Responsive Design:** Optimized for both desktop and mobile devices.
- **Local Persistence:** Automatically saves checklists locally so data isn't lost.
- **Checklist Management:** Create, review, save, and delete multiple event checklists.
- **Custom Theming:** Built with Material UI and Tailwind CSS, featuring a clean, professional aesthetic using the Nunito font family.

## 🛠 Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **UI Libraries:** 
  - [Material UI (MUI)](https://mui.com/) - For core components (Stepper, Inputs, Cards).
  - [Tailwind CSS](https://tailwindcss.com/) - For layout and custom styling.
  - [Lucide React](https://lucide.dev/) - For iconography.
- **Font:** Nunito (via `next/font`)

## 📦 Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/clendson-goncalves/safety-checklist.git
    cd safety-checklist
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open locally:**
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```
├── app/
│   ├── components/      # Reusable UI components (Header, Steps)
│   ├── layout.tsx       # Root layout configuration
│   ├── page.tsx         # Main application logic
│   ├── theme.ts         # Material UI theme configuration
│   └── types.ts         # TypeScript interfaces and constants
└── public/              # Static assets
```