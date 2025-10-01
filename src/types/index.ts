export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  resume?: File;
  resumeText?: string;
  interviewStarted: boolean;
  interviewCompleted: boolean;
  currentQuestionIndex: number;
  answers: Answer[];
  finalScore?: number;
  summary?: string;
  lastActive: string;
}

export interface Answer {
  questionId: string;
  question: string;
  answer: string;
  timeSpent: number;
  difficulty: 'easy' | 'medium' | 'hard';
  timestamp: string;
}

export interface Question {
  id: string;
  text: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number;
  category: string;
}

export interface InterviewState {
  questions: Question[];
  currentCandidate: Candidate | null;
  candidates: Candidate[];
  isInterviewActive: boolean;
  showWelcomeBackModal: boolean;
}

export interface AppState {
  interview: InterviewState;
  _persist?: {
    version: number;
    rehydrated: boolean;
  };
}
