import React from 'react';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const ApplyPage = () => {
    const [form] = Form.useForm();

    // Handle successful form submission
    // const onFinish = (values) => {
    //     console.log('Application Submitted Successfully:', values);
    //     message.success('Application submitted successfully!');
    //     form.resetFields(); // Resets the input fields back to empty
    // };


    const onFinish = async (values) => {
        try {
            const response = await fetch(
                "http://localhost/vidhi/wp-json/react-api/v1/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: values.fullName,
                        email: values.email,
                        phone: values.phone,
                        message: "Application Form"
                    }),
                }
            );

            const result = await response.json();
            console.log(result);

            if (result.success) {
                message.success("Application submitted successfully!");
                form.resetFields();
            } else {
                message.error("Something went wrong.");
            }

        } catch (error) {
            console.error(error);
            message.error("Unable to connect to the server.");
        }
    };



    // Handle failed form submission validation
    const onFinishFailed = (errorInfo) => {
        console.log('Validation Failed:', errorInfo);
        message.error('Please fix the errors in the form before submitting.');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
            <Card
                className="w-full max-w-md shadow-xl rounded-2xl border-none"
                bodyStyle={{ padding: '2rem' }}
            >
                {/* Typography Section */}
                <div className="text-center mb-6">
                    <Title level={2} style={{ margin: 0, fontWeight: 700 }}>
                        Apply Now
                    </Title>
                    <Paragraph type="secondary" className="mt-2" style={{ margin: 0 }}>
                        Welcome to the application page. Please fill out your details.
                    </Paragraph>
                </div>

                {/* Ant Design Form Component */}
                <Form
                    form={form}
                    name="apply_form"
                    layout="vertical"
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    requiredMark="optional"
                    size="large"
                >
                    {/* Full Name Field */}
                    <Form.Item
                        name="fullName"
                        label="Full Name"
                        rules={[
                            { required: true, message: 'Please enter your full name' },
                            { min: 3, message: 'Name must be at least 3 characters long' }
                        ]}
                    >
                        <Input
                            prefix={<UserOutlined className="text-gray-400" />}
                            placeholder="e.g. John Doe"
                            className="rounded-lg"
                        />
                    </Form.Item>

                    {/* Email Field */}
                    <Form.Item
                        name="email"
                        label="Email Address"
                        rules={[
                            { required: true, message: 'Please enter your email address' },
                            { type: 'email', message: 'Please enter a valid email address' }
                        ]}
                    >
                        <Input
                            prefix={<MailOutlined className="text-gray-400" />}
                            placeholder="e.g. john@example.com"
                            className="rounded-lg"
                        />
                    </Form.Item>

                    {/* Phone Field */}
                    <Form.Item
                        name="phone"
                        label="Phone Number"
                        rules={[
                            { required: true, message: 'Please enter your phone number' },
                            {
                                pattern: /^[0-9+\s-]{7,15}$/,
                                message: 'Please enter a valid phone number format'
                            }
                        ]}
                    >
                        <Input
                            prefix={<PhoneOutlined className="text-gray-400" />}
                            placeholder="e.g. +1 234 567 890"
                            className="rounded-lg"
                        />
                    </Form.Item>

                    {/* Submit Button */}
                    <Form.Item style={{ marginBottom: 0 }} className="pt-2">
                        <Button
                            type="primary"
                            htmlType="submit"
                            className="w-full h-11 bg-blue-600 hover:bg-blue-700 font-semibold text-base rounded-lg transition-colors border-none"
                        >
                            Submit Application
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default ApplyPage;