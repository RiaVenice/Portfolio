import type { Metadata } from 'next';
import './globals.css';
import { Navbar, Footer } from '@/components/site';

export const metadata: Metadata = {
  title: { default: 'Ria Venice Cruz | Portfolio', template: '%s — Ria Venice Cruz' },
  description: 'The portfolio of Ria Venice Cruz — frontend developer, QA, and creative designer.',
  openGraph: { title: 'Ria Venice Cruz | Portfolio', description: 'Frontend development, quality assurance, and creative work.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar />{children}<Footer /></body></html>;
}
