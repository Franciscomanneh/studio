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

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/branding', label: 'Branding Deals' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact Us' },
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
    category: 'Web Development',
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce site with Next.js and Stripe.',
    image: getImage('web-project-2'),
    demoUrl: '#',
  },
  {
    category: 'Web Development',
    title: 'SaaS Dashboard',
    description: 'A complex data visualization dashboard for a SaaS product.',
    image: getImage('web-project-1'),
    demoUrl: '#',
  },
  {
    category: 'App Development',
    title: 'Social Media App',
    description: 'A mobile app for photo sharing and social networking.',
    image: getImage('app-project-1'),
    demoUrl: '#',
  },
  {
    category: 'Chatbot Development',
    title: 'Customer Support Bot',
    description: 'An AI chatbot for a large e-commerce store to handle FAQs.',
    image: getImage('chatbot-project-1'),
    demoUrl: '#',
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
      <p>What is the chatbot's primary goal? Is it for customer support, lead generation, or booking appointments? A clear purpose will guide all design and development decisions.</p>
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
      <p>In a crowded digital marketplace, a great User Experience (UX) is what sets successful products apart from the rest. It's not just about making things look pretty; it's about making them work beautifully.</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">1. Increased User Satisfaction and Loyalty</h3>
      <p>An intuitive and enjoyable product experience leads to happier users. Happy users are more likely to become loyal customers and recommend your product to others. Good UX reduces friction and helps users accomplish their goals efficiently, which builds trust and satisfaction.</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">2. Higher Conversion Rates</h3>
      <p>Whether it's signing up for a newsletter, making a purchase, or filling out a form, good UX design streamlines these processes. By removing obstacles and clarifying the path forward, UX directly impacts your conversion rates and, ultimately, your bottom line.</p>
      <h3 class="font-headline text-xl font-semibold mt-6 mb-2">3. Reduced Development Costs</h3>
      <p>Investing in UX research and design upfront can save significant time and money in the long run. It helps identify potential issues and user needs before development begins, preventing costly rework and changes later in the project lifecycle. A well-defined UX provides a clear roadmap for developers, making the build process more efficient.</p>
    `,
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Jane Doe',
    role: 'Project Manager',
    image: getImage('team-member-1'),
  },
  {
    name: 'John Smith',
    role: 'Lead Designer',
    image: getImage('team-member-2'),
  },
  {
    name: 'Sarah Lee',
    role: 'Marketing Head',
    image: getImage('team-member-3'),
  },
];

export const LOGOS = [
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-car.png', alt: 'Adequate Cars' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-rent-a-car.png', alt: 'Adequate Rent a Car' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-local.png', alt: 'Adequate Local' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-cars-2.png', alt: 'Adequate Cars' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-chic.png', alt: 'Adequate Chic' },
  { src: 'https://storage.googleapis.com/stedi-assets/sainey.png', alt: 'Sainey' },
  { src: 'https://storage.googleapis.com/stedi-assets/secure-24.png', alt: 'Secure 24' },
  { src: 'https://storage.googleapis.com/stedi-assets/gambia-web-design.png', alt: 'Gambia Web Design' },
  { src: 'https://storage.googleapis.com/stedi-assets/digital-gambia.png', alt: 'Digital Gambia' },
  { src: 'https://storage.googleapis.com/stedi-assets/fyah-family.png', alt: 'Fyah Family' },
  { src: 'https://storage.googleapis.com/stedi-assets/gamhub.png', alt: 'GamHub' },
  { src: 'https://storage.googleapis.com/stedi-assets/community-library.png', alt: 'Community Library' },
  { src: 'https://storage.googleapis.com/stedi-assets/ag-market.png', alt: 'AG Market' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-connect.png', alt: 'Adequate Connect' },
  { src: 'https://storage.googleapis.com/stedi-assets/ladies-corner.png', alt: 'Ladies Corner' },
  { src: 'https://storage.googleapis.com/stedi-assets/gam-music.png', alt: 'GAM Music' },
  { src: 'https://storage.googleapis.com/stedi-assets/life-savers.png', alt: 'Life Savers The Gambia' },
  { src: 'https://storage.googleapis.com/stedi-assets/taste-organic.png', alt: 'Taste Organic' },
  { src: 'https://storage.googleapis.com/stedi-assets/gambia-music-art.png', alt: 'Gambia Music and Art' },
  { src: 'https://storage.googleapis.com/stedi-assets/sophia.png', alt: 'Sophia' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-local-2.png', alt: 'Adequate Local' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-connect-2.png', alt: 'Adequate Connect' },
  { src: 'https://storage.googleapis.com/stedi-assets/gambia-2go.png', alt: 'Gambia 2Go' },
  { src: 'https://storage.googleapis.com/stedi-assets/adequote-jobs.png', alt: 'Adequate Jobs' },
];
