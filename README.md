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

### `backend/README.md`

```md
# SurveyFlow — Backend

REST API for SurveyFlow, responsible for surveys, questions, responses, authentication, and analytics.

## Tech Stack

- Node.js
- TypeScript
- Express.js
- Prisma ORM
- PostgreSQL
- Zod

## Features

- Survey CRUD
- Question CRUD
- Multiple question types
- Conditional logic
- Response submission
- Analytics
- Admin authentication

## Question Model

Each question contains:

```text
id
clientId
label
type
options
required
condition
position
surveyId

clientId is used to identify questions on the frontend before database IDs exist.

Conditional Logic

Conditions are stored as JSON:

{
  "questionId": "client-question-id",
  "operator": "equals",
  "value": "Yes"
}

Supported operators:

equals
not_equals
contains
Response Structure

Responses are stored separately from survey definitions.

Example:

{
  "surveyId": "survey-id",
  "answers": [
    {
      "questionId": 1,
      "answer": "Yes"
    },
    {
      "questionId": 2,
      "answer": ["React", "Node.js"]
    }
  ]
}
Analytics

The API provides data for:

Total responses
Multiple-choice response counts
Checkbox response counts
Rating averages
Text response lists
Architecture
Request
   ↓
Route
   ↓
Controller
   ↓
Service
   ↓
Prisma
   ↓
PostgreSQL
Setup

Install dependencies:

npm install

Create .env:

PORT=3000
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/surveyflow"
JWT_SECRET="your-secret"

Run Prisma:

npx prisma generate
npx prisma migrate dev

Start development server:

npm run dev
Design Decisions
JSON for options and conditions

Keeps question configuration flexible across different question types.

Separate response storage

Keeps survey definitions independent from submitted data and makes analytics easier to build.

Client IDs

Allows conditional relationships to be created before questions receive database IDs.

Future Improvements
Survey versioning
Multiple condition groups
Rate limiting
Response export
Draft/publish workflow

**This is the version I'd actually submit.** It's short enough that a reviewer will read it, while still coveri