import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { InterviewState, Candidate, Answer, Question } from '../../types';

const initialQuestions: Question[] = [
  {
    id: '1',
    text: 'Explain the difference between let, const, and var in JavaScript.',
    difficulty: 'easy',
    timeLimit: 20,
    category: 'JavaScript Fundamentals'
  },
  {
    id: '2',
    text: 'What is the virtual DOM in React and how does it improve performance?',
    difficulty: 'easy',
    timeLimit: 20,
    category: 'React Concepts'
  },
  {
    id: '3',
    text: 'Describe the component lifecycle methods in React and their use cases.',
    difficulty: 'medium',
    timeLimit: 60,
    category: 'React Lifecycle'
  },
  {
    id: '4',
    text: 'How would you implement authentication and authorization in a Node.js application?',
    difficulty: 'medium',
    timeLimit: 60,
    category: 'Backend Security'
  },
  {
    id: '5',
    text: 'Design a scalable database schema for a social media application with features like posts, comments, likes, and user relationships.',
    difficulty: 'hard',
    timeLimit: 120,
    category: 'Database Design'
  },
  {
    id: '6',
    text: 'Explain how you would optimize a React application for performance, including code splitting, lazy loading, and state management strategies.',
    difficulty: 'hard',
    timeLimit: 120,
    category: 'Performance Optimization'
  }
];

const initialState: InterviewState = {
  questions: initialQuestions,
  currentCandidate: null,
  candidates: [],
  isInterviewActive: false,
  showWelcomeBackModal: false,
};

const interviewSlice = createSlice({
  name: 'interview',
  initialState,
  reducers: {
    addCandidate: (state, action: PayloadAction<Omit<Candidate, 'id' | 'interviewStarted' | 'interviewCompleted' | 'currentQuestionIndex' | 'answers' | 'lastActive'>>) => {
      const newCandidate: Candidate = {
        ...action.payload,
        id: uuidv4(),
        interviewStarted: false,
        interviewCompleted: false,
        currentQuestionIndex: 0,
        answers: [],
        lastActive: new Date().toISOString(),
      };
      state.candidates.push(newCandidate);
      state.currentCandidate = newCandidate;
    },
    updateCandidate: (state, action: PayloadAction<Partial<Candidate> & { id: string }>) => {
      const candidateIndex = state.candidates.findIndex(c => c.id === action.payload.id);
      if (candidateIndex !== -1) {
        state.candidates[candidateIndex] = {
          ...state.candidates[candidateIndex],
          ...action.payload,
          lastActive: new Date().toISOString(),
        };
        if (state.currentCandidate?.id === action.payload.id) {
          state.currentCandidate = state.candidates[candidateIndex];
        }
      }
    },
    startInterview: (state, action: PayloadAction<string>) => {
      const candidate = state.candidates.find(c => c.id === action.payload);
      if (candidate) {
        candidate.interviewStarted = true;
        candidate.currentQuestionIndex = 0;
        state.currentCandidate = candidate;
        state.isInterviewActive = true;
      }
    },
    submitAnswer: (state, action: PayloadAction<Answer>) => {
      if (state.currentCandidate) {
        state.currentCandidate.answers.push(action.payload);
        state.currentCandidate.currentQuestionIndex += 1;
        
        if (state.currentCandidate.currentQuestionIndex >= state.questions.length) {
          state.currentCandidate.interviewCompleted = true;
          state.isInterviewActive = false;
          // Generate mock score and summary
          const score = Math.floor(Math.random() * 40) + 60; // 60-100 range
          state.currentCandidate.finalScore = score;
          state.currentCandidate.summary = `Candidate demonstrated ${score >= 80 ? 'strong' : score >= 70 ? 'good' : 'basic'} technical knowledge. ${score >= 80 ? 'Recommended for next round.' : score >= 70 ? 'Consider for next round with additional evaluation.' : 'Requires further assessment.'}`;
        }
        
        // Update in candidates array
        const candidateIndex = state.candidates.findIndex(c => c.id === state.currentCandidate?.id);
        if (candidateIndex !== -1) {
          state.candidates[candidateIndex] = state.currentCandidate;
        }
      }
    },
    setCurrentCandidate: (state, action: PayloadAction<Candidate | null>) => {
      state.currentCandidate = action.payload;
    },
    showWelcomeBackModal: (state, action: PayloadAction<boolean>) => {
      state.showWelcomeBackModal = action.payload;
    },
    pauseInterview: (state) => {
      state.isInterviewActive = false;
      if (state.currentCandidate) {
        state.currentCandidate.lastActive = new Date().toISOString();
      }
    },
    resumeInterview: (state) => {
      state.isInterviewActive = true;
    },
    resetInterview: (state) => {
      state.isInterviewActive = false;
      state.currentCandidate = null;
    },
  },
});

export const {
  addCandidate,
  updateCandidate,
  startInterview,
  submitAnswer,
  setCurrentCandidate,
  showWelcomeBackModal,
  pauseInterview,
  resumeInterview,
  resetInterview,
} = interviewSlice.actions;

export default interviewSlice.reducer;
