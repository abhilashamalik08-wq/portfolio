export interface CaseStudy {
  id: string;
  number: string;
  theme: "wellness" | "nutrition" | "hospitality";
  category: string;
  title: string;
  cardDescription: string;
  introduction: string;
  challenge: string;
  responsibilities: string[];
  approach: string[];
  businessPurpose: string;
  demonstrates: string;
  services: string[];
  artworkPath: string;
}

export const caseStudies = [
  {
    id: "nutrition-wellness",
    number: "01",
    theme: "nutrition",
    category: "HEALTH · NUTRITION · WELLNESS",
    title: "Turning useful nutrition content into new conversations.",
    cardDescription:
      "Connecting useful, trend-aware nutrition content with a structured publishing plan and clear opportunities to enquire.",
    introduction:
      "I work with a dietitian and nutrition professional to plan and manage social media marketing activities. The focus is to build visibility, connect with people interested in nutrition, and create opportunities for them to enquire about her services.",
    challenge:
      "The health and nutrition space is crowded with diet advice, wellness trends, and short-form content. A nutrition professional needs to stand out without relying on trends alone or losing the credibility of her expertise. Content must feel timely and relatable, answer audience questions, and give interested viewers a reason to take the next step.",
    responsibilities: [
      "Build and maintain a structured content calendar covering themes, formats, and publishing plans.",
      "Research relevant trends and audience interests.",
      "Plan educational, relatable, and promotional content around common nutrition questions.",
      "Coordinate publication and maintain consistency.",
      "Support paid social media advertising to extend the visibility of selected content.",
      "Align content and promotional messaging with business objectives.",
    ],
    approach: [
      "Use trends thoughtfully.",
      "Give content a structured plan.",
      "Connect engagement to the next step.",
      "Use paid promotion to extend visibility.",
    ],
    businessPurpose:
      "Support stronger digital visibility, relevant service enquiries, potential client acquisition, and opportunities for brand collaborations.",
    demonstrates:
      "The ability to connect trend-aware content planning, structured publishing calendars, and paid social promotion with commercial objectives.",
    services: [
      "Content Strategy",
      "Content Calendars",
      "Trend Research",
      "Social Media Management",
      "Paid Social Promotion",
      "Lead-generation Support",
    ],
    artworkPath: "/assets/project-01/cover.webp",
  },
  {
    id: "mental-wellness",
    number: "02",
    theme: "wellness",
    category: "PROFESSIONAL SERVICES · PSYCHOLOGY · WELLNESS",
    title: "Making mental wellness content more relatable and visible.",
    cardDescription:
      "Helping a psychology professional share specialist knowledge in a way that feels accessible, relevant, and relatable across social platforms.",
    introduction:
      "I manage the social media content and digital presence of a psychology professional across Instagram, YouTube, and Facebook. My role is to help make her expertise more visible online and communicate it in a way that feels accessible, relevant, and relatable to the people she wants to reach.",
    challenge:
      "Mental wellness is a personal and sometimes sensitive subject. People may be interested in understanding their thoughts, emotions, or relationships, but not every topic or style of communication will feel approachable. The account needs content that respects the professional nature of psychology while speaking to real audience interests, with a consistent presence across more than one platform.",
    responsibilities: [
      "Plan content themes and decide what topics should be published next.",
      "Consider current audience interests, common questions, and subjects people are responding to.",
      "Manage content publication across Instagram, YouTube, and Facebook.",
      "Shape content direction so professional knowledge is communicated accessibly and relatably.",
      "Maintain consistency in messaging and the professional's digital presence.",
    ],
    approach: [
      "Start with the audience.",
      "Make specialist topics easier to connect with.",
      "Plan content across platforms.",
      "Maintain consistency in brand communication.",
    ],
    businessPurpose:
      "Strengthen online visibility, encourage meaningful engagement, and help more people discover the professional's expertise and services.",
    demonstrates:
      "Audience-led content planning, multi-platform social media management, professional brand communication, and the ability to make specialist services more approachable through digital content.",
    services: [
      "Social Media Strategy",
      "Content Planning",
      "Audience Communication",
      "Multi-platform Publishing",
    ],
    artworkPath: "/assets/project-02/cover.webp",
  },
  {
    id: "food-hospitality-gifting",
    number: "03",
    theme: "hospitality",
    category: "FOOD · HOSPITALITY · PERSONALIZED GIFTING",
    title: "Helping great work get noticed — and giving customers a reason to enquire.",
    cardDescription:
      "Supporting two independent Delhi NCR businesses with distinct customer journeys through content planning, storytelling, and paid promotion.",
    introduction:
      "This engagement brings together two independent Delhi NCR businesses with different customer journeys: a catering business and a personalized-gifting business. I support both through regular content planning and publication, audience-focused communication, and paid social media promotion. The common goal is to make each business's offering visible and give interested people a clear reason to enquire or order.",
    challenge:
      "Both businesses depend significantly on social media to attract customers, but they need to show different things. A catering business must help potential customers visualise the quality of its food, presentation, and event work before they request a quote. A personalized-gifting business needs to make its products and customisation options appealing enough for someone to imagine a gift and place an order.",
    responsibilities: [
      "Plan and publish regular social media content for both businesses.",
      "Develop content ideas showcasing catering work, food presentation, and services.",
      "Plan product-led and occasion-led content for personalized gifting.",
      "Create promotional communication.",
      "Support paid social media advertising.",
      "Adapt content direction to each business's audience and customer journey.",
    ],
    approach: [
      "For catering: show the experience and the work.",
      "For gifting: make the product feel personal.",
      "Promote content beyond existing followers.",
      "Adapt communication to the customer journey.",
    ],
    businessPurpose:
      "Improve online visibility, encourage relevant enquiries, and support business development.",
    demonstrates:
      "The ability to manage marketing for different business models, tailor content to different customer journeys, showcase products and services through social media, and use paid promotion to support visibility and enquiries.",
    services: [
      "Social Media Management",
      "Service & Product Storytelling",
      "Promotional Strategy",
      "Paid Advertising",
      "Enquiry-focused Content",
    ],
    artworkPath: "/assets/project-03/cover.webp",
  },
] as const satisfies readonly CaseStudy[];

export const projectsContent = {
  eyebrow: "Selected work",
  heading: { lead: "Good ideas. Thoughtful strategy. Meaningful", highlight: "impact." },
  intro:
    "A selection of independent marketing engagements across different industries, audiences, and business objectives.",
  cta: "Explore case study",
  hoverLabel: "View case study",
};

export const expertiseContent = {
  eyebrow: "What I do",
  heading: { lead: "What I bring to the", highlight: "table." },
  intro:
    "From understanding audiences to executing ideas, I work across the complete marketing journey.",
} as const;

export const processContent = {
  eyebrow: "How I work",
  heading: { lead: "From insight to", highlight: "impact." },
  intro:
    "Seven connected steps I manage end to end from understanding the consumer to measurable business results.",
  image: {
    src: "/assets/brand-growth-process.webp",
    alt: "How I build brand growth: consumer insights, brand strategy, content strategy, creative direction, campaign execution, audience growth and business impact — managed end-to-end from strategy to audience growth.",
    width: 1751,
    height: 717,
  },
  zoomLabel: "Tap to enlarge",
} as const;

export const expertiseAreas = [
  {
    number: "01",
    title: "Brand & marketing strategy",
    description:
      "Building meaningful brand communication through brand positioning, marketing strategy, competitor research, consumer behaviour understanding, and campaign planning.",
    motif: "strategy",
    tags: ["Brand positioning", "Competitor research", "Campaign planning"],
  },
  {
    number: "02",
    title: "Digital & social media marketing",
    description:
      "Managing digital presence through social media strategy, content planning, platform management, audience engagement, and promotional marketing.",
    motif: "digital",
    tags: ["Social strategy", "Content calendars", "Audience engagement"],
  },
  {
    number: "03",
    title: "Content & creative direction",
    description:
      "Translating brand objectives into engaging content through storytelling, copywriting, content development, short-form video concepts, and creative campaign execution.",
    motif: "creative",
    tags: ["Storytelling", "Copywriting", "Short-form video"],
  },
  {
    number: "04",
    title: "Business & marketing analytics",
    description:
      "Bringing a data-driven perspective to marketing through performance tracking, customer experience analysis, data interpretation, and business analytics.",
    motif: "analytics",
    tags: ["Performance tracking", "Power BI", "CX analysis"],
  },
] as const;

export const experienceContent = {
  eyebrow: "Professional experience",
  heading: { lead: "My professional", highlight: "journey." },
  intro: "Experiences that shaped the way I think, communicate, and approach marketing.",
  currentLabel: "Now",
  previewCount: 4,
  showMoreLabel: "Show all",
  showLessLabel: "Show less",
};

export const experience = [
  {
    role: "Freelance Marketing Professional",
    organization: "Independent practice",
    dates: "November 2025 – Present",
    description:
      "Manage end-to-end digital marketing and social media activities for independent brands, businesses, and professional accounts across multiple industries.",
    responsibilities: [
      "Own social media management and digital brand communication.",
      "Develop content strategies aligned with brand identity, business offerings, and audience interests.",
      "Manage social media presence and brand messaging.",
      "Conceptualise educational, promotional, product-led, seasonal, and engagement-focused content.",
      "Translate business offerings into compelling marketing communication.",
      "Plan and execute promotional initiatives and campaign concepts.",
      "Adapt marketing strategies across industries, audience segments, and brand personalities.",
      "Independently manage multiple accounts and ongoing creative requirements.",
    ],
  },
  {
    role: "Customer Experience Executive",
    organization: "HDFC Bank Ltd.",
    dates: "February 2025 – November 2025",
    description:
      "Worked in customer experience within a structured banking environment, developing a stronger understanding of customer needs, service expectations, and operational processes.",
    responsibilities: [
      "Developed customer-centric insights through interactions across banking products and digital platforms.",
      "Supported digital onboarding and customer engagement.",
      "Collaborated with operations, compliance, and IT teams to resolve customer issues within SLA timelines.",
      "Identified recurring service challenges and documented resolution patterns.",
      "Maintained accurate customer and operational data across CRM and core banking systems.",
      "Strengthened communication, stakeholder coordination, and problem-solving skills.",
    ],
  },
] as const;

export const skillsContent = {
  eyebrow: "Skills & tools",
  heading: { lead: "My creative", highlight: "toolkit." },
  intro: "A mix of strategic thinking, hands-on creative work, and analytical tools.",
  toolsEyebrow: "Tools & platforms",
  toolsIntro: "Tools I use to plan, create, and understand the work.",
};

export const competencyGroups = [
  {
    title: "Marketing & brand strategy",
    skills: [
      "Brand Communication",
      "Brand Positioning",
      "Marketing Strategy",
      "Campaign Planning",
      "Consumer Behaviour",
      "Competitor Research",
    ],
  },
  {
    title: "Digital marketing",
    skills: [
      "Social Media Management",
      "Digital Marketing",
      "Content Strategy",
      "Audience Engagement",
      "Digital Brand Visibility",
      "Promotional Marketing",
    ],
  },
  {
    title: "Content & creative",
    skills: [
      "Content Development",
      "Marketing Copywriting",
      "Brand Storytelling",
      "Creative Direction",
      "Short & Long Form Video Concepts",
      "Campaign Creatives",
    ],
  },
  {
    title: "Business & analytics",
    skills: [
      "Customer Experience Analysis",
      "Data Analysis",
      "Performance Metrics Tracking",
      "Advanced MS Excel",
      "Power BI",
      "CRM Systems",
    ],
  },
] as const;

export const tools = [
  "Canva",
  "Adobe Photoshop",
  "Microsoft Excel",
  "Microsoft PowerPoint",
  "Power BI",
  "Meta Ads",
  "Google Ads",
  "CRM Systems",
] as const;

export const educationContent = {
  eyebrow: "Education & certification",
  heading: { lead: "Learning never", highlight: "stops." },
  certificationLabel: "Certification",
};

export const education = [
  {
    institution: "Institute of Management Technology (IMT), Centre for Distance Learning",
    program: "Post Graduate Diploma in Management – Business Analytics",
    dates: "2024–2026",
    result: "87.48%",
  },
  {
    institution: "Jesus and Mary College, University of Delhi",
    program: "Bachelor of Commerce",
    dates: "2021–2024",
    result: "CGPA 6.652",
  },
  {
    institution: "Bharatiya Vidya Bhavan's Mehta Vidyalaya, New Delhi",
    program: "Senior Secondary – Commerce",
    dates: "2021",
    result: "97%",
  },
] as const;

export const certification = {
  name: "SQL and Relational Databases 101",
  provider: "Cognitive Class",
  year: "2026",
} as const;

export const portfolioHighlights = [
  "Brand Marketing",
  "Digital Marketing",
  "Consumer Insights",
  "Campaign Execution",
  "Business Analytics",
] as const;

export const heroContent = {
  availability: "Open to marketing roles & freelance projects",
  firstName: "Abhilasha",
  lastName: "Malik",
  role: "Marketing Professional",
  rotatingFocus: ["brand strategy", "social content", "campaigns", "audience insights"],
  statement:
    "I turn audience understanding into meaningful brand communication — blending creative content with data-driven thinking to help brands get noticed and grow.",
  location: "Delhi NCR, India",
  stats: [
    { value: "3+", label: "Industries served" },
    { value: "4", label: "Brands managed" },
    { value: "87%", label: "PGDM · Business Analytics" },
  ],
  marquee: [
    "Brand Strategy",
    "Social Media Management",
    "Content Planning",
    "Campaign Execution",
    "Paid Social",
    "Consumer Insights",
    "Copywriting",
    "Business Analytics",
  ],
} as const;

export const aboutContent = {
  eyebrow: "A little about me",
  heading: { lead: "Creativity meets", highlight: "strategy." },
  intro:
    "I'm a marketing professional who brings together creativity, consumer understanding, and business thinking to build meaningful brand communication.",
  paragraphs: [
    [
      { text: "Through my work across different industries, I've developed experience in " },
      { text: "content strategy, campaign ideation, creative execution", mark: true },
      { text: ", and audience engagement. My academic background in " },
      { text: "Business Analytics", mark: true },
      { text: " has also strengthened my ability to approach marketing decisions with a " },
      { text: "data-driven mindset", mark: true },
      { text: "." },
    ],
    [
      { text: "I enjoy understanding " },
      { text: "what audiences connect with", mark: true },
      {
        text: ", translating business offerings into relevant communication, and building marketing strategies that support ",
      },
      { text: "larger business goals", mark: true },
      { text: "." },
    ],
  ],
  facts: [
    { icon: "location", label: "Based in", value: "Delhi NCR, India" },
    { icon: "education", label: "Studying", value: "PGDM · Business Analytics" },
    { icon: "work", label: "Currently", value: "Freelance marketing" },
    { icon: "focus", label: "Focus", value: "Brand & digital marketing" },
  ],
  signoff: { script: "Curious by nature.", tag: "Thoughtful by design" },
  portrait: {
    src: "/assets/profile.webp",
    alt: "Portrait of Abhilasha Malik smiling, wearing a pink blazer.",
    label: "Abhilasha Malik",
    caption: "Creative mind. Strategic thinking.",
    badge: "Introduction • About me • Hello there • ",
    location: "Delhi NCR · India",
  },
  highlightsHeading: "The work I love",
} as const;

export const contactContent = {
  eyebrow: "Let's work together",
  heading: { lead: "Let's create something meaningful", highlight: "together!" },
  script: "Good ideas start with a conversation.",
  cardEyebrow: "A good place to start",
  cta: "Get in touch",
  copyLabel: "Copy",
  copiedLabel: "Copied!",
  footerTagline: "Designed with creativity & strategy.",
  footerName: "Abhilasha Malik",
  copyright: "© Abhilasha Malik 2026",
  backToTop: "Back to top",
};

export const contactDetails = {
  email: "abhilashamalik08@gmail.com",
  phone: "+91 8800432806",
  linkedin: "https://www.linkedin.com/in/abhilasha-malik-811b19250/",
  linkedinDisplay: "linkedin.com/in/abhilasha-malik-811b19250",
} as const;

export const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactDetails.email)}`;
