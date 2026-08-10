# StudyAI – AI Study Assistant

**StudyAI** is a premium, interactive AI study assistant platform designed to help students learn smarter, clarify concepts, and prepare for exams. By providing an interactive study studio interface, StudyAI demonstrates a modern digital solution to common student academic challenges.

This project was built as an educational demonstration and interactive prototype for academic portfolio and internship evaluation, showcasing premium design standards, modern front-end technologies, and simulated user-friendly AI workflows.

---

## Project Overview

StudyAI functions as a digital study companion for college and university students. The application's goal is to provide a single, organized hub where students can seek explanations for difficult academic questions, upload lecture slides for quick summaries, test their knowledge with topic-based practice quizzes, and structure their study goals with personalized plans.

---

## Problem Statement

College and university students face several common challenges throughout their academic journeys:

1. **Difficulty Understanding Complex Concepts**: Lectures and textbooks can be abstract. Students often need simple, step-by-step explanations of complex algorithms, mathematical formulas, or network protocols outside of class hours.
2. **Lack of Personalized Learning Support**: Every student learns at a different pace. Large classrooms make it difficult for instructors to provide tailored assistance addressing individual knowledge gaps.
3. **Difficulty Organizing Study Materials**: Students are often overwhelmed by lengthy PDF lecture slides, textbooks, and notes, making it hard to extract high-yield concepts efficiently.
4. **Exam Preparation and Revision**: Traditional exam preparation relies on passive reading. Students lack active recall opportunities, such as immediate, topic-targeted practice quizzes with detailed explanations.

---

## Solution

StudyAI addresses these challenges through a centralized, high-fidelity **Study Studio Playground** containing simulated AI modules:

- **Instant Conceptual Explanations**: Translates academic questions (e.g., in Python, AI, or Networking) into structured, beginner-friendly explanations.
- **Document Summarization (PDF Q&A)**: Simulates document parsing to instantly pull out key summaries, core chapters, and suggested practice questions from uploaded files.
- **Active Recall Quizzing**: Generates instant multiple-choice practice quizzes with immediate feedback and correction details to test comprehension before midterms or finals.
- **Tailored Study Planning**: Recommends personalized study routines based on the student's specific academic goals.

---

## Key Features

The following interactive modules are implemented and simulated in the client-side app:

| Feature | Description |
| :--- | :--- |
| **Interactive Doubt Solver** | Accepts input queries and provides detailed, step-by-step explanations (e.g. TCP vs. UDP, Gradient Descent, QuickSort vs. MergeSort) based on mock knowledge libraries. |
| **Simulated PDF Q&A Parser** | Simulates file upload processing, automatically returning an executive summary, list of key extracted chapters, and custom revision questions. |
| **AI Quiz Generator** | Renders immediate multiple-choice question sets on topics like Python, AI, and DBMS. Calculates score instantly and shows correct answers with detailed explanations. |
| **Smart Notes Generator** | Produces concise study sheets with bullet-pointed core concepts, common exam formulas, and memory tips for any input topic. |
| **Personalized Study Goals** | Accepts target learning goals and generates adaptive, step-by-step recommendation timelines. |
| **Progress Tracker Dashboard** | Displays dummy metrics (active sessions, satisfaction score, answered doubts) to showcase a full study analytics dashboard. |

---

## Website Sections

The StudyAI landing page features a responsive single-page layout containing these modules:

1. **Home (Hero)**: A premium visual landing section introducing the platform with direct call-to-actions to try the interactive study studio.
2. **About StudyAI**: An introduction to the vision of smart, self-paced learning.
3. **Features Grid**: Spotlights the key capabilities of the AI helper (Doubt solver, PDF Q&A, Quiz creator, Smart notes, Tracker, Adaptive learning) and links directly to launch their respective interactive demo tabs.
4. **How It Works**: A step-by-step roadmap demonstrating the user workflow (Ask -> Learn -> Practice -> Improve).
5. **Subjects Directory**: A catalog of supported subjects (Python, Data Science, AI, ML, Mathematics, Computer Networks, DBMS, Cloud Computing) containing sample questions and answers.
6. **Student Benefits**: A benefits list highlighting the advantages of using StudyAI (study 24/7, learn at your own pace, quick revision, active recall).
7. **Demo Statistics**: A summary panel showing high-level evaluation metrics from prototype trials.
8. **Testimonials**: Student feedback and satisfaction reviews.
9. **Contact Form**: A clean mock intake form for student support and inquiries.
10. **Footer**: Quick links, social icons, and credit marks.

---

## Technology Stack

The project is built entirely on a modern front-end stack ensuring rapid performance and high visual fidelity:

* **Core Library**: [React 19](https://react.dev/) (utilizing Hooks like `useState` and `useEffect` for interactive states)
* **Language**: [TypeScript](https://www.typescriptlang.org/) (for type-safe components and interface contracts)
* **Build System**: [Vite 6](https://vite.dev/) (for fast builds and hot module replacement)
* **Styling**: [TailwindCSS 4](https://tailwindcss.com/) (using the `@tailwindcss/vite` plugin for compiling high-performance utility classes)
* **Icons**: [Lucide React](https://lucide.dev/) (for clean, developer-friendly SVG icons)
* **Animations**: [Motion](https://motion.dev/) (for smooth transition effects and interactive drawer/modal transitions)

> [!NOTE]
> This application is a high-fidelity front-end prototype. All "AI" workflows (Doubt responses, PDF summaries, quiz scoring, notes compilation, and study recommendations) are fully simulated in local React state with visual loading timeouts. No active backend, database, authentication, or live Gemini API keys are required to run the demo.

---

## Project Structure

```text
studyai/
├── assets/
│   ├── favicon.png             # Site favicon
│   └── logo.png                # Brand logo asset
├── src/
│   ├── components/
│   │   ├── About.tsx           # About StudyAI component
│   │   ├── CallToAction.tsx    # Call to Action card
│   │   ├── Contact.tsx         # Contact and support form
│   │   ├── DemoPlaygroundModal.tsx # Study Studio Interactive Modal
│   │   ├── DemoStatistics.tsx  # Analytics dashboard stats
│   │   ├── Features.tsx        # Features listing
│   │   ├── Footer.tsx          # Application footer
│   │   ├── Hero.tsx            # Main hero layout
│   │   ├── HowItWorks.tsx      # Step-by-step tutorial section
│   │   ├── Navbar.tsx          # Navigation bar with brand logo
│   │   ├── StudentBenefits.tsx # User value-add benefits grid
│   │   ├── Subjects.tsx        # Subjects directory and Q&A showcase
│   │   └── Testimonials.tsx    # Customer reviews slider
│   ├── data/
│   │   └── content.ts          # Structured mock content library
│   ├── App.tsx                 # Main application structure
│   ├── main.tsx                # Client entry point
│   ├── index.css               # Root stylesheet and Tailwind imports
│   ├── types.ts                # TypeScript type declarations
│   └── vite-env.d.ts           # Vite client asset configurations
├── index.html                  # Root HTML shell
├── package.json                # Project configurations and dependencies
├── tsconfig.json               # TypeScript compiler options
├── vite.config.ts              # Vite configurations and alias rules
└── README.md                   # Project documentation
```

---

## Running Locally

Follow these steps to run the application on your computer:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Setup Instructions

1. **Clone and Navigate**:
   Ensure you are in the project folder.

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Open [http://localhost:3000](http://localhost:3000) in your web browser.
