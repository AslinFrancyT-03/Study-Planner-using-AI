# AI Study Planner (MSc Data Sci OS)

A premium, AI-powered study dashboard and mentor system designed for Data Science students. 

## Features
- **AI Study Mentor**: Context-aware chatbot powered by **Gemini 2.5 Flash**.
- **Local Knowledge Base**: RAG (Retrieval-Augmented Generation) system for indexing your own PDFs, links, and notes.
- **Intelligent Roadmap**: Dynamic study plan generation.
- **Project & Internship Trackers**: Manage your progress and career goals.
- **Resume Builder**: Modern portfolio creation.

## Tech Stack
- **Frontend**: Vanilla HTML5, CSS3 (Glassmorphism), JavaScript (ESM).
- **Backend**: Node.js, Express, Axios (Gemini API Integration).
- **Knowledge Engine**: PDF-Parse, Cheerio (Web Scraping), Keyword Search.

## Live Link
*(Add your live link here after deployment! Example: Render or Vercel URL)*

## Installation
1. Clone the repository.
2. Navigate to the `backend` folder: `cd backend`.
3. Install dependencies: `npm install`.
4. Create a `.env` file and add your `GEMINI_API_KEY`.
5. Start the server: `npm start`.
6. Open `index.html` in your browser (preferably using a local server like `npx serve`).

## Security
Sensitive files like `.env` and `knowledge-base/` are ignored by Git to protect your API keys and private data.
