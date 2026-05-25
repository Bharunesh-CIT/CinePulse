# 🍿 Cinephile AI - Personal Movie Critic

Cinephile AI is an ultra-premium, interactive web-based chatbot powered by Google's Gemini API. Instead of a generic assistant, this bot has been specifically designed with the personality of a passionate, friendly, and slightly opinionated film critic. 

It specializes in finding "hidden gems", responding to specific mood requests, and always finishing its recommendations with obscure movie trivia.

## ✨ Features
- **Ultra-Premium UI:** A custom-built interface featuring sleek "glassmorphism" (frosted glass) effects, modern typography, and a dark cinema aesthetic.
- **Dynamic Background:** An immersive, seamlessly looping background video that plays behind the frosted glass interface.
- **Smart AI Integration:** Connected to the `@google/genai` SDK, leveraging the Gemini 2.5 Flash model for lightning-fast, highly contextual responses.
- **Micro-Animations:** Smooth chat bubble sliding animations and a bouncy loading indicator for a polished user experience.
- **User Controls:** Built-in UI controls to play/pause the background video to prevent user distraction.

## 🛠️ Technology Stack
- **Frontend:** Vanilla HTML, CSS, JavaScript
- **Build Tool:** Vite
- **AI Backend:** Google Gemini API (`@google/genai`)

## 🚀 Getting Started

### Prerequisites
You will need [Node.js](https://nodejs.org/) installed on your computer.

### 1. Clone the repository
Download or clone this repository to your local machine.

### 2. Install Dependencies
Open your terminal inside the project folder and run:
```bash
npm install
```

### 3. Setup the Environment Variables
You will need a free API key from [Google AI Studio](https://aistudio.google.com/).
1. Create a file named `.env` in the root of your project directory.
2. Add your API key inside the file like this:
```env
VITE_GEMINI_API_KEY="your_api_key_here"
```
*(Note: Your `.env` file is safely ignored by Git so your key won't be exposed).*


