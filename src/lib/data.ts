
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

function getImage(id: string): ImagePlaceholder {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    // Return a default or throw an error
    return {
      id: 'default',
      description: 'Default image',
      imageUrl: 'https://picsum.photos/seed/default/600/400',
      imageHint: 'placeholder',
    };
  }
  return image;
}

export const NAV_LINKS: Array<{
  href?: string;
  label: string;
  subLinks?: Array<{ href: string; label: string }>;
}> = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  {
    label: 'Branding',
    href: '/branding',
    subLinks: [
      { href: '/branding/logo', label: 'Logo' },
      { href: '/branding/poster', label: 'Poster' },
      { href: '/branding/banner', label: 'Banner' },
    ],
  },
  {
    label: 'Portfolio',
    href: '/portfolio',
    subLinks: [
      { href: '/portfolio', label: 'Web' },
      { href: '/portfolio/app', label: 'App' },
      { href: '/portfolio/chatbot', label: 'Chatbots' },
    ],
  },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export const SKILLS = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Python',
  'Firebase',
  'Google Cloud',
  'Dialogflow',
  'Tailwind CSS',
  'Figma',
];

export const EXPERTISE_SKILLS = [
  { name: 'Web Design', level: 80, color: '#3b82f6' },
  { name: 'Angular Js', level: 80, color: '#3b82f6' },
  { name: 'HTML/CSS', level: 95, color: '#f97316' },
  { name: 'Bootstrap', level: 95, color: '#f97316' },
  { name: 'JavaScript', level: 60, color: '#a855f7' },
  { name: 'Graphic Design', level: 60, color: '#a855f7' },
  { name: 'React JS', level: 85, color: '#ec4899' },
  { name: 'UI/UX Design', level: 85, color: '#ec4899' },
];

export const TECHNICAL_SKILLS = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'Tailwind CSS', level: 92 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Express', level: 88 },
      { name: 'Python', level: 85 },
      { name: 'Firebase', level: 93 },
    ],
  },
  {
    title: 'Mobile',
    skills: [
        { name: 'React Native', level: 92 },
        { name: 'Flutter', level: 80 },
        { name: 'iOS/Swift', level: 75 },
        { name: 'Android/Kotlin', level: 70 },
    ]
  },
  {
    title: 'AI & Tools',
    skills: [
        { name: 'OpenAI API', level: 88 },
        { name: 'Machine Learning', level: 82 },
        { name: 'Git/GitHub', level: 94 },
        { name: 'Docker', level: 78 },
    ]
  }
];

export const TECH_STACK = [
  { name: 'React', logo: 'https://storage.googleapis.com/stedi-assets/react-logo.svg' },
  { name: 'React Native', logo: 'https://storage.googleapis.com/stedi-assets/react-native-logo.svg' },
  { name: 'Next.js', logo: 'https://storage.googleapis.com/stedi-assets/nextjs-logo.svg' },
  { name: 'Node.js', logo: 'https://storage.googleapis.com/stedi-assets/nodejs-logo.svg' },
  { name: 'Firebase', logo: 'https://storage.googleapis.com/stedi-assets/firebase-logo.svg' },
  { name: 'Tailwind CSS', logo: 'https://storage.googleapis.com/stedi-assets/tailwind-css-logo.svg' },
];

export const MILESTONES = {
  experience: [
    {
      date: '2021 - Present',
      title: 'Full-Stack Developer & Designer',
      company: 'Freelance',
      description: 'Building web applications, mobile apps, and AI solutions for startups and small businesses. Specializing in React, React Native, and modern web technologies.',
    },
    {
      date: '2020 - 2021',
      title: 'Frontend Developer',
      company: 'Tech Agency',
      description: 'Developed responsive web applications and e-commerce platforms. Worked with React, Next.js, and modern JavaScript frameworks.',
    },
    {
      date: '2019 - 2020',
      title: 'Web Developer Intern',
      company: 'Digital Studio',
      description: 'Assisted in the development of client websites, focusing on HTML, CSS, and jQuery. Gained experience in a professional agency environment.',
    },
  ],
  education: [
    {
      date: '2019',
      title: 'Bachelor of Computer Science',
      company: 'University of Technology',
      description: 'Focus on software engineering, web development, and human-computer interaction.',
    },
    {
      date: '2018',
      title: 'Web Development Certification',
      company: 'Online Academy',
      description: 'Intensive program covering HTML, CSS, JavaScript, and modern web frameworks.',
    },
  ],
};

export const SERVICES = [
  {
    title: 'Web Development',
    shortDescription: 'Building responsive, high-performance websites and web applications.',
    description: 'From single-page applications to large-scale enterprise solutions, I create beautiful, functional, and secure web experiences. Using modern frameworks like Next.js and a keen eye for UI/UX, I deliver products that are both powerful and easy to use.',
    link: '/portfolio?category=web',
    icon: 'Monitor',
  },
  {
    title: 'App Development',
    shortDescription: 'Crafting intuitive and engaging mobile applications for iOS and Android.',
    description: 'I design and develop cross-platform mobile apps that provide a seamless user experience. Leveraging technologies like React Native, I can build for both iOS and Android from a single codebase, saving time and resources while maintaining native performance.',
    link: '/portfolio?category=app',
    icon: 'Smartphone',
  },
  {
    title: 'Chatbot Development',
    shortDescription: 'Designing and implementing intelligent chatbots to automate and engage.',
    description: 'I build smart, conversational AI chatbots for customer support, lead generation, and user engagement. Using platforms like Google Dialogflow, I create bots that understand user intent, handle complex conversations, and integrate with your existing systems.',
    link: '/portfolio?category=chatbot',
    icon: 'Bot',
  },
  {
    title: 'Branding',
    shortDescription: 'Creating memorable brand identities that tell your story.',
    description: 'A strong brand is more than just a logo. I help businesses develop a complete visual identity, including logos, color palettes, typography, and marketing materials. Let\'s create a brand that resonates with your audience and stands out from the competition.',
    link: '/branding',
    icon: 'Palette',
  },
];

export const HOW_I_WORK_STEPS = [
  {
    title: 'Consult',
    description: 'Free consultation to understand your needs and goals',
  },
  {
    title: 'Plan',
    description: 'Detailed project roadmap and timeline creation',
  },
  {
    title: 'Build',
    description: 'Agile development with regular updates and feedback',
  },
  {
    title: 'Launch',
    description: 'Testing, deployment, and go-live support',
  },
  {
    title: 'Support',
    description: 'Ongoing maintenance and feature updates',
  },
];

export const BRANDING_DEALS = [
  {
    title: 'Logo Designs',
    description: 'Custom logos that capture the essence of your brand.',
    price: '$499',
    image: getImage('logo-design'),
  },
  {
    title: 'Banners',
    description: 'Eye-catching banners for web and social media.',
    price: '$299',
    image: getImage('banner-design'),
  },
  {
    title: 'Posters',
    description: 'Professional posters for events and promotions.',
    price: '$349',
    image: getImage('poster-design'),
  },
  {
    title: 'Stickers',
    description: 'Fun and creative stickers for branding and merch.',
    price: '$199',
    image: getImage('sticker-design'),
  },
];

export const PORTFOLIO_PROJECTS = [
  {
    category: 'web',
    title: 'The Gambia: Our Homeland',
    description: 'A cultural and informational website celebrating The Gambia.',
    image: getImage('web-project-1'),
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://franciscomanneh.github.io/the-Gambia-our-homeland/',
    featured: false,
  },
  {
    category: 'web',
    title: 'ST Landing Page',
    description: 'A dynamic and responsive landing page for ST.',
    image: getImage('web-project-2'),
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://franciscomanneh.github.io/ST/',
    featured: false,
  },
  {
    category: 'web',
    title: 'Multipurpose Website Template',
    description: 'A versatile template suitable for various business needs.',
    image: getImage('web-project-1'),
    tags: ['HTML', 'CSS', 'Bootstrap'],
    demoUrl: 'https://franciscomanneh.github.io/multipurpose/',
    featured: false,
  },
  {
    category: 'web',
    title: 'Fra-Amie\'s Resto',
    description: 'A website for a restaurant, showcasing the menu and ambiance.',
    image: getImage('web-project-2'),
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://franciscomanneh.github.io/Fra-Amie-s-Resto/',
    featured: false,
  },
  {
    category: 'web',
    title: 'Personal Portfolio',
    description: 'A personal portfolio website to showcase projects and skills.',
    image: getImage('web-project-1'),
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://franciscomanneh.github.io/franciscomanneh-web-main/',
    featured: false,
  },
  {
    category: 'web',
    title: 'Mantum Website',
    description: 'A clean and professional website for the Mantum brand.',
    image: getImage('web-project-2'),
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://franciscomanneh.github.io/mantum-website/',
    featured: false,
  },
  {
    category: 'web',
    title: 'WhatsApp Chat Clone',
    description: 'A front-end clone of the WhatsApp chat interface.',
    image: getImage('chatbot-project-1'),
    tags: ['HTML', 'CSS'],
    demoUrl: 'https://franciscomanneh.github.io/WhatsApp-Chat-ScreenShort/',
    featured: false,
  },
  {
    category: 'web',
    title: 'Fra\'s Shopping',
    description: 'An online shopping website interface.',
    image: getImage('web-project-1'),
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://franciscomanneh.github.io/fra-s-shopping-main/',
    featured: false,
  },
  {
    category: 'web',
    title: 'Fra\'s Kitchen',
    description: 'A recipe and cooking blog website.',
    image: getImage('web-project-2'),
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://franciscomanneh.github.io/Fra-s-Kitchen-main/',
    featured: false,
  },
  {
    category: 'web',
    title: 'E-Commerce Platform',
    description: 'Modern e-commerce solution with real-time inventory management.',
    image: getImage('web-project-1'),
    tags: ['React', 'Node.js', 'Firebase'],
    demoUrl: 'https://franciscomanneh.github.io/the-Gambia-our-homeland/',
    featured: false,
  },
  {
    category: 'app',
    title: 'Snake Game',
    description: 'A classic snake game built with modern web technologies.',
    image: getImage('snake-game-project'),
    tags: ['React', 'JavaScript', 'HTML', 'CSS'],
    demoUrl: 'https://snake-game-six-ruby.vercel.app/',
    featured: true,
  },
  {
    category: 'app',
    title: 'Time Weld',
    description: 'A time management and productivity application.',
    image: getImage('app-project-1'),
    tags: ['React Native', 'Firebase'],
    demoUrl: 'https://time-weld-one.vercel.app/',
    featured: false,
  },
  {
    category: 'app',
    title: 'Notebook App',
    description: 'A simple and intuitive note-taking application.',
    image: getImage('app-project-1'),
    tags: ['React Native', 'Firebase'],
    demoUrl: 'https://notebook-ivory-two.vercel.app/',
    featured: false,
  },
  {
    category: 'app',
    title: 'Music App',
    description: 'A music player app with playlist management.',
    image: getImage('app-project-1'),
    tags: ['React Native', 'Firebase'],
    demoUrl: 'https://music-beta-rosy.vercel.app/',
    featured: false,
  },
  {
    category: 'app',
    title: 'Task Maker',
    description: 'A to-do list and task management application.',
    image: getImage('app-project-1'),
    tags: ['React Native', 'Firebase'],
    demoUrl: 'https://taskmmaker.vercel.app/',
    featured: false,
  },
  {
    category: 'app',
    title: 'Quiz Maker',
    description: 'Create and take quizzes with this interactive app.',
    image: getImage('app-project-1'),
    tags: ['React Native', 'Firebase'],
    demoUrl: 'https://quizmaker-five.vercel.app/',
    featured: false,
  },
  {
    category: 'app',
    title: 'Gallery App',
    description: 'A photo gallery app with cloud storage integration.',
    image: getImage('app-project-1'),
    tags: ['React Native', 'Firebase'],
    demoUrl: 'https://galary-app-teal.vercel.app/',
    featured: false,
  },
  {
    category: 'app',
    title: 'Clock App',
    description: 'A simple and elegant clock application.',
    image: getImage('app-project-1'),
    tags: ['React Native', 'Firebase'],
    demoUrl: 'https://clock-navy-omega.vercel.app/',
    featured: false,
  },
  {
    category: 'app',
    title: 'Language Translator',
    description: 'Translate text between multiple languages.',
    image: getImage('app-project-1'),
    tags: ['React Native', 'Firebase'],
    demoUrl: 'https://language-translate-gamma.vercel.app/',
    featured: false,
  },
  {
    category: 'app',
    title: 'Something App',
    description: 'A mysterious app with a unique purpose.',
    image: getImage('app-project-1'),
    tags: ['React Native', 'Firebase'],
    demoUrl: 'https://ine-something.vercel.app/',
    featured: false,
  },
  {
    category: 'chatbot',
    title: 'Calculator Chatbot',
    description: 'A chatbot that can perform mathematical calculations.',
    image: getImage('chatbot-project-1'),
    tags: ['Dialogflow', 'Node.js'],
    demoUrl: 'https://calculator-lsw6.vercel.app/',
    featured: false,
  },
  {
    category: 'chatbot',
    title: 'Maths Chat',
    description: 'An educational chatbot for learning mathematics.',
    image: getImage('chatbot-project-1'),
    tags: ['OpenAI', 'Python', 'Node.js'],
    demoUrl: 'https://mathschat.vercel.app/',
    featured: false,
  },
  {
    category: 'chatbot',
    title: 'Travel Chat',
    description: 'A travel assistant chatbot for booking and information.',
    image: getImage('chatbot-project-1'),
    tags: ['Dialogflow', 'Node.js'],
    demoUrl: 'https://travel-chat-ten.vercel.app/',
    featured: false,
  },
  {
    category: 'chatbot',
    title: 'Medical Chat',
    description: 'A chatbot for preliminary medical symptom checking.',
    image: getImage('chatbot-project-1'),
    tags: ['Dialogflow', 'Node.js'],
    demoUrl: 'https://medical-chat-eight.vercel.app/',
    featured: false,
  },
  {
    category: 'chatbot',
    title: 'Consultation Chat',
    description: 'A chatbot to schedule consultations and appointments.',
    image: getImage('chatbot-project-1'),
    tags: ['Dialogflow', 'Node.js'],
    demoUrl: 'https://consultation-chat.vercel.app/',
    featured: false,
  },
  {
    category: 'chatbot',
    title: 'Event Chat',
    description: 'An event management chatbot for registrations and info.',
    image: getImage('chatbot-project-1'),
    tags: ['Dialogflow', 'Node.js'],
    demoUrl: 'https://event-chat-green.vercel.app/',
    featured: false,
  },
  {
    category: 'chatbot',
    title: 'Style Bot',
    description: 'A fashion and style recommendation chatbot.',
    image: getImage('chatbot-project-1'),
    tags: ['Dialogflow', 'Node.js'],
    demoUrl: 'https://style-bot-seven.vercel.app/',
    featured: false,
  },
  {
    category: 'chatbot',
    title: 'Movie Finder',
    description: 'A chatbot to find movie showtimes and information.',
    image: getImage('chatbot-project-1'),
    tags: ['Dialogflow', 'Node.js'],
    demoUrl: 'https://movie-finder-ten-sable.vercel.app/',
    featured: false,
  },
  {
    category: 'chatbot',
    title: 'Movie Recommendation',
    description: 'A chatbot that recommends movies based on preferences.',
    image: getImage('chatbot-project-1'),
    tags: ['Dialogflow', 'Node.js'],
    demoUrl: 'https://movie-recommendation-one-rho.vercel.app/',
    featured: false,
  },
];


export const BLOG_POSTS = [
  {
    slug: 'modern-web-development-trends',
    title: 'Modern Web Development Trends in 2024',
    description: 'An overview of the latest trends shaping the future of web development, from server components to edge computing.',
    image: getImage('blog-post-1'),
    content: `
      <p>The web development landscape is constantly evolving. In 2024, several key trends are defining how we build digital experiences. Here are a few to watch:</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">1. The Rise of Server Components</h3>
      <p>Frameworks like Next.js are popularizing React Server Components (RSCs), which allow developers to write UI that can be rendered on the server, reducing the amount of JavaScript shipped to the client. This leads to faster initial page loads and better performance, especially on slower networks.</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">2. Edge Computing</h3>
      <p>Deploying code to the edge—closer to your users—is becoming more accessible. Services like Vercel Edge Functions, Cloudflare Workers, and Deno Deploy enable developers to run server-side logic with very low latency, personalizing content and handling API requests faster than ever.</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">3. The AI Revolution in Development</h3>
      <p>AI is not just for chatbots. Tools like GitHub Copilot, v0.dev, and various AI-powered code generators are changing the developer workflow. They can write boilerplate code, suggest solutions, and even help with debugging, allowing developers to focus on more complex problems.</p>
      `,
  },
  {
    slug: 'building-effective-chatbots',
    title: 'Building Effective Chatbots: A Beginner\'s Guide',
    description: 'Learn the fundamentals of designing and building chatbots that users actually enjoy interacting with.',
    image: getImage('blog-post-2'),
    content: `
      <p>Chatbots are powerful tools, but a poorly designed one can be frustrating. Here are some principles for building effective chatbots:</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">1. Define a Clear Purpose</h3>
      <p>What is the chatbot\'s primary goal? Is it for customer support, lead generation, or booking appointments? A clear purpose will guide all design and development decisions.</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">2. Design a Natural Conversation Flow</h3>
      <p>Map out the conversation paths. Use clear, concise language. Give the user options when possible, and always provide an escape hatch to talk to a human if the bot gets stuck.</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">3. Use a Good NLU Platform</h3>
      <p>Natural Language Understanding (NLU) is crucial. Platforms like Google Dialogflow or Rasa help your bot understand user intent, even with typos or varied phrasing. Invest time in training your NLU model with real user queries.</p>
    `,
  },
   {
    slug: 'the-importance-of-ux-design',
    title: 'Why UX Design is Non-Negotiable',
    description: 'A deep dive into why investing in User Experience (UX) design is critical for the success of any digital product.',
    image: getImage('blog-post-3'),
    content: `
      <p>In a crowded digital marketplace, a great User Experience (UX) is what sets successful products apart from the rest. It\'s not just about making things look pretty; it\'s about making them work beautifully.</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">1. Increased User Satisfaction and Loyalty</h3>
      <p>An intuitive and enjoyable product experience leads to happier users. Happy users are more likely to become loyal customers and recommend your product to others. Good UX reduces friction and helps users accomplish their goals efficiently, which builds trust and satisfaction.</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">2. Higher Conversion Rates</h3>
      <p>Whether it\'s signing up for a newsletter, making a purchase, or filling out a form, good UX design streamlines these processes. By removing obstacles and clarifying the path forward, UX directly impacts your conversion rates and, ultimately, your bottom line.</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">3. Reduced Development Costs</h3>
      <p>Investing in UX research and design upfront can save significant time and money in the long run. It helps identify potential issues and user needs before development begins, preventing costly rework and changes later in the project lifecycle. A well-defined UX provides a clear roadmap for developers, making the build process more efficient.</p>
    `,
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Amadou Bah',
    role: 'Graphic Designer',
    image: getImage('team-member-1'),
  },
  {
    name: 'Amie Samba',
    role: 'Marketing Manager',
    image: getImage('team-member-2'),
  },
  {
    name: 'Peter Mendy',
    role: 'Sales Manager',
    image: getImage('team-member-3'),
  },
];

export const FAQS = [
  {
    question: "What is the typical timeline for a project?",
    answer: "A typical website project takes between 2 to 4 weeks from start to finish. More complex projects like mobile apps or large-scale web applications can take longer. I provide a detailed timeline after our initial consultation."
  },
  {
    question: "How much does a new website or app cost?",
    answer: "The cost varies greatly depending on the project\'s scope and complexity. I offer a free consultation to discuss your specific needs and can provide a detailed quote afterward. My goal is to provide transparent pricing with no hidden fees."
  },
  {
    question: "Do you offer support after the project is launched?",
    answer: "Yes, I offer ongoing support and maintenance packages to ensure your website or app remains up-to-date, secure, and performs optimally. We can discuss a plan that fits your needs."
  },
  {
    question: "Can you work with my existing branding and design assets?",
    answer: "Absolutely! I can work with your existing brand guidelines, logos, and color schemes to ensure the new project is perfectly aligned with your brand identity."
  },
  {
    question: "What technologies do you specialize in?",
    answer: "I specialize in modern web technologies including React, Next.js, and TypeScript for front-end development, and Node.js with Firebase for the back-end. For mobile apps, I use React Native to build for both iOS and Android."
  }
];

export const LOGOS = [
  { src: 'https://picsum.photos/seed/1/200/100', alt: 'Client Logo 1' },
  { src: 'https://picsum.photos/seed/2/200/100', alt: 'Client Logo 2' },
  { src: 'https://picsum.photos/seed/3/200/100', alt: 'Client Logo 3' },
  { src: 'https://picsum.photos/seed/4/200/100', alt: 'Client Logo 4' },
  { src: 'https://picsum.photos/seed/5/200/100', alt: 'Client Logo 5' },
  { src: 'https://picsum.photos/seed/6/200/100', alt: 'Client Logo 6' },
  { src: 'https://picsum.photos/seed/7/200/100', alt: 'Client Logo 7' },
  { src: 'https://picsum.photos/seed/8/200/100', alt: 'Client Logo 8' },
  { src: 'https://picsum.photos/seed/9/200/100', alt: 'Client Logo 9' },
  { src: 'https://picsum.photos/seed/10/200/100', alt: 'Client Logo 10' },
  { src: 'https://picsum.photos/seed/11/200/100', alt: 'Client Logo 11' },
  { src: 'https://picsum.photos/seed/12/200/100', alt: 'Client Logo 12' },
  { src: 'https://picsum.photos/seed/13/200/100', alt: 'Client Logo 13' },
  { src: 'https://picsum.photos/seed/14/200/100', alt: 'Client Logo 14' },
  { src: 'https://picsum.photos/seed/15/200/100', alt: 'Client Logo 15' },
  { src: 'https://picsum.photos/seed/16/200/100', alt: 'Client Logo 16' },
  { src: 'https://picsum.photos/seed/17/200/100', alt: 'Client Logo 17' },
  { src: 'https://picsum.photos/seed/18/200/100', alt: 'Client Logo 18' },
];

    

    

    

    
