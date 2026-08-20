'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, DollarSign, CheckCircle2, ArrowRight, ShieldCheck, Zap, HelpCircle, Gift, Sparkles, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import { Badge, Card, CardContent, TopBar } from '@/components/UI-Components';

export default function ReferInternView() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: 'When do I get paid?',
      a: 'Rewards are credited to your account balance immediately after your referred intern completes their registration process.'
    },
    {
      q: 'Can I switch from an Individual to an Agency tier later?',
      a: 'Yes. If your volume grows, you can request an upgrade to the Agency tier directly through your dashboard to unlock higher rates per intern.'
    },
    {
      q: 'Are there any signup fees?',
      a: 'No, joining the Deloxe HR Referral Program is 100% free for both individuals and agencies.'
    }
  ];

  return (
    <SmoothScroll>
      <main className="min-h-screen bg-soft-grey">
        <TopBar />
        <Navbar isDark={false} />

        {/* Hero Section */}
        <section className="pt-40 pb-24 px-6 bg-white border-b border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-caribbean/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-lemon/20 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <Badge className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 bg-[#1B4332]/10 text-[#1B4332] font-extrabold text-xs tracking-wider uppercase rounded-full">
              <Gift size={14} className="text-caribbean" /> Deloxe HR Referral Program
            </Badge>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold text-charleston mb-8 leading-tight">
              Turn Your Network into <br />
              <span className="text-[#1B4332]">Steady Income.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-10">
              Earn up to <strong className="text-charleston">$4.00 for every intern</strong> who registers through your unique referral link. Whether you’re an individual sharing with friends or an agency managing bulk applications, start monetizing your reach today.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/talent/apply"
                className="px-8 py-4 bg-[#1B4332] text-white rounded-2xl font-bold shadow-lg hover:bg-caribbean hover:text-charleston transition-all flex items-center gap-2 group"
              >
                Sign Up as Individual <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white border border-gray-200 text-charleston rounded-2xl font-bold shadow-sm hover:border-[#1B4332] transition-all flex items-center gap-2"
              >
                Apply as Agency Partner
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-charleston mb-4">How It Works</h2>
              <p className="text-gray-600 text-sm md:text-base">Get started in under 2 minutes and start earning rewards on autopilot.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: '01',
                  title: 'Choose Your Tier',
                  desc: 'Register as an Individual or an Agency Partner based on your network size and referral volume.'
                },
                {
                  step: '02',
                  title: 'Get Your Link',
                  desc: 'Instantly generate your unique tracking link and custom referral QR codes inside your partner dashboard.'
                },
                {
                  step: '03',
                  title: 'Share & Refer',
                  desc: 'Send your link to students, graduates, and aspiring interns seeking top-tier training and placements.'
                },
                {
                  step: '04',
                  title: 'Collect Rewards',
                  desc: 'Earn cash credited directly to your account balance as soon as an intern successfully registers.'
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-md hover:shadow-xl transition-all relative group">
                  <div className="text-4xl font-display font-black text-[#1B4332]/20 mb-4 group-hover:text-[#1B4332]/40 transition-colors">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-display font-bold text-charleston mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Earning Tiers Table / Cards */}
        <section className="py-24 px-6 bg-white border-y border-gray-100">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-charleston mb-4">Simple, Transparent Earning Tiers</h2>
              <p className="text-gray-600 text-sm md:text-base">Choose the plan that fits your referral volume and unlock direct payouts for every verified registration.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-soft-grey p-8 md:p-10 rounded-[32px] border border-gray-200 flex flex-col justify-between relative">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-4 py-1.5 bg-white text-charleston font-bold text-xs uppercase tracking-wider rounded-full shadow-sm">Individual Partner</span>
                    <span className="text-3xl font-display font-black text-[#1B4332]">$2.00 <span className="text-xs font-sans text-gray-500 font-normal">/ intern</span></span>
                  </div>
                  <p className="text-gray-600 text-sm mb-6">Ideal for students, content creators, and professionals referring peers and colleagues.</p>
                  <ul className="space-y-3 mb-8">
                    {['Instant dashboard access', 'Real-time conversion updates', 'Quick and reliable payouts', 'Standard referral link generator'].map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-charleston font-medium">
                        <CheckCircle2 size={16} className="text-[#1B4332] shrink-0" /> {feat}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/talent/apply"
                  className="w-full py-3.5 bg-charleston text-white font-bold rounded-xl text-center hover:bg-[#1B4332] transition-colors shadow-md"
                >
                  Join as Individual
                </Link>
              </div>

              <div className="bg-[#1B4332] text-white p-8 md:p-10 rounded-[32px] shadow-2xl flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-caribbean/20 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-4 py-1.5 bg-caribbean text-charleston font-bold text-xs uppercase tracking-wider rounded-full shadow-sm">Agency Partner</span>
                    <span className="text-3xl font-display font-black text-lemon">$3.00 – $4.00 <span className="text-xs font-sans text-white/70 font-normal">/ intern</span></span>
                  </div>
                  <p className="text-white/80 text-sm mb-6">Ideal for HR agencies, career centers, bootcamps, and high-volume recruiters.</p>
                  <ul className="space-y-3 mb-8">
                    {['Tiered high-volume commission rates', 'Bulk candidate tracking & reporting', 'Dedicated account manager & priority support', 'Custom API integration available'].map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-white font-medium">
                        <CheckCircle2 size={16} className="text-caribbean shrink-0" /> {feat}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className="relative z-10 w-full py-3.5 bg-caribbean text-charleston font-extrabold rounded-xl text-center hover:bg-lemon transition-colors shadow-lg"
                >
                  Apply as Agency Partner
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why Become a Partner */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-charleston mb-4">Why Become a Deloxe HR Partner?</h2>
              <p className="text-gray-600 text-sm md:text-base">Built to provide total transparency, fast payouts, and zero hassle.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: 'Guaranteed Payouts',
                  desc: 'No waiting for months. Get paid directly when your referred intern completes registration.',
                  icon: ShieldCheck
                },
                {
                  title: 'Zero Earning Cap',
                  desc: 'Refer 10 interns or 1,000 interns; there is no upper limit on how much you can earn.',
                  icon: TrendingUp
                },
                {
                  title: 'Live Analytics',
                  desc: 'Track every click, pending registration, and completed payout in real time through your dashboard.',
                  icon: Zap
                },
                {
                  title: 'Hassle-Free Withdrawals',
                  desc: 'Request direct cash payouts as soon as your balance reaches the minimum threshold.',
                  icon: DollarSign
                }
              ].map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-md">
                    <div className="w-12 h-12 bg-[#1B4332]/10 text-[#1B4332] rounded-2xl flex items-center justify-center mb-6">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-display font-bold text-charleston mb-3">{feat.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feat.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 px-6 bg-white border-t border-gray-100">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold text-charleston mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-600 text-sm">Got questions about payouts, tiers, or tracking? We've got answers.</p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div key={idx} className="bg-soft-grey rounded-2xl border border-gray-200 overflow-hidden">
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full p-6 text-left font-display font-bold text-charleston flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <span className={`w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1B4332] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                        ↓
                      </span>
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 pb-6 text-gray-600 text-sm leading-relaxed border-t border-gray-200/60 pt-4">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-24 px-6 bg-charleston text-white relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1B4332]/50 via-transparent to-transparent opacity-60" />
          <div className="max-w-4xl mx-auto relative z-10">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Ready to Start Earning?</h2>
            <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
              Join hundreds of partners turning their connections into fast, reliable payouts.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/talent/apply"
                className="px-8 py-4 bg-caribbean text-charleston rounded-2xl font-extrabold shadow-xl hover:bg-lemon transition-all"
              >
                Sign Up as an Individual — Earn $2/Intern
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white/10 border border-white/20 text-white rounded-2xl font-bold hover:bg-white/20 transition-all"
              >
                Apply as an Agency — Earn $3-$4/Intern
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </SmoothScroll>
  );
}
