import type { Metadata } from 'next';
import ReferInternView from './ReferInternView';

export const metadata: Metadata = {
  title: 'Deloxe HR Referral Program | Turn Your Network into Steady Income',
  description: 'Earn up to $4.00 for every intern who registers through your unique referral link. Join as an Individual or Agency Partner today.',
  alternates: {
    canonical: 'https://deloxehr.com/resources/refer-intern',
  },
};

export default function ReferInternPage() {
  return <ReferInternView />;
}
