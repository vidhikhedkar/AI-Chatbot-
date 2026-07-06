import React, { useState } from 'react';
import {
    Layout,
    Menu,
    Row,
    Col,
    Typography,
    Card,
    Drawer,
    Space,
    Button,
    Switch,
    Collapse
} from 'antd';
import {
    MenuOutlined,
    ThunderboltOutlined,
    SafetyCertificateOutlined,
    CustomerServiceOutlined,
    ArrowRightOutlined,
    CheckCircleFilled,
    QuestionCircleOutlined
} from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;

const Home = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isYearly, setIsYearly] = useState(false);

    const menuItems = [
        { key: '1', label: 'Home' },
        { key: '2', label: 'Features' },
        { key: '3', label: 'Pricing' },
        { key: '4', label: 'FAQ' },
    ];

    // FAQ Content Data Array
    const faqItems = [
        {
            key: '1',
            label: <span className="font-semibold text-gray-800">How difficult is it to integrate the chatbot into an existing website?</span>,
            children: <p className="text-gray-600 text-sm leading-relaxed">It takes less than 5 minutes! We provide a single line of script code that you can paste right before your site's closing body tag, or you can use our native React component library directly.</p>,
        },
        {
            key: '2',
            label: <span className="font-semibold text-gray-800">Can the chatbot sync data directly with my CRM?</span>,
            children: <p className="text-gray-600 text-sm leading-relaxed">Absolutely. Out of the box, ChatBotix supports Webhooks, Salesforce, HubSpot, and custom REST API connections to pipe user inputs straight into your data pipeline.</p>,
        },
        {
            key: '3',
            label: <span className="font-semibold text-gray-800">Is data handled securely under international privacy rules?</span>,
            children: <p className="text-gray-600 text-sm leading-relaxed">Yes, security is a core pillar. All transmission strings use end-to-end encryption, and our architecture is fully compliant with GDPR, CCPA, and standard enterprise recruitment privacy policies.</p>,
        }
    ];

    return (
        <Layout className="min-h-screen bg-white font-sans overflow-x-hidden">

            {/* 1. Responsive Header Navigation */}
            <Header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md px-4 sm:px-8 border-b border-gray-100 flex items-center justify-between h-16">
                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md shadow-blue-200">
                        C
                    </div>
                    <span className="text-xl font-bold tracking-tight bg-linear-to-r from-gray-900 to-gray-700 bg-clip-text text-white">
                        ChatBotix
                    </span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                    <Menu
                        mode="horizontal"
                        items={menuItems}
                        defaultSelectedKeys={['1']}
                        className="border-none min-w-[320px] font-medium text-gray-600"
                    />
                    <Space size="middle">
                        <Button type="text" className="font-medium text-gray-600">Sign In</Button>
                        <Button type="primary" className="bg-blue-600 hover:bg-blue-700 rounded-lg h-9 font-medium border-none shadow-sm">
                            Get Started
                        </Button>
                    </Space>
                </div>

                {/* Mobile Menu Trigger */}
                <Button
                    type="text"
                    icon={<MenuOutlined className="text-lg" />}
                    className="md:hidden flex items-center justify-center text-gray-700"
                    onClick={() => setMobileMenuOpen(true)}
                />
            </Header>

            {/* Mobile Drawer */}
            <Drawer title="Navigation" placement="right" onClose={() => setMobileMenuOpen(false)} open={mobileMenuOpen} width={280}>
                <Menu mode="vertical" items={menuItems} defaultSelectedKeys={['1']} className="border-none text-base" onClick={() => setMobileMenuOpen(false)} />
                <div className="flex flex-col gap-3 mt-8 px-3">
                    <Button type="default" className="w-full h-10 font-medium rounded-lg">Sign In</Button>
                    <Button type="primary" className="w-full h-10 bg-blue-600 font-medium rounded-lg border-none">Get Started</Button>
                </div>
            </Drawer>

            <Content>

                {/* 2. Hero Section */}
                <section className="relative py-16 sm:py-24 bg-linear-to-b from-blue-50/40 via-white to-white px-4 sm:px-8">
                    <div className="max-w-6xl mx-auto">
                        <Row gutter={[32, 48]} align="middle">
                            <Col xs={24} md={12} className="text-center md:text-left">
                                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs font-semibold mb-6 border border-blue-100/50">
                                    <ThunderboltOutlined /> Next-Gen AI Architecture
                                </div>
                                <Title className="text-3xl! sm:text-4xl! lg:text-5xl! font-extrabold! tracking-tight! text-gray-900! leading-tight!">
                                    Engage Your Users with Intelligent Automation
                                </Title>
                                <Paragraph className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto md:mx-0 mt-4 leading-relaxed">
                                    Build elegant interactive customer workflows, streamline recruitment processes, and manage instant service solutions smoothly.
                                </Paragraph>
                                <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
                                    <Button type="primary" size="large" icon={<ArrowRightOutlined />} className="bg-blue-600 hover:bg-blue-700 h-12 px-6 rounded-xl font-semibold border-none flex flex-row-reverse gap-2 items-center shadow-lg shadow-blue-200/50">
                                        Launch Chatbot
                                    </Button>
                                    <Button size="large" className="h-12 px-6 rounded-xl font-semibold text-gray-700">
                                        View Docs
                                    </Button>
                                </div>
                            </Col>

                            <Col xs={24} md={12} className="flex justify-center relative">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl -z-10" />
                                <div className="w-full max-w-105 h-80 bg-linear-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 shadow-2xl relative flex flex-col justify-between text-white transform hover:scale-[1.01] transition-transform duration-300">
                                    <div>
                                        <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl backdrop-blur-md border border-white/10">🤖</div>
                                        <h3 className="text-xl font-bold mt-6">Smart Agent Sandbox</h3>
                                        <p className="text-blue-100 text-xs mt-2 leading-relaxed opacity-90">Experience instant processing speed capabilities, multi-language conversational structures, and responsive user node feedback channels natively.</p>
                                    </div>
                                    <div className="bg-white/10 px-4 py-2.5 rounded-xl flex justify-between items-center text-xs backdrop-blur-md border border-white/10">
                                        <span className="font-mono text-blue-200">Status: Active Engine</span>
                                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </section>

                {/* 3. NEW COMPONENT: Metrics & Social Proof Stats Banner */}
                <section className="bg-gray-50/60 border-y border-gray-100 py-10 px-4 sm:px-8">
                    <div className="max-w-5xl mx-auto">
                        <Row gutter={[24, 24]} className="text-center">
                            <Col xs={12} sm={6}>
                                <div className="text-2xl sm:text-3xl font-black text-gray-900">99.9%</div>
                                <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-semibold">Uptime Slate</div>
                            </Col>
                            <Col xs={12} sm={6}>
                                <div className="text-2xl sm:text-3xl font-black text-blue-600">14M+</div>
                                <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-semibold">Chats Routed</div>
                            </Col>
                            <Col xs={12} sm={6}>
                                <div className="text-2xl sm:text-3xl font-black text-gray-900">&lt; 1.2s</div>
                                <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-semibold">Bot Response</div>
                            </Col>
                            <Col xs={12} sm={6}>
                                <div className="text-2xl sm:text-3xl font-black text-blue-600">4.9/5</div>
                                <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-semibold">Client Rating</div>
                            </Col>
                        </Row>
                    </div>
                </section>

                {/* 4. Core Features Section */}
                <section className="py-20 bg-white px-4 sm:px-8">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center max-w-xl mx-auto mb-14">
                            <Title level={2} className="font-bold! text-gray-900!">Built for Modern Scalability</Title>
                            <Paragraph className="text-gray-500 text-sm sm:text-base">Discover tools curated to streamline cross-platform conversation branches instantly.</Paragraph>
                        </div>

                        <Row gutter={[24, 24]}>
                            <Col xs={24} sm={12} lg={8}>
                                <Card className="h-full rounded-2xl hover:shadow-xl transition-shadow border-gray-100 bg-gray-50/30">
                                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 text-lg mb-4"><ThunderboltOutlined /></div>
                                    <h4 className="text-base font-bold text-gray-900 mb-2">Instant Node Routing</h4>
                                    <p className="text-gray-500 text-xs leading-relaxed">Instantly routes users to targeted informational nodes or redirects safely onto direct forms.</p>
                                </Card>
                            </Col>
                            <Col xs={24} sm={12} lg={8}>
                                <Card className="h-full rounded-2xl hover:shadow-xl transition-shadow border-gray-100 bg-gray-50/30">
                                    <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600 text-lg mb-4"><SafetyCertificateOutlined /></div>
                                    <h4 className="text-base font-bold text-gray-900 mb-2">Secure Encrypted Audits</h4>
                                    <p className="text-gray-500 text-xs leading-relaxed">Stands fully compliant with organizational data privacy mandates and corporate information frameworks.</p>
                                </Card>
                            </Col>
                            <Col xs={24} sm={12} lg={8}>
                                <Card className="h-full rounded-2xl hover:shadow-xl transition-shadow border-gray-100 bg-gray-50/30">
                                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 text-lg mb-4"><CustomerServiceOutlined /></div>
                                    <h4 className="text-base font-bold text-gray-900 mb-2">Conversational Context</h4>
                                    <p className="text-gray-500 text-xs leading-relaxed">Equipped with dynamic contextual retention arrays to sustain flawless chat strings natively.</p>
                                </Card>
                            </Col>
                        </Row>
                    </div>
                </section>

                {/* 5. NEW COMPONENT: Interactive Pricing Cards Section */}
                <section className="py-20 bg-gray-50/50 border-t border-gray-100 px-4 sm:px-8">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-12">
                            <Title level={2} className="font-bold! text-gray-900!">Simple, Transparent Pricing</Title>
                            <div className="flex items-center justify-center gap-3 mt-4">
                                <span className={`text-sm ${!isYearly ? 'text-gray-900 font-semibold' : 'text-gray-400'}`}>Monthly</span>
                                <Switch checked={isYearly} onChange={(checked) => setIsYearly(checked)} className="bg-blue-600" />
                                <span className={`text-sm ${isYearly ? 'text-gray-900 font-semibold' : 'text-gray-400'}`}>
                                    Yearly <Text type="success" className="text-xs bg-green-50 px-2 py-0.5 rounded-full ml-1 font-bold">Save 20%</Text>
                                </span>
                            </div>
                        </div>

                        <Row gutter={[24, 24]} justify="center">
                            {/* Plan 1: Standard Starter */}
                            <Col xs={24} md={11} lg={10}>
                                <Card className="rounded-3xl border-gray-200 p-2 shadow-sm h-full flex flex-col justify-between">
                                    <div>
                                        <div className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Standard</div>
                                        <div className="flex items-baseline gap-1 mb-4">
                                            <span className="text-3xl font-black text-gray-900">${isYearly ? '39' : '49'}</span>
                                            <span className="text-gray-400 text-xs">/ month</span>
                                        </div>
                                        <p className="text-gray-500 text-xs mb-6">Perfect for growing websites and interactive user support setups.</p>
                                        <ul className="space-y-3 text-xs text-gray-600 mb-8">
                                            <li className="flex items-center gap-2"><CheckCircleFilled className="text-blue-500" /> Up to 5,000 monthly active users</li>
                                            <li className="flex items-center gap-2"><CheckCircleFilled className="text-blue-500" /> Basic flow branching logic editor</li>
                                            <li className="flex items-center gap-2"><CheckCircleFilled className="text-blue-500" /> Standard Ant Design component shell</li>
                                        </ul>
                                    </div>
                                    <Button type="default" size="large" className="w-full rounded-xl font-bold h-11 border-blue-600 text-blue-600 hover:bg-blue-50/50">Start Free Trial</Button>
                                </Card>
                            </Col>

                            {/* Plan 2: Pro Premium (Highlighted Card) */}
                            <Col xs={24} md={11} lg={10}>
                                <Card className="rounded-3xl border-2 border-blue-600 p-2 shadow-md relative h-full flex flex-col justify-between overflow-hidden">
                                    <div className="absolute top-0 right-0 bg-blue-600 text-white font-bold text-[10px] px-3 py-1 rounded-bl-xl uppercase tracking-wider">Popular</div>
                                    <div>
                                        <div className="text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">Enterprise Pro</div>
                                        <div className="flex items-baseline gap-1 mb-4">
                                            <span className="text-3xl font-black text-gray-900">${isYearly ? '79' : '99'}</span>
                                            <span className="text-gray-400 text-xs">/ month</span>
                                        </div>
                                        <p className="text-gray-500 text-xs mb-6">For advanced business rules, direct data streams, and higher limits.</p>
                                        <ul className="space-y-3 text-xs text-gray-600 mb-8">
                                            <li className="flex items-center gap-2"><CheckCircleFilled className="text-blue-600" /> Unlimited chat sessions</li>
                                            <li className="flex items-center gap-2"><CheckCircleFilled className="text-blue-600" /> Dynamic webhook integrations</li>
                                            <li className="flex items-center gap-2"><CheckCircleFilled className="text-blue-600" /> Custom branding & analytics reports</li>
                                        </ul>
                                    </div>
                                    <Button type="primary" size="large" className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl font-bold h-11 border-none shadow-md shadow-blue-200">Upgrade to Pro</Button>
                                </Card>
                            </Col>
                        </Row>
                    </div>
                </section>

                {/* 6. NEW COMPONENT: Interactive FAQ Accordion Section */}
                <section className="py-20 bg-white px-4 sm:px-8">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-12">
                            <div className="text-blue-600 text-lg mb-2"><QuestionCircleOutlined /></div>
                            <Title level={2} className="font-bold! text-gray-900! m-0!">Frequently Asked Questions</Title>
                        </div>

                        <Collapse
                            items={faqItems}
                            defaultActiveKey={['1']}
                            expandIconPosition="end"
                            className="bg-transparent border-none ant-collapse-custom"
                            ghost
                        />
                    </div>
                </section>

            </Content>

            {/* 7. Minimalist Footer */}
            <Footer className="bg-gray-50 text-center py-8 px-4 text-gray-500 text-xs border-t border-gray-100">
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div>© 2026 ChatBotix. All rights reserved.</div>
                    <div className="flex gap-6 font-medium text-gray-400">
                        <a href="#" className="hover:text-gray-600 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-gray-600 transition-colors">Terms</a>
                        <a href="#" className="hover:text-gray-600 transition-colors">Support</a>
                    </div>
                </div>
            </Footer>

        </Layout>
    );
};

export default Home;