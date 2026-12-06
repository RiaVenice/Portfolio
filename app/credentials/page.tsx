import type { Metadata } from 'next';
import Script from 'next/script';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { credentials } from '@/data/portfolio';
export const metadata: Metadata = { title: 'Credentials', description: 'Professional certifications and learning milestones.' };
export default function CredentialsPage() {
  return <main className="page-shell light-page"><section className="page-heading"><p className="eyebrow">LEARNING, ALWAYS</p><h1>My <em>credentials.</em></h1><p className="heading-copy">A few milestones from a journey that’s still in progress.</p><span className="heading-index">02—04</span></section>
    <section className="credentials-grid">{credentials.map((credential, i) => <Reveal className="credential-card" key={credential.id} delay={(i % 3) * 0.08}><div className="credential-badge"><div data-iframe-width="150" data-iframe-height="180" data-share-badge-id={credential.id} data-share-badge-host="https://www.credly.com" /><BadgeCheck className="badge-fallback" size={44} /></div><div className="credential-info"><span className="eyebrow">CREDENTIAL {String(i + 1).padStart(2, '0')}</span><h2>{credential.name}</h2><a href={`https://www.credly.com/badges/${credential.id}/public_url`} target="_blank" rel="noreferrer">Verify on Credly <ArrowUpRight size={15} /></a></div></Reveal>)}</section>
    <p className="asset-note">Credential badges load from Credly. If an embed is unavailable, use the verification links above.</p><Script src="https://cdn.credly.com/assets/utilities/embed.js" strategy="afterInteractive" />
  </main>;
}
