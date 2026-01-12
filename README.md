# Interview AI Platform

**Interview AI** is a full-stack web application that helps users practice **technical**, **conceptual**, and **behavioral** interviews using AI-generated questions and instant feedback.  
It tracks performance, adapts difficulty levels, and provides a professional interview simulation experience.

---

## Features

- **Authentication**

- Secure login & signup using **Supabase Auth**
- Automatic user profile creation
- Session persistence

- **AI-Powered Interviews**

- Technical (Coding + Concepts)
- Behavioral (STAR-based questions)
- Mixed interview mode
- Adaptive difficulty (`easy → medium → hard`)

- **Code Editor**

- Multi-language support (JavaScript, Python, Java, C++)
- Syntax-friendly editor UI
- Clean, distraction-free experience

- **Instant Evaluation**

- Correctness
- Clarity
- Efficiency
- Readability
- Conciseness
- Overall AI score with feedback

- **Dashboard & Progress Tracking**
- Average score
- Total interviews
- Points & levels (Beginner → Intermediate → Expert)
- Earnable badges

---

## Tech Stack

### **Frontend**

- React (JSX)
- Vite
- Custom CSS (Professional UI)
- Lucide Icons

### **Backend**

- Supabase
  - Authentication
  - PostgreSQL Database
  - Row Level Security (RLS)

---

## Project Structure

```bash
src/
├── components/
│   ├── AuthForm.jsx
│   ├── Dashboard.jsx
│   ├── InterviewSession.jsx
│   ├── CodeEditor.jsx
│   ├── TextAnswer.jsx
│   └── ScoreCard.jsx
│
├── contexts/
│   └── AuthContext.jsx
│
├── lib/
│   └── supabase.js
│
├── services/
│   └── aiService.js
│
├── styles/
│   └── ui.css
│
├── App.jsx
├── main.jsx
└── index.css
```

## Screenshots

### Authentication (Login / Signup)

![Authentication Screen](src/assets/loginSignup.png)

---

### Dashboard

Track your progress, scores, levels, and badges.

![Dashboard](src/assets/home.png)

---

### Interview Session

AI-generated questions with adaptive difficulty.

![Interview Session](src/assets/TechnicalInterview.png)

---

### Code Editor

Multi-language coding environment with clean UI.

![Code Editor](src/assets/TechnicalInterview.png)

---

### 📈 Behavioral Round

Behavoiral Round of interview.

![Scorecard](src/assets/behavioralInterview.png)

## Setup Instructions

### 1️. Clone the Repository

```bash
git clone https://github.com/your-username/interview-ai.git
cd interview-ai
```

### 2. Install Dependencies

```bash
npm install
```

### 3️. Setup Supabase

- Go to Supabase.com and create a new project.

- In your project dashboard, navigate to Settings > API.

- Copy your Project URL and Anon Public Key.

### 4. Environment Variables

- Create a .env file in the root directory:
  ```hash
    VITE_SUPABASE_URL=https://your-project-id.supabase.co
    VITE_SUPABASE_ANON_KEY=your-anon-public-key
  ```
- **Important**: Restart your development server after adding or updating the .env file.

### 5️. Database Setup (IMPORTANT)

- Run the provided SQL schema in: Supabase Dashboard → SQL Editor → New Query.

- **This will automatically**:

  - Create tables: profiles, interviews, questions, responses, badges.

  - Enable Row Level Security (RLS) to keep user data private.

  - Set up a Database Trigger that creates a new entry in the profiles table every time a new user signs up via Auth.

### 6️. Run the Project

```bash
npm run dev
Open your browser to: http://localhost:5173
```
