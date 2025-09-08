# PaisaTrack - Personal Finance & Budgeting Application

PaisaTrack is a modern, feature-rich web application designed to help users manage their personal finances with ease. It provides a clean, intuitive interface for tracking income and expenses, setting and monitoring budgets, and gaining valuable insights into spending habits through detailed reports and visualizations.

## Key Features

- **Secure Authentication**: Robust user authentication system supporting Email/Password, Google, and GitHub logins. Includes password reset and secure session management.
- **Interactive Dashboard**: A central hub providing an at-a-glance overview of your financial health, including current balance, monthly income/expenses, and total transactions for a selected period.
- **Advanced Transaction Management**:
    - Add, edit, and delete income and expense transactions.
    - Comprehensive filtering system to view transactions by type (income/expense), category, and custom date ranges.
    - A paginated list of all historical transactions.
- **Dynamic Budgeting**:
    - Create and manage monthly budgets for various expense categories.
    - Real-time progress bars and visual cues (healthy, nearing limit, over budget) to track spending against limits.
    - A dedicated dialog to add, edit, or remove budget categories and their associated limits.
- **Insightful Financial Reports**:
    - Visualize monthly income vs. expenses with a detailed line chart.
    - Analyze yearly financial summaries with a comparative bar chart.
    - Track spending trends for specific categories over time.
    - Generate a clean, printer-friendly version of the reports page.
- **User Profile & Settings**:
    - Update personal information like display name.
    - Securely change your account email and password with re-authentication.
    - Toggle between light and dark themes, with the preference saved automatically.
- **Responsive Design**: A fully responsive user interface that works seamlessly on desktop, tablet, and mobile devices.

## Technology Stack

This project is built with a modern, production-ready tech stack:

- **Framework**: **Next.js 15** (using the App Router, Server Components, and Server Actions for a performant and scalable architecture).
- **Language**: **TypeScript** (for type safety and improved developer experience).
- **UI Components**: **ShadCN UI** (a collection of beautifully designed, accessible, and composable components).
- **Styling**: **Tailwind CSS** (a utility-first CSS framework for rapid UI development) with CSS variables for easy theming.
- **Authentication & Database**: **Firebase** (using Firebase Authentication for user management and Firestore as the NoSQL database for storing transaction and user data).
- **State Management**: **React Hooks** (`useState`, `useEffect`, `useContext`, `useMemo`) for managing component and application-level state.
- **Forms**: **React Hook Form** for efficient and scalable form state management, paired with **Zod** for robust schema validation.
- **Data Visualization**: **Recharts** for creating interactive and responsive charts and graphs.
- **Icons**: **Lucide React** for a clean and consistent set of icons.
- **AI Integration**: **Genkit** is set up and configured, ready for building Generative AI features.

## Project Structure

The codebase is organized logically to promote maintainability and scalability:

- `src/app/`: Contains all the routes, pages, and layouts, following the Next.js App Router convention.
    - `(auth)/`: Routes for authentication pages (Login, Signup, etc.).
    - `dashboard/`: Routes for the main application dashboard and its sub-sections.
- `src/components/`: Shared React components used throughout the application.
    - `ui/`: Core ShadCN UI components.
    - `charts/`: Reusable chart components built with Recharts.
    - `dashboard/`, `transactions/`, etc.: Feature-specific components.
- `src/contexts/`: React Context providers, such as the `AuthContext` for managing user sessions.
- `src/lib/`: Core logic, type definitions, and utility functions.
    - `firebase/`: Firebase configuration and initialization.
    - `types/`: TypeScript type definitions for data models (e.g., `Transaction`).
- `src/ai/`: Configuration and flows for Genkit, for any AI-powered features.

## Getting Started & Running Locally

To run this project on your local machine, follow these steps:

1.  **Clone the Repository**:
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Firebase**:
    - Create a new project on the [Firebase Console](https://console.firebase.google.com/).
    - Go to Project Settings and add a new Web App.
    - Copy the `firebaseConfig` object.
    - Create a `.env.local` file in the root of the project and paste your Firebase credentials into it:
      ```
      NEXT_PUBLIC_FIREBASE_API_KEY=...
      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
      NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
      NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
      NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
      NEXT_PUBLIC_FIREBASE_APP_ID=...
      ```
    - In the Firebase Console, go to "Authentication" -> "Sign-in method" and enable Email/Password, Google, and GitHub providers.
    - Go to "Firestore Database" and create a new database in Test Mode to get started quickly.

4.  **Run the Development Server**:
    ```bash
    npm run dev
    ```

The application should now be running on [http://localhost:3000](http://localhost:3000).
# PaisaController
