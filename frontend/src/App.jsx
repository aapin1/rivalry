import { useState, useEffect, useRef } from 'react';
import { 
  Play, RotateCcw, Upload, Globe, Zap, Target, Shield, Flame,
  AlertTriangle, FileText, Clock, Rewind, ChevronRight, X,
  TrendingUp, TrendingDown, Users, DollarSign, Activity,
  Newspaper, Radio, Eye, Crosshair, ChevronLeft, Calendar,
  ArrowUpRight, ArrowDownRight, Info, Sparkles, BarChart3,
  Layers, GitBranch, Cpu, Database, Network, Gauge, PieChart,
  MousePointer, ZoomIn, FastForward, SkipForward, CircleDot,
  MessageSquare, Send, ChevronDown, ChevronUp, Calculator,
  LineChart, Percent, Scale, Briefcase, Lightbulb
} from 'lucide-react';
import { ResponsiveContainer, Area, AreaChart, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import './App.css';

const LOADING_MESSAGES = [
  { text: "Ingesting financial data...", detail: "Parsing P&L structures" },
  { text: "Mapping competitor networks...", detail: "Graph analysis in progress" },
  { text: "Training behavioral models...", detail: "Monte Carlo simulation x10,000" },
  { text: "Calibrating price elasticity...", detail: "Regression analysis complete" },
  { text: "Building decision trees...", detail: "47 scenario branches generated" },
  { text: "Synthesizing market dynamics...", detail: "Agent-based modeling active" },
  { text: "Initializing war room...", detail: "All systems operational" }
];

const COMPETITORS = {
  acme: {
    id: 'acme',
    name: 'Acme Corp',
    ticker: 'ACME',
    color: '#ef4444',
    position: { x: 22, y: 28 },
    metrics: {
      marketShare: { value: 28, change: +2.4, trend: 'up' },
      stockPrice: { value: 142.50, change: +5.2, trend: 'up' },
      revenue: { value: '2.4B', change: +12, trend: 'up' },
      employees: { value: 4200, change: +340, trend: 'up' },
      sentiment: { value: 72, change: -3, trend: 'down' },
      adSpend: { value: '45M', change: +28, trend: 'up' }
    },
    recentNews: [
      { date: 'Oct 12', headline: 'Acme announces AWS partnership', impact: 'high' },
      { date: 'Oct 8', headline: 'Q3 earnings beat expectations by 12%', impact: 'high' },
      { date: 'Oct 3', headline: 'New VP of Sales hired from Salesforce', impact: 'medium' }
    ],
    analysis: {
      marketShare: "Acme's 2.4% market share gain correlates with their 28% increase in digital ad spend (r=0.87). Their CAC decreased 15% due to improved brand recognition from the AWS partnership announcement. Projected trajectory suggests 31% share by Q1 if current momentum continues.",
      stockPrice: "Stock appreciation driven by: (1) Revenue beat of $48M above consensus, (2) Raised FY guidance by 8%, (3) Short interest decreased 23% indicating reduced bearish sentiment. RSI at 68 suggests approaching overbought territory.",
      revenue: "Revenue growth decomposition: 45% from new enterprise logos, 32% from expansion revenue (NRR 118%), 23% from SMB segment. EMEA showing strongest growth at 34% YoY. Product-led growth motion contributing 28% of new ARR.",
      employees: "Hiring concentrated in: Sales (42%), Engineering (31%), Customer Success (18%). EMEA expansion accounts for 60% of new hires. Glassdoor rating stable at 4.2. LinkedIn data shows 12% increase in senior-level applications.",
      sentiment: "Sentiment decline attributed to: (1) Pricing complaints on Twitter (+340% mention volume), (2) G2 review score dropped 0.3 points, (3) NPS survey shows -8 point decline in enterprise segment. Churn risk elevated for accounts <$50K ACV.",
      adSpend: "Ad spend increase focused on: LinkedIn (45%), Google Search (32%), Programmatic Display (23%). CPL decreased 18% indicating improved targeting. Attribution shows 3.2x ROAS on brand campaigns vs 1.8x on demand gen."
    },
    threatLevel: 78,
    predictedMoves: [
      { action: 'Price cut 10-15%', probability: 72, timing: '2-3 weeks' },
      { action: 'Enterprise feature launch', probability: 65, timing: '4-6 weeks' },
      { action: 'Aggressive hiring push', probability: 58, timing: 'Ongoing' }
    ]
  },
  nexus: {
    id: 'nexus',
    name: 'Nexus Inc',
    ticker: 'NXS',
    color: '#f97316',
    position: { x: 75, y: 32 },
    metrics: {
      marketShare: { value: 19, change: -1.2, trend: 'down' },
      stockPrice: { value: 89.20, change: -8.4, trend: 'down' },
      revenue: { value: '1.1B', change: +4, trend: 'up' },
      employees: { value: 2100, change: -120, trend: 'down' },
      sentiment: { value: 58, change: -12, trend: 'down' },
      adSpend: { value: '22M', change: -15, trend: 'down' }
    },
    recentNews: [
      { date: 'Oct 11', headline: 'CFO departure announced', impact: 'high' },
      { date: 'Oct 6', headline: 'Layoffs affect 5% of workforce', impact: 'high' },
      { date: 'Oct 1', headline: 'Product roadmap delays confirmed', impact: 'medium' }
    ],
    analysis: {
      marketShare: "Market share erosion accelerating: lost 3 enterprise accounts to Acme in Q3 (combined ACV $4.2M). Win rate in competitive deals dropped from 34% to 21%. Product gaps in API functionality cited in 67% of loss reasons.",
      stockPrice: "Stock decline factors: (1) CFO departure created leadership uncertainty, (2) Missed revenue guidance by 6%, (3) Institutional ownership decreased 8%. Put/call ratio at 1.4 indicates bearish options sentiment.",
      revenue: "Revenue growth slowing: Q3 growth 4% vs 12% in Q2. Net revenue retention dropped to 102% from 112%. Enterprise segment flat, SMB showing 8% decline. Professional services revenue up 22% indicating implementation complexity.",
      employees: "Layoffs concentrated in: Sales (45%), Marketing (30%), G&A (25%). Engineering headcount protected. Glassdoor rating dropped to 3.4. LinkedIn shows 34% increase in employee profile updates (flight risk indicator).",
      sentiment: "Sentiment collapse driven by: (1) Product reliability issues trending on Twitter, (2) Support ticket volume up 45%, (3) Trustpilot score dropped from 4.1 to 3.6. Enterprise NPS at +12 (down from +34).",
      adSpend: "Ad spend reduction reflects: budget cuts following earnings miss. Paused all brand campaigns. Remaining spend focused on bottom-funnel retargeting. Share of voice dropped from 18% to 11% in category."
    },
    threatLevel: 34,
    predictedMoves: [
      { action: 'Defensive pricing', probability: 45, timing: '1-2 weeks' },
      { action: 'Product pivot announcement', probability: 38, timing: '6-8 weeks' },
      { action: 'M&A target (acquisition)', probability: 28, timing: '3-6 months' }
    ]
  },
  vertex: {
    id: 'vertex',
    name: 'Vertex Labs',
    ticker: 'VTEX',
    color: '#a855f7',
    position: { x: 30, y: 72 },
    metrics: {
      marketShare: { value: 12, change: +0.8, trend: 'up' },
      stockPrice: { value: 234.80, change: +18.2, trend: 'up' },
      revenue: { value: '680M', change: +28, trend: 'up' },
      employees: { value: 890, change: +180, trend: 'up' },
      sentiment: { value: 84, change: +6, trend: 'up' },
      adSpend: { value: '12M', change: +45, trend: 'up' }
    },
    recentNews: [
      { date: 'Oct 13', headline: 'Series D: $120M at $1.8B valuation', impact: 'high' },
      { date: 'Oct 9', headline: 'AI feature launch gets viral attention', impact: 'high' },
      { date: 'Oct 5', headline: 'Named "Cool Vendor" by Gartner', impact: 'medium' }
    ],
    analysis: {
      marketShare: "Rapid share gain from product-led growth: 78% of new users from organic/viral. Freemium conversion rate at 12% (industry avg 3%). Land-and-expand motion showing 340% first-year expansion. Winning 45% of deals under $25K ACV.",
      stockPrice: "Stock surge driven by: (1) Series D at 45% valuation step-up, (2) AI narrative attracting growth investors, (3) Insider buying by CEO ($2.4M in open market purchases). Short interest minimal at 2.1%.",
      revenue: "Hypergrowth trajectory: 28% QoQ growth rate. 92% of revenue from subscriptions. Usage-based pricing contributing 34% of expansion revenue. Net revenue retention at 145%. Path to profitability visible at $1.2B ARR.",
      employees: "Aggressive hiring: Engineering 55%, Product 25%, GTM 20%. Remote-first enabling global talent access. Glassdoor at 4.6 (highest in category). Acceptance rate on offers at 89%. Average tenure 2.8 years.",
      sentiment: "Sentiment surge from: (1) AI feature went viral on Twitter (2.4M impressions), (2) G2 rating increased to 4.8, (3) NPS at +72 (category leading). Community Slack has 45K members (+120% QoQ).",
      adSpend: "Ad spend increase strategic: focused on category creation vs demand capture. Podcast sponsorships driving 28% of attributed pipeline. Influencer partnerships with 12 tech YouTubers. Brand search volume up 340%."
    },
    threatLevel: 62,
    predictedMoves: [
      { action: 'Enterprise tier launch', probability: 82, timing: '4-6 weeks' },
      { action: 'International expansion', probability: 68, timing: '2-3 months' },
      { action: 'Strategic acquisition', probability: 45, timing: '6+ months' }
    ]
  }
};

const TIMELINE_WEEKS = [
  { week: 0, label: 'Now', date: 'Oct 14' },
  { week: 1, label: 'W1', date: 'Oct 21' },
  { week: 2, label: 'W2', date: 'Oct 28' },
  { week: 3, label: 'W3', date: 'Nov 4' },
  { week: 4, label: 'W4', date: 'Nov 11' },
  { week: 6, label: 'W6', date: 'Nov 25' },
  { week: 8, label: 'W8', date: 'Dec 9' },
  { week: 12, label: 'W12', date: 'Jan 6' }
];

const PROJECTION_DATA = {
  0: [{ week: 'Now', you: 41, acme: 28, nexus: 19, vertex: 12 }],
  1: [
    { week: 'Now', you: 41, acme: 28, nexus: 19, vertex: 12 },
    { week: 'W1', you: 40.2, acme: 28.8, nexus: 18.6, vertex: 12.4 }
  ],
  2: [
    { week: 'Now', you: 41, acme: 28, nexus: 19, vertex: 12 },
    { week: 'W1', you: 40.2, acme: 28.8, nexus: 18.6, vertex: 12.4 },
    { week: 'W2', you: 39.1, acme: 29.8, nexus: 18.1, vertex: 13.0 }
  ],
  3: [
    { week: 'Now', you: 41, acme: 28, nexus: 19, vertex: 12 },
    { week: 'W1', you: 40.2, acme: 28.8, nexus: 18.6, vertex: 12.4 },
    { week: 'W2', you: 39.1, acme: 29.8, nexus: 18.1, vertex: 13.0 },
    { week: 'W3', you: 37.8, acme: 31.2, nexus: 17.4, vertex: 13.6 }
  ],
  4: [
    { week: 'Now', you: 41, acme: 28, nexus: 19, vertex: 12 },
    { week: 'W1', you: 40.2, acme: 28.8, nexus: 18.6, vertex: 12.4 },
    { week: 'W2', you: 39.1, acme: 29.8, nexus: 18.1, vertex: 13.0 },
    { week: 'W3', you: 37.8, acme: 31.2, nexus: 17.4, vertex: 13.6 },
    { week: 'W4', you: 36.2, acme: 32.8, nexus: 16.8, vertex: 14.2 }
  ],
  6: [
    { week: 'Now', you: 41, acme: 28, nexus: 19, vertex: 12 },
    { week: 'W2', you: 39.1, acme: 29.8, nexus: 18.1, vertex: 13.0 },
    { week: 'W4', you: 36.2, acme: 32.8, nexus: 16.8, vertex: 14.2 },
    { week: 'W6', you: 33.5, acme: 35.1, nexus: 15.8, vertex: 15.6 }
  ],
  8: [
    { week: 'Now', you: 41, acme: 28, nexus: 19, vertex: 12 },
    { week: 'W2', you: 39.1, acme: 29.8, nexus: 18.1, vertex: 13.0 },
    { week: 'W4', you: 36.2, acme: 32.8, nexus: 16.8, vertex: 14.2 },
    { week: 'W6', you: 33.5, acme: 35.1, nexus: 15.8, vertex: 15.6 },
    { week: 'W8', you: 31.2, acme: 36.8, nexus: 14.5, vertex: 17.5 }
  ],
  12: [
    { week: 'Now', you: 41, acme: 28, nexus: 19, vertex: 12 },
    { week: 'W3', you: 37.8, acme: 31.2, nexus: 17.4, vertex: 13.6 },
    { week: 'W6', you: 33.5, acme: 35.1, nexus: 15.8, vertex: 15.6 },
    { week: 'W9', you: 29.8, acme: 37.2, nexus: 13.8, vertex: 19.2 },
    { week: 'W12', you: 27.1, acme: 38.5, nexus: 12.2, vertex: 22.2 }
  ]
};

const COMPANY_DOCUMENTS = [
  { key: 'annual', icon: 'FileText', label: 'Annual Report (10-K)', desc: 'SEC filing with financials' },
  { key: 'quarterly', icon: 'BarChart3', label: 'Quarterly Earnings (10-Q)', desc: 'Latest quarter results' },
  { key: 'investor', icon: 'PieChart', label: 'Investor Deck', desc: 'Board presentation' },
  { key: 'pricing', icon: 'DollarSign', label: 'Pricing Sheet', desc: 'Current rate card' }
];

const MAP_SIGNALS_BASE = {
  acme: [
    { id: 'acme-news-1', type: 'news', label: 'AWS Partnership', x: 15, y: 20, intensity: 'high', week: 0 },
    { id: 'acme-news-2', type: 'news', label: 'Q3 Beat', x: 28, y: 18, intensity: 'high', week: 0 },
    { id: 'acme-price', type: 'pricing', label: 'Price Cut Signal', x: 18, y: 35, intensity: 'critical', week: 0 },
    { id: 'acme-hire', type: 'hiring', label: '+340 Employees', x: 30, y: 32, intensity: 'medium', week: 0 },
    { id: 'acme-ad', type: 'marketing', label: 'Ad Surge +28%', x: 12, y: 28, intensity: 'high', week: 0 }
  ],
  nexus: [
    { id: 'nexus-news-1', type: 'news', label: 'CFO Exit', x: 82, y: 24, intensity: 'critical', week: 0 },
    { id: 'nexus-news-2', type: 'news', label: 'Layoffs 5%', x: 70, y: 22, intensity: 'high', week: 0 },
    { id: 'nexus-churn', type: 'churn', label: 'Churn Risk +45%', x: 78, y: 40, intensity: 'critical', week: 0 },
    { id: 'nexus-sentiment', type: 'sentiment', label: 'NPS Drop', x: 68, y: 38, intensity: 'high', week: 0 }
  ],
  vertex: [
    { id: 'vertex-news-1', type: 'news', label: 'Series D $120M', x: 24, y: 78, intensity: 'high', week: 0 },
    { id: 'vertex-news-2', type: 'news', label: 'AI Viral Launch', x: 38, y: 80, intensity: 'high', week: 0 },
    { id: 'vertex-growth', type: 'growth', label: 'NRR 145%', x: 26, y: 65, intensity: 'medium', week: 0 },
    { id: 'vertex-hire', type: 'hiring', label: '+180 Engineers', x: 35, y: 68, intensity: 'medium', week: 0 },
    { id: 'vertex-sentiment', type: 'sentiment', label: 'NPS +72', x: 22, y: 82, intensity: 'high', week: 0 }
  ]
};

const FUTURE_SIGNALS = {
  acme: [
    { id: 'acme-f1', type: 'pricing', label: 'Price Cut -12%', x: 20, y: 40, intensity: 'critical', week: 2 },
    { id: 'acme-f2', type: 'product', label: 'Enterprise Launch', x: 32, y: 24, intensity: 'high', week: 4 },
    { id: 'acme-f3', type: 'marketing', label: 'Brand Campaign', x: 10, y: 32, intensity: 'medium', week: 6 },
    { id: 'acme-f4', type: 'expansion', label: 'EMEA Push', x: 25, y: 15, intensity: 'high', week: 8 },
    { id: 'acme-f5', type: 'hiring', label: '+500 Sales', x: 35, y: 38, intensity: 'medium', week: 12 }
  ],
  nexus: [
    { id: 'nexus-f1', type: 'pricing', label: 'Defensive Pricing', x: 75, y: 28, intensity: 'medium', week: 2 },
    { id: 'nexus-f2', type: 'restructure', label: 'Reorg Announced', x: 85, y: 35, intensity: 'high', week: 4 },
    { id: 'nexus-f3', type: 'product', label: 'Pivot to AI', x: 72, y: 45, intensity: 'high', week: 6 },
    { id: 'nexus-f4', type: 'acquisition', label: 'M&A Rumors', x: 80, y: 18, intensity: 'critical', week: 8 }
  ],
  vertex: [
    { id: 'vertex-f1', type: 'product', label: 'Enterprise Tier', x: 32, y: 72, intensity: 'high', week: 3 },
    { id: 'vertex-f2', type: 'expansion', label: 'EU Launch', x: 40, y: 75, intensity: 'high', week: 6 },
    { id: 'vertex-f3', type: 'hiring', label: '+300 Global', x: 28, y: 85, intensity: 'medium', week: 8 },
    { id: 'vertex-f4', type: 'funding', label: 'IPO Prep', x: 18, y: 75, intensity: 'critical', week: 12 },
    { id: 'vertex-f5', type: 'acquisition', label: 'Acquires Startup', x: 42, y: 68, intensity: 'high', week: 12 }
  ]
};

const INSIGHTS_MENU = [
  { id: 'marketShare', icon: PieChart, label: 'Market Share Projection', desc: 'Forecast share changes over time' },
  { id: 'priceElasticity', icon: Calculator, label: 'Price Elasticity Model', desc: 'Impact of pricing changes on demand' },
  { id: 'winLoss', icon: Scale, label: 'Win/Loss Analysis', desc: 'Competitive deal outcomes breakdown' },
  { id: 'threatMatrix', icon: Target, label: 'Threat Assessment Matrix', desc: 'Risk scoring by competitor' },
  { id: 'scenarioPlanner', icon: GitBranch, label: 'Scenario Planner', desc: 'What-if strategic modeling' },
  { id: 'sentimentTracker', icon: Activity, label: 'Sentiment Tracker', desc: 'Brand perception over time' },
  { id: 'investorView', icon: Briefcase, label: 'Investor Intelligence', desc: 'Funding & valuation signals' }
];

const AI_RESPONSES = {
  'acme threat': {
    answer: "Based on the intelligence map, Acme Corp represents your highest threat at 78% threat level. As highlighted in **cluster #3** (Price Cut Signal), they're preparing a 10-15% price reduction within 2-3 weeks. Combined with **cluster #1** (AWS Partnership) and their Q3 earnings beat, they have momentum and resources to execute aggressively. Recommend preemptive loyalty program targeting your top 20% accounts.",
    highlights: ['acme-price', 'acme-news-1', 'acme-news-2']
  },
  'vertex growth': {
    answer: "Vertex Labs shows explosive growth trajectory. **Cluster #6** (Series D $120M) gives them 18+ months runway. Their AI viral launch (**cluster #7**) drove 2.4M impressions and NPS of +72 (**cluster #9**). With 145% NRR, they're expanding within accounts faster than acquisition. At current trajectory, they'll reach 22% market share by W12. Key vulnerability: they're not yet enterprise-ready.",
    highlights: ['vertex-news-1', 'vertex-news-2', 'vertex-sentiment']
  },
  'nexus weakness': {
    answer: "Nexus Inc is in distress mode. The CFO departure (**cluster #4**) combined with 5% layoffs (**cluster #5**) signals internal turmoil. Their churn risk is up 45% (**cluster #6**) and NPS dropped significantly. With market share eroding to 19% and declining, they're vulnerable to poaching. Recommend targeted outreach to their enterprise accounts, especially those with contracts renewing in Q1.",
    highlights: ['nexus-news-1', 'nexus-news-2', 'nexus-churn']
  },
  'pricing strategy': {
    answer: "Price elasticity analysis shows your market is moderately elastic (coefficient: -1.4). Acme's anticipated 12% price cut (**cluster #3**) could shift 3-4% market share if unanswered. However, competing on price erodes margins. Alternative: bundle premium features at current price point. Data shows customers value integration capabilities 2.3x more than price in enterprise segment.",
    highlights: ['acme-price']
  },
  'market outlook': {
    answer: "12-week projection shows significant market reshuffling. Your share declines from 41% to 27% without intervention. Acme gains most (28% → 38.5%) driven by their aggressive expansion visible in **clusters #1-5**. Vertex doubles from 12% to 22% via product-led growth. Nexus continues decline to 12%. Critical inflection point at W4 when Acme's enterprise launch hits market.",
    highlights: ['acme-news-1', 'acme-price', 'vertex-news-2']
  }
};

function App() {
  const [phase, setPhase] = useState('onboarding');
  const [loadingStep, setLoadingStep] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [filesUploaded, setFilesUploaded] = useState({ annual: false, quarterly: false, investor: false, pricing: false });
  const [competitorUrls, setCompetitorUrls] = useState(['', '', '']);
  
  const [selectedCompetitor, setSelectedCompetitor] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [timelineWeek, setTimelineWeek] = useState(4);
  const [projectionData, setProjectionData] = useState(PROJECTION_DATA[4]);
  const [selectedSignal, setSelectedSignal] = useState(null);
  const [insightsMenuOpen, setInsightsMenuOpen] = useState(false);
  const [openTabs, setOpenTabs] = useState([{ id: 'map', label: 'Competitive Map', closable: false }]);
  const [activeTab, setActiveTab] = useState('map');
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState(null);
  const [aiTyping, setAiTyping] = useState(false);
  const [highlightedSignals, setHighlightedSignals] = useState([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationComplete, setSimulationComplete] = useState(false);
  const [confidenceScore, setConfidenceScore] = useState(0);
  
  const [particles, setParticles] = useState([]);
  const animationRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.5 + 0.1,
      opacity: Math.random() * 0.5 + 0.1
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    if (phase === 'building') {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 3 + 1;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setTimeout(() => setPhase('warroom'), 500);
        }
        setLoadingProgress(progress);
        setLoadingStep(Math.floor((progress / 100) * LOADING_MESSAGES.length));
      }, 150);
      return () => clearInterval(interval);
    }
  }, [phase]);

  useEffect(() => {
    setProjectionData(PROJECTION_DATA[timelineWeek] || PROJECTION_DATA[4]);
  }, [timelineWeek]);

  const getVisibleSignals = () => {
    const signals = {};
    Object.keys(MAP_SIGNALS_BASE).forEach(compId => {
      const baseSignals = MAP_SIGNALS_BASE[compId].filter(s => s.week <= timelineWeek);
      const futureSignals = FUTURE_SIGNALS[compId]?.filter(s => s.week <= timelineWeek) || [];
      signals[compId] = [...baseSignals, ...futureSignals];
    });
    return signals;
  };

  const handleAiSubmit = () => {
    if (!aiQuery.trim()) return;
    setAiTyping(true);
    setAiResponse(null);
    setHighlightedSignals([]);
    
    setTimeout(() => {
      const query = aiQuery.toLowerCase();
      let response = null;
      
      if (query.includes('acme') || query.includes('threat') || query.includes('biggest')) {
        response = AI_RESPONSES['acme threat'];
      } else if (query.includes('vertex') || query.includes('growth') || query.includes('fast')) {
        response = AI_RESPONSES['vertex growth'];
      } else if (query.includes('nexus') || query.includes('weak') || query.includes('vulnerable')) {
        response = AI_RESPONSES['nexus weakness'];
      } else if (query.includes('price') || query.includes('pricing') || query.includes('cost')) {
        response = AI_RESPONSES['pricing strategy'];
      } else {
        response = AI_RESPONSES['market outlook'];
      }
      
      setAiResponse(response.answer);
      setHighlightedSignals(response.highlights);
      setAiTyping(false);
    }, 1500);
  };

  const visibleSignals = getVisibleSignals();

  const openInsightTab = (insight) => {
    const existingTab = openTabs.find(t => t.id === insight.id);
    if (!existingTab) {
      setOpenTabs([...openTabs, { id: insight.id, label: insight.label, closable: true }]);
    }
    setActiveTab(insight.id);
    setInsightsMenuOpen(false);
  };

  const closeTab = (tabId, e) => {
    e.stopPropagation();
    const newTabs = openTabs.filter(t => t.id !== tabId);
    setOpenTabs(newTabs);
    if (activeTab === tabId) {
      setActiveTab(newTabs[newTabs.length - 1]?.id || 'map');
    }
  };

  const handleFileUpload = (type) => {
    setFilesUploaded(prev => ({ ...prev, [type]: true }));
  };

  const startBuildingTwin = () => {
    setPhase('building');
  };

  const runSimulation = () => {
    setIsSimulating(true);
    setConfidenceScore(0);
    
    let score = 0;
    const interval = setInterval(() => {
      score += Math.random() * 8 + 2;
      if (score >= 73) {
        score = 73;
        clearInterval(interval);
        setTimeout(() => {
          setIsSimulating(false);
          setSimulationComplete(true);
        }, 500);
      }
      setConfidenceScore(Math.round(score));
    }, 100);
  };

  const selectCompetitor = (comp) => {
    setSelectedCompetitor(comp);
    setSelectedMetric(null);
  };

  const selectMetric = (metricKey) => {
    setSelectedMetric(metricKey);
  };

  const allFilesUploaded = filesUploaded.annual && filesUploaded.quarterly;
  const hasCompetitors = competitorUrls.some(url => url.length > 0);

  const getMetricIcon = (key) => {
    const icons = {
      marketShare: PieChart,
      stockPrice: TrendingUp,
      revenue: DollarSign,
      employees: Users,
      sentiment: Activity,
      adSpend: BarChart3
    };
    return icons[key] || Info;
  };

  const getMetricLabel = (key) => {
    const labels = {
      marketShare: 'Market Share',
      stockPrice: 'Stock Price',
      revenue: 'Revenue',
      employees: 'Employees',
      sentiment: 'Sentiment',
      adSpend: 'Ad Spend'
    };
    return labels[key] || key;
  };

  return (
    <div className="app">
      {phase === 'onboarding' && (
        <div className="onboarding-screen">
          <div className="onboarding-bg">
            {particles.map(p => (
              <div 
                key={p.id} 
                className="particle" 
                style={{ 
                  left: `${p.x}%`, 
                  top: `${p.y}%`,
                  width: p.size,
                  height: p.size,
                  opacity: p.opacity,
                  animationDuration: `${20 + p.speed * 10}s`
                }} 
              />
            ))}
          </div>
          
          <div className="onboarding-content fade-in">
            <div className="onboarding-header">
              <div className="logo-container">
                <div className="logo-rings">
                  <div className="ring ring-1"></div>
                  <div className="ring ring-2"></div>
                  <div className="ring ring-3"></div>
                </div>
                <div className="logo-core">
                  <Target size={32} />
                </div>
              </div>
              <h1>Rivalry</h1>
              <p className="tagline">Competitive Intelligence War Room</p>
            </div>

            <div className="onboarding-steps">
              <div className="step-section">
                <div className="step-content">
                  <h3>Upload Your Company Reports</h3>
                  <p className="step-desc">Standard documents you already have on file</p>
                  <div className="upload-cards">
                    {[
                      { key: 'annual', icon: FileText, label: '10-K Annual Report', required: true },
                      { key: 'quarterly', icon: BarChart3, label: '10-Q Quarterly', required: true },
                      { key: 'investor', icon: PieChart, label: 'Investor Deck', required: false },
                      { key: 'pricing', icon: DollarSign, label: 'Pricing Sheet', required: false }
                    ].map(item => (
                      <div 
                        key={item.key}
                        className={`upload-card ${filesUploaded[item.key] ? 'uploaded' : ''}`}
                        onClick={() => handleFileUpload(item.key)}
                      >
                        <div className="upload-icon">
                          <item.icon size={20} />
                        </div>
                        <span className="upload-label">{item.label}</span>
                        {item.required && !filesUploaded[item.key] && <span className="required-badge">Required</span>}
                        {filesUploaded[item.key] && (
                          <div className="upload-check">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="step-section">
                <div className="step-content">
                  <h3>Add Competitor URLs</h3>
                  <p className="step-desc">We'll gather public intel automatically</p>
                  <div className="competitor-inputs">
                    {[0, 1, 2].map(i => (
                      <div key={i} className={`competitor-input ${competitorUrls[i] ? 'filled' : ''}`}>
                        <Globe size={16} />
                        <input
                          type="text"
                          placeholder={`competitor${i + 1}.com`}
                          value={competitorUrls[i]}
                          onChange={(e) => {
                            const newUrls = [...competitorUrls];
                            newUrls[i] = e.target.value;
                            setCompetitorUrls(newUrls);
                          }}
                        />
                        {competitorUrls[i] && <div className="input-check">✓</div>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button 
              className={`build-button ${allFilesUploaded && hasCompetitors ? 'ready' : ''}`}
              onClick={startBuildingTwin}
              disabled={!allFilesUploaded || !hasCompetitors}
            >
              <div className="button-content">
                <Cpu size={20} />
                <span>Initialize War Room</span>
              </div>
              <div className="button-glow"></div>
            </button>
          </div>
        </div>
      )}

      {phase === 'building' && (
        <div className="building-screen">
          <div className="building-bg">
            <div className="grid-overlay"></div>
            <div className="scan-line"></div>
          </div>
          
          <div className="building-content">
            <div className="building-visual">
              <div className="hex-grid">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className={`hex hex-${i}`} style={{ animationDelay: `${i * 0.1}s` }}></div>
                ))}
              </div>
              <div className="core-processor">
                <Cpu size={48} className="processor-icon" />
              </div>
            </div>
            
            <div className="building-info">
              <div className="progress-container">
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${loadingProgress}%` }}>
                    <div className="progress-glow"></div>
                  </div>
                </div>
                <span className="progress-percent">{Math.round(loadingProgress)}%</span>
              </div>
              
              <div className="loading-status">
                <div className="status-text">
                  {LOADING_MESSAGES[Math.min(loadingStep, LOADING_MESSAGES.length - 1)]?.text}
                </div>
                <div className="status-detail">
                  {LOADING_MESSAGES[Math.min(loadingStep, LOADING_MESSAGES.length - 1)]?.detail}
                </div>
              </div>
              
              <div className="system-stats">
                <div className="stat">
                  <span className="stat-value">{Math.floor(loadingProgress * 47)}</span>
                  <span className="stat-label">Scenarios</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{Math.floor(loadingProgress * 128)}</span>
                  <span className="stat-label">Data Points</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{Math.floor(loadingProgress * 3.2)}K</span>
                  <span className="stat-label">Simulations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {phase === 'warroom' && (
        <div className="warroom-screen">
          <div className="warroom-bg">
            <div className="grid-pattern"></div>
          </div>

          {/* Header with Insights Menu */}
          <header className="warroom-header">
            <div className="header-left">
              <div className="header-brand">
                <Target size={20} />
                <span>RIVALRY</span>
              </div>
              
              {/* Insights Dropdown Menu */}
              <div className="insights-dropdown">
                <button 
                  className={`insights-trigger ${insightsMenuOpen ? 'open' : ''}`}
                  onClick={() => setInsightsMenuOpen(!insightsMenuOpen)}
                >
                  <Layers size={16} />
                  <span>Analysis Tools</span>
                  <ChevronDown size={14} className={insightsMenuOpen ? 'rotated' : ''} />
                </button>
                
                {insightsMenuOpen && (
                  <div className="insights-dropdown-menu fade-in">
                    {INSIGHTS_MENU.map(insight => {
                      const Icon = insight.icon;
                      const isOpen = openTabs.some(t => t.id === insight.id);
                      return (
                        <div 
                          key={insight.id}
                          className={`dropdown-item ${isOpen ? 'active' : ''}`}
                          onClick={() => openInsightTab(insight)}
                        >
                          <Icon size={16} />
                          <div className="dropdown-item-text">
                            <span className="dropdown-item-label">{insight.label}</span>
                            <span className="dropdown-item-desc">{insight.desc}</span>
                          </div>
                          {isOpen && <span className="open-indicator">●</span>}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            
            <div className="header-status">
              <div className="status-indicator">
                <CircleDot size={14} className="pulse-icon" />
                <span>LIVE INTEL</span>
              </div>
              <div className="current-date">
                <Calendar size={14} />
                <span>Oct 14, 2026</span>
              </div>
            </div>
          </header>

          {/* Tab Bar */}
          <div className="tab-bar">
            {openTabs.map(tab => (
              <div 
                key={tab.id}
                className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-label">{tab.label}</span>
                {tab.closable && (
                  <button className="tab-close" onClick={(e) => closeTab(tab.id, e)}>
                    <X size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Main Content */}
          <div className="warroom-body">
            {/* Left: Content Area (Map or Insight Tabs) */}
            <div className="content-area">
              {/* Map Tab */}
              {activeTab === 'map' && (
                <div className="map-view">
                  <div className="map-canvas">
                    <svg className="connection-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                      {Object.values(COMPETITORS).map(comp => (
                        <line
                          key={comp.id}
                          x1="50" y1="50"
                          x2={comp.position.x} y2={comp.position.y}
                          className={`connection ${selectedCompetitor?.id === comp.id ? 'active' : ''}`}
                          style={{ stroke: selectedCompetitor?.id === comp.id ? comp.color : undefined }}
                        />
                      ))}
                    </svg>

                    {Object.entries(visibleSignals).map(([compId, signals]) => 
                      signals.map(signal => (
                        <div
                          key={signal.id}
                          className={`map-signal ${signal.intensity} ${signal.type} ${selectedSignal?.id === signal.id ? 'selected' : ''} ${highlightedSignals.includes(signal.id) ? 'highlighted' : ''} ${signal.week > 0 ? 'future' : ''}`}
                          style={{ left: `${signal.x}%`, top: `${signal.y}%` }}
                          onClick={(e) => { e.stopPropagation(); setSelectedSignal(selectedSignal?.id === signal.id ? null : signal); }}
                          title={signal.label}
                        >
                          <div className="signal-dot"></div>
                          {(selectedCompetitor?.id === compId || selectedSignal?.id === signal.id || highlightedSignals.includes(signal.id)) && (
                            <div className="signal-label">{signal.label}{signal.week > 0 && <span className="signal-week">W{signal.week}</span>}</div>
                          )}
                        </div>
                      ))
                    )}

                    <div className="you-position">
                      <div className="you-pulse"></div>
                      <div className="you-core"><span>41%</span></div>
                      <div className="you-label">YOU</div>
                    </div>

                    {Object.values(COMPETITORS).map(comp => (
                      <div
                        key={comp.id}
                        className={`competitor-node ${selectedCompetitor?.id === comp.id ? 'selected' : ''}`}
                        style={{ left: `${comp.position.x}%`, top: `${comp.position.y}%` }}
                        onClick={() => selectCompetitor(comp)}
                      >
                        <div className="node-threat" style={{ background: `conic-gradient(${comp.color} ${comp.threatLevel * 3.6}deg, transparent 0deg)` }}></div>
                        <div className="node-core" style={{ borderColor: comp.color }}>
                          <span style={{ color: comp.color }}>{comp.metrics.marketShare.value}%</span>
                        </div>
                        <div className="node-label">{comp.ticker}</div>
                        {comp.threatLevel > 70 && <div className="threat-badge">⚠</div>}
                      </div>
                    ))}

                    <div className="map-legend">
                      <div className="legend-item"><span className="legend-dot critical"></span>Critical</div>
                      <div className="legend-item"><span className="legend-dot high"></span>High</div>
                      <div className="legend-item"><span className="legend-dot medium"></span>Medium</div>
                    </div>
                  </div>

                  <div className="timeline-control">
                    <div className="timeline-header">
                      <FastForward size={14} />
                      <span>Projection Timeline</span>
                    </div>
                    <div className="timeline-slider-container">
                      <input
                        type="range"
                        min="0"
                        max="7"
                        value={TIMELINE_WEEKS.findIndex(w => w.week === timelineWeek) || 4}
                        onChange={(e) => setTimelineWeek(TIMELINE_WEEKS[e.target.value]?.week || 4)}
                        className="timeline-slider"
                      />
                      <div className="timeline-marks">
                        {TIMELINE_WEEKS.map((w, i) => (
                          <div key={i} className={`timeline-mark ${timelineWeek >= w.week ? 'active' : ''}`} onClick={() => setTimelineWeek(w.week)}>
                            <span className="mark-label">{w.label}</span>
                            <span className="mark-date">{w.date}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Market Share Tab */}
              {activeTab === 'marketShare' && (
                <div className="insight-tab-content">
                  <h3><PieChart size={18} /> Market Share Projection</h3>
                  <div className="chart-container large">
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={projectionData}>
                        <defs>
                          <linearGradient id="youGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4}/>
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="week" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
                        <YAxis domain={[0, 50]} stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={v => `${v}%`} />
                        <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8 }} labelStyle={{ color: '#94a3b8' }} />
                        <Area type="monotone" dataKey="you" stroke="#3b82f6" strokeWidth={2} fill="url(#youGrad)" name="You" />
                        <Area type="monotone" dataKey="acme" stroke="#ef4444" strokeWidth={2} fill="none" name="Acme" />
                        <Area type="monotone" dataKey="nexus" stroke="#f97316" strokeWidth={2} fill="none" name="Nexus" />
                        <Area type="monotone" dataKey="vertex" stroke="#a855f7" strokeWidth={2} fill="none" name="Vertex" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* Threat Matrix Tab */}
              {activeTab === 'threatMatrix' && (
                <div className="insight-tab-content">
                  <h3><Target size={18} /> Threat Assessment Matrix</h3>
                  <div className="threat-matrix large">
                    {Object.values(COMPETITORS).map(comp => (
                      <div key={comp.id} className="threat-row large">
                        <span className="threat-name" style={{ color: comp.color }}>{comp.name}</span>
                        <div className="threat-bar-container"><div className="threat-bar" style={{ width: `${comp.threatLevel}%`, background: comp.color }}></div></div>
                        <span className="threat-score">{comp.threatLevel}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Elasticity Tab */}
              {activeTab === 'priceElasticity' && (
                <div className="insight-tab-content">
                  <h3><Calculator size={18} /> Price Elasticity Model</h3>
                  <div className="elasticity-content large">
                    <div className="elasticity-stat"><span className="stat-value">-1.4</span><span className="stat-label">Elasticity Coefficient</span></div>
                    <p className="elasticity-insight">Market is <strong>moderately elastic</strong>. A 10% price decrease would yield ~14% demand increase. However, margin erosion makes this unprofitable below $45/seat.</p>
                  </div>
                </div>
              )}

              {/* Win/Loss Tab */}
              {activeTab === 'winLoss' && (
                <div className="insight-tab-content">
                  <h3><Scale size={18} /> Win/Loss Analysis</h3>
                  <div className="winloss-grid large">
                    <div className="winloss-item win"><span className="wl-value">67%</span><span className="wl-label">vs Nexus</span></div>
                    <div className="winloss-item loss"><span className="wl-value">38%</span><span className="wl-label">vs Acme</span></div>
                    <div className="winloss-item neutral"><span className="wl-value">52%</span><span className="wl-label">vs Vertex</span></div>
                  </div>
                </div>
              )}

              {/* Sentiment Tab */}
              {activeTab === 'sentimentTracker' && (
                <div className="insight-tab-content">
                  <h3><Activity size={18} /> Sentiment Tracker</h3>
                  <div className="sentiment-bars large">
                    <div className="sentiment-row"><span>You</span><div className="sent-bar"><div style={{ width: '78%', background: '#3b82f6' }}></div></div><span>78</span></div>
                    <div className="sentiment-row"><span>Acme</span><div className="sent-bar"><div style={{ width: '72%', background: '#ef4444' }}></div></div><span>72</span></div>
                    <div className="sentiment-row"><span>Nexus</span><div className="sent-bar"><div style={{ width: '58%', background: '#f97316' }}></div></div><span>58</span></div>
                    <div className="sentiment-row"><span>Vertex</span><div className="sent-bar"><div style={{ width: '84%', background: '#a855f7' }}></div></div><span>84</span></div>
                  </div>
                </div>
              )}

              {/* Scenario Planner Tab */}
              {activeTab === 'scenarioPlanner' && (
                <div className="insight-tab-content">
                  <h3><GitBranch size={18} /> Scenario Planner</h3>
                  <div className="scenario-options large">
                    <div className="scenario-card"><span className="scenario-name">Aggressive Pricing</span><span className="scenario-outcome negative">-8% margin, +4% share</span></div>
                    <div className="scenario-card"><span className="scenario-name">Feature Parity</span><span className="scenario-outcome neutral">6 mo timeline, +2% share</span></div>
                    <div className="scenario-card"><span className="scenario-name">Enterprise Focus</span><span className="scenario-outcome positive">+12% ACV, stable share</span></div>
                  </div>
                </div>
              )}

              {/* Investor View Tab */}
              {activeTab === 'investorView' && (
                <div className="insight-tab-content">
                  <h3><Briefcase size={18} /> Investor Intelligence</h3>
                  <div className="investor-grid large">
                    <div className="investor-item"><span className="inv-label">Acme</span><span className="inv-value">$2.1B mkt cap</span><span className="inv-change up">+5.2%</span></div>
                    <div className="investor-item"><span className="inv-label">Nexus</span><span className="inv-value">$890M mkt cap</span><span className="inv-change down">-8.4%</span></div>
                    <div className="investor-item"><span className="inv-label">Vertex</span><span className="inv-value">$1.8B valuation</span><span className="inv-change up">+18.2%</span></div>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Detail Panel */}
            <div className="detail-panel">
              {!selectedCompetitor ? (
                <div className="panel-empty">
                  <MousePointer size={32} />
                  <p>Select a competitor to view detailed intelligence</p>
                </div>
              ) : (
                <div className="competitor-detail fade-in">
                  <div className="detail-header">
                    <button className="back-btn" onClick={() => { setSelectedCompetitor(null); setSelectedMetric(null); }}>
                      <ChevronLeft size={16} />
                    </button>
                    <div className="detail-title">
                      <h2 style={{ color: selectedCompetitor.color }}>{selectedCompetitor.name}</h2>
                      <span className="ticker">{selectedCompetitor.ticker}</span>
                    </div>
                    <div className="threat-meter">
                      <Gauge size={16} />
                      <span>Threat: {selectedCompetitor.threatLevel}%</span>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="metrics-grid">
                    {Object.entries(selectedCompetitor.metrics).map(([key, metric]) => {
                      const Icon = getMetricIcon(key);
                      const isSelected = selectedMetric === key;
                      return (
                        <div 
                          key={key} 
                          className={`metric-card ${isSelected ? 'selected' : ''} ${metric.trend}`}
                          onClick={() => selectMetric(isSelected ? null : key)}
                        >
                          <div className="metric-icon"><Icon size={16} /></div>
                          <div className="metric-value">
                            {typeof metric.value === 'number' && key === 'stockPrice' ? `$${metric.value}` : 
                             typeof metric.value === 'number' && key !== 'sentiment' ? `${metric.value}%` : 
                             metric.value}
                          </div>
                          <div className="metric-label">{getMetricLabel(key)}</div>
                          <div className={`metric-change ${metric.trend}`}>
                            {metric.trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                            {metric.change > 0 ? '+' : ''}{metric.change}%
                          </div>
                          {isSelected && <div className="expand-indicator"><ZoomIn size={12} /></div>}
                        </div>
                      );
                    })}
                  </div>

                  {/* Expanded Analysis */}
                  {selectedMetric && (
                    <div className="analysis-panel fade-in">
                      <div className="analysis-header">
                        <Info size={16} />
                        <span>Deep Analysis: {getMetricLabel(selectedMetric)}</span>
                        <button onClick={() => setSelectedMetric(null)}><X size={14} /></button>
                      </div>
                      <div className="analysis-content">
                        <p>{selectedCompetitor.analysis[selectedMetric]}</p>
                      </div>
                    </div>
                  )}

                  {/* Recent News */}
                  <div className="news-section">
                    <div className="section-header">
                      <Newspaper size={14} />
                      <span>Recent Activity</span>
                    </div>
                    <div className="news-list">
                      {selectedCompetitor.recentNews.map((news, i) => (
                        <div key={i} className={`news-item ${news.impact}`}>
                          <span className="news-date">{news.date}</span>
                          <span className="news-headline">{news.headline}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Predicted Moves */}
                  <div className="predictions-section">
                    <div className="section-header">
                      <GitBranch size={14} />
                      <span>Predicted Moves</span>
                    </div>
                    <div className="predictions-list">
                      {selectedCompetitor.predictedMoves.map((move, i) => (
                        <div key={i} className="prediction-item">
                          <div className="prediction-bar">
                            <div className="prediction-fill" style={{ width: `${move.probability}%` }}></div>
                          </div>
                          <div className="prediction-info">
                            <span className="prediction-action">{move.action}</span>
                            <span className="prediction-prob">{move.probability}%</span>
                          </div>
                          <span className="prediction-timing">{move.timing}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Simulation Section */}
              <div className="simulation-section">
                <div className="sim-header">
                  <Sparkles size={16} />
                  <span>Run Scenario Analysis</span>
                </div>
                
                {!simulationComplete ? (
                  <button 
                    className={`simulate-btn ${isSimulating ? 'running' : ''}`}
                    onClick={runSimulation}
                    disabled={isSimulating}
                  >
                    {isSimulating ? (
                      <>
                        <div className="sim-spinner"></div>
                        <span>Analyzing {confidenceScore}%</span>
                      </>
                    ) : (
                      <>
                        <Play size={18} />
                        <span>Simulate {timelineWeek} Week{timelineWeek !== 1 ? 's' : ''} Forward</span>
                      </>
                    )}
                  </button>
                ) : (
                  <div className="sim-result fade-in">
                    <div className="confidence-display">
                      <div className="confidence-ring" style={{ '--score': confidenceScore }}>
                        <span>{confidenceScore}%</span>
                      </div>
                      <div className="confidence-label">Strategy Confidence</div>
                    </div>
                    <div className="result-verdict success">
                      <span>FAVORABLE OUTLOOK</span>
                    </div>
                    <p className="result-summary">
                      Based on {timelineWeek}-week projection: Acme poses highest threat with 72% probability of price cut. 
                      Recommend preemptive loyalty program to neutralize.
                    </p>
                    <button className="reset-sim" onClick={() => setSimulationComplete(false)}>
                      <RotateCcw size={14} />
                      <span>New Simulation</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* AI Q&A Bar */}
          <div className="ai-bar">
            <div className="ai-bar-inner">
              <MessageSquare size={16} className="ai-icon" />
              <input
                type="text"
                placeholder="Ask about competitors, threats, pricing strategy..."
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiSubmit()}
                className="ai-input"
              />
              <button className="ai-submit" onClick={handleAiSubmit} disabled={aiTyping}>
                {aiTyping ? <div className="ai-spinner"></div> : <Send size={16} />}
              </button>
            </div>
            {aiResponse && (
              <div className="ai-response-inline fade-in">
                <Lightbulb size={14} />
                <p dangerouslySetInnerHTML={{ __html: aiResponse.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
