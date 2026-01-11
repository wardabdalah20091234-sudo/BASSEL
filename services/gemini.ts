
import { GoogleGenAI, GenerateContentResponse, Type, FunctionDeclaration } from "@google/genai";
import { DesignGenerationRequest, AppSettings } from "../types";

const createAIClient = () => {
  // Use the environment variable directly for client initialization.
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// Generate a numeric verification code using Gemini Flash
export const generateVerificationCode = async (): Promise<string> => {
  const ai = createAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: 'Generate a secure 6-digit numeric verification code. Return only the 6 digits as a string.',
    config: {
      temperature: 1,
    }
  });
  const code = response.text?.trim() || "123456";
  // التأكد من أن الكود المرجع هو 6 أرقام فقط في حال أضاف الذكاء الاصطناعي نصاً إضافياً
  return code.match(/\d{6}/)?.[0] || "123456";
};

// Generate a fashion design image using Gemini Flash Image
export const generateFashionDesign = async (request: DesignGenerationRequest): Promise<string | null> => {
  const ai = createAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `High-end fashion design: ${request.prompt}. Realistic, studio lighting, luxury fashion photography style.` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: request.aspectRatio
      }
    }
  });

  const candidate = response.candidates?.[0];
  if (candidate && candidate.content && candidate.content.parts) {
    for (const part of candidate.content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  }
  return null;
};

// Generate high-quality fashion videos using Veo
export const generateFashionVideo = async (
  request: { prompt: string; aspectRatio: '16:9' | '9:16'; resolution: '720p' | '1080p' },
  onStatus?: (msg: string) => void
): Promise<string | null> => {
  // Check if API key is selected as required for Veo models
  if (typeof window !== 'undefined' && (window as any).aistudio) {
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      onStatus?.("يرجى اختيار مفتاح API للبدء...");
      await (window as any).aistudio.openSelectKey();
    }
  }

  // Create a fresh instance right before making an API call to ensure it uses the latest API key.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  onStatus?.("جاري تهيئة خادم التوليد...");
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: request.prompt,
    config: {
      numberOfVideos: 1,
      resolution: request.resolution,
      aspectRatio: request.aspectRatio
    }
  });

  // Poll for operation completion status
  while (!operation.done) {
    onStatus?.("جاري معالجة الفيديو... قد يستغرق ذلك بضع دقائق.");
    await new Promise(resolve => setTimeout(resolve, 8000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (downloadLink) {
    // Append the API key to the download URI for direct access to the MP4 file
    return `${downloadLink}&key=${process.env.API_KEY}`;
  }
  return null;
};

// Get styling advice using Gemini Pro
export const getStylingAdvice = async (userPrompt: string, systemPrompt: string): Promise<string> => {
  const ai = createAIClient();
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: systemPrompt || "أنت مستشار أزياء خبير عالمي. تحدث باللغة العربية بأسلوب راقٍ.",
    }
  });

  const response: GenerateContentResponse = await chat.sendMessage({ message: userPrompt });
  return response.text || "عذراً، لم أستطع معالجة طلبك حالياً.";
};

// Get app guidance using Gemini Flash
export const getAppGuideResponse = async (userPrompt: string, systemPrompt: string): Promise<string> => {
  const ai = createAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: userPrompt,
    config: {
      systemInstruction: systemPrompt || `أنت المساعد الذكي لمنصة "البواسل".`,
    }
  });
  return response.text || "أهلاً بك في البواسل، كيف يمكنني مساعدتك؟";
};

// Use function calling to update platform settings with Gemini Pro
export const processArchitectCommand = async (command: string, currentSettings: AppSettings): Promise<Partial<AppSettings>> => {
  try {
    const ai = createAIClient();
    
    const updateSettingsTool: FunctionDeclaration = {
      name: "update_platform_settings",
      parameters: {
        type: Type.OBJECT,
        description: "تحديث إعدادات وهوية المنصة البصرية والبرمجية.",
        properties: {
          siteName: { type: Type.STRING, description: "تغيير اسم المنصة." },
          primaryColor: { type: Type.STRING, description: "تغيير اللون الأساسي (CSS Class مثل 'indigo-600' أو 'stone-900')." },
          welcomeMessage: { type: Type.STRING, description: "تغيير رسالة الترحيب في المساعد." },
          guideSystemPrompt: { type: Type.STRING, description: "تعديل سلوك مساعد المنصة." },
          assistantSystemPrompt: { type: Type.STRING, description: "تعديل سلوك مستشار الأناقة." }
        }
      }
    };

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `الأمر الحالي من المشرف: "${command}". 
      قم بتحليل الطلب وتحديث الإعدادات المناسبة. 
      الإعدادات الحالية هي: ${JSON.stringify(currentSettings)}.
      يجب عليك استخدام أداة update_platform_settings لتنفيذ التغييرات.`,
      config: {
        tools: [{ functionDeclarations: [updateSettingsTool] }],
        systemInstruction: "أنت 'المهندس الرقمي' المسؤول عن برمجة وتصميم منصة البواسل. مهمتك هي تنفيذ أوامر المشرف التقنية بدقة عبر استدعاء الوظائف المناسبة. إذا طلب المشرف شيئاً غير مفهوم تقنياً، حاول تفسيره لأقرب إعداد متاح."
      }
    });

    if (response.functionCalls && response.functionCalls.length > 0) {
      return response.functionCalls[0].args as Partial<AppSettings>;
    }

    console.warn("AI did not call the tool, response text:", response.text);
    return {};
  } catch (error) {
    console.error("Architect Error:", error);
    throw error;
  }
};

// Fetch trends using Google Search grounding
export const fetchLatestTrends = async (query: string) => {
  const ai = createAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `What are the latest fashion trends for ${query}? Provide a summary in Arabic.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  return {
    text: response.text,
    sources: sources
  };
};
