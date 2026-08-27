# EduMate AI

> **Detect the gap. Personalize the learning. Improve the outcome.**

EduMate AI is a responsive, demo-ready early-intervention learning platform built for a hackathon. It helps students identify concept-level learning gaps, receive targeted practice, measure improvement, and share actionable support signals with teachers.

It also includes the StudySync adaptive-learning layer: Learning DNA, optional MoodSense signals, an adaptive AI Tutor, Exam Rescue, Study Battle, and the floating Syncy AI companion. Instead of making students adapt to a fixed system, the learning experience adapts to the student.

The application uses local mock data and simulated AI flows, so the complete product demonstration works without a backend, API key, or external service.

## Product story

EduMate is not simply an AI chatbot attached to an education dashboard. Its primary learning loop is:

```text
Quiz
  → Analyse responses
  → Detect the learning gap
  → Explain why
  → Personalize an intervention
  → Practice
  → Re-test
  → Measure improvement
  → Inform the teacher
```

The central product signal is the **AI Learning Risk Score**. It is presented as an explainable support signal—not a permanent label or judgment of a student.

## Current progress

### Foundation — complete

- [x] Next.js App Router and TypeScript setup
- [x] Tailwind CSS design system
- [x] Premium pink, white, and lavender visual language
- [x] Plus Jakarta Sans and Inter typography
- [x] Responsive desktop sidebar
- [x] Mobile bottom navigation and secondary menu
- [x] Student and Teacher role switching
- [x] Framer Motion page and interaction animations
- [x] Recharts data visualizations
- [x] Centralized typed mock data
- [x] Production build configuration

### Student experience — complete

- [x] Student dashboard and learning snapshot
- [x] Learning Risk Score hero card
- [x] Explainable “Why am I seeing this?” dialog
- [x] Quiz, accuracy, attendance, and practice metrics
- [x] Topic mastery visualization
- [x] Weak-topic learning flow for Protein Synthesis
- [x] English and Tamil explanation switch
- [x] Targeted Smart Quiz with immediate feedback
- [x] AI Mistake Detective
- [x] Conceptual-gap diagnosis
- [x] Personalized intervention recommendation
- [x] Re-test and improvement journey
- [x] Animated 54% → 74% result story
- [x] Student progress charts
- [x] Intervention library
- [x] Simulated QR attendance scanner
- [x] Learning DNA radar profile and AI insights
- [x] Adaptive AI Tutor with Professor, Story, Simple, Visual, and Exam modes
- [x] English/Tamil explanation switching
- [x] MoodSense camera permission flow
- [x] Manual mood selection and camera-unavailable fallback
- [x] Mood-aware dashboard recommendations and Syncy responses
- [x] Exam Rescue document-upload simulation
- [x] AI-generated 7-day preparation plan
- [x] Study Battle lobby, live question, scoring, XP, streak, and winner states

### Teacher experience — complete

- [x] Teacher overview dashboard
- [x] Student, attendance, score, and support metrics
- [x] Learning-risk distribution chart
- [x] AI-prioritized recommended actions
- [x] Class Intelligence topic heatmap
- [x] Protein Synthesis learning-gap drill-down
- [x] Early Warning Radar
- [x] Student intervention profiles
- [x] Explainable student risk factors
- [x] Generated intervention interaction
- [x] Simulated attendance-session QR generation
- [x] Class reports and improvement charts
- [x] Exam Forecast with responsible likelihood wording

### Syncy AI — complete for demo

- [x] Permanent floating assistant
- [x] Student- and teacher-aware welcome messages
- [x] Animated chat panel and message bubbles
- [x] Contextual mock responses
- [x] “Explain simply” quick action
- [x] “Explain in Tamil” quick action
- [x] “Practice me” quick action
- [x] Five-minute practice response for tired learners
- [x] Mood-aware encouragement
- [x] Strategy switching when a student does not understand

### Hackathon demo mode — complete

- [x] Dedicated `/demo` route
- [x] Opens directly in the Teacher experience
- [x] Teacher dashboard shortcut
- [x] Learning-gap shortcut
- [x] Targeted-quiz shortcut
- [x] Demo-state reset control
- [x] All major flows work without a backend or camera

### Verification — complete

- [x] Production compilation succeeds
- [x] TypeScript validation succeeds
- [x] Static pages generate successfully
- [x] `/` runtime smoke test returns HTTP 200
- [x] `/demo` runtime smoke test returns HTTP 200
- [x] Desktop and mobile responsive layouts implemented
- [x] Reduced-motion CSS support included
- [x] Keyboard focus indicators included

## Demo walkthrough

Open [http://localhost:3000/demo](http://localhost:3000/demo), then follow this sequence:

1. Review the Teacher dashboard and Learning Risk Distribution.
2. Open the recommended action for students needing attention.
3. Select **Protein Synthesis** in Class Intelligence.
4. Review the students requiring additional practice.
5. Open **Student 024** and inspect the explainable risk profile.
6. Switch to the Student workspace.
7. Review the Learning Risk Score and open **Why am I seeing this?**
8. Start the targeted Smart Quiz.
9. Complete the questions and review Mistake Detective.
10. Start the recommended intervention.
11. Show the improvement journey from 54% to 74%.
12. Return to the teacher workspace and show reports or attendance.

The Demo Mode toolbar also provides direct shortcuts to the most important scenes.

## Technology stack

- Next.js 15 with App Router
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React
- React Hook Form and Zod installed for future validated forms
- Browser camera APIs for optional, privacy-first MoodSense signals

## Getting started

### Requirements

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open:

- Main application: [http://localhost:3000](http://localhost:3000)
- Hackathon demo: [http://localhost:3000/demo](http://localhost:3000/demo)

### Production build

```bash
npm run build
npm run start
```

## Project structure

```text
app/
├── demo/page.tsx       # Hackathon demo entry point
├── data.ts             # Typed mock students, topics and performance data
├── globals.css         # Design tokens and shared component styles
├── layout.tsx          # Root metadata and application layout
└── page.tsx            # Main application entry point

components/
├── app-shell.tsx       # Navigation, role switching, top bar and responsive shell
├── edumate-pages.tsx   # Student, teacher, quiz, reports and attendance experiences
├── studysync-features.tsx # Learning DNA, MoodSense, Tutor, Exam Rescue and Battle
└── syncy.tsx           # Syncy AI floating assistant and chat panel
```

## Data and demo behavior

All current data is local and deterministic. This keeps the hackathon demonstration reliable and makes the application usable offline after dependencies have been installed.

Mock data currently includes:

- Students across all three learning-risk states
- Attendance and assessment metrics
- Topic-level mastery
- Repeated-mistake signals
- Recent performance trends
- Intervention recommendations
- Improvement history
- Class analytics

The application is structured so these values can later be replaced with API responses without redesigning the UI.

## Responsible AI approach

EduMate deliberately uses supportive language:

- **Learning Risk** instead of failure labels
- **Needs Practice** or **Needs Attention** instead of negative student judgments
- Clear explanations of the factors contributing to a score
- Teacher context and judgment remain part of every intervention
- Exam Forecast uses likelihood levels and never guarantees future questions

Risk scores are intended to support timely intervention and should not be used as permanent labels.

## Remaining production work

The hackathon experience is complete, but a production deployment would still require:

- [ ] Authentication and role-based authorization
- [ ] Persistent database and API integration
- [ ] Real quiz and curriculum management
- [ ] Auditable risk-scoring service
- [ ] Teacher review and override workflows
- [ ] Real QR generation and secure attendance validation
- [ ] File upload and document-analysis pipeline for Exam Forecast
- [ ] Notification delivery
- [ ] Full localization framework
- [ ] Expanded automated unit, integration, and accessibility tests
- [ ] Privacy policy, consent controls, and data-retention rules
- [ ] Monitoring, analytics, and error reporting

## Useful commands

```bash
npm run dev      # Start the local development server
npm run build    # Create and validate the production build
npm run start    # Serve the production build
```

## Status

**Hackathon prototype: demo-ready**

The current application demonstrates the complete differentiating loop: a learning problem is detected early, explained clearly, addressed with targeted practice, measured after intervention, and surfaced to the teacher as an actionable insight.
