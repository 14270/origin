import React from 'react';
import { Modal, Typography, Descriptions, Card, Timeline, Tag, Space, Divider } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { Candidate } from '../types';

const { Title, Text } = Typography;

interface CandidateDetailModalProps {
  candidate: Candidate;
  visible: boolean;
  onClose: () => void;
}

const CandidateDetailModal: React.FC<CandidateDetailModalProps> = ({ candidate, visible, onClose }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'green';
      case 'medium': return 'orange';
      case 'hard': return 'red';
      default: return 'blue';
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getScoreColor = (score?: number) => {
    if (!score) return 'default';
    if (score >= 80) return 'success';
    if (score >= 70) return 'warning';
    return 'error';
  };

  return (
    <Modal
      title={`Candidate Details - ${candidate.name}`}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
      style={{ top: 20 }}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="large">
        {/* Basic Information */}
        <Card title="Basic Information" size="small">
          <Descriptions column={1} size="small">
            <Descriptions.Item label={<><UserOutlined /> Name</>}>
              {candidate.name}
            </Descriptions.Item>
            <Descriptions.Item label={<><MailOutlined /> Email</>}>
              {candidate.email}
            </Descriptions.Item>
            <Descriptions.Item label={<><PhoneOutlined /> Phone</>}>
              {candidate.phone}
            </Descriptions.Item>
            <Descriptions.Item label="Status">
              <Tag color={candidate.interviewCompleted ? 'green' : candidate.interviewStarted ? 'orange' : 'blue'}>
                {candidate.interviewCompleted ? 'Completed' : candidate.interviewStarted ? 'In Progress' : 'Not Started'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Last Active">
              {new Date(candidate.lastActive).toLocaleString()}
            </Descriptions.Item>
          </Descriptions>
        </Card>

        {/* Interview Progress */}
        <Card title="Interview Progress" size="small">
          <Space direction="vertical" style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text strong>Progress: {candidate.answers.length}/6 questions</Text>
              <Text type="secondary">
                {((candidate.answers.length / 6) * 100).toFixed(0)}% Complete
              </Text>
            </div>
            
            {candidate.interviewCompleted && candidate.finalScore && (
              <>
                <Divider />
                <div style={{ textAlign: 'center' }}>
                  <Title level={4}>Final Score</Title>
                  <Tag color={getScoreColor(candidate.finalScore)} style={{ fontSize: '18px', padding: '8px 16px' }}>
                    {candidate.finalScore}/100
                  </Tag>
                </div>
                {candidate.summary && (
                  <Card size="small" style={{ backgroundColor: '#fafafa' }}>
                    <Title level={5}>AI Summary:</Title>
                    <Text>{candidate.summary}</Text>
                  </Card>
                )}
              </>
            )}
          </Space>
        </Card>

        {/* Interview Answers */}
        {candidate.answers.length > 0 && (
          <Card title="Interview Answers" size="small">
            <Timeline>
              {candidate.answers.map((answer, index) => (
                <Timeline.Item
                  key={answer.questionId}
                  color={getDifficultyColor(answer.difficulty)}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <Text strong>Question {index + 1}</Text>
                      <Space>
                        <Tag color={getDifficultyColor(answer.difficulty)}>
                          {answer.difficulty.toUpperCase()}
                        </Tag>
                        <Text type="secondary">
                          <ClockCircleOutlined /> {formatTime(answer.timeSpent)}
                        </Text>
                      </Space>
                    </div>
                    <Text strong style={{ display: 'block', marginBottom: 4 }}>
                      {answer.question}
                    </Text>
                    <Card size="small" style={{ backgroundColor: '#fafafa', marginTop: 8 }}>
                      <Text>{answer.answer}</Text>
                    </Card>
                    <Text type="secondary" style={{ fontSize: '12px', marginTop: 4, display: 'block' }}>
                      Answered on: {new Date(answer.timestamp).toLocaleString()}
                    </Text>
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
          </Card>
        )}

        {/* Resume Information */}
        {candidate.resumeText && candidate.resumeText !== 'Manually entered information' && (
          <Card title="Resume Content" size="small">
            <Card size="small" style={{ backgroundColor: '#fafafa', maxHeight: 200, overflow: 'auto' }}>
              <Text style={{ whiteSpace: 'pre-wrap' }}>
                {candidate.resumeText.substring(0, 500)}
                {candidate.resumeText.length > 500 && '...'}
              </Text>
            </Card>
          </Card>
        )}
      </Space>
    </Modal>
  );
};

export default CandidateDetailModal;
