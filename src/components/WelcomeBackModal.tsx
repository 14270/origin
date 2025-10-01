import React from "react";
import { Modal, Button, Typography, Space } from "antd";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import {
  showWelcomeBackModal as setWelcomeBackModal,
  resumeInterview,
  startInterview,
} from "../store/slices/interviewSlice";

const { Title, Text } = Typography;

const WelcomeBackModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const { currentCandidate, showWelcomeBackModal } = useAppSelector(
    (state) => state.interview
  );

  const handleResume = () => {
    if (currentCandidate) {
      if (
        currentCandidate.interviewStarted &&
        !currentCandidate.interviewCompleted
      ) {
        dispatch(resumeInterview());
      } else if (!currentCandidate.interviewStarted) {
        dispatch(startInterview(currentCandidate.id));
      }
      dispatch(setWelcomeBackModal(false));
    }
  };

  const handleStartNew = () => {
    dispatch(setWelcomeBackModal(false));
    // This will allow the candidate to start fresh
  };

  return (
    <Modal
      title="Welcome Back!"
      open={showWelcomeBackModal}
      onCancel={() => dispatch(setWelcomeBackModal(false))}
      footer={[
        <Button key="new" onClick={handleStartNew}>
          Start New Interview
        </Button>,
        <Button key="resume" type="primary" onClick={handleResume}>
          Resume Interview
        </Button>,
      ]}
      centered
    >
      <Space direction="vertical" style={{ width: "100%" }}>
        <Title level={4}>Hello {currentCandidate?.name}!</Title>
        <Text>
          {currentCandidate?.interviewStarted &&
          !currentCandidate?.interviewCompleted
            ? `You have an interview in progress. You were on question ${
                currentCandidate.currentQuestionIndex + 1
              } of 6. Would you like to resume where you left off?`
            : currentCandidate?.interviewCompleted
            ? "You have completed an interview. Would you like to start a new one?"
            : "Welcome back! You can start your interview now."}
        </Text>
        {currentCandidate?.interviewStarted &&
          !currentCandidate?.interviewCompleted && (
            <Text type="secondary">
              Progress: {currentCandidate.answers.length} of 6 questions
              completed
            </Text>
          )}
      </Space>
    </Modal>
  );
};

export default WelcomeBackModal;
