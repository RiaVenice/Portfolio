import type { Metadata } from 'next';
import { ArrowUpRight, Facebook, Github, Linkedin, Mail } from 'lucide-react';
import { ContactActions } from '@/components/contact-actions';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Ria Venice Cruz.',
};

const socials = [
  { label: 'Facebook', value: 'riavenice.cruz', href: 'https://www.facebook.com/riavenice.cruz', icon: Facebook },
  { label: 'LinkedIn', value: 'ria-cruz-aa9492400', href: 'https://www.linkedin.com/in/ria-cruz-aa9492400', icon: Linkedin },
  { label: 'GitHub', value: 'RiaVenice', href: 'https://github.com/RiaVenice', icon: Github },
];

export default function ContactPage() {
  return (
    <main className="page-shell light-page contact-page">
      <section className="page-heading">
        <p className="eyebrow"></p>
        <h1>Let&apos;s get <em>in touch.</em></h1>
        <p className="heading-copy">I&apos;m open to new opportunities, collaborations, and creative projects. Feel free to reach out!</p>
      </section>
      <div className="contact-layout">
        <div className="contact-primary">
          <div className="contact-symbol"><Mail size={26} /></div>
          <span className="eyebrow">THE BEST WAY TO REACH ME</span>
          <h2>Eager to learn,<br />and open to opportunities</h2>
          <p>My inbox is always open. I&apos;d love to hear what you&apos;re working on.</p>
          <ContactActions value="riatcruz.v1@gmail.com" type="email" href="mailto:riatcruz.v1@gmail.com" />
        </div>
        <div className="contact-details">
          <div className="social-card">
            <p className="eyebrow">FIND ME AROUND THE WEB</p>
            {socials.map(({ label, value, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                <Icon size={19} />
                <span>{label}</span>
                <small>{value}</small>
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
