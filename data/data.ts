import DevFlow from '@/public/devflow.png';
import PulseDashboard from '@/public/pulse-dashboard.jpg';
import PrepWise from "@/public/PrepWise.png";
import FitScore from "@/public/fitscore.jpg";
import ApplyPilot from "@/public/applypilot.jpg";
import FasanaCafe from "@/public/fasana-cafe.jpg";
import PostPilot from "@/public/postpilot.jpg";
import DocChat from "@/public/docchat.jpg";
import HotelBooking from "@/public/hotel-booking.jpg";

export const links = [
  { name: 'Home', hash: '#home' },
  { name: 'About', hash: '#about' },
  { name: 'Projects', hash: '#projects' },
  { name: 'Skills', hash: '#skills' },
  { name: 'Services', hash: '#services' },
  { name: 'Experience', hash: '#experience' },
  { name: 'Contact', hash: '#contact' },
] as const;

/**
 * Titles hidden from the site even if they are still stored in MongoDB.
 * EquiJudge (Equigenix) and the lead management system were SensViz company work:
 * they are described under the SensViz role instead of as personal projects.
 */
export const retiredProjectTitles = ['EQUIGENIX', 'Hair Transplant Management System', 'Portfolio'];

export const pinnedProjects = [
  {
    title: 'ApplyPilot: AI Job Application Agent',
    description: 'An AI agent that runs my job search every day. It pulls about 1,000 jobs a day from remote job boards and company career pages, scores each one against my resume with an LLM, writes a cover letter and a tailored resume that are checked against my real experience, finds the hiring email on the employer\'s own site, and can send applications by email within a daily cap. FastAPI backend in clean layers, Next.js frontend, PostgreSQL on Neon, scheduled runs with Vercel Cron, owner-only sign-in with scrypt password hashes and hashed session tokens.',
    tags: ['FastAPI', 'LangChain', 'Groq', 'PostgreSQL', 'Next.js', 'TypeScript', 'Vercel Cron'],
    imageUrl: ApplyPilot,
    url: 'https://applypilot-osamaayub.vercel.app',
    github: 'https://github.com/osamaayub/applypilot',
    category: 'fullstack-ai',
  },
  {
    title: 'FitScore: AI Resume Matcher',
    description: 'Scores a resume against a job post out of 100, and every point is backed by an exact quote from the resume. LangChain extracts the requirements, hybrid RAG (pgvector plus keyword ranking) finds the evidence, invented quotes are rejected, and the score is computed in code. Secured with Vercel OIDC tokens and atomic daily limits.',
    tags: ['FastAPI', 'LangChain', 'RAG', 'pgvector', 'PostgreSQL', 'Next.js', 'Groq'],
    imageUrl: FitScore,
    url: 'https://fitscore-navy.vercel.app',
    github: 'https://github.com/osamaayub/fitscore',
    category: 'fullstack-ai',
  },
  {
    title: 'PostPilot: AI LinkedIn Post Writer',
    description: 'Type an idea and get a LinkedIn post with a strong hook, short paragraphs and a closing question, streamed word by word into a feed-style preview. Every post is saved to a searchable history with a live 0 to 100 score and checklist. Email and password auth with bcrypt and a signed JWT in an httpOnly cookie, a daily limit enforced by one atomic PostgreSQL upsert, and a free demo mode that needs no database or API key.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'OpenAI', 'Zod'],
    imageUrl: PostPilot,
    url: 'https://postpilot-osamaayub.vercel.app',
    github: 'https://github.com/osamaayub/postpilot',
    category: 'fullstack-ai',
  },
  {
    title: 'DocChat: Chat With Your PDF',
    description: 'Upload a PDF, ask a question, and get a short answer with the page it came from. A RAG pipeline splits each page into overlapping chunks, finds the best matches and answers only from them, so it says "I don\'t know" when the PDF has no answer. Works with OpenAI or Claude and falls back to keyword search if the AI provider fails. Rate limits, cost caps, PDF signature checks and a strict Content Security Policy keep the public demo safe.',
    tags: ['Next.js', 'TypeScript', 'RAG', 'OpenAI', 'Claude', 'Zod'],
    imageUrl: DocChat,
    url: 'https://pdf-chat-ai-neon.vercel.app',
    github: 'https://github.com/osamaayub/pdf-chat-ai',
    category: 'ai',
  },
  {
    title: 'Pulse Dashboard',
    description: 'A full-stack commerce dashboard for tracking revenue, orders, customers, products, and inventory. Includes interactive reports, searchable order management, CSV exports, and an audit log.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Recharts'],
    imageUrl: PulseDashboard,
    url: 'https://pulse-dashboard-ecru-rho.vercel.app',
    github: 'https://github.com/osamaayub/pulse-dashboard',
  },
  {
    title: 'Fasana Café: Website and Table Booking',
    description: 'A demo website, table booking system and admin panel built for Fasana Café, a book-themed café in Bahria Town, Lahore. Guests browse the menu, book a table, get email confirmations and manage their bookings from an account. Staff edit every page and handle bookings and messages in the admin panel, so nothing needs a developer to change. Built with Next.js 16 Server Actions, PostgreSQL with Prisma 7, in-house auth with hashed sessions and Google or GitHub sign-in, and zod validation with rate limits on every form.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Server Actions'],
    imageUrl: FasanaCafe,
    url: 'https://fasana-cafe-ten.vercel.app',
    github: 'https://github.com/osamaayub/fasana-cafe',
    category: 'fullstack',
  },
  {
    title: 'Hotel Booking: Find a Room, Pick Your Key',
    description: 'A hotel booking app where guests search by city and dates, pick the exact rooms they want from a rack of room keys, and pay by card or later. Hotel managers get a dashboard with today\'s keys, earnings, rooms and bookings. React and TypeScript frontend on a GraphQL API with Express and MongoDB, server-side checks that stop two guests from booking the same room, JWT sessions, password reset by email, Stripe Checkout, and separate CI/CD pipelines for the client and server. Create a free account to look around.',
    tags: ['React', 'TypeScript', 'GraphQL', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Stripe'],
    imageUrl: HotelBooking,
    url: 'https://booking-application-ochre.vercel.app',
    github: 'https://github.com/osamaayub/BookingApplication',
    category: 'fullstack',
  },
] as const;

export const projectsData = [
  ...pinnedProjects,
  {
    title: 'DevFlow',
    description: 'A community-driven platform for developers to ask questions, share answers, and explore topics. Discover discussions through tags, save useful knowledge in collections, and connect with the developer community.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'NextAuth', 'Tailwind CSS', 'OpenAI'],
    imageUrl: DevFlow,
    url: 'https://dev-flow-kappa-seven.vercel.app/',
    github: 'https://github.com/osamaayub/DevFlow',
  },
  {
    title: 'AI Powered Interviewer',
    description: 'AI-powered interview preparation platform that simulates real-world interview scenarios with voice interaction and provides automated feedback using Google Gemini and Vapi.',
    tags: ['Next.js', 'Vapi', 'Google Gemini', 'Tailwind CSS', 'Firebase'],
    imageUrl: PrepWise,
    url: 'https://interview-preparation-psi-rosy.vercel.app/sign-in',
    github: 'https://github.com/osamaayub/Interview-Preparation',
  },
] as const;
