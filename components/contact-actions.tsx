'use client';
import { useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail } from 'lucide-react';
export function ContactActions({ value, href, type, compact = false }: { value: string; href: string; type: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  async function copy() { try { await navigator.clipboard.writeText(value); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); } }
  return <div className={compact ? 'contact-actions compact' : 'contact-actions'}><a href={href} className="contact-action-link">{compact ? <Mail size={20}/> : <span><small>{type.toUpperCase()}</small><strong>{value}</strong></span>}{compact && <span><small>{type.toUpperCase()}</small><strong>{value}</strong></span>}<ArrowUpRight size={17}/></a><button onClick={copy} aria-label={`Copy ${type}`} className="copy-button">{copied ? <Check size={16}/> : <Copy size={16}/>}<span>{copied ? 'Copied' : 'Copy'}</span></button></div>;
}
