const { GoogleGenerativeAI } = require('@google/generative-ai');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.warn('GEMINI_API_KEY is not set in environment variables');
}

const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

const generateWithTimeout = async (promise, timeoutMs = 30000) => {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('AI request timeout')), timeoutMs)
    )
  ]);
};


exports.generateAIResponse = async (reviewText, rating) => {
  // Rating-specific fallback responses
  let fallbackResponse;
  
  if (rating === 1) {
    fallbackResponse = {
      aiResponse: 'We sincerely apologize for your disappointing experience. Your feedback is extremely important to us, and we will immediately investigate and address your concerns.',
      aiSummary: 'Customer submitted a 1-star review expressing major dissatisfaction.',
      recommendedActions: 'Urgent: Contact customer immediately, investigate root cause, implement corrective measures, follow up within 24 hours.'
    };
  } else if (rating === 2) {
    fallbackResponse = {
      aiResponse: 'We regret that your experience did not meet expectations. Your feedback helps us improve, and we are committed to making things right.',
      aiSummary: 'Customer submitted a 2-star review indicating disappointment.',
      recommendedActions: 'Contact customer to understand specific issues, propose solutions, implement improvements, follow up within 48 hours.'
    };
  } else if (rating === 3) {
    fallbackResponse = {
      aiResponse: 'Thank you for your honest feedback. We appreciate both your positive comments and areas where we can improve.',
      aiSummary: 'Customer submitted a 3-star review with mixed feedback.',
      recommendedActions: 'Review feedback for improvement opportunities, maintain positive aspects, follow up within a week.'
    };
  } else if (rating === 4) {
    fallbackResponse = {
      aiResponse: 'Thank you for your positive feedback! We are delighted that you had a good experience and will continue to provide excellent service.',
      aiSummary: 'Customer submitted a 4-star review expressing satisfaction.',
      recommendedActions: 'Acknowledge positive feedback, maintain current service level, invite continued feedback.'
    };
  } else if (rating === 5) {
    fallbackResponse = {
      aiResponse: 'Thank you so much for your wonderful 5-star review! Your positive experience means the world to us and motivates our entire team.',
      aiSummary: 'Customer submitted a 5-star review expressing high satisfaction.',
      recommendedActions: 'Celebrate positive feedback, share with team, maintain excellence, encourage repeat business.'
    };
  }

  if (!genAI || !GEMINI_API_KEY) {
    console.warn('Gemini API not configured, using fallback response');
    return fallbackResponse;
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });


    // Generate user-facing AI response tailored to the rating
    let ratingSpecificPrompt;
    
    if (rating === 1) {
      ratingSpecificPrompt = `You are a highly apologetic customer service manager. A customer has submitted a 1-star review (very disappointed) with this feedback: "${reviewText}". Generate a deeply apologetic and urgent response (2-3 sentences) that: 1) Expresses sincere regret for their poor experience, 2) Shows urgency to address their concerns, 3) Offers immediate action or follow-up. Be empathetic and take full responsibility.`;
    } else if (rating === 2) {
      ratingSpecificPrompt = `You are a concerned customer service representative. A customer has submitted a 2-star review (disappointed) with this feedback: "${reviewText}". Generate a caring and apologetic response (2-3 sentences) that: 1) Acknowledges their disappointment, 2) Shows genuine concern for their experience, 3) Commits to making improvements and invites them to share more details.`;
    } else if (rating === 3) {
      ratingSpecificPrompt = `You are a professional customer service assistant. A customer has submitted a 3-star review (neutral/satisfactory) with this feedback: "${reviewText}". Generate a professional and constructive response (2-3 sentences) that: 1) Thank them for their honest feedback, 2) Acknowledges both positive and negative aspects, 3) Asks for specific areas they'd like to see improved or praises the aspects they appreciated.`;
    } else if (rating === 4) {
      ratingSpecificPrompt = `You are an appreciative customer service team member. A customer has submitted a 4-star review (satisfied) with this feedback: "${reviewText}". Generate a warm and grateful response (2-3 sentences) that: 1) Expresses sincere appreciation for their positive feedback, 2) Highlights what they specifically appreciated, 3) Invites them to continue sharing feedback and mentions your commitment to maintaining this level of service.`;
    } else if (rating === 5) {
      ratingSpecificPrompt = `You are an extremely grateful customer service manager. A customer has submitted a 5-star review (very satisfied) with this feedback: "${reviewText}". Generate an enthusiastic and heartfelt response (2-3 sentences) that: 1) Expresses deep gratitude and excitement about their positive experience, 2) Highlights specific positive aspects they mentioned, 3) Shows how much their feedback means to your team and invites them to return.`;
    }
    
    const userPrompt = ratingSpecificPrompt;
    
    const userResponsePromise = model.generateContent(userPrompt);
    const userResponse = await generateWithTimeout(userResponsePromise);
    const aiResponse = userResponse.response.text().trim();

    // Generate summary and recommended actions for admin
    const adminPrompt = `As a business analyst, analyze this customer review:
Rating: ${rating}/5
Review: "${reviewText}"

Provide:
1. A brief summary (1-2 sentences) of the key points
2. Recommended actions (2-3 actionable items) based on the feedback

Format your response as:
SUMMARY: [your summary]
ACTIONS: [your recommended actions, one per line with bullet points]`;

    const adminResponsePromise = model.generateContent(adminPrompt);
    const adminResponse = await generateWithTimeout(adminResponsePromise);
    const adminText = adminResponse.response.text().trim();

    // Parse summary and actions
    const summaryMatch = adminText.match(/SUMMARY:\s*(.+?)(?=ACTIONS:|$)/is);
    const actionsMatch = adminText.match(/ACTIONS:\s*(.+?)$/is);
    
    const aiSummary = summaryMatch ? summaryMatch[1].trim() : 'Review analyzed and processed.';
    const recommendedActions = actionsMatch ? actionsMatch[1].trim() : 'Review feedback and take appropriate action.';

    return {
      aiResponse,
      aiSummary,
      recommendedActions
    };
  } catch (error) {
    console.error('Gemini API error:', error.message);
    

    // Handle rate limiting
    if (error.message.includes('429') || error.message.includes('quota')) {
      // Return rating-specific response even on rate limiting
      return fallbackResponse;
    }
    
    return fallbackResponse;
  }
};
