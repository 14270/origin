# AI Interview Assistant

A React-based AI-powered interview platform that provides an interactive interview experience for candidates and a comprehensive dashboard for interviewers.

## Features

### For Candidates
- **Resume Upload**: Support for PDF and DOCX files with automatic information extraction
- **Missing Information Handling**: Chatbot prompts to fill in missing details before starting
- **Timed AI Interview**: 6 dynamic questions for Full Stack (React/Node) roles
- **Difficulty-based Timing**: 
  - Easy questions: 20 seconds
  - Medium questions: 60 seconds  
  - Hard questions: 120 seconds
- **Auto-submit**: Answers automatically submitted when timer expires
- **AI Scoring**: Generates final score and summary after completion
- **Progress Persistence**: Resume interviews with "Welcome Back" functionality

### For Interviewers
- **Candidate Dashboard**: View all candidates sorted by score
- **Detailed Candidate View**: Complete chat history, profile info, and AI summary
- **Search & Filter**: Easy candidate management with search and status filters
- **Real-time Statistics**: Track interview progress and average scores

### Technical Features
- **Data Persistence**: Local storage using Redux + Redux-Persist
- **Responsive Design**: Clean, modern UI with Ant Design components
- **File Processing**: PDF/DOCX parsing with error handling
- **Timer System**: Real-time countdown with auto-submission
- **State Management**: Comprehensive Redux store with persistence

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **State Management**: Redux Toolkit + Redux-Persist
- **UI Library**: Ant Design
- **File Processing**: 
  - PDF.js for PDF parsing
  - Mammoth.js for DOCX parsing
- **Build Tool**: Create React App

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-interview
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view the application.

## Usage

### Candidate Flow
1. **Upload Resume**: Drag and drop or select a PDF/DOCX file
2. **Complete Information**: Fill in any missing details if prompted
3. **Start Interview**: Begin the timed technical interview
4. **Answer Questions**: Respond to 6 questions with different difficulty levels
5. **View Results**: See your final score and AI-generated summary

### Interviewer Flow
1. **Access Dashboard**: Switch to the "Interviewer Dashboard" tab
2. **View Candidates**: See all candidates sorted by completion status and score
3. **Search & Filter**: Use search and status filters to find specific candidates
4. **View Details**: Click "View Details" to see complete interview history
5. **Monitor Progress**: Track interview statistics and candidate performance

## Project Structure

```
src/
├── components/          # React components
│   ├── CandidateInterface.tsx    # Main candidate interface
│   ├── InterviewChat.tsx         # Interview chat with timer
│   ├── InterviewerDashboard.tsx  # Interviewer dashboard
│   ├── CandidateDetailModal.tsx  # Detailed candidate view
│   ├── ResumeForm.tsx           # Manual resume form
│   ├── WelcomeBackModal.tsx     # Welcome back modal
│   └── MainApp.tsx              # Main application component
├── store/               # Redux store configuration
│   ├── index.ts                 # Store setup with persistence
│   ├── hooks.ts                 # Typed Redux hooks
│   └── slices/
│       └── interviewSlice.ts    # Interview state management
├── types/               # TypeScript type definitions
│   └── index.ts
├── utils/               # Utility functions
│   └── fileParser.ts            # PDF/DOCX parsing logic
└── App.tsx              # Root component
```

## Interview Questions

The application includes 6 pre-configured technical questions covering:

1. **JavaScript Fundamentals** (Easy, 20s)
2. **React Concepts** (Easy, 20s)  
3. **React Lifecycle** (Medium, 60s)
4. **Backend Security** (Medium, 60s)
5. **Database Design** (Hard, 120s)
6. **Performance Optimization** (Hard, 120s)

## Data Persistence

All interview data is automatically saved to local storage including:
- Candidate information and resume data
- Interview progress and answers
- Timer states and completion status
- AI-generated scores and summaries

Data persists across browser sessions, allowing candidates to resume interrupted interviews.

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Future Enhancements

- Integration with real AI services for dynamic question generation
- Video interview capabilities
- Advanced analytics and reporting
- Multi-language support
- Integration with HR systems
- Real-time collaboration features