/**
 * nVisionX '27 — website copy.
 * Taken from the approved "nVisionX '27 Website Content — Final Tone" document.
 * Edit wording here; components only handle presentation.
 */

export const hero = {
  summitLine: "Annual Tech Summit on",
  theme: "Sustainability and Impacts of AI",
  valueProposition:
    "Where ideas meet innovation to explore how artificial intelligence can shape a more sustainable future.",
  supporting:
    "Bringing together students, researchers, industry professionals and innovators, nVisionX ’27 creates a platform to discover emerging technologies, exchange perspectives and explore solutions at the intersection of AI and sustainable development.",
};

export const delegate = {
  title: "Register as a Summit Delegate",
  body: "Be part of nVisionX ’27 and experience a summit bringing together technology, research and ideas for a sustainable future. Register as a Summit Delegate to participate in the summit, explore innovations, interact with fellow attendees and make the most of the event.",
  benefitsTitle: "Delegate Registration Benefits",
  benefits: [
    "Summit Delegate ID Card",
    "Participation Certificate",
    "Entry Kit",
  ],
  ctaEyebrow: "Register as Summit Delegate",
  ctaText:
    "Secure your place at nVisionX ’27 and be part of the conversations, discoveries and experiences shaping tomorrow.",
};

export const about = {
  summitTitle: "About the Summit",
  summit:
    "nVisionX ’27 marks the second edition of the Annual Tech Summit organised by Elan & nVision at the Indian Institute of Technology Hyderabad. Building on the inaugural edition, the summit brings together ideas, perspectives and innovations around technologies shaping the future.",
  theme:
    "This year, the summit explores the theme “Sustainability and Impacts of AI”, examining how artificial intelligence can contribute to sustainable progress while considering its wider environmental, social and economic implications. Through discussions, competitions and exhibitions, nVisionX aims to encourage informed dialogue and meaningful exchange between academia, industry and emerging innovators.",
  elanTitle: "About Elan & nVision",
  elan: "Elan & nVision is one of South India’s major college festivals, bringing technology, innovation, culture and creativity together on a common platform. Now in its 18th edition, the three-day festival attracts over 50,000 students, creators and innovators from across the country.",
  elanStats: [
    { value: 18, suffix: "th", label: "Edition" },
    { value: 3, suffix: "", label: "Day festival" },
    { value: 50000, suffix: "+", label: "Students, creators and innovators" },
  ],
  iithTitle: "About IIT Hyderabad",
  iith: "Established in 2008, the Indian Institute of Technology Hyderabad is one of India’s leading institutions for technology, research and innovation. With an interdisciplinary ecosystem spanning engineering, science, design and emerging technologies, IITH provides a dynamic setting for conversations and collaborations around ideas shaping the future.",
  iithStat: { value: 2008, label: "Established" },
};

export type Competition = {
  id: string;
  /** Which FormatGlyph illustration the card uses. */
  glyph: string;
  title: string;
  body: string;
  /** Registration page (Unstop). */
  href: string;
  /** Poster image shown on the competition card. */
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

/** Competitions as listed in the nVisionX’27 Competitions document. */
export const competitions = {
  title: "Turn ideas into impact.",
  intro:
    "nVisionX ’27 invites participants to think critically, communicate original ideas and approach real-world challenges from fresh perspectives. Explore the competition formats and find the platform that best brings your creativity, research and problem-solving skills to the forefront.",
  items: [
    {
      id: "greenko-sustainability-challenge",
      glyph: "design-challenge",
      title: "Greenko Sustainability Challenge",
      body: "A hackathon-style competition where teams develop and submit an initial solution, then participate in an on-campus challenge round. During this round, teams work on additional changes within a given timeframe. Teams are evaluated and shortlisted for the final presentation during nVisionX’27.",
      href: "https://unstop.com/p/nvisionx27-greenko-sustainability-challenge-elan-nvision-2027-iit-hyderabad-1870228",
      image: {
        src: "/competitions/sustainability-challenge.jpg",
        alt: "Clean energy microgrid with solar panels, wind turbines, battery storage, and EV charging for the Greenko Sustainability Challenge",
        width: 661,
        height: 360,
      },
    },
    {
      id: "case-study",
      glyph: "case-study",
      title: "Case Study Competition",
      body: "A research-driven competition that challenges participants to analyse a case, identify key issues, and develop practical, well-reasoned solutions. Shortlisted teams get the opportunity to present their recommendations during nVisionX’27 at IIT Hyderabad.",
      href: "https://unstop.com/p/nvisionx27-case-study-elan-nvision-2027-elan-nvision-1870224",
      image: {
        src: "/competitions/case-study.jpg",
        alt: "High-performance AI data center topology diagram for the Case Study Competition",
        width: 645,
        height: 360,
      },
    },
    {
      id: "poster-presentation",
      glyph: "poster-presentations",
      title: "Poster Presentation",
      body: "A platform for students, researchers, and professionals to present their research, ideas, and innovative work through poster presentations. Participants get an opportunity to showcase their work and engage with academicians, researchers, and industry experts during nVisionX’27.",
      href: "https://unstop.com/p/nvisionx27-poster-presentation-elan-nvision-2027-elan-nvision-1870230",
      image: {
        src: "/competitions/poster-presentation.jpg",
        alt: "Research poster presentation hall featuring AI for sustainability posters",
        width: 1344,
        height: 756,
      },
    },
  ] satisfies Competition[],
};

export const whyAttend = {
  title: "Why Attend?",
  items: [
    {
      title: "Industry and Research Insights",
      body: "Explore perspectives from academia and industry on the evolving role of artificial intelligence, sustainable development and responsible innovation.",
    },
    {
      title: "Discover Emerging Technologies",
      body: "Get closer to new ideas, applications and technological developments through the summit’s Tech Expo, research showcases and interactive exhibits.",
    },
    {
      title: "Connect and Collaborate",
      body: "Meet students, researchers, professionals and innovators who share an interest in AI, sustainability and emerging technologies. Exchange ideas and build connections that can continue beyond the summit.",
    },
    {
      title: "Be Part of the Conversation",
      body: "Engage with discussions and solutions addressing the opportunities, challenges and responsibilities that come with the growing influence of AI.",
    },
  ],
};

export const techExpo = {
  title: "Tech Expo",
  body: [
    "The nVisionX Tech Expo will provide a platform for organisations, startups, research groups and innovators to present their technologies, products, research and solutions.",
    "Bringing exhibitors and visitors together, the expo aims to encourage interaction between industry and academia, introduce emerging technologies to a curious audience and create opportunities for knowledge exchange and future collaboration.",
  ],
  zones: ["Organisations", "Startups", "Research groups", "Innovators"],
};

export const whyExhibit = {
  title: "Why Exhibit at nVisionX ’27?",
  intro:
    "Put your innovations in the spotlight at nVisionX ’27. The Tech Expo offers organisations an opportunity to showcase their work to a technology-focused audience, engage with emerging talent and build meaningful connections across the academic and innovation ecosystem.",
  items: [
    {
      title: "Connect with Emerging Talent",
      body: "Interact with students and young innovators from IIT Hyderabad and visiting institutions. Introduce them to your organisation, share your work and engage with individuals interested in emerging technologies and research.",
    },
    {
      title: "Network with Industry and Academia",
      body: "Build connections with fellow exhibitors, researchers, faculty members, professionals and speakers. Use the expo as a space to exchange perspectives and explore shared areas of interest.",
    },
    {
      title: "Amplify Your Brand Visibility",
      body: "Showcase your organisation, products and innovations to summit attendees. Create awareness of your work among students, researchers and visitors who are actively exploring technology and innovation.",
    },
    {
      title: "Explore Talent and Recruitment Opportunities",
      body: "Engage with promising student talent, introduce your organisation and its work, and initiate conversations around internships, projects and potential career opportunities.",
    },
    {
      title: "Build Partnerships and Collaborations",
      body: "Open doors to conversations with academic groups, research teams, startups and industry professionals. Explore possibilities for joint projects, knowledge exchange and future collaboration.",
    },
    {
      title: "Understand the Innovation Landscape",
      body: "Interact directly with a community of technology enthusiasts and emerging innovators. Gather perspectives, understand areas of interest and gain insights that may inform your future initiatives.",
    },
  ],
  note: "Specific promotional deliverables, recruitment access, stall facilities and other exhibitor benefits will depend on the arrangements confirmed by the nVisionX organising team.",
};

export const exhibitorRegistration = {
  title: "Exhibitor Registration",
  lead: "Bring your ideas, technologies and innovations to nVisionX ’27.",
  body: "Organisations interested in exhibiting at the summit are invited to submit an expression of interest through the exhibitor registration form. Register your organisation’s interest in participating in the nVisionX ’27 Tech Expo.",
  steps: [
    "Submit the exhibitor registration form on the website.",
    "The organising team will contact applicants with the next steps.",
  ],
  success:
    "Thank you for registering your organisation’s interest in the nVisionX ’27 Tech Expo. The organising team will contact applicants with the next steps.",
};

export const exhibitorFaqs = {
  title: "Exhibitor FAQs",
  items: [
    {
      q: "Who can apply to exhibit?",
      a: "Companies, startups, research organisations and other relevant organisations interested in showcasing their work may submit an expression of interest. Organisations working across technology, research and innovation are welcome to apply.",
    },
    {
      q: "How can we register?",
      a: "Submit the exhibitor registration form on the website. The organising team will contact applicants with the next steps.",
    },
    {
      q: "Is there an exhibitor fee?",
      a: "For information about exhibitor fees, please contact the nVisionX organising team.",
    },
    {
      q: "What facilities will be available?",
      a: "For information about exhibition space and available facilities, please contact the nVisionX organising team.",
    },
    {
      q: "Can we demonstrate our products or technology?",
      a: "Please describe your demonstration requirements in the registration form. The organising team will coordinate demonstration requirements with exhibitors.",
    },
    {
      q: "When will registration close?",
      a: "Please complete the exhibitor registration form to register your interest.",
    },
    {
      q: "Who can we contact for more information?",
      a: "Please use the contact details listed on the Contact page to reach the nVisionX organising team.",
    },
  ],
};

export const previousSponsors = {
  title: "Previous Sponsors & Collaborators",
  body: "We gratefully acknowledge the organisations that supported and collaborated with the inaugural edition of nVisionX. Their participation helped create a platform for dialogue, research and innovation.",
};

export const highlights = {
  title: "Previous Edition Highlights",
  body: "Revisit moments from the inaugural edition through photographs, session highlights and exhibition snapshots.",
};

export const schedule = {
  title: "Flow of the Day",
  intro: "Timings will be added once the schedule is approved.",
  items: [
    "Inauguration and opening remarks",
    "Keynote sessions",
    "Panel discussions",
    "Competition presentations",
    "Tech Expo and exhibition visits",
    "Networking sessions",
    "Closing and valedictory session",
  ],
};

export const contactCopy = {
  title: "Contact",
  body: "For queries regarding participation, competitions, exhibition opportunities or partnerships, get in touch with the nVisionX organising team.",
};
