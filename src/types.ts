export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  demoType: 'doubt' | 'pdf' | 'quiz' | 'notes' | 'progress' | 'recommendation';
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  iconName: string;
  color: string;
}

export interface SubjectItem {
  id: string;
  name: string;
  category: string;
  iconName: string;
  topicCount: number;
  popularTopics: string[];
  description: string;
  sampleQuestion: string;
  sampleAnswer: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  iconName: string;
}

export interface DemoStat {
  value: string;
  label: string;
  description: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatarBg: string;
  rating: number;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
