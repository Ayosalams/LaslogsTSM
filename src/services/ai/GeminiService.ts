// Google Gemini AI Chat Integration
// API key is loaded from VITE_GEMINI_API_KEY environment variable

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string;

export class GeminiService {
  private apiKey: string;

  constructor() {
    this.apiKey = GEMINI_API_KEY;
  }

  async generateLogisticsResponse(prompt: string): Promise<string> {
    if (!this.apiKey) {
      console.error('VITE_GEMINI_API_KEY is not set in environment variables.');
      return 'AI assistant is not configured. Please set the VITE_GEMINI_API_KEY environment variable.';
    }

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      if (!response.ok) throw new Error(`Gemini API responded with status ${response.status}`);

      const data = await response.json();
      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Gemini API Error:', error);
      return "I'm sorry, I'm having trouble connecting to my AI brain right now.";
    }
  }
}