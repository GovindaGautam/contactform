# ContactPro — React Contact Form App

A production-style React application demonstrating:
- **Form validation** (live, on-blur, on-submit)
- **Bootstrap 5** for responsive layout and UI components
- **Axios** for HTTPS API calls with interceptors
- **`.env` configuration** for environment variables
- **Error handling** for network errors, server errors, and timeouts

## 🚀 Getting Started

### Prerequisites
- Node.js v16+
- npm v7+

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/contact-form-app.git
cd contact-form-app

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env if needed (defaults work out of the box)

# 4. Start the dev server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── components/
│   ├── ContactForm.js      # Form UI component
│   └── ContactForm.css     # Form styles
├── hooks/
│   └── useContactForm.js   # Form state, validation logic
├── services/
│   └── api.js              # Axios client + API calls
├── App.js                  # Root layout
├── App.css                 # App-level styles
├── index.js                # Entry point (Bootstrap imported here)
└── index.css               # Global CSS variables & fonts
```

## 🔧 Environment Variables

| Variable | Description | Default |
|---|---|---|
| `REACT_APP_API_URL` | Base URL for the API | `https://jsonplaceholder.typicode.com` |
| `REACT_APP_NAME` | App display name | `ContactPro` |

## 🌐 API Integration

Uses [JSONPlaceholder](https://jsonplaceholder.typicode.com) — a free, HTTPS mock REST API.

- **Endpoint**: `POST /posts`
- **Error handling**: network errors, timeouts (10s), server errors
- **Interceptors**: logs requests, normalizes error messages

## 🧪 Form Validation Rules

| Field | Rules |
|---|---|
| Name | Required, min 2 chars |
| Email | Required, valid format |
| Category | Required (dropdown) |
| Subject | Required, min 5 chars |
| Message | Required, min 20 chars |

## 📦 Built With

- [React 18](https://react.dev/)
- [Bootstrap 5](https://getbootstrap.com/)
- [Axios](https://axios-http.com/)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/)
