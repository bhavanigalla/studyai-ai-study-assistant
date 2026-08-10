import {
  FeatureItem,
  HowItWorksStep,
  SubjectItem,
  BenefitItem,
  DemoStat,
  TestimonialItem,
  QuizQuestion,
} from '../types';

export const FEATURES: FeatureItem[] = [
  {
    id: 'doubt-solver',
    title: 'AI Doubt Solver',
    description: 'Ask academic questions and receive easy-to-understand explanations.',
    iconName: 'MessageSquareText',
    badge: 'Popular',
    demoType: 'doubt',
  },
  {
    id: 'pdf-qa',
    title: 'PDF Q&A',
    description: 'Upload study material and ask questions about your documents.',
    iconName: 'FileText',
    badge: 'Instant',
    demoType: 'pdf',
  },
  {
    id: 'quiz-generator',
    title: 'AI Quiz Generator',
    description: 'Generate practice quizzes from your selected topics.',
    iconName: 'Sparkles',
    badge: 'Interactive',
    demoType: 'quiz',
  },
  {
    id: 'smart-notes',
    title: 'Smart Notes',
    description: 'Turn complex topics into simple and useful study notes.',
    iconName: 'BookOpenCheck',
    badge: 'Summary',
    demoType: 'notes',
  },
  {
    id: 'progress-tracking',
    title: 'Progress Tracking',
    description: 'Monitor learning progress and completed study goals.',
    iconName: 'TrendingUp',
    badge: 'Analytics',
    demoType: 'progress',
  },
  {
    id: 'personalized-learning',
    title: 'Personalized Learning',
    description: 'Receive study recommendations based on your goals.',
    iconName: 'BrainCircuit',
    badge: 'Adaptive',
    demoType: 'recommendation',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'ASK',
    description: 'Ask your academic question or upload your study document.',
    iconName: 'HelpCircle',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    step: '02',
    title: 'LEARN',
    description: 'AI explains the concept in simple language with clear examples.',
    iconName: 'Lightbulb',
    color: 'from-purple-500 to-indigo-600',
  },
  {
    step: '03',
    title: 'PRACTICE',
    description: 'Generate quizzes and practice questions to reinforce understanding.',
    iconName: 'CheckCircle2',
    color: 'from-indigo-500 to-blue-600',
  },
  {
    step: '04',
    title: 'IMPROVE',
    description: 'Track your progress, identify weak areas, and improve your skills.',
    iconName: 'Award',
    color: 'from-blue-600 to-purple-600',
  },
];

export const SUBJECTS: SubjectItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Computer Science',
    iconName: 'Code',
    topicCount: 42,
    popularTopics: ['OOP Concepts', 'Data Structures', 'Decorators', 'AsyncIO'],
    description: 'Master Python syntax, object-oriented programming, data structures, and popular libraries.',
    sampleQuestion: 'What is the difference between a List and a Tuple in Python?',
    sampleAnswer: 'Lists are mutable (can be changed after creation) using square brackets [], while Tuples are immutable (cannot be changed) using parentheses (). Tuples are generally faster and memory-efficient.',
  },
  {
    id: 'data-science',
    name: 'Data Science',
    category: 'Analytics & AI',
    iconName: 'BarChart3',
    topicCount: 38,
    popularTopics: ['Pandas & NumPy', 'Data Cleaning', 'EDA', 'Feature Engineering'],
    description: 'Explore statistical analysis, data visualization, wrangling, and predictive modelling techniques.',
    sampleQuestion: 'What is the purpose of Exploratory Data Analysis (EDA)?',
    sampleAnswer: 'EDA is used to analyze datasets to summarize their main characteristics, often using visual methods. It helps discover patterns, spot anomalies, and test hypotheses before modeling.',
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    category: 'Computer Science',
    iconName: 'Bot',
    topicCount: 45,
    popularTopics: ['Search Algorithms', 'Neural Networks', 'NLP', 'Computer Vision'],
    description: 'Understand the foundations of intelligent agents, logic representation, heuristic search, and modern AI.',
    sampleQuestion: 'What is the difference between Supervised and Unsupervised Learning?',
    sampleAnswer: 'Supervised learning uses labeled dataset to train models (e.g. classification), whereas Unsupervised learning works with unlabeled data to discover underlying structures or clusters.',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'Analytics & AI',
    iconName: 'Cpu',
    topicCount: 50,
    popularTopics: ['Regression Models', 'Decision Trees', 'Overfitting', 'Model Evaluation'],
    description: 'Dive deep into supervised and unsupervised learning algorithms, evaluation metrics, and hyperparameter tuning.',
    sampleQuestion: 'How do you prevent overfitting in Machine Learning models?',
    sampleAnswer: 'Overfitting can be prevented using cross-validation, regularization (L1/L2), pruning decision trees, dropout layers in neural networks, and acquiring more training data.',
  },
  {
    id: 'math',
    name: 'Mathematics',
    category: 'Core Science',
    iconName: 'Binary',
    topicCount: 60,
    popularTopics: ['Linear Algebra', 'Calculus', 'Probability', 'Discrete Math'],
    description: 'Conquer complex mathematical theorems, matrix calculus, differential equations, and probability theory.',
    sampleQuestion: 'What is an Eigenvalue and Eigenvector intuitively?',
    sampleAnswer: 'An eigenvector of a transformation is a non-zero vector that does not change direction when that linear transformation is applied to it; it only scales by a factor called the eigenvalue.',
  },
  {
    id: 'networks',
    name: 'Computer Networks',
    category: 'Engineering',
    iconName: 'Network',
    topicCount: 35,
    popularTopics: ['OSI Model', 'TCP/IP Protocol', 'Subnetting', 'HTTP/HTTPS Protocols'],
    description: 'Grasp network architecture layers, packet routing, protocol suites, network security, and socket programming.',
    sampleQuestion: 'Explain the 3-way handshake in TCP.',
    sampleAnswer: 'TCP uses SYN, SYN-ACK, and ACK packets to establish a reliable connection between client and server before transmitting actual data.',
  },
  {
    id: 'dbms',
    name: 'Database Management',
    category: 'Engineering',
    iconName: 'Database',
    topicCount: 40,
    popularTopics: ['SQL Queries', 'Normalization (1NF-3NF)', 'ACID Properties', 'Indexing'],
    description: 'Learn relational database design, SQL querying, transaction safety, indexing optimization, and NoSQL fundamentals.',
    sampleQuestion: 'What are the ACID properties in database transactions?',
    sampleAnswer: 'ACID stands for Atomicity (all or nothing), Consistency (valid states), Isolation (concurrent safety), and Durability (persisted commits).',
  },
  {
    id: 'cloud',
    name: 'Cloud Computing',
    category: 'Infrastructure',
    iconName: 'Cloud',
    topicCount: 30,
    popularTopics: ['IaaS vs PaaS vs SaaS', 'Microservices', 'Docker Containers', 'Serverless'],
    description: 'Explore virtual infrastructure, containerization, cloud storage solutions, serverless architecture, and deployment DevOps.',
    sampleQuestion: 'What is the main difference between Docker containers and Virtual Machines?',
    sampleAnswer: 'Containers share the host operating system kernel and are lightweight, starting in seconds. VMs virtualize an entire hardware environment and run full guest operating systems.',
  },
];

export const STUDENT_BENEFITS: BenefitItem[] = [
  {
    title: 'Learn at your own pace',
    description: 'Break down difficult curriculum concepts into digestible sessions whenever you study.',
    iconName: 'Clock',
  },
  {
    title: 'Simple explanations',
    description: 'Complex equations and theories explained with intuitive step-by-step breakdowns.',
    iconName: 'Smile',
  },
  {
    title: 'Personalized learning',
    description: 'Target your specific knowledge gaps with tailored explanations suited to your learning level.',
    iconName: 'Target',
  },
  {
    title: 'Quick revision',
    description: 'Generate concise cheat sheets and flashcards right before midterms and finals.',
    iconName: 'Zap',
  },
  {
    title: 'Practice with quizzes',
    description: 'Test your grasp with instant multiple-choice practice sets and immediate answer feedback.',
    iconName: 'CheckSquare',
  },
  {
    title: 'Study anytime',
    description: '24/7 intelligent study companion available on mobile, tablet, or desktop devices.',
    iconName: 'Globe',
  },
];

export const DEMO_STATISTICS: DemoStat[] = [
  {
    value: '10K+',
    label: 'Demo Students',
    description: 'Sample active student sessions simulated across top universities.',
    iconName: 'Users',
  },
  {
    value: '25K+',
    label: 'Demo Questions',
    description: 'Sample academic doubts answered during prototype evaluation.',
    iconName: 'HelpCircle',
  },
  {
    value: '5K+',
    label: 'Demo Quizzes',
    description: 'Sample topic tests generated across diverse engineering and science courses.',
    iconName: 'FileCheck',
  },
  {
    value: '95%',
    label: 'Demo Satisfaction',
    description: 'Sample satisfaction score reported in student usability feedback surveys.',
    iconName: 'ThumbsUp',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: '1',
    quote: 'StudyAI makes difficult concepts much easier to understand. Whenever I get stuck on complex Machine Learning algorithms, it breaks them down step-by-step.',
    author: 'Ananya',
    role: 'B.Tech Student',
    avatarBg: 'bg-gradient-to-tr from-blue-500 to-indigo-600',
    rating: 5,
  },
  {
    id: '2',
    quote: 'I can organize my study materials and understand topics faster. The PDF Q&A feature helps me summarize lengthy lecture slides in minutes!',
    author: 'Rahul',
    role: 'Engineering Student',
    avatarBg: 'bg-gradient-to-tr from-purple-500 to-indigo-600',
    rating: 5,
  },
  {
    id: '3',
    quote: 'The quiz feature is extremely useful for exam preparation. It generates targeted questions that pinpoint exactly what I need to revise before finals.',
    author: 'Priya',
    role: 'Computer Science Student',
    avatarBg: 'bg-gradient-to-tr from-indigo-500 to-blue-500',
    rating: 5,
  },
];

export const SAMPLE_QUIZZES: Record<string, QuizQuestion[]> = {
  python: [
    {
      question: 'Which keyword is used to define a function in Python?',
      options: ['def', 'function', 'fun', 'define'],
      correctIndex: 0,
      explanation: 'In Python, functions are defined using the `def` keyword followed by the function name and parentheses.',
    },
    {
      question: 'What will `type([])` return in Python?',
      options: ['<class "tuple">', '<class "list">', '<class "set">', '<class "dict">'],
      correctIndex: 1,
      explanation: 'Square brackets `[]` define a mutable list in Python.',
    },
    {
      question: 'Which data structure in Python stores unique key-value pairs?',
      options: ['List', 'Set', 'Dictionary', 'Tuple'],
      correctIndex: 2,
      explanation: 'Dictionaries store mappings of unique keys to values using curly braces `{}`.',
    },
  ],
  ai: [
    {
      question: 'Which search algorithm guarantees finding the shortest path in an unweighted graph?',
      options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'Genetic Algorithm', 'Hill Climbing'],
      correctIndex: 1,
      explanation: 'BFS explores nodes layer by layer, guaranteeing the shortest path in unweighted graphs.',
    },
    {
      question: 'What does NLP stand for in Artificial Intelligence?',
      options: ['Network Level Protocol', 'Natural Language Processing', 'Neural Logic Programming', 'Node Link Processing'],
      correctIndex: 1,
      explanation: 'NLP stands for Natural Language Processing, the branch of AI concerned with text and language comprehension.',
    },
  ],
  dbms: [
    {
      question: 'Which normal form eliminates partial key dependencies?',
      options: ['First Normal Form (1NF)', 'Second Normal Form (2NF)', 'Third Normal Form (3NF)', 'BCNF'],
      correctIndex: 1,
      explanation: '2NF requires the table to be in 1NF and all non-key attributes to be fully functionally dependent on the primary key.',
    },
  ],
};

export const SAMPLE_DOUBTS = [
  {
    question: 'How does Gradient Descent work in Machine Learning?',
    topic: 'Machine Learning',
    answer: `Gradient Descent is an optimization algorithm used to minimize a loss function in machine learning.

Key Steps:
1. Initialize Parameters: Start with random weight values.
2. Calculate Gradient: Compute the partial derivative of the loss function with respect to each parameter.
3. Update Weights: Move in the opposite direction of the gradient by a step size proportional to the learning rate ($\alpha$).
4. Iterate: Repeat until the algorithm converges to the minimum error threshold.`,
  },
  {
    question: 'What is the main difference between TCP and UDP?',
    topic: 'Computer Networks',
    answer: `TCP (Transmission Control Protocol) vs UDP (User Datagram Protocol):

• Reliability: TCP is connection-oriented and guarantees packet delivery (3-way handshake). UDP is connectionless and does not guarantee delivery.
• Speed: UDP is faster with less overhead, making it ideal for streaming & gaming. TCP has higher reliability overhead.
• Order: TCP guarantees packet ordering; UDP packets may arrive out of order.`,
  },
  {
    question: 'Explain Time Complexity of QuickSort vs MergeSort.',
    topic: 'Algorithms',
    answer: `QuickSort vs MergeSort Complexity:

• MergeSort: Guaranteed $O(n \\log n)$ time complexity in Best, Average, and Worst cases. Requires $O(n)$ extra space.
• QuickSort: Average case $O(n \\log n)$, but Worst case $O(n^2)$ if pivot selection is poor. In-place sorting with $O(\\log n)$ space.`,
  },
];
