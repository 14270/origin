import React from 'react';
import { Form, Input, Button, Space, Typography } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';

const { Title } = Typography;

interface ResumeFormProps {
  form: any;
  onSubmit: (values: any) => void;
  onCancel: () => void;
}

const ResumeForm: React.FC<ResumeFormProps> = ({ form, onSubmit, onCancel }) => {
  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      <Title level={4}>Enter Your Information</Title>
      <Form
        form={form}
        layout="vertical"
        onFinish={onSubmit}
        requiredMark={false}
      >
        <Form.Item
          name="name"
          label="Full Name"
          rules={[{ required: true, message: 'Please enter your full name' }]}
        >
          <Input 
            prefix={<UserOutlined />} 
            placeholder="Enter your full name"
            size="large"
          />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email Address"
          rules={[
            { required: true, message: 'Please enter your email' },
            { type: 'email', message: 'Please enter a valid email' }
          ]}
        >
          <Input 
            prefix={<MailOutlined />} 
            placeholder="Enter your email address"
            size="large"
          />
        </Form.Item>

        <Form.Item
          name="phone"
          label="Phone Number"
          rules={[{ required: true, message: 'Please enter your phone number' }]}
        >
          <Input 
            prefix={<PhoneOutlined />} 
            placeholder="Enter your phone number"
            size="large"
          />
        </Form.Item>

        <Space style={{ width: '100%', justifyContent: 'space-between' }}>
          <Button onClick={onCancel}>
            Back to Upload
          </Button>
          <Button type="primary" htmlType="submit">
            Continue to Interview
          </Button>
        </Space>
      </Form>
    </div>
  );
};

export default ResumeForm;
