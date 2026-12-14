# StaySense AI 🏡🤖

> **AI-powered homestay review intelligence and response assistant**  
> TBI-GEU Internship Capstone Project

StaySense AI is a full-stack web application that helps homestay hosts understand guest reviews, monitor review trends, and generate polished AI-assisted responses. The application combines review management, sentiment/theme analytics, authentication, and an AI review assistant in a responsive React interface.

---

## 🔗 Quick Links

| Resource | Link |
|---|---|
| 🌐 **Live Demo** | [StaySense AI](https://staysense-ai-bice.vercel.app/) |
| 💻 **GitHub Repository** | [Somyajoshi04/staysense-ai](https://github.com/Somyajoshi04/staysense-ai) |
| 💼 **LinkedIn** | www.linkedin.com/in/somya-joshi |

> **Submission note:** The Live Demo link above is the deployed StaySense AI frontend. The Demo Video and LinkedIn entries must only be replaced with the actual working URLs you intend to submit; no placeholder URL should remain in the final repository.

---

## 📌 Project Overview

Managing guest feedback manually can make it difficult for homestay hosts to identify recurring problems and respond consistently. StaySense AI provides a centralized interface where hosts can:

- View and manage guest reviews.
- Filter reviews by sentiment, theme, and rating.
- Search review content.
- View review statistics and analytics.
- Create, update, and delete reviews.
- Add host responses to reviews.
- Use an AI assistant to summarize a review and generate a suggested response.
- Select different AI prompt styles depending on the desired output.
- Secure application routes with authentication.
- Use JWT-based login and optional Google OAuth authentication.
- Switch between light and dark UI modes.

---

## ✨ Key Features

### 📊 Review Analytics

- Total review count.
- Average rating.
- Positive, neutral, and negative sentiment counts.
- Theme-based review insights.
- Review filtering and search.

### 📝 Review Management

Full CRUD functionality:

- Create a review.
- Read reviews.
- Update an existing review.
- Delete a review.
- Add a host response.
- Search reviews.
- Filter reviews by:
  - Sentiment
  - Theme
  - Rating range

### 🤖 AI Review Assistant

The AI feature accepts guest review text and generates:

1. A concise review summary.
2. A suggested host response.

Available prompt styles:

- **Balanced summary** — general-purpose hospitality response.
- **Concise summary** — shorter output.
- **Insightful summary** — highlights important themes and sentiment.

The application is integrated with Google Gemini through the backend. A fallback response is available when an AI API key is not configured, allowing the interface to remain usable during development.

### 🔐 Authentication

- Email/password registration.
- Email/password login.
- JWT authentication.
- Protected routes.
- Password hashing using `bcryptjs`.
- Authentication rate limiting.
- Optional Google OAuth 2.0 integration through Passport.
- Logged-in user information stored client-side for the authenticated session.

### 🎨 Responsive UI

The frontend is built with React and Vite and supports:

- Desktop layouts.
- Tablet layouts.
- Mobile layouts.
- Light mode.
- Dark mode.
- Reusable UI components.
- Loading states.
- Error states.
- Toast notifications.
- Confirmation dialogs.
- Protected-route handling.

---

## 🖼️ Screenshots

### Authentication — Login

![StaySense AI Login](./auth_assets/login.png)

### Authentication — Registration

![StaySense AI Registration](./auth_assets/registration.png)

### Protected Route Handling

![StaySense AI Protected Route](./auth_assets/protected.png)

### Google OAuth Success Flow

![StaySense AI OAuth Success](./auth_assets/oauth_success.png)

---

## 🏗️ System Architecture

```text
                         ┌──────────────────────┐
                         │      User / Host     │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │ React + Vite Client  │
                         │  Responsive UI       │
                         └──────────┬───────────┘
                                    │ REST API
                                    ▼
                         ┌──────────────────────┐
                         │ Node.js + Express    │
                         │ Authentication       │
                         │ Review APIs          │
                         │ AI API               │
                         └──────┬─────────┬─────┘
                                │         │
                    ┌───────────┘         └────────────┐
                    ▼                                  ▼
          ┌──────────────────┐              ┌──────────────────┐
          │ MongoDB / Mongoose│              │ Google Gemini AI │
          │ Review + User data│              │ Review analysis  │
          └──────────────────┘              └──────────────────┘
```

---

## 🛠️ Technology Stack

### Frontend

- React
- Vite
- React Router
- JavaScript
- Tailwind CSS
- Responsive CSS

### Backend

- Node.js
- Express.js
- Mongoose
- MongoDB Atlas
- JWT
- bcryptjs
- Passport
- Google OAuth 2.0
- Express Validator
- Express Rate Limit
- CORS

### AI

- Google Gemini
- `@google/genai`
- Prompt variants for different response styles

### Deployment

- Vercel — frontend
- Render — backend
- MongoDB Atlas — database

---

## 📁 Project Structure

```text
staysense-ai/
│
├── auth_assets/
│   ├── login.png
│   ├── registration.png
│   ├── oauth.png
│   ├── oauth_success.png
│   ├── protected.png
│   └── rate_limit.png
│
├── backend/
│   ├── models/
│   │   ├── Review.js
│   │   └── User.js
│   │
│   ├── services/
│   │   └── aiService.js
│   │
│   ├── tests/
│   │   └── aiService.test.js
│   │
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   ├── postman-collection.json
│   ├── render.yaml
│   ├── seed.js
│   └── server.js
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │   └── hero.png
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── AiReviewAssistant.jsx
│   │   ├── Card.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── ReviewCard.jsx
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── ComponentsDemo.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   └── Login.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── PROMPTS.md
├── vercel.json
└── vite.config.js
```

---

## ⚙️ Prerequisites

Install the following before running the project:

- Node.js 18+ recommended.
- npm.
- MongoDB Atlas account for persistent database storage.
- Google Gemini API key for live AI generation.
- Git.

---

# 🚀 Local Setup

## 1. Clone the repository

```bash
git clone https://github.com/Somyajoshi04/staysense-ai.git
cd staysense-ai
```

---

## 2. Install frontend dependencies

```bash
npm install
```

---

## 3. Configure frontend environment variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:5000
```

The repository contains `.env.example` as the safe configuration template.

---

## 4. Install backend dependencies

```bash
cd backend
npm install
```

---

## 5. Configure backend environment variables

Create:

```text
backend/.env
```

Use `backend/.env.example` as the template.

Example:

```env
PORT=5000

MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority

JWT_SECRET=replace-with-a-secure-secret
SESSION_SECRET=replace-with-a-secure-session-secret

NODE_ENV=development

FRONTEND_URL=http://localhost:5173
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
BACKEND_URL=http://localhost:5000

AI_PROVIDER=gemini
GEMINI_API_KEY=your-gemini-api-key

OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
HF_API_KEY=
```

> **Security:** Never commit `.env` files or real API keys to GitHub.

---

## 6. Start the backend

From the `backend` directory:

```bash
npm start
```

The backend runs on:

```text
http://localhost:5000
```

---

## 7. Start the frontend

Open another terminal at the project root:

```bash
npm run dev
```

The frontend normally runs on:

```text
http://localhost:5173
```

---

## 8. Optional: Seed sample reviews

From the `backend` directory:

```bash
npm run seed
```

---

# 🔐 Authentication Flow

The application uses JWT authentication for protected API requests.

### Registration

```text
POST /api/auth/register
```

A valid email and password of at least 8 characters are required.

### Login

```text
POST /api/auth/login
```

Successful authentication returns a JWT token.

### Protected API Requests

The frontend sends the token using:

```http
Authorization: Bearer <token>
```

### Current User

```text
GET /api/auth/me
```

### Google OAuth

Optional Google OAuth routes are available:

```text
GET /api/auth/google
GET /api/auth/google/callback
```

Google OAuth requires the appropriate Google client ID and client secret environment variables.

---

# 🤖 AI Feature

The AI Review Assistant sends review text to:

```text
POST /api/ai/summarise
```

Example request:

```json
{
  "reviewText": "The room was clean and the host was very helpful.",
  "variant": "balanced"
}
```

Supported variants:

```text
balanced
concise
insightful
```

Example response:

```json
{
  "success": true,
  "summary": "The guest appreciated the cleanliness and helpful host.",
  "suggestedReply": "Thank you for your kind feedback. We are glad you enjoyed your stay!"
}
```

### AI Processing Flow

```text
Guest Review
     │
     ▼
Select Prompt Style
     │
     ▼
Frontend POST /api/ai/summarise
     │
     ▼
Express Backend
     │
     ▼
Gemini API
     │
     ▼
Parse SUMMARY + REPLY
     │
     ▼
Return JSON
     │
     ▼
Display AI Insight
```

---

# 📡 API Reference

## Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get authenticated user |
| GET | `/api/auth/google` | Start Google OAuth |
| GET | `/api/auth/google/callback` | OAuth callback |

## Reviews

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/reviews` | Get reviews |
| GET | `/api/reviews/:id` | Get one review |
| POST | `/api/reviews` | Create review |
| PUT | `/api/reviews/:id` | Update review |
| DELETE | `/api/reviews/:id` | Delete review |
| GET | `/api/reviews/search?q=` | Search reviews |
| GET | `/api/reviews/stats` | Get review analytics |
| POST | `/api/reviews/:id/response` | Add host response |

## AI

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/ai/summarise` | Generate AI summary and suggested response |

---

# 🧪 Testing

The project includes an AI service test file:

```text
backend/tests/aiService.test.js
```

The repository also contains a Postman collection:

```text
backend/postman-collection.json
```

Import the collection into Postman to manually test the backend API.

Recommended validation flow:

1. Register.
2. Login.
3. Verify protected route.
4. Create a review.
5. Fetch reviews.
6. Search/filter reviews.
7. Update a review.
8. Generate an AI insight.
9. Add a host response.
10. Delete a review.
11. Logout.

---

# 🛡️ Security & Repository Hygiene

The repository is configured to keep sensitive development files out of version control.

`.gitignore` excludes:

```text
.env
.env.local
.env.production
node_modules/
dist/
build/
*.log
```

Security mechanisms implemented in the backend include:

- JWT authentication.
- Password hashing with bcrypt.
- Authentication rate limiting.
- Request validation.
- CORS restrictions.
- Environment-based secrets.
- Protected API routes.

### Before the final submission, verify:

```bash
git status
```

Make sure there are:

- No `.env` files.
- No API keys.
- No passwords.
- No private credentials.
- No unresolved merge-conflict markers.
- No unnecessary build output.
- No `node_modules` directory committed.

---

# 🌍 Deployment

## Frontend — Vercel

Live frontend:

**https://staysense-ai-bice.vercel.app/**

The frontend can be deployed from the repository using Vercel.

Configure the production API URL through:

```env
VITE_API_URL=<production-backend-url>
```

## Backend — Render

The backend deployment configuration is included in:

```text
backend/render.yaml
```

Production environment variables should be configured in the Render dashboard rather than committed to Git.

## Database — MongoDB Atlas

MongoDB Atlas is used as the persistent database layer when `MONGODB_URI` is configured.

The backend also contains fallback in-memory review data for demo/development scenarios when MongoDB is unavailable.

---

# 📱 Responsive Design

StaySense AI is designed to work across:

- Mobile devices.
- Tablets.
- Desktop screens.

Important responsive targets for final testing:

```text
375px  → Mobile
768px  → Tablet
1440px → Desktop
```

Before final submission, verify:

- Navigation.
- Dashboard layout.
- Review cards.
- AI assistant.
- Forms.
- Buttons.
- Modals.
- Toast messages.
- Dark/light mode.
- Horizontal overflow.

---

# 🧩 Error Handling & UX

The application includes:

- Loading indicators.
- AI generation state.
- Error notifications.
- Retry actions.
- Empty states.
- Confirmation dialogs.
- Protected-route handling.
- React error boundary.
- Disabled controls during async operations.

For the AI assistant, the UI displays a loading state while generation is in progress and provides a retry action when an error occurs.

---

# 📝 Prompt Documentation

AI prompt variations and examples are documented separately in:

```text
PROMPTS.md
```

The documented prompt styles are:

1. Balanced.
2. Concise.
3. Insightful.

This allows the AI feature to be evaluated and improved independently from the UI.

---

# 📈 Future Improvements

Potential improvements for future versions include:

- Advanced sentiment scoring.
- More detailed review trend charts.
- Multi-language review analysis.
- Automatic theme extraction.
- AI-generated action items for hosts.
- Review export to CSV/PDF.
- Role-based access control.
- Persistent OAuth user profiles.
- Automated CI/CD testing.
- Automated accessibility testing.
- More comprehensive integration tests.

---

# 🐛 Troubleshooting

### Frontend cannot connect to backend

Check:

```env
VITE_API_URL=http://localhost:5000
```

Make sure the backend is running:

```bash
cd backend
npm start
```

### AI generation fails

Verify:

```env
GEMINI_API_KEY=your-api-key
```

and make sure the key is configured in the backend environment.

### MongoDB connection fails

Verify:

- `MONGODB_URI` is correct.
- Database credentials are valid.
- Your IP is allowed in MongoDB Atlas Network Access.
- The MongoDB cluster is running.

### CORS error

Check:

```env
FRONTEND_URL=http://localhost:5173
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

For production, configure the actual deployed frontend origin.

---

# 🎓 Internship Deliverable Checklist

This repository is prepared for the **TBI-GEU Internship Capstone** final repository deliverable.

- [x] README.md at repository root.
- [x] Project overview and feature documentation.
- [x] Technology stack documented.
- [x] Local setup instructions.
- [x] Environment-variable documentation without exposing secrets.
- [x] API documentation.
- [x] AI feature documentation.
- [x] Authentication documentation.
- [x] Deployment information.
- [x] Testing information.
- [x] 3–4 embedded project screenshots.
- [x] Live Demo link.
- [ ] Final Demo Video link — **replace with actual working URL before submission**.
- [ ] LinkedIn link — **add only if required**.
- [ ] Final repository hygiene check.
- [ ] Final commit using the required message.

---

# 📦 Final Repository Verification

Run these commands before the final submission:

```bash
git status
```

```bash
git diff --check
```

```bash
npm run build
```

```bash
npm run lint
```

Then verify that the application works through the core flow:

```text
Register
   ↓
Login
   ↓
Dashboard
   ↓
Review CRUD
   ↓
AI Review Assistant
   ↓
Host Response
   ↓
Logout
```

---

# ✅ Final Commit

The required final commit message is:

```text
docs: final README and demo video link for TBI-GEU Internship capstone.
```

Commit and push:

```bash
git add README.md
git commit -m "docs: final README and demo video link for TBI-GEU Internship capstone."
git push origin main
```

> If other final repository changes are included in the same submission, use `git add .` only after checking `git status` and confirming that no sensitive files are staged.

---

# 👨‍💻 Author

**Somya Joshi**

B.Tech CSE — AI & ML  
Graphic Era (Deemed to be University)

**Project:** StaySense AI  
**Program:** TBI-GEU Internship Capstone

---

## 📄 License

This project was developed as an academic/internship capstone project.

---

## ⭐ StaySense AI

**Turn guest reviews into actionable insights and better host responses with AI.**
