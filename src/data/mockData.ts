import { Music, Utensils, Train } from 'lucide-react';

export const cases = [
  {
    id: 'musicall',
    title: 'MusicALL App',
    subtitle: 'Interactive Music Streaming',
    description: 'Evaluate app acceptability for customer-driven music selection in Montreal restaurants. Test willingness to pay $1 per song suggestion.',
    icon: Music,
    gradient: 'from-blue-500 to-purple-600',
    bgGradient: 'from-blue-50 to-purple-50',
    features: [
      'Music preference analysis',
      'Payment willingness assessment', 
      'Curator acceptance evaluation',
      'Restaurant atmosphere impact'
    ],
    metrics: {
      personas: '15-20',
      duration: '5-8 mins',
      insights: '12+'
    },
    mockResults: {
      acceptance: 73,
      concerns: 27,
      sentiment: 'Positive'
    }
  },
  {
    id: 'vegan-restaurant',
    title: "Marcelo's Vegan Restaurant",
    subtitle: 'Niche Market Validation',
    description: 'Validate market demand for vegan Mediterranean cuisine in Montreal. Assess location preferences and menu appeal.',
    icon: Utensils,
    gradient: 'from-green-500 to-emerald-600',
    bgGradient: 'from-green-50 to-emerald-50',
    features: [
      'Dietary preference analysis',
      'Location optimization',
      'Menu validation',
      'Price sensitivity assessment'
    ],
    metrics: {
      personas: '12-18',
      duration: '6-10 mins',
      insights: '15+'
    },
    mockResults: {
      acceptance: 68,
      concerns: 18,
      sentiment: 'Positive'
    }
  },
  {
    id: 'metro-schedule',
    title: 'Montreal Metro Schedule',
    subtitle: 'Public Policy Impact',
    description: 'Measure social impact of proposed metro operating hours changes. Analyze commuter reactions and accessibility concerns.',
    icon: Train,
    gradient: 'from-orange-500 to-red-600',
    bgGradient: 'from-orange-50 to-red-50',
    features: [
      'Public reaction analysis',
      'Commuter impact assessment',
      'Accessibility evaluation',
      'Policy optimization'
    ],
    metrics: {
      personas: '20-25',
      duration: '8-12 mins',
      insights: '18+'
    },
    mockResults: {
      acceptance: 45,
      concerns: 52,
      sentiment: 'Mixed'
    }
  }
];

export const mockSimulations = [
  {
    id: 'sim_001',
    title: 'MusicALL Montreal Test',
    caseType: 'musicall',
    status: 'completed',
    createdAt: '2025-01-15T10:30:00Z',
    personaCount: 18,
    results: {
      acceptanceRate: 73,
      sentiment: 'Positive',
      mainConcerns: 'Price, Curator Control'
    }
  },
  {
    id: 'sim_002',
    title: 'Vegan Restaurant Analysis',
    caseType: 'vegan-restaurant',
    status: 'completed', 
    createdAt: '2025-01-14T15:20:00Z',
    personaCount: 15,
    results: {
      acceptanceRate: 68,
      sentiment: 'Positive',
      mainConcerns: 'Location, Pricing'
    }
  },
  {
    id: 'sim_003',
    title: 'Metro Hours Policy Study',
    caseType: 'metro-schedule',
    status: 'completed',
    createdAt: '2025-01-13T09:15:00Z', 
    personaCount: 22,
    results: {
      acceptanceRate: 45,
      sentiment: 'Mixed',
      mainConcerns: 'Safety, Accessibility'
    }
  },
  {
    id: 'sim_004',
    title: 'MusicALL Price Sensitivity',
    caseType: 'musicall',
    status: 'running',
    createdAt: '2025-01-15T14:45:00Z',
    personaCount: 20,
    results: {
      acceptanceRate: 0,
      sentiment: 'Pending',
      mainConcerns: 'In Progress'
    }
  }
];

export const generateMockResults = (caseType: string, simulationId: string) => {
  const caseData = cases.find(c => c.id === caseType) || cases[0];
  
  const baseResults = {
    musicall: {
      acceptanceRate: 73,
      overallSentiment: 'Positive',
      mainConcern: 'Price Point',
      keyFindings: [
        '73% of personas would try the MusicALL app at least once',
        'Price sensitivity varies significantly by age group and income level',
        'Curator approval system received mixed reactions - 42% prefer no curation',
        'Restaurant atmosphere type strongly influences willingness to pay',
        'Social dynamics play a major role in adoption likelihood'
      ],
      recommendations: [
        'Consider tiered pricing: $0.50 for basic, $1.00 for premium songs',
        'Make curator system optional or community-driven',
        'Target trendy restaurants with younger demographics first',
        'Add group payment features for shared experiences',
        'Implement free trial periods to reduce adoption barriers'
      ],
      concernBreakdown: {
        price: 45,
        curator: 32,
        privacy: 18,
        usability: 25
      }
    },
    'vegan-restaurant': {
      acceptanceRate: 68,
      overallSentiment: 'Positive',
      mainConcern: 'Location',
      keyFindings: [
        '68% express interest in visiting a vegan Mediterranean restaurant',
        'Plateau Mont-Royal and Mile End are strongly preferred locations',
        'Menu authenticity and ingredient sourcing are top priorities',
        'Price point acceptance varies by neighborhood and demographics',
        'Strong correlation between environmental consciousness and interest'
      ],
      recommendations: [
        'Focus on Plateau Mont-Royal for initial location',
        'Emphasize authentic Mediterranean recipes and local sourcing',
        'Price competitively with other Mediterranean restaurants',
        'Target environmentally conscious young professionals',
        'Consider lunch specials to attract office workers'
      ],
      concernBreakdown: {
        location: 38,
        price: 35,
        authenticity: 22,
        variety: 28
      }
    },
    'metro-schedule': {
      acceptanceRate: 45,
      overallSentiment: 'Mixed',
      mainConcern: 'Safety',
      keyFindings: [
        'Only 45% support the proposed schedule changes',
        'Safety concerns dominate negative feedback, especially for women',
        'Night shift workers strongly oppose later start times',
        'Weekend service extensions receive more support than weekday changes',
        'Accessibility groups express concerns about reduced early service'
      ],
      recommendations: [
        'Increase security presence during extended hours',
        'Maintain early morning service for essential workers',
        'Implement weekend-only extended hours as pilot program',
        'Improve lighting and emergency communication systems',
        'Conduct separate consultation with accessibility advocates'
      ],
      concernBreakdown: {
        safety: 65,
        accessibility: 48,
        cost: 35,
        necessity: 29
      }
    }
  };

  const result = baseResults[caseType] || baseResults.musicall;
  
  return {
    id: simulationId,
    case: caseData,
    metadata: {
      createdAt: new Date().toISOString(),
      duration: '7m 23s',
      status: 'completed'
    },
    analysis: result,
    personas: generateMockPersonas(caseType, 18),
    timeline: generateMockTimeline(),
    charts: {
      sentimentDistribution: {
        positive: Math.round(result.acceptanceRate * 0.8),
        negative: Math.round((100 - result.acceptanceRate) * 0.9),
        neutral: Math.round((100 - result.acceptanceRate) * 0.1)
      },
      demographicBreakdown: generateDemographicData(),
      concernsAnalysis: result.concernBreakdown
    }
  };
};

const generateMockPersonas = (caseType: string, count: number) => {
  const personas = [];
  const names = [
    'Emma Thompson', 'Marcus Chen', 'Sofia Rodriguez', 'Alex Johnson', 'Maya Patel',
    'David Kim', 'Isabella Martinez', 'James Wilson', 'Aria Singh', 'Lucas Brown',
    'Chloe Dubois', 'Omar Hassan', 'Zoe Taylor', 'Ryan O\'Connor', 'Leila Ahmed',
    'Nathan Roy', 'Gabriella Santos', 'Ethan Lavoie'
  ];

  const ageGroups = ['18-25', '26-35', '36-50', '51-65'];
  const incomes = ['Low', 'Middle', 'High'];
  const neighborhoods = ['Plateau Mont-Royal', 'Mile End', 'Downtown', 'Griffintown', 'Westmount'];

  for (let i = 0; i < count; i++) {
    personas.push({
      id: `persona_${i + 1}`,
      name: names[i % names.length],
      age: ageGroups[Math.floor(Math.random() * ageGroups.length)],
      income: incomes[Math.floor(Math.random() * incomes.length)],
      location: neighborhoods[Math.floor(Math.random() * neighborhoods.length)],
      interests: getPersonaInterests(caseType),
      personality: getPersonalityTraits(),
      responses: generatePersonaResponses(caseType),
      sentiment: Math.random() > 0.3 ? 'Positive' : Math.random() > 0.5 ? 'Negative' : 'Neutral'
    });
  }

  return personas;
};

const getPersonaInterests = (caseType: string) => {
  const interests = {
    musicall: ['Music', 'Dining Out', 'Technology', 'Social Media', 'Entertainment'],
    'vegan-restaurant': ['Healthy Eating', 'Environmental Issues', 'Mediterranean Culture', 'Local Food', 'Sustainability'],
    'metro-schedule': ['Public Transit', 'Urban Planning', 'Work-Life Balance', 'Community Issues', 'Accessibility']
  };
  
  const caseInterests = interests[caseType] || interests.musicall;
  return caseInterests.slice(0, 3 + Math.floor(Math.random() * 2));
};

const getPersonalityTraits = () => {
  const traits = [
    'Social', 'Tech-savvy', 'Budget-conscious', 'Adventurous', 'Health-conscious',
    'Environmental', 'Pragmatic', 'Creative', 'Analytical', 'Community-oriented'
  ];
  
  return traits.slice(0, 2 + Math.floor(Math.random() * 2));
};

const generatePersonaResponses = (caseType: string) => {
  const responses = {
    musicall: [
      "I love the idea of influencing restaurant music! $1 seems reasonable for a song I really want to hear.",
      "The curator system makes sense - it prevents inappropriate music, but might limit variety.",
      "Would definitely use this with friends during dinner. Could make dining more interactive and fun."
    ],
    'vegan-restaurant': [
      "Mediterranean vegan cuisine sounds amazing! I'd definitely try it, especially in Plateau.",
      "As someone who's been vegetarian for years, I appreciate authentic plant-based options.",
      "Price point would be important - needs to be competitive with other Mediterranean places."
    ],
    'metro-schedule': [
      "Later hours would be helpful for weekend activities, but safety is a major concern.",
      "As a night shift worker, I rely on early morning service. These changes would impact my commute.",
      "Extended weekend service would be great, but weekday changes seem unnecessary and costly."
    ]
  };
  
  return responses[caseType] || responses.musicall;
};

const generateMockTimeline = () => {
  return [
    {
      timestamp: '10:30:00',
      event: 'Simulation Started',
      description: 'Persona generation and world setup initiated',
      type: 'start'
    },
    {
      timestamp: '10:32:15',
      event: 'Personas Generated',
      description: '18 unique personas created with diverse demographics',
      type: 'milestone'
    },
    {
      timestamp: '10:33:45',
      event: 'Scenario Introduction',
      description: 'All personas introduced to the simulation scenario',
      type: 'scenario'
    },
    {
      timestamp: '10:35:20',
      event: 'Initial Reactions',
      description: 'First round of persona responses collected',
      type: 'response'
    },
    {
      timestamp: '10:37:10',
      event: 'Group Discussion',
      description: 'Personas engage in collaborative discussion phase',
      type: 'interaction'
    },
    {
      timestamp: '10:38:55',
      event: 'Analysis Complete',
      description: 'Sentiment analysis and insights generation finished',
      type: 'complete'
    }
  ];
};

const generateDemographicData = () => {
  return {
    age: {
      '18-25': 28,
      '26-35': 35,
      '36-50': 25,
      '51-65': 12
    },
    income: {
      'Low': 25,
      'Middle': 50,
      'High': 25
    },
    location: {
      'Plateau Mont-Royal': 22,
      'Mile End': 18,
      'Downtown': 20,
      'Griffintown': 15,
      'Other': 25
    }
  };
};