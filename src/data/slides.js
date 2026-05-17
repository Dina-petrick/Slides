export const slides = [
  {
    id: 1,
    type: 'title',
    title: 'Web SDK with Live Dashboard',
    subtitle: 'Real-Time Analytics and User Engagement Tracking System',
    meta: [
      { label: 'Student Name', value: 'DINAKARAN R' },
      { label: 'Register Number', value: 'DA2432306010021' },
      { label: 'Department', value: 'MCA' },
      { label: 'College', value: 'SRM University' },
      { label: 'Guide', value: 'Dr. VENKATA SUBRAMANIAN.J' },
      { label: 'Academic Year', value: '2024–2026' },
    ],
    tech: ['React', 'Javascript', 'Firebase', 'Web SDK', 'Live Dashboard', 'Analytics Engine'],
  },
  {
    id: 2,
    type: 'abstract',
    title: 'Abstract',
    description:
      'The Web SDK with Live Dashboard is a real-time analytics and engagement tracking platform designed to monitor user interactions on websites efficiently.',
    sections: [
      {
        heading: 'Key Features',
        items: [
          'Real-time event tracking',
          'User session monitoring',
          'Live analytics dashboard',
          'Campaign tracking and insights',
          'Performance monitoring',
        ],
      },
      {
        heading: 'Built With',
        items: ['React', 'Javascript', 'Firebase', 'Web SDK Architecture', 'Analytics Engine'],
      },
      {
        heading: 'Benefits',
        items: [
          'Real-time monitoring',
          'Improved user engagement analysis',
          'Faster debugging and tracking',
          'Scalable cloud-based infrastructure',
          'Secure data handling',
        ],
      },
    ],
  },
  {
    id: 3,
    type: 'split',
    title: 'Introduction',
    columns: [
      {
        heading: 'Current Challenges',
        icon: 'alert',
        cards: [
          {
            title: 'Limited Real-Time Tracking',
            text: 'Traditional analytics systems often delay event processing and reporting.',
          },
          {
            title: 'Complex Integration',
            text: 'Many tracking systems require complicated configurations and heavy implementation.',
          },
          {
            title: 'Lack of Centralized Monitoring',
            text: 'Businesses struggle to monitor user behavior across multiple pages and devices.',
          },
        ],
      },
      {
        heading: 'Proposed Solution',
        icon: 'check',
        cards: [
          {
            title: 'Lightweight Web SDK',
            text: 'Provides easy integration into websites with minimal setup.',
          },
          {
            title: 'Live Dashboard',
            text: 'Displays user events, sessions, and analytics instantly.',
          },
          {
            title: 'Smart Analytics',
            text: 'Tracks user behavior, engagement metrics, and performance insights in real time.',
          },
        ],
      },
    ],
  },
  {
    id: 4,
    type: 'grid',
    title: 'Project Objectives',
    items: [
      { title: 'Simplify SDK Integration', text: 'Create a lightweight and easy-to-use SDK for websites.' },
      { title: 'Real-Time Analytics', text: 'Enable instant event tracking and live monitoring.' },
      { title: 'User Behavior Tracking', text: 'Capture user interactions for better business insights.' },
      { title: 'Secure Data Management', text: 'Ensure safe and encrypted data handling.' },
      { title: 'Scalable Architecture', text: 'Support high traffic and multiple client applications efficiently.' },
      { title: 'Performance Optimization', text: 'Provide fast event processing with minimal impact on website speed.' },
    ],
  },
  {
    id: 5,
    type: 'audience',
    title: 'Target Audience',
    items: [
      { title: 'Businesses', text: 'Companies monitoring user engagement and website performance.', icon: 'building' },
      { title: 'Banking Sector', text: 'Teams analyzing campaigns and visitor interactions.', icon: 'megaphone' },
      // { title: 'Developers', text: 'Frontend developers integrating analytics systems into applications.', icon: 'code' },
      // { title: 'Product Teams', text: 'Teams requiring live behavioral insights for decision-making.', icon: 'layers' },
      { title: 'Startups', text: 'Organizations needing cost-effective analytics platforms.', icon: 'rocket' },
    ],
  },
  {
    id: 6,
    type: 'flow',
    title: 'System Overview',
    steps: [
      { label: 'User', sub: 'Website Visitor' },
      { label: 'Frontend Website', sub: 'Integrated Web SDK' },
      { label: 'Event Collection Layer', sub: 'Tracks clicks, page views, sessions, and interactions' },
      { label: 'Backend Services', sub: 'Firebase Firestore and APIs' },
      { label: 'Live Dashboard', sub: 'Real-time analytics visualization' },
    ],
    features: [
      'Real-time updates',
      'Session tracking',
      'Event analytics',
      'Data export',
      'Cross-device access',
    ],
  },
  {
    id: 7,
    type: 'architecture',
    title: 'System Architecture',
    layers: [
      {
        title: 'Frontend',
        items: ['React', 'Javascript', 'Tailwind CSS'],
        color: 'indigo',
      },
      {
        title: 'Web SDK Layer',
        items: ['Event tracking', 'Session management', 'Performance monitoring'],
        color: 'violet',
      },
      {
        title: 'Backend',
        items: ['Firebase Firestore', 'Firebase Authentication', 'Firebase Hosting'],
        color: 'cyan',
      },
      // {
      //   title: 'Third-Party Services',
      //   items: ['EmailJS', 'Cloudinary'],
      //   color: 'amber',
      // },
      {
        title: 'Dashboard & Utilities',
        items: ['Recharts', 'Chart.js', 'jsPDF', 'SheetJS', 'React Router'],
        color: 'emerald',
      },
    ],
  },
  {
    id: 8,
    type: 'sdk-flow',
    title: 'Web SDK Event Processing',
    steps: [
      'Website Interaction',
      'SDK Capture',
      'Processing Engine',
      'Database Storage',
      'Dashboard Visualization',
    ],
    features: [
      { title: 'Event Tracking', text: 'Tracks clicks, navigation, and interactions.' },
      { title: 'Session Monitoring', text: 'Captures session duration and activity.' },
      { title: 'Real-Time Sync', text: 'Instant dashboard updates.' },
      { title: 'Structured Data', text: 'Converts events into analytics-ready format.' },
    ],
  },
  {
    id: 9,
    type: 'features',
    title: 'Core Features Overview',
    items: [
      { title: 'Real-Time Event Tracking', text: 'Track user activities instantly.', icon: 'zap' },
      { title: 'Live Dashboard Analytics', text: 'Visualize user behavior and engagement.', icon: 'layout' },
      { title: 'Session Monitoring', text: 'Monitor active users and sessions.', icon: 'users' },
      { title: 'Campaign Tracking', text: 'Measure campaign performance.', icon: 'target' },
      { title: 'Export Reports', text: 'Download analytics data as Excel or PDF.', icon: 'download' },
      { title: 'Notifications & Alerts', text: 'Receive important activity alerts.', icon: 'bell' },
      { title: 'Performance Monitoring', text: 'Track website performance metrics.', icon: 'gauge' },
    ],
  },
  {
    id: 10,
    type: 'detail',
    title: 'Real-Time Event Tracking',
    features: [
      'Track clicks and page views',
      'Capture custom events',
      'Monitor navigation behavior',
      'Real-time event synchronization',
    ],
    benefits: [
      'Understand user behavior',
      'Improve user experience',
      'Identify engagement patterns',
    ],
    events: ['Button clicks', 'Form submissions', 'Scroll tracking', 'Route changes'],
  },
  {
    id: 11,
    type: 'dashboard',
    title: 'Live Dashboard Analytics',
    modules: ['Active users', 'Page analytics', 'Traffic sources', 'Session reports'],
    visuals: ['Real-time charts', 'Event distribution graphs', 'User activity timeline'],
    benefits: ['Faster business insights', 'Live monitoring', 'Better decision-making'],
  },
  {
    id: 12,
    type: 'session',
    title: 'Session Monitoring System',
    tracking:
      'Tracks user activity duration and navigation flow.',
    features: [
      'Active session count',
      'User inactivity detection',
      'Session timeout handling',
      'Multi-device tracking',
    ],
    advantages: [
      'Improved engagement analysis',
      'Better user flow understanding',
      'Enhanced analytics accuracy',
    ],
  },
  {
    id: 13,
    type: 'analytics',
    title: 'Analytics Dashboard',
    insights: [
      { title: 'Weekly Traffic Trends', text: 'Shows visitor growth and activity.' },
      { title: 'User Engagement Metrics', text: 'Tracks clicks, sessions, and conversions.' },
      { title: 'Top Pages', text: 'Displays most visited pages.' },
      { title: 'Device Analytics', text: 'Analyzes desktop and mobile traffic.' },
    ],
    benefits: [
      'Data-driven decisions',
      'Campaign optimization',
      'User behavior understanding',
    ],
  },
  {
    id: 14,
    type: 'notification',
    title: 'Notification & Alert System',
    flow: ['User Activity', 'SDK Detection', 'Alert Trigger', 'Dashboard Notification', 'Email Notification'],
    features: [
      'Real-time alerts',
      'Email notifications',
      'Error tracking',
      'Activity monitoring',
    ],
    benefits: [
      'Faster issue detection',
      'Better monitoring',
      'Improved operational efficiency',
    ],
  },
  {
    id: 15,
    type: 'security',
    title: 'Security and Authentication',
    items: [
      { title: 'Firebase Authentication', text: 'Secure login and token-based authentication.' },
      { title: 'Data Encryption', text: 'Encrypted data transfer using HTTPS.' },
      { title: 'Access Control', text: 'Role-based dashboard access.' },
      { title: 'Input Validation', text: 'Prevents malicious data injection.' },
      { title: 'Session Security', text: 'Secure session management and token validation.' },
      { title: 'Environment Protection', text: 'Sensitive keys stored securely using environment variables.' },
    ],
  },
  {
    id: 16,
    type: 'value',
    title: 'Business Value & Impact',
    business: [
      { title: 'Better User Insights', text: 'Understand customer behavior effectively.' },
      { title: 'Real-Time Monitoring', text: 'Track website activities instantly.' },
      { title: 'Improved Decision Making', text: 'Use analytics for business growth.' },
    ],
    technical: [
      { title: 'Scalable Infrastructure', text: 'Supports large-scale traffic efficiently.' },
      { title: 'Cost Efficient', text: 'Cloud-based architecture reduces maintenance cost.' },
      { title: 'Fast Performance', text: 'Optimized SDK with minimal website impact.' },
    ],
  },
  {
    id: 17,
    type: 'comparison',
    title: 'Competitive Analysis',
    table: [
      { system: 'Google Analytics', limitation: 'Complex customization' },
      { system: 'Hotjar', limitation: 'Limited free features' },
      { system: 'Mixpanel', limitation: 'Expensive for scaling' },
      { system: 'Traditional SDKs', limitation: 'Delayed analytics' },
    ],
    advantages: [
      { title: 'Lightweight SDK', text: 'Easy and fast integration.' },
      { title: 'Real-Time Dashboard', text: 'Instant analytics updates.' },
      { title: 'Cost Effective', text: 'Affordable solution for businesses.' },
      { title: 'Custom Event Tracking', text: 'Supports flexible event monitoring.' },
    ],
  },
  {
    id: 18,
    type: 'conclusion',
    title: 'Conclusion & Future Enhancements',
    success: [
      'Successfully developed a lightweight Web SDK system',
      'Implemented real-time dashboard analytics',
      'Improved event tracking and user monitoring',
      'Created scalable cloud-based architecture',
    ],
    future: [
      { title: 'AI-Based Analytics', text: 'Predict user behavior using AI models.' },
      { title: 'Heatmap Tracking', text: 'Visualize user interactions on pages.' },
      { title: 'Advanced Reporting', text: 'Generate intelligent business reports.' },
      { title: 'Mobile SDK Support', text: 'Extend analytics support for mobile applications.' },
    ],
  },
  {
    id: 19,
    type: 'thanks',
    title: 'Thank You',
    subtitle: 'Questions & Discussion',
  },
]
