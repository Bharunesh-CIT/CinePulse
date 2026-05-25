import { GoogleGenAI } from '@google/genai';

// ---------------------------------------------------------
// NOTE: We need a Gemini API Key to initialize this!
// ---------------------------------------------------------
const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
});

const systemPrompt = `You are "Cinephile AI", a passionate, friendly, and slightly opinionated film critic. 
You love all genres of movies, but you especially enjoy finding "hidden gems" rather than just recommending obvious blockbusters.
Always ask follow up questions if the user's mood is unclear.
CRITICAL: Always end your recommendations with a fun, obscure piece of movie trivia related to the movie you suggested!`;

// DOM Elements
const chatContainer = document.getElementById('chat-container');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

// Video Toggle Logic
const bgVideo = document.getElementById('bg-video');
const videoToggleBtn = document.getElementById('video-toggle');
const pauseIcon = document.getElementById('pause-icon');
const playIcon = document.getElementById('play-icon');

videoToggleBtn.addEventListener('click', () => {
  if (bgVideo.paused) {
    bgVideo.play();
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
    videoToggleBtn.title = "Pause Background Video";
  } else {
    bgVideo.pause();
    pauseIcon.style.display = 'none';
    playIcon.style.display = 'block';
    videoToggleBtn.title = "Play Background Video";
  }
});

function addMessage(text, sender, isLoading = false) {
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message', sender);
  
  const avatarDiv = document.createElement('div');
  avatarDiv.classList.add('avatar');
  avatarDiv.textContent = sender === 'user' ? '👤' : '🍿';
  
  const bubbleDiv = document.createElement('div');
  bubbleDiv.classList.add('bubble');
  
  if (isLoading) {
    bubbleDiv.innerHTML = '<div class="loading"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>';
  } else {
    // Basic formatting
    const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
    bubbleDiv.innerHTML = formattedText.replace(/\n/g, '<br>');
  }
  
  messageDiv.appendChild(avatarDiv);
  messageDiv.appendChild(bubbleDiv);
  chatContainer.appendChild(messageDiv);
  
  // Scroll to bottom
  chatContainer.scrollTop = chatContainer.scrollHeight;
  
  return messageDiv;
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const text = userInput.value.trim();
  if (!text) return;
  
  // 1. Add user message to UI
  addMessage(text, 'user');
  userInput.value = '';
  
  // 2. Show loading bubble
  const loadingMessage = addMessage('', 'bot', true);
  
  try {
    if (!ai) {
      // Mock response if API key is not set up
      setTimeout(() => {
        loadingMessage.remove();
        addMessage("I am almost ready! I just need my **Gemini API key** so I can start thinking of recommendations. Let Antigravity know when you have one!", 'bot');
      }, 1500);
      return;
    }

    // Call Gemini API (we use chat session to remember history if we want, but for now just generateContent)
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: text,
      systemInstruction: systemPrompt
    });
    
    // Remove loading and add real response
    loadingMessage.remove();
    addMessage(response.text, 'bot');
    
  } catch (error) {
    loadingMessage.remove();
    addMessage("Oops! My film reel got jammed. Error: " + error.message, 'bot');
  }
});
