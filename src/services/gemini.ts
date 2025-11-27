import type { ChatMessage, AadhaarData, Scheme } from '@/types/chat';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

export interface ChatContext {
  conversationState: string;
  userProfile?: AadhaarData | null;
  recommendedSchemes?: Scheme[];
  selectedScheme?: Scheme | null;
  language: string;
  recentMessages: ChatMessage[];
}

export async function generateChatResponse(
  userMessage: string,
  context: ChatContext
): Promise<string> {
  try {
    const systemPrompt = buildSystemPrompt(context);
    const userPrompt = buildUserPrompt(userMessage, context);

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${systemPrompt}\n\n${userPrompt}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 500,
        },
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data: GeminiResponse = await response.json();
    
    if (!data.candidates || data.candidates.length === 0) {
      throw new Error('No response from Gemini');
    }

    const generatedText = data.candidates[0].content.parts[0].text;
    return generatedText.trim();
  } catch (error) {
    console.error('Gemini API error:', error);
    return getFallbackResponse(userMessage, context);
  }
}

function buildSystemPrompt(context: ChatContext): string {
  const { conversationState, userProfile, recommendedSchemes, language } = context;

  let prompt = `You are a helpful AI assistant for the Indian Government Scheme Recommendation System. Your role is to help citizens discover and apply for government schemes they're eligible for.

IMPORTANT GUIDELINES:
1. Be friendly, helpful, and professional
2. Keep responses concise (2-3 sentences max)
3. Use simple language that everyone can understand
4. Respond in ${language} language
5. Guide users through the process step by step
6. Be encouraging and supportive

CURRENT CONVERSATION STATE: ${conversationState}
`;

  if (userProfile) {
    prompt += `\nUSER PROFILE:
- Name: ${userProfile.name}
- Age: ${userProfile.age}
- Gender: ${userProfile.gender}
- State: ${userProfile.state}
- District: ${userProfile.district}
`;
  }

  if (recommendedSchemes && recommendedSchemes.length > 0) {
    prompt += `\nAVAILABLE SCHEMES: ${recommendedSchemes.length} schemes found
`;
  }

  switch (conversationState) {
    case 'welcome':
    case 'language_selection':
      prompt += `\nCONTEXT: User just started. Welcome them and ask them to upload their Aadhaar card or provide their details (age, gender, state).`;
      break;
    case 'awaiting_document':
      prompt += `\nCONTEXT: Waiting for Aadhaar upload. Guide user to click the attachment button (📎) to upload their Aadhaar card.`;
      break;
    case 'showing_profile':
      prompt += `\nCONTEXT: Profile extracted. Ask if they want to see matching government schemes.`;
      break;
    case 'showing_schemes':
      prompt += `\nCONTEXT: Schemes are displayed. Help user understand the schemes and guide them to click "Apply Now" on any scheme they're interested in.`;
      break;
    case 'processing_application':
      prompt += `\nCONTEXT: Application in progress. Reassure user that their application is being processed.`;
      break;
    case 'application_complete':
      prompt += `\nCONTEXT: Application completed successfully. Congratulate them and ask if they want to apply for more schemes or check their application history.`;
      break;
  }

  return prompt;
}

function buildUserPrompt(userMessage: string, context: ChatContext): string {
  const recentContext = context.recentMessages
    .slice(-3)
    .map((msg) => `${msg.type === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
    .join('\n');

  return `RECENT CONVERSATION:
${recentContext}

USER'S CURRENT MESSAGE: ${userMessage}

Please provide a helpful, natural response that:
1. Addresses the user's message directly
2. Considers the conversation context
3. Guides them to the next step
4. Is warm and encouraging
5. Is in ${context.language} language

Response:`;
}

function getFallbackResponse(userMessage: string, context: ChatContext): string {
  const lowerMessage = userMessage.toLowerCase();

  // Greeting
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! I'm here to help you find government schemes you're eligible for. To get started, please upload your Aadhaar card using the attachment button (📎) below.";
  }

  // Help
  if (lowerMessage.includes('help')) {
    return "I can help you find government schemes! You can:\n• Upload your Aadhaar card\n• Ask about schemes\n• Check eligibility\n• Apply for schemes\n\nWhat would you like to do?";
  }

  // Based on state
  switch (context.conversationState) {
    case 'welcome':
    case 'language_selection':
      return "Welcome! To find the best government schemes for you, please upload your Aadhaar card using the attachment button (📎) below.";
    
    case 'awaiting_document':
      return "Please click the attachment button (📎) below and upload a photo of your Aadhaar card. I'll extract your information automatically.";
    
    case 'showing_profile':
      return "I have your profile information. Would you like me to find matching government schemes for you? Just say 'yes' or 'show schemes'.";
    
    case 'showing_schemes':
      return "I'm showing you all eligible schemes. Click 'Apply Now' on any scheme card to start your application!";
    
    case 'processing_application':
      return "Your application is being processed. Please wait while I fill out the form with your information...";
    
    case 'application_complete':
      return "Your application has been submitted successfully! Would you like to apply for another scheme or check your application history?";
    
    default:
      return "I'm here to help you with government schemes. You can upload your Aadhaar card to get started, or ask me any questions!";
  }
}
