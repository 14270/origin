import React, { useState, useEffect } from 'react';
import { Card, Upload, Button, Form, Input, message, Typography, Space, Divider, Alert } from 'antd';
import { UploadOutlined, UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { addCandidate, updateCandidate, startInterview, setCurrentCandidate } from '../store/slices/interviewSlice';
import { parsePDF, parseDOCX, validateFile } from '../utils/fileParser';
import InterviewChat from './InterviewChat';
import ResumeForm from './ResumeForm';

const { Title, Text } = Typography;
const { Dragger } = Upload;

const CandidateInterface: React.FC = () => {
  const dispatch = useAppDispatch();
  const { currentCandidate, isInterviewActive } = useAppSelector((state) => state.interview);
  const [uploading, setUploading] = useState(false);
  const [showManualForm, setShowManualForm] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    // Check for existing candidate session
    if (currentCandidate && !currentCandidate.interviewCompleted) {
      dispatch(setCurrentCandidate(currentCandidate));
    }
  }, [currentCandidate, dispatch]);

  const handleFileUpload = async (file: File) => {
    const validation = validateFile(file);
    if (!validation.valid) {
      message.error(validation.error);
      return false;
    }

    setUploading(true);
    try {
      let parsedData;
      if (file.type === 'application/pdf') {
        parsedData = await parsePDF(file);
      } else {
        parsedData = await parseDOCX(file);
      }

      // Check for missing information
      const missingFields = [];
      if (!parsedData.name) missingFields.push('Name');
      if (!parsedData.email) missingFields.push('Email');
      if (!parsedData.phone) missingFields.push('Phone');

      if (missingFields.length > 0) {
        message.warning(`Missing information detected: ${missingFields.join(', ')}. Please fill in manually.`);
        form.setFieldsValue({
          name: parsedData.name,
          email: parsedData.email,
          phone: parsedData.phone,
        });
        setShowManualForm(true);
      } else {
        // All information found, create candidate
        dispatch(addCandidate({
          name: parsedData.name,
          email: parsedData.email,
          phone: parsedData.phone,
          resume: file,
          resumeText: parsedData.fullText,
        }));
        message.success('Resume uploaded successfully!');
      }
    } catch (error) {
      message.error('Failed to parse resume. Please try again or fill in manually.');
      setShowManualForm(true);
    } finally {
      setUploading(false);
    }
    return false; // Prevent auto upload
  };

  const handleManualSubmit = (values: any) => {
    dispatch(addCandidate({
      name: values.name,
      email: values.email,
      phone: values.phone,
      resumeText: 'Manually entered information',
    }));
    message.success('Information saved successfully!');
    setShowManualForm(false);
  };

  const handleStartInterview = () => {
    if (currentCandidate) {
      dispatch(startInterview(currentCandidate.id));
    }
  };

  // If interview is active, show interview chat
  if (isInterviewActive && currentCandidate) {
    return <InterviewChat candidate={currentCandidate} />;
  }

  // If candidate exists but interview not started, show start button
  if (currentCandidate && !currentCandidate.interviewCompleted) {
    return (
      <Card style={{ maxWidth: 600, margin: '0 auto' }}>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div style={{ textAlign: 'center' }}>
            <Title level={3}>Ready to Start Your Interview</Title>
            <Text>Hello {currentCandidate.name}! Your information has been saved.</Text>
          </div>
          
          <Alert
            message="Interview Details"
            description="You will answer 6 technical questions with different difficulty levels and time limits. Good luck!"
            type="info"
            showIcon
          />

          <Button 
            type="primary" 
            size="large" 
            onClick={handleStartInterview}
            style={{ width: '100%' }}
          >
            Start Interview
          </Button>
        </Space>
      </Card>
    );
  }

  // Initial state - upload resume or fill form manually
  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <Card>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div style={{ textAlign: 'center' }}>
            <Title level={2}>Welcome to AI Interview Assistant</Title>
            <Text>Upload your resume to get started with the interview process</Text>
          </div>

          <Divider />

          {!showManualForm ? (
            <>
              <Dragger
                accept=".pdf,.docx,.doc"
                beforeUpload={handleFileUpload}
                showUploadList={false}
              >
                <p className="ant-upload-drag-icon">
                  {uploading ? <div>Processing...</div> : <UploadOutlined />}
                </p>
                <p className="ant-upload-text">
                  {uploading ? 'Processing your resume...' : 'Click or drag resume file to this area to upload'}
                </p>
                <p className="ant-upload-hint">
                  Support for PDF and DOCX files up to 5MB
                </p>
              </Dragger>

              <div style={{ textAlign: 'center' }}>
                <Text type="secondary">or</Text>
              </div>

              <Button 
                type="dashed" 
                onClick={() => setShowManualForm(true)}
                style={{ width: '100%' }}
              >
                Fill Information Manually
              </Button>
            </>
          ) : (
            <ResumeForm 
              form={form}
              onSubmit={handleManualSubmit}
              onCancel={() => setShowManualForm(false)}
            />
          )}
        </Space>
      </Card>
    </div>
  );
};

export default CandidateInterface;
