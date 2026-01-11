
export interface Category {
  id: string;
  name: string;
}

export interface FashionItem {
  id: string;
  name: string;
  designer: string;
  description: string;
  image: string;
  categoryId: string; // يشير إلى id القسم
  price?: string;
  oldPrice?: string;
  videoUrl?: string;
}

export interface User {
  name: string;
  phone: string;
  address: string;
  isLoggedIn: boolean;
}

export interface Order {
  id: string;
  customerName: string;
  address: string;
  phone: string;
  items: FashionItem[];
  total: number;
  date: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface DesignGenerationRequest {
  prompt: string;
  aspectRatio: "1:1" | "3:4" | "4:3" | "9:16" | "16:9";
}

export interface TrendData {
  title: string;
  description: string;
  sources: { title: string; web: { uri: string } }[];
}

export interface AppSettings {
  siteName: string;
  primaryColor: string; // Tailwind color class or Hex
  accentColor: string;
  guideSystemPrompt: string;
  assistantSystemPrompt: string;
  welcomeMessage: string;
}
