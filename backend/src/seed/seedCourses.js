import Course from '../models/Course.js';

export const seedDefaultCourses = async () => {
  const count = await Course.countDocuments();
  if (count > 0) return;

  await Course.insertMany([
    {
      title: 'Stock Market Basics',
      slug: 'stock-market-basics',
      level: 'beginner',
      description: 'Learn the core concepts of stocks, indices, and how markets work.',
      contentSections: [
        {
          heading: 'What is a Stock?',
          body: 'A stock is a share in the ownership of a company. Stocks are traded on exchanges and their prices change based on supply, demand, and fundamentals.',
        },
        {
          heading: 'Indices & Benchmarks',
          body: 'Indices like SPX500, NAS100 and US30 track baskets of stocks. They are used to benchmark performance and as tradable instruments via derivatives.',
        },
      ],
      quiz: [
        {
          question: 'What does owning a stock represent?',
          options: [
            'A guaranteed fixed return',
            'Partial ownership in a company',
            'A loan to the government',
            'A certificate of deposit',
          ],
          correctIndex: 1,
        },
        {
          question: 'Which of the following is a stock market index?',
          options: ['EURUSD', 'BTCUSD', 'SPX500', 'XAUUSD'],
          correctIndex: 2,
        },
      ],
    },
    {
      title: 'Trading Strategies',
      slug: 'trading-strategies',
      level: 'intermediate',
      description: 'Explore common trading styles and how to build a simple strategy.',
      contentSections: [
        {
          heading: 'Day Trading vs Swing Trading',
          body: 'Day traders close positions within the same day; swing traders hold for days to weeks, riding larger moves.',
        },
        {
          heading: 'Trend Following',
          body: 'Trend following strategies aim to ride persistent price moves using tools like moving averages and breakouts.',
        },
      ],
      quiz: [
        {
          question: 'How long does a swing trader typically hold a position?',
          options: ['Seconds', 'Minutes', 'Days to weeks', 'Months to years'],
          correctIndex: 2,
        },
        {
          question: 'Which strategy aims to ride persistent price moves?',
          options: ['Mean reversion', 'Trend following', 'Arbitrage', 'Scalping'],
          correctIndex: 1,
        },
      ],
    },
    {
      title: 'Risk Management',
      slug: 'risk-management',
      level: 'advanced',
      description: 'Learn to protect your capital with position sizing and stop losses.',
      contentSections: [
        {
          heading: 'Position Sizing',
          body: 'Position sizing defines how much capital you allocate to a single trade, often expressed as a percentage of your equity.',
        },
        {
          heading: 'Stop Losses',
          body: 'Stop losses automatically close your trade when price moves against you, capping potential loss on the position.',
        },
      ],
      quiz: [
        {
          question: 'If you risk 1% of a $10,000 account per trade, what is the maximum loss per trade?',
          options: ['$10', '$50', '$100', '$1,000'],
          correctIndex: 2,
        },
        {
          question: 'What is the primary purpose of a stop loss?',
          options: [
            'To guarantee profit',
            'To maximize trade size',
            'To cap potential losses',
            'To reduce trading fees',
          ],
          correctIndex: 2,
        },
      ],
    },
  ]);
};

