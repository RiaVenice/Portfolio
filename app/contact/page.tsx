import type { Metadata } from 'next';
import { ArrowUpRight, Facebook, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { ContactActions } from '@/components/contact-actions';
export const metadata: Metadata = { title: 'Contact', description: 'Get in touch with Ria Venice Cruz.' };
const socials = [{ label: 'Facebook', value: 'riavenice.cruz', href: 'https://www.facebook.com/riavenice.cruz', icon: Facebook }, { label: 'LinkedIn', value: 'ria-cruz-aa9492400', href: 'https://www.linkedin.com/in/ria-cruz-aa9492400', icon: Linkedin }, { label: 'GitHub', value: 'RiaVenice', href: 'https://github.com/RiaVenice', icon: Github }];
export default function ContactPage() {
  return <main className="page-shell light-page contact-page"><section className="page-heading"><p className="eyebrow">SAY HELLO</p><h1>Let’s get <em>in touch.</em></h1><p className="heading-copy">I’m open to new opportunities, collaborations, and creative projects. Feel free to reach out!</p><span className="heading-index">04—04</span></section>
    <div className="contact-layout"><div className="contact-primary"><div className="contact-symbol"><Mail size={26}/></div><span className="eyebrow">THE BEST WAY TO REACH ME</span><h2>Have a good one<br/>in mind?</h2><p>My inbox is always open. I’d love to hear what you’re working on.</p><ContactActions value="riatcruz.v1@gmail.com" type="email" href="mailto:riatcruz.v1@gmail.com" /></div><div className="contact-details"><a className="contact-row" href="tel:+639163172822"><span className="contact-icon"><Phone/></span><span><small>PHONE</small><strong>+63 916 317 2822</strong></span><ArrowUpRight className="contact-arrow"/></a><div className="social-card"><p className="eyebrow">FIND ME AROUND THE WEB</p>{socials.map(({ label, value, href, icon: Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer"><Icon size={19}/><span>{label}</span><small>{value}</small><ArrowUpRight size={15}/></a>)}</div></div></div>
  </main>;
}
