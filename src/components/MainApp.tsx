import React, { useState, useEffect } from 'react';
import { Tabs, Layout, Typography } from 'antd';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import CandidateInterface from './CandidateInterface';
import InterviewerDashboard from './InterviewerDashboard';
import WelcomeBackModal from './WelcomeBackModal';

const { Header, Content } = Layout;
const { Title } = Typography;
const { TabPane } = Tabs;

const MainApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('candidate');
  const { currentCandidate, showWelcomeBackModal } = useAppSelector((state) => state.interview);

  useEffect(() => {
    // Check if there's an existing candidate session
    if (currentCandidate && !currentCandidate.interviewCompleted) {
      setActiveTab('candidate');
    }
  }, [currentCandidate]);

  const handleTabChange = (key: string) => {
    setActiveTab(key);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#fff', padding: '0 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <Title level={3} style={{ margin: '16px 0', color: '#1890ff' }}>
          AI Interview Assistant
        </Title>
      </Header>
      <Content style={{ padding: '24px' }}>
        <Tabs activeKey={activeTab} onChange={handleTabChange} size="large">
          <TabPane tab="Candidate Interview" key="candidate">
            <CandidateInterface />
          </TabPane>
          <TabPane tab="Interviewer Dashboard" key="interviewer">
            <InterviewerDashboard />
          </TabPane>
        </Tabs>
      </Content>
      {showWelcomeBackModal && <WelcomeBackModal />}
    </Layout>
  );
};

export default MainApp;
