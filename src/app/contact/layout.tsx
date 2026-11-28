import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

// The contact page is a client component and cannot export metadata, so its
// title and canonical live here. Without this it inherited the homepage's
// canonical and told Google it was a copy of the homepage.
export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: 'Book a Dispenso demo or ask for a quote for your pharmacy or hospital cash office.',
  path: '/contact',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
