// v0.7.5 — 2026-12-15 — "What You Can Expect From Me" (Lance's 4 commitments) + "All About You" form.
// v0.7.4 — 2026-12-14 — /welcome: the "you're now my client" front door.
// Linked from the welcome email graphic and the printed QR insert. Not indexed
// (it's for clients, not search), and not in the sitemap.
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import AboutYouForm from "@/components/AboutYouForm";
import { GOOGLE_BUSINESS_URL, PHONE_DISPLAY, PHONE_E164, YOUTUBE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Welcome! Let's Get Started",
  description:
    "Welcome to Local with Lance. Here's what happens next, how to reach Lance, and the numbers for your market.",
  alternates: { canonical: "/welcome" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Welcome! Let's Get Started | Local with Lance",
    description: "Your next steps, how to reach Lance, and the numbers for your market.",
    url: "/welcome",
  },
};

const EMAIL = "lancea141@gmail.com";

const buyerSteps: [string, string][] = [
  ["Talk it through", "We go over what you want, where, your budget and your timeline. No question is too basic."],
  ["Get pre-approved", "A lender's pre-approval tells us your real price range and makes your offer stronger. I can recommend lenders if you'd like."],
  ["Search smart", "I set up listing alerts that match what you want, and I'll send homes I think deserve a look."],
  ["Tour homes", "We see homes together. I'll point out what matters, and what the listing photos leave out."],
  ["Write a strong offer", "I pull the recent sales so your offer is based on numbers, not guesses, then negotiate for you."],
  ["Under contract", "Inspections, appraisal, loan approval and deadlines. I keep track of every date and tell you what's next."],
  ["Close and get your keys", "Final walkthrough, signing, and keys. And I'm still here after closing."],
];

const sellerSteps: [string, string][] = [
  ["Walk through your home", "I see your home in person and listen to your goals, timing and concerns."],
  ["Understand your value", "You get a market analysis built from real local sales, with every adjustment explained."],
  ["Choose a pricing strategy", "Marketing gets people to look. Pricing gets people to buy. We pick a price strategy together."],
  ["Get ready", "A simple, prioritized plan: what to fix, clean, stage or leave alone before photos."],
  ["Launch", "Professional photos and video, the MLS, social media, open houses and more, coordinated."],
  ["Review the feedback", "I share what buyers are doing and saying, and what we should do next."],
  ["Negotiate and close", "We compare offers on what you actually walk away with, then I manage every deadline to closing."],
];

function Steps({ steps }: { steps: [string, string][] }) {
  return (
    <ol className="mt-5 space-y-4">
      {steps.map(([t, d], i) => (
        <li key={t} className="flex gap-4">
          <span className="shrink-0 w-8 h-8 rounded-full bg-terracotta text-white font-semibold grid place-items-center text-sm">
            {i + 1}
          </span>
          <div>
            <p className="font-semibold text-navy">{t}</p>
            <p className="text-navy/75 leading-relaxed">{d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Welcome() {
  return (
    <>
      <section className="bg-cream">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 grid sm:grid-cols-[220px_1fr] gap-8 items-center">
          <Image
            src="/images/lance-headshot.jpg"
            alt="Lance Anderson"
            width={220}
            height={296}
            priority
            className="rounded-[4px] border-b-4 border-terracotta shadow-md mx-auto sm:mx-0"
          />
          <div>
            <p className="uppercase tracking-[0.2em] text-xs font-semibold text-olive mb-2">Local with Lance</p>
            <h1 className="font-display font-bold text-5xl sm:text-6xl text-navy leading-[0.95]">
              Welcome! <span className="block text-terracotta">Let&rsquo;s get started.</span>
            </h1>
            <p className="mt-5 text-lg text-navy/80 leading-relaxed max-w-2xl">
              Thank you for trusting me with one of the biggest decisions you&rsquo;ll make. My job is to make
              sure you understand everything around that decision, from the numbers to the next step, so you
              can make it with confidence.
            </p>
            <p className="mt-3 italic text-navy/70">Turning Real Estate Information into Better Decisions.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#buying" className="rounded-[3px] bg-terracotta text-white px-5 py-2.5 text-sm font-semibold hover:bg-navy transition-colors">
                I&rsquo;m buying
              </a>
              <a href="#selling" className="rounded-[3px] bg-navy text-white px-5 py-2.5 text-sm font-semibold hover:bg-terracotta transition-colors">
                I&rsquo;m selling
              </a>
              <a href={`sms:${PHONE_E164}`} className="rounded-[3px] border border-navy/25 text-navy px-5 py-2.5 text-sm font-semibold hover:border-terracotta hover:text-terracotta transition-colors">
                Text Lance
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-12">
        <h2 className="font-display font-bold text-3xl text-navy">What you can expect from me</h2>
        <div className="mt-5 grid sm:grid-cols-2 gap-5">
          {[
            ["You come first.", "Your goals. Your timeline. Your family. My job is to help you make the best decision for your situation."],
            ["Then the numbers.", "I'm an engineer. I'm a numbers guy. I love digging into the data. I'll show you the numbers, explain what they mean and help you see your options clearly."],
            ["You'll always know what's next.", "What's happening? What does it mean? What do we do next? I'll walk you through the entire process. There are no dumb questions!"],
            ["I'm your Realtor long after closing.", "My clients become like family. Whether it's 2 weeks from now or 10 years from now, if you have a question, need a recommendation or just want to say hi\u2026 Call me!"],
          ].map(([t, d], i) => (
            <div key={t} className="rounded-[4px] border border-line p-5">
              <p className="font-display font-bold text-2xl text-navy">
                <span className="text-terracotta mr-2">{i + 1}.</span>
                {t}
              </p>
              <p className="mt-2 text-navy/80 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center font-display font-semibold text-xl text-navy">
          The better you understand real estate, the better decisions you&rsquo;ll make.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-6 grid md:grid-cols-2 gap-10">
        <div id="buying" className="scroll-mt-24">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-olive">Buying a home</p>
          <h2 className="font-display font-bold text-3xl text-navy mt-1">What happens next</h2>
          <Steps steps={buyerSteps} />
          <div className="mt-6 rounded-[4px] bg-cream p-5">
            <p className="font-semibold text-navy">Helpful right now</p>
            <ul className="mt-2 space-y-1.5 text-navy/85">
              <li><Link href="/realestate/buyers-guide" className="text-terracotta font-semibold hover:text-navy">Utah Buyer&rsquo;s Guide</Link>: the whole process, step by step</li>
              <li><Link href="/realestate/homes" className="text-terracotta font-semibold hover:text-navy">Search homes and set up alerts</Link></li>
              <li><Link href="/realestate/market-report" className="text-terracotta font-semibold hover:text-navy">Market reports</Link>: what&rsquo;s really happening in your area</li>
            </ul>
          </div>
        </div>

        <div id="selling" className="scroll-mt-24">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-olive">Selling a home</p>
          <h2 className="font-display font-bold text-3xl text-navy mt-1">What happens next</h2>
          <Steps steps={sellerSteps} />
          <div className="mt-6 rounded-[4px] bg-cream p-5">
            <p className="font-semibold text-navy">Helpful right now</p>
            <ul className="mt-2 space-y-1.5 text-navy/85">
              <li><Link href="/realestate/sellers-guide#home-value" className="text-terracotta font-semibold hover:text-navy">Tell me about your home</Link>: upgrades, timing and anything I should know</li>
              <li><Link href="/realestate/market-report" className="text-terracotta font-semibold hover:text-navy">Market reports</Link>: prices, days on market and market direction</li>
              <li>Start a list of upgrades and repairs you&rsquo;ve made, with rough dates and costs</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="all-about-you" className="bg-cream scroll-mt-24">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-olive">All about you</p>
          <h2 className="font-display font-bold text-3xl text-navy mt-1">Help me get to know you</h2>
          <p className="mt-3 text-navy/80 leading-relaxed">
            I&rsquo;d hate to bring you a box of chocolates and find out you don&rsquo;t like chocolate! Answer
            whatever you&rsquo;d like. Skip the rest. Prefer a quick call? That works too!
          </p>
          <div className="mt-6">
            <AboutYouForm />
          </div>
          <p className="mt-5 text-sm text-navy/60">
            Prefer paper?{" "}
            <a href="/welcome/all-about-you.pdf" className="font-semibold text-terracotta hover:text-navy">
              Download the fillable PDF
            </a>{" "}
            and bring it when we meet.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-12">
        <div className="rounded-[4px] bg-navy text-cream p-6 sm:p-8 grid sm:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl">How to reach me</h2>
            <p className="mt-2 text-cream/80 leading-relaxed">
              Text is usually fastest. Call or email anytime, and save my number so you know it&rsquo;s me.
            </p>
            <p className="mt-4 space-x-5 font-semibold">
              <a href={`tel:${PHONE_E164}`} className="hover:text-camel">{PHONE_DISPLAY}</a>
              <a href={`mailto:${EMAIL}`} className="hover:text-camel">{EMAIL}</a>
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm font-semibold">
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-camel">Watch on YouTube &rarr;</a>
            <a href={GOOGLE_BUSINESS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-camel">Read Google reviews &rarr;</a>
          </div>
        </div>
        <p className="mt-6 text-sm text-navy/60">
          Coming soon: a private client page where you can follow your home search, listing or transaction in
          one place.
        </p>
        <p className="mt-2 text-xs text-navy/45">Lance Anderson, Utah Realtor&reg; &middot; Jason Mitchell Real Estate</p>
      </section>
    </>
  );
}
