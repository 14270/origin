import React, { useState } from 'react';
import { Table, Card, Typography, Tag, Button, Space, Input, Select, Row, Col, Statistic } from 'antd';
import { SearchOutlined, EyeOutlined, UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { useAppSelector } from '../store/hooks';
import CandidateDetailModal from './CandidateDetailModal';
import { Candidate } from '../types';

const { Title } = Typography;
const { Search } = Input;
const { Option } = Select;

const InterviewerDashboard: React.FC = () => {
  const { candidates } = useAppSelector((state) => state.interview);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Sort candidates by score (highest first), then by completion status
  const sortedCandidates = [...candidates].sort((a, b) => {
    if (a.interviewCompleted && b.interviewCompleted) {
      return (b.finalScore || 0) - (a.finalScore || 0);
    }
    if (a.interviewCompleted && !b.interviewCompleted) return -1;
    if (!a.interviewCompleted && b.interviewCompleted) return 1;
    return 0;
  });

  // Filter candidates based on search and status
  const filteredCandidates = sortedCandidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         candidate.email.toLowerCase().includes(searchText.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' ||
                         (statusFilter === 'completed' && candidate.interviewCompleted) ||
                         (statusFilter === 'in-progress' && candidate.interviewStarted && !candidate.interviewCompleted) ||
                         (statusFilter === 'not-started' && !candidate.interviewStarted);
    
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: Candidate) => (
        <Space>
          <UserOutlined />
          <span>{text}</span>
        </Space>
      ),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (text: string) => (
        <Space>
          <MailOutlined />
          <span>{text}</span>
        </Space>
      ),
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
      render: (text: string) => (
        <Space>
          <PhoneOutlined />
          <span>{text}</span>
        </Space>
      ),
    },
    {
      title: 'Status',
      key: 'status',
      render: (record: Candidate) => {
        if (record.interviewCompleted) {
          return <Tag color="green">Completed</Tag>;
        } else if (record.interviewStarted) {
          return <Tag color="orange">In Progress</Tag>;
        } else {
          return <Tag color="blue">Not Started</Tag>;
        }
      },
    },
    {
      title: 'Progress',
      key: 'progress',
      render: (record: Candidate) => {
        if (record.interviewCompleted) {
          return <span>6/6 (100%)</span>;
        } else if (record.interviewStarted) {
          return <span>{record.answers.length}/6 ({(record.answers.length / 6 * 100).toFixed(0)}%)</span>;
        } else {
          return <span>0/6 (0%)</span>;
        }
      },
    },
    {
      title: 'Score',
      dataIndex: 'finalScore',
      key: 'finalScore',
      render: (score: number, record: Candidate) => {
        if (record.interviewCompleted && score) {
          const color = score >= 80 ? 'green' : score >= 70 ? 'orange' : 'red';
          return <Tag color={color}>{score}/100</Tag>;
        }
        return <span>-</span>;
      },
      sorter: (a: Candidate, b: Candidate) => (a.finalScore || 0) - (b.finalScore || 0),
    },
    {
      title: 'Last Active',
      dataIndex: 'lastActive',
      key: 'lastActive',
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (record: Candidate) => (
        <Button
          type="primary"
          icon={<EyeOutlined />}
          onClick={() => setSelectedCandidate(record)}
          size="small"
        >
          View Details
        </Button>
      ),
    },
  ];

  const getStats = () => {
    const total = candidates.length;
    const completed = candidates.filter(c => c.interviewCompleted).length;
    const inProgress = candidates.filter(c => c.interviewStarted && !c.interviewCompleted).length;
    const notStarted = candidates.filter(c => !c.interviewStarted).length;
    const averageScore = completed > 0 
      ? Math.round(candidates.filter(c => c.interviewCompleted && c.finalScore).reduce((sum, c) => sum + (c.finalScore || 0), 0) / completed)
      : 0;

    return { total, completed, inProgress, notStarted, averageScore };
  };

  const stats = getStats();

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Total Candidates" value={stats.total} prefix={<UserOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Completed" value={stats.completed} valueStyle={{ color: '#3f8600' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="In Progress" value={stats.inProgress} valueStyle={{ color: '#cf1322' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Average Score" value={stats.averageScore} suffix="/100" />
          </Card>
        </Col>
      </Row>

      <Card>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <Title level={3} style={{ margin: 0 }}>Candidates</Title>
            <Space>
              <Search
                placeholder="Search candidates..."
                allowClear
                style={{ width: 250 }}
                onChange={(e) => setSearchText(e.target.value)}
                prefix={<SearchOutlined />}
              />
              <Select
                value={statusFilter}
                onChange={setStatusFilter}
                style={{ width: 150 }}
              >
                <Option value="all">All Status</Option>
                <Option value="completed">Completed</Option>
                <Option value="in-progress">In Progress</Option>
                <Option value="not-started">Not Started</Option>
              </Select>
            </Space>
          </div>

          <Table
            columns={columns}
            dataSource={filteredCandidates}
            rowKey="id"
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} candidates`,
            }}
            scroll={{ x: 800 }}
          />
        </Space>
      </Card>

      {selectedCandidate && (
        <CandidateDetailModal
          candidate={selectedCandidate}
          visible={!!selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
        />
      )}
    </div>
  );
};

export default InterviewerDashboard;
