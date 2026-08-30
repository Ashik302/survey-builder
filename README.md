# SurveyFlow — Frontend

Frontend for a dynamic survey platform where admins create surveys and users submit responses.

## Tech Stack

- React + TypeScript
- Vite
- React Router
- React Hook Form + Zod
- TanStack Query
- Tailwind CSS
- shadcn/ui
- Axios

## Features

- Admin survey builder
- Add/delete questions
- Question types:
  - Text
  - Multiple Choice
  - Checkbox
  - Rating (1–5)
- Required questions
- Conditional questions
- Dynamic survey rendering
- Client-side validation
- Response persistence using localStorage
- Analytics dashboard
- Admin authentication

## Conditional Logic

Questions support:

```text
equals
not_equals
contains

New questions receive a temporary clientId, allowing conditions to reference questions before database IDs exist.

Example:

{
  "questionId": "client-question-id",
  "operator": "equals",
  "value": "Yes"
}

The survey renderer evaluates conditions against the current answers and only displays questions whose conditions are satisfied.

Structure
src/
├── features/
│   ├── auth/
│   └── survey/
├── pages/
│   ├── admin/
│   └── survey/
├── components/
├── schema/
└── lib/
Setup
npm install

Create .env:

VITE_API_URL=http://localhost:3000

Run:

npm run dev

Build:

npm run build
Architecture
React UI
   ↓
React Hook Form / Zod
   ↓
TanStack Query
   ↓
REST API

Question builders and renderers are separated by question type to keep the system modular.


---

