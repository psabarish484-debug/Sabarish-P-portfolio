import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const INITIAL_PROJECTS = [
  {
    title: 'CertiChain AI (ArmorIQ Edition)',
    category: 'AI Agent Security & Governance',
    description:
      'Tamper-proof credential verification and on-chain minting agent governed by the ArmorIQ Intent Firewall to block poisoned certificate injections and unauthorized key exploits.',
    techStack: ['Next.js', 'TypeScript', 'ArmorIQ SDK', 'Tailwind CSS'],
    repoUrl: 'https://github.com/psabarish484-debug/certichain-ai-armoriq',
    liveUrl: 'https://certichain-ai-1.vercel.app',
    order: 1,
  },
  {
    title: 'CertiChain AI (India Blockchain Edition)',
    category: 'Decentralized Identity & Credentials',
    description:
      'Decentralized credential issuance and verification platform built for India Blockchain, anchoring verifiable academic and institutional records on-chain.',
    techStack: ['TypeScript', 'React', 'Next.js', 'Smart Contracts'],
    repoUrl: 'https://github.com/psabarish484-debug/certichain-ai',
    liveUrl: null,
    order: 2,
  },
  {
    title: 'AlgoPulse',
    category: 'Algorand Smart Contracts',
    description:
      'Algorand smart contract and decentralized telemetry interface engineered with TealScript and AlgoKit, generating deterministic ARC-56 specifications.',
    techStack: ['TealScript', 'TypeScript', 'React', 'AlgoKit', 'ARC-56'],
    repoUrl: 'https://github.com/psabarish484-debug/algopulse',
    liveUrl: null,
    order: 3,
  },
  {
    title: 'Algorand TestNet Explorer',
    category: 'Web3 Developer Tooling',
    description:
      'Full-stack blockchain explorer for inspecting real-time transactions, account balances, and asset states across the Algorand TestNet.',
    techStack: ['TypeScript', 'React', 'Algorand SDK', 'REST API'],
    repoUrl: 'https://github.com/psabarish484-debug/Algorand-TestNet-Explorer',
    liveUrl: null,
    order: 4,
  },
];

export async function GET() {
  try {
    const count = await prisma.project.count();

    if (count === 0) {
      await prisma.project.createMany({
        data: INITIAL_PROJECTS,
      });
    }

    const projects = await prisma.project.findMany({
      orderBy: { order: 'asc' },
    });

    return NextResponse.json({ success: true, source: 'database', projects }, { status: 200 });
  } catch (error) {
    console.error('Database fetch error, serving fallback:', error);
    return NextResponse.json(
      {
        success: true,
        source: 'fallback',
        projects: INITIAL_PROJECTS.map((p, idx) => ({ id: `seed-${idx + 1}`, ...p })),
      },
      { status: 200 }
    );
  }
}
