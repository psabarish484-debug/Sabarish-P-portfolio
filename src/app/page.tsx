'use client';

import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Code2,
  Blocks,
  ExternalLink,
  Mail,
  Github,
  Linkedin,
  Twitter,
  Menu,
  X,
  CheckCircle2,
  Database,
  Terminal,
  ArrowUpRight,
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  repoUrl: string;
  liveUrl?: string | null;
}

type TabKey = 'skills' | 'experience' | 'education';

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('skills');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [dbSource, setDbSource] = useState<string>('loading');
  const [loadingProjects, setLoadingProjects] = useState(true);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    async function loadProjects() {
      try {
        const res = await fetch('/api/projects');
        const data = await res.json();
        if (data.success && Array.isArray(data.projects)) {
          setProjects(data.projects);
          setDbSource(data.source || 'database');
        }
      } catch (err) {
        console.error('Failed to fetch projects:', err);
      } finally {
        setLoadingProjects(false);
      }
    }
    loadProjects();
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setStatusMessage({ type: 'success', text: 'Message sent successfully!' });
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatusMessage(null), 5000);
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Failed to send message.' });
      }
    } catch {
      setStatusMessage({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const navItems = [
    { label: 'Home', href: '#header' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-white selection:bg-[#ff004f] selection:text-white">
      {/* ==================== HEADER / HERO ==================== */}
      <header
        id="header"
        className="relative min-h-screen w-full flex flex-col justify-between px-[8%] lg:px-[10%] py-6 bg-[radial-gradient(circle_at_top_right,rgba(255,0,79,0.14),transparent_45%)] border-b border-white/5"
      >
        <nav className="flex items-center justify-between py-2 z-30">
          <a href="#header" className="text-2xl sm:text-3xl font-bold tracking-tight">
            <span className="text-[#ff004f]">S</span>abarish<span className="text-[#ff004f]">.</span>
          </a>

          <ul className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-link text-[17px] font-normal text-white hover:text-gray-200 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            aria-label="Open Menu"
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-white p-2 focus:outline-none"
          >
            <Menu className="w-7 h-7" />
          </button>
        </nav>

        <div
          className={`fixed top-0 right-0 h-screen w-56 bg-[#ff004f] z-50 pt-16 px-7 transition-transform duration-300 ease-in-out md:hidden ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <button
            aria-label="Close Menu"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 left-6 text-white"
          >
            <X className="w-7 h-7" />
          </button>
          <ul className="flex flex-col space-y-6 mt-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-white block"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="my-auto py-16 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-gray-300 mb-6">
            <Terminal className="w-4 h-4 text-[#ff004f]" />
            <span>B.Tech. CSE with Specialization in Cyber Security</span>
          </div>

          <p className="text-lg sm:text-2xl text-gray-300 font-normal">
            Full Stack Developer &bull; AI Agent &amp; Web3 Builder
          </p>

          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold leading-[1.15] mt-4">
            Hi, I&apos;m <span className="text-[#ff004f]">Sabarish P</span>
            <br />
            Building Secure Systems.
          </h1>

          <p className="mt-6 text-gray-400 text-base sm:text-lg max-w-2xl leading-relaxed">
            Second-year Cyber Security undergraduate at SRMIST Ramapuram, ArmorIQ Campus Ambassador,
            and Events &amp; Operations Lead at Algorand Blockchain Club.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="px-7 py-3.5 rounded-md bg-[#ff004f] hover:bg-[#d90043] text-white font-medium transition-colors inline-flex items-center gap-2"
            >
              <span>View My Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-md border border-[#ff004f] hover:bg-[#ff004f]/10 text-white font-medium transition-colors"
            >
              Get In Touch
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-500 border-t border-white/5 pt-4">
          <span>Chennai, Tamil Nadu, India</span>
          <span className="inline-flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-[#ff004f]" />
            Full-Stack Architecture: Next.js + REST API + PostgreSQL
          </span>
        </div>
      </header>

      {/* ==================== ABOUT SECTION ==================== */}
      <section id="about" className="py-20 px-[8%] lg:px-[10%] text-[#ababab]">
        <div className="flex flex-col lg:flex-row justify-between gap-12 items-start">
          <div className="w-full lg:w-[35%]">
            <div className="relative rounded-2xl overflow-hidden bg-[#1a1a1a] border border-white/10 shadow-2xl">
              <img
                src="/images/profile.jpeg"
                alt="Sabarish P"
                className="w-full h-[440px] sm:h-[500px] object-cover object-top rounded-2xl"
              />
            </div>
          </div>

          <div className="w-full lg:w-[60%]">
            <h2 className="text-4xl sm:text-5xl font-semibold text-white mb-5">About Me</h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-gray-300">
              I am a second-year undergraduate pursuing{' '}
              <span className="text-white font-medium">
                B.Tech. CSE with Specialization in Cyber Security
              </span>{' '}
              at SRM Institute of Science and Technology, Ramapuram. My engineering focus lies at
              the intersection of full-stack web development, intent-governed AI agents, and
              decentralized smart contract architectures.
            </p>

            <div className="flex space-x-8 sm:space-x-12 mt-7 mb-8">
              {(['skills', 'experience', 'education'] as TabKey[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`tab-link text-base sm:text-lg font-medium capitalize transition-colors cursor-pointer ${
                    activeTab === tab ? 'active-tab text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'skills' && (
              <ul className="space-y-4 text-sm sm:text-[15px]">
                <li>
                  <span className="text-[#ff004f] font-medium block text-sm mb-0.5">
                    Full-Stack Web Development
                  </span>
                  Next.js (App Router), React.js, TypeScript, JavaScript, Node.js, Express, Python,
                  Tailwind CSS
                </li>
                <li>
                  <span className="text-[#ff004f] font-medium block text-sm mb-0.5">
                    AI Agent Governance &amp; Cyber Security
                  </span>
                  ArmorIQ Intent Firewall, Runtime Monitoring &amp; Auditing, Prompt/Certificate
                  Injection Defense
                </li>
                <li>
                  <span className="text-[#ff004f] font-medium block text-sm mb-0.5">
                    Blockchain &amp; Smart Contracts
                  </span>
                  Algorand, TealScript, AlgoKit, ARC-56 Specifications, Decentralized Identity
                </li>
                <li>
                  <span className="text-[#ff004f] font-medium block text-sm mb-0.5">
                    Databases &amp; DevOps
                  </span>
                  PostgreSQL, Prisma ORM, MongoDB, MySQL, Docker, Git/GitHub, Linux (WSL)
                </li>
              </ul>
            )}

            {activeTab === 'experience' && (
              <ul className="space-y-5 text-sm sm:text-[15px]">
                <li>
                  <span className="text-[#ff004f] font-medium block text-sm mb-0.5">
                    Nov 2026 &ndash; Present
                  </span>
                  <strong className="text-white font-medium">Campus Ambassador</strong> &mdash;
                  ArmorIQ (Tamil Nadu, India)
                  <p className="text-gray-400 text-xs sm:text-sm mt-1">
                    Building security-governed AI agent applications and driving developer adoption
                    around AI Agent Governance and Runtime Monitoring.
                  </p>
                </li>
                <li>
                  <span className="text-[#ff004f] font-medium block text-sm mb-0.5">
                    Aug 2026 &ndash; Present
                  </span>
                  <strong className="text-white font-medium">Events and Operations Lead</strong>{' '}
                  &mdash; Algorand Blockchain Club SRM RMP (Chennai)
                  <p className="text-gray-400 text-xs sm:text-sm mt-1">
                    Leading technical workshops, smart contract build challenges, and Web3 community
                    operations on campus.
                  </p>
                </li>
              </ul>
            )}

            {activeTab === 'education' && (
              <ul className="space-y-5 text-sm sm:text-[15px]">
                <li>
                  <span className="text-[#ff004f] font-medium block text-sm mb-0.5">
                    2025 &ndash; 2029 (2nd Year)
                  </span>
                  <strong className="text-white font-medium">
                    B.Tech. CSE with Specialization in Cyber Security
                  </strong>
                  <p className="text-gray-400 text-xs sm:text-sm mt-1">
                    SRM Institute of Science and Technology (SRMIST), Ramapuram Campus, Chennai
                  </p>
                </li>
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* ==================== SERVICES SECTION ==================== */}
      <section id="services" className="py-16 px-[8%] lg:px-[10%]">
        <h2 className="text-4xl sm:text-5xl font-semibold text-white">My Services</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="bg-[#262626] p-9 rounded-xl transition-all duration-300 hover:bg-[#ff004f] hover:-translate-y-2.5 group">
            <Code2 className="w-12 h-12 text-[#ff004f] group-hover:text-white mb-6 transition-colors" />
            <h3 className="text-2xl font-medium mb-3">Full-Stack Web Engineering</h3>
            <p className="text-sm text-gray-300 group-hover:text-white/95 leading-relaxed">
              Designing and deploying responsive web applications with React, Next.js, TypeScript,
              RESTful APIs, and relational/NoSQL databases.
            </p>
            <a
              href="#portfolio"
              className="inline-block mt-5 text-xs font-medium uppercase tracking-wider text-white underline underline-offset-4"
            >
              Explore Builds
            </a>
          </div>

          <div className="bg-[#262626] p-9 rounded-xl transition-all duration-300 hover:bg-[#ff004f] hover:-translate-y-2.5 group">
            <ShieldCheck className="w-12 h-12 text-[#ff004f] group-hover:text-white mb-6 transition-colors" />
            <h3 className="text-2xl font-medium mb-3">AI Agent Security &amp; Governance</h3>
            <p className="text-sm text-gray-300 group-hover:text-white/95 leading-relaxed">
              Implementing intent-verification firewalls, policy enforcement, and runtime auditing
              to safeguard autonomous AI workflows against injection attacks.
            </p>
            <a
              href="#portfolio"
              className="inline-block mt-5 text-xs font-medium uppercase tracking-wider text-white underline underline-offset-4"
            >
              Explore Builds
            </a>
          </div>

          <div className="bg-[#262626] p-9 rounded-xl transition-all duration-300 hover:bg-[#ff004f] hover:-translate-y-2.5 group">
            <Blocks className="w-12 h-12 text-[#ff004f] group-hover:text-white mb-6 transition-colors" />
            <h3 className="text-2xl font-medium mb-3">Web3 &amp; Smart Contracts</h3>
            <p className="text-sm text-gray-300 group-hover:text-white/95 leading-relaxed">
              Developing verifiable on-chain credential protocols, TealScript smart contracts, and
              developer explorers on the Algorand ecosystem.
            </p>
            <a
              href="#portfolio"
              className="inline-block mt-5 text-xs font-medium uppercase tracking-wider text-white underline underline-offset-4"
            >
              Explore Builds
            </a>
          </div>
        </div>
      </section>

      {/* ==================== PORTFOLIO / MY WORK SECTION ==================== */}
      <section id="portfolio" className="py-16 px-[8%] lg:px-[10%]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl sm:text-5xl font-semibold text-white">My Work</h2>
            <p className="text-gray-400 text-sm mt-2">
              Dynamically loaded via <code className="text-[#ff004f]">GET /api/projects</code> (
              {dbSource === 'database' ? 'Live PostgreSQL Database' : 'Seeded Store'})
            </p>
          </div>
          <a
            href="https://github.com/psabarish484-debug"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-300 hover:text-[#ff004f] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>github.com/psabarish484-debug</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {loadingProjects ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {[1, 2, 3, 4].map((skeleton) => (
              <div
                key={skeleton}
                className="h-72 rounded-xl bg-[#181818] animate-pulse border border-white/5"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group relative rounded-xl overflow-hidden bg-[#161616] border border-white/10 min-h-[300px] flex flex-col justify-between p-7 transition-transform duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#222222] via-[#121212] to-[#080808] transition-transform duration-500 group-hover:scale-105" />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-medium uppercase tracking-wider text-[#ff004f]">
                        0{index + 1} &bull; {project.category}
                      </span>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} GitHub repository`}
                        className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#ff004f] flex items-center justify-center text-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>

                    <h3 className="text-2xl font-semibold text-white mb-3">{project.title}</h3>
                    <p className="text-sm text-gray-300 leading-relaxed">{project.description}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2.5 py-1 rounded bg-white/5 text-gray-300 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 text-xs font-medium">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-[#ff004f] inline-flex items-center gap-1 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#ff004f] hover:underline inline-flex items-center gap-1"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <a
            href="https://github.com/psabarish484-debug?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-9 py-3 rounded-md border border-[#ff004f] text-white font-medium hover:bg-[#ff004f] transition-colors duration-300"
          >
            See More on GitHub
          </a>
        </div>
      </section>

      {/* ==================== CONTACT SECTION ==================== */}
      <section id="contact" className="pt-16 pb-10 px-[8%] lg:px-[10%]">
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          <div className="w-full lg:w-[38%]">
            <h2 className="text-4xl sm:text-5xl font-semibold text-white">Contact Me</h2>

            <p className="mt-7 flex items-center gap-3 text-gray-300 text-base">
              <Mail className="w-5 h-5 text-[#ff004f] shrink-0" />
              <a href="mailto:psabarish484@gmail.com" className="hover:text-white transition-colors">
                psabarish484@gmail.com
              </a>
            </p>

            <div className="flex items-center space-x-5 mt-7">
              <a
                href="https://github.com/psabarish484-debug"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[#ababab] hover:text-[#ff004f] hover:-translate-y-1 transition-all duration-300"
              >
                <Github className="w-7 h-7" />
              </a>
              <a
                href="https://www.linkedin.com/in/sabarish-p-4b51433a8/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[#ababab] hover:text-[#ff004f] hover:-translate-y-1 transition-all duration-300"
              >
                <Linkedin className="w-7 h-7" />
              </a>
              <a
                href="https://x.com/SabarishP551989"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="text-[#ababab] hover:text-[#ff004f] hover:-translate-y-1 transition-all duration-300"
              >
                <Twitter className="w-7 h-7" />
              </a>
            </div>

            <div className="mt-9">
              <a
                href="https://www.linkedin.com/in/sabarish-p-4b51433a8/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#ff004f] hover:bg-[#d90043] text-white font-medium transition-colors"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="w-full lg:w-[58%]">
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#262626] text-white placeholder-gray-400 px-4 py-3.5 rounded-md border border-transparent focus:border-[#ff004f] focus:outline-none text-base"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#262626] text-white placeholder-gray-400 px-4 py-3.5 rounded-md border border-transparent focus:border-[#ff004f] focus:outline-none text-base"
              />
              <textarea
                name="message"
                rows={6}
                required
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-[#262626] text-white placeholder-gray-400 px-4 py-3.5 rounded-md border border-transparent focus:border-[#ff004f] focus:outline-none text-base"
              />

              <button
                type="submit"
                disabled={submitting}
                className="px-12 py-3.5 rounded-md bg-[#ff004f] hover:bg-[#d90043] disabled:opacity-60 text-white font-medium text-base cursor-pointer transition-colors"
              >
                {submitting ? 'Sending...' : 'Submit'}
              </button>

              {statusMessage && (
                <p
                  className={`mt-3 flex items-center gap-2 text-sm font-medium ${
                    statusMessage.type === 'success' ? 'text-[#61b752]' : 'text-[#ff004f]'
                  }`}
                >
                  {statusMessage.type === 'success' && <CheckCircle2 className="w-4 h-4" />}
                  <span>{statusMessage.text}</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* ==================== COPYRIGHT FOOTER ==================== */}
      <footer className="w-full text-center py-6 bg-[#181818] mt-12 text-sm text-gray-400 font-light">
        <p>
          Copyright &copy; 2026 <span className="text-white font-normal">Sabarish P</span>. Built with
          Next.js, TypeScript &amp; PostgreSQL.
        </p>
      </footer>
    </div>
  );
}
