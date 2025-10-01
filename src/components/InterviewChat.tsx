import React, { useState, useEffect, useRef } from 'react';
import { Card, Button, Input, Typography, Progress, Space, Alert, message } from 'antd';
import { SendOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { submitAnswer, pauseInterview } from '../store/slices/interviewSlice';
import { Candidate, Answer } from '../types';

const { Title, Text } = Typography;
const { TextArea } = Input;

interface InterviewChatProps {
  candidate: Candidate;
}

const InterviewChat: React.FC<InterviewChatProps> = ({ candidate }) => {
  const dispatch = useAppDispatch();
  const { questions } = useAppSelector((state) => state.interview);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const currentQuestion = questions[candidate.currentQuestionIndex];

  useEffect(() => {
    if (currentQuestion) {
      setTimeLeft(currentQuestion.timeLimit);
      startTimeRef.current = Date.now();
      
      // Start timer
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [currentQuestion]);

  const handleAutoSubmit = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    const timeSpent = Math.floor((Date.now() - startTimeRef.current) / 1000);
    const answer: Answer = {
      questionId: currentQuestion.id,
      question: currentQuestion.text,
      answer: currentAnswer || 'No answer provided (time expired)',
      timeSpent,
      difficulty: currentQuestion.difficulty,
      timestamp: new Date().toISOString(),
    };

    dispatch(submitAnswer(answer));
    setCurrentAnswer('');
    message.info('Time\'s up! Answer submitted automatically.');
  };

  const handleSubmitAnswer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    setIsSubmitting(true);
    const timeSpent = Math.floor((Date.now() - startTimeRef.current) / 1000);
    
    const answer: Answer = {
      questionId: currentQuestion.id,
      question: currentQuestion.text,
      answer: currentAnswer.trim() || 'No answer provided',
      timeSpent,
      difficulty: currentQuestion.difficulty,
      timestamp: new Date().toISOString(),
    };

    dispatch(submitAnswer(answer));
    setCurrentAnswer('');
    setIsSubmitting(false);
    message.success('Answer submitted successfully!');
  };

  const handlePauseInterview = () => {
    dispatch(pauseInterview());
    message.info('Interview paused. You can resume anytime.');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '#52c41a';
      case 'medium': return '#faad14';
      case 'hard': return '#ff4d4f';
      default: return '#1890ff';
    }
  };

  const getProgressPercent = () => {
    return ((candidate.currentQuestionIndex + 1) / questions.length) * 100;
  };

  if (candidate.interviewCompleted) {
    return (
      <Card style={{ maxWidth: 600, margin: '0 auto' }}>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div style={{ textAlign: 'center' }}>
            <Title level={3}>Interview Completed! 🎉</Title>
            <Text>Thank you for completing the interview, {candidate.name}!</Text>
          </div>
          
          <Alert
            message="Final Score"
            description={`${candidate.finalScore}/100`}
            type={candidate.finalScore && candidate.finalScore >= 70 ? 'success' : 'warning'}
            showIcon
          />

          <Card size="small">
            <Title level={5}>AI Summary:</Title>
            <Text>{candidate.summary}</Text>
          </Card>

          <Button 
            type="primary" 
            size="large"
            onClick={() => window.location.reload()}
            style={{ width: '100%' }}
          >
            Start New Interview
          </Button>
        </Space>
      </Card>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <Card>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          {/* Progress Header */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <Title level={4} style={{ margin: 0 }}>
                Question {candidate.currentQuestionIndex + 1} of {questions.length}
              </Title>
              <Space>
                <Text strong style={{ color: getDifficultyColor(currentQuestion.difficulty) }}>
                  {currentQuestion.difficulty.toUpperCase()}
                </Text>
                <Button 
                  type="text" 
                  icon={<ClockCircleOutlined />}
                  onClick={handlePauseInterview}
                >
                  Pause
                </Button>
              </Space>
            </div>
            <Progress 
              percent={getProgressPercent()} 
              showInfo={false}
              strokeColor="#1890ff"
            />
          </div>

          {/* Timer */}
          <Alert
            message={
              <Space>
                <ClockCircleOutlined />
                <Text strong style={{ fontSize: '16px' }}>
                  Time Remaining: {formatTime(timeLeft)}
                </Text>
              </Space>
            }
            type={timeLeft <= 10 ? 'error' : timeLeft <= 30 ? 'warning' : 'info'}
            showIcon={false}
          />

          {/* Question */}
          <Card size="small" style={{ backgroundColor: '#fafafa' }}>
            <Title level={5}>Question:</Title>
            <Text style={{ fontSize: '16px', lineHeight: '1.6' }}>
              {currentQuestion.text}
            </Text>
            <div style={{ marginTop: 8 }}>
              <Text type="secondary">
                Category: {currentQuestion.category}
              </Text>
            </div>
          </Card>

          {/* Answer Input */}
          <div>
            <Text strong>Your Answer:</Text>
            <TextArea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={6}
              style={{ marginTop: 8 }}
              disabled={isSubmitting}
            />
          </div>

          {/* Submit Button */}
          <Button
            type="primary"
            size="large"
            icon={<SendOutlined />}
            onClick={handleSubmitAnswer}
            loading={isSubmitting}
            disabled={!currentAnswer.trim()}
            style={{ width: '100%' }}
          >
            Submit Answer
          </Button>

          <Text type="secondary" style={{ textAlign: 'center', display: 'block' }}>
            Your answer will be automatically submitted when the timer expires
          </Text>
        </Space>
      </Card>
    </div>
  );
};

export default InterviewChat;
