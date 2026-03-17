import { type Variants, motion } from "motion/react";

const WA_BASE = "https://wa.me/919253635430";
const WA_AUDIT = `${WA_BASE}?text=AUDIT`;
const WA_CHECK = `${WA_BASE}?text=CHECK`;
const WA_FIX = `${WA_BASE}?text=FIX%20MY%20ADS`;

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function CTAButton({
  href,
  children,
  variant = "yellow",
  ocid,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "yellow" | "green" | "outline";
  ocid: string;
}) {
  const base =
    "inline-flex items-center gap-2.5 font-display font-bold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2";
  const styles = {
    yellow:
      "bg-yellow text-[oklch(0.08_0_0)] hover:brightness-110 focus:ring-[oklch(0.879_0.169_85)] shadow-glow",
    green:
      "bg-[oklch(0.72_0.17_150)] text-white hover:bg-[oklch(0.64_0.16_148)] focus:ring-[oklch(0.72_0.17_150)]",
    outline:
      "border border-[oklch(0.35_0_0)] text-foreground hover:border-[oklch(0.55_0_0)] hover:text-foreground focus:ring-[oklch(0.55_0_0)]",
  };
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles[variant]}`}
      data-ocid={ocid}
    >
      <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
      {children}
    </a>
  );
}

function SectionDivider() {
  return (
    <div
      className="w-full h-px"
      style={{ backgroundColor: "oklch(0.22 0 0)" }}
    />
  );
}

function PainItem({ children }: { children: React.ReactNode }) {
  return (
    <li
      className="flex items-start gap-3 text-base leading-snug"
      style={{ color: "oklch(0.82 0 0)" }}
    >
      <span
        className="mt-1 flex-shrink-0 text-lg leading-none"
        style={{ color: "oklch(0.879 0.169 85)" }}
      >
        →
      </span>
      {children}
    </li>
  );
}

function ObjectionItem({ q, a }: { q: string; a: string }) {
  return (
    <div
      className="rounded-xl p-5 border"
      style={{
        backgroundColor: "oklch(0.115 0 0)",
        borderColor: "oklch(0.22 0 0)",
      }}
    >
      <p
        className="font-display font-semibold mb-1.5"
        style={{ color: "oklch(0.879 0.169 85)" }}
      >
        &ldquo;{q}&rdquo;
      </p>
      <p
        className="text-sm leading-relaxed"
        style={{ color: "oklch(0.72 0 0)" }}
      >
        {a}
      </p>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-xs font-bold tracking-[0.25em] uppercase mb-3"
      style={{ color: "oklch(0.55 0 0)" }}
    >
      {children}
    </p>
  );
}

function Heading({
  children,
  className = "",
}: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={`font-display font-extrabold text-3xl sm:text-4xl leading-tight tracking-tight text-foreground ${className}`}
    >
      {children}
    </h2>
  );
}

type Line = { text: string; accent: boolean };

function CopyLine({ text, accent }: Line) {
  return (
    <p
      className={`leading-snug ${
        accent
          ? "font-display font-bold text-xl sm:text-2xl text-foreground"
          : "text-base sm:text-lg"
      }`}
      style={{ color: accent ? undefined : "oklch(0.65 0 0)" }}
    >
      {text}
    </p>
  );
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

// ─── Static data ─────────────────────────────────────────────────────────────

const whyLines: Line[] = [
  { text: "Most agencies are optimizing for the wrong thing.", accent: false },
  {
    text: "They celebrate clicks. They report on reach. They show you leads.",
    accent: false,
  },
  { text: "But they never show you revenue.", accent: true },
  { text: "That's the problem.", accent: true },
  {
    text: "They built their process to look busy — not to make you money.",
    accent: false,
  },
  { text: "And you're paying for it every single month.", accent: false },
];

const differentLines: Line[] = [
  { text: "I don't care about likes.", accent: false },
  { text: "I don't care about impressions.", accent: false },
  { text: "I care about one thing: Did the ad make you money?", accent: true },
  {
    text: "I look at your full picture — ads, funnel, follow-up, offer — and I find where the sales are dying.",
    accent: false,
  },
  { text: "Then we fix it.", accent: true },
];

const curiosityLines: Line[] = [
  {
    text: "There are usually 3–4 specific mistakes killing your conversions.",
    accent: false,
  },
  {
    text: "Most of them are invisible unless you know what to look for.",
    accent: false,
  },
  { text: "I'm not going to list them here.", accent: true },
  {
    text: "But I can tell you — once you see them, you can't unsee them.",
    accent: false,
  },
  {
    text: "And most of them are fixable within days, not months.",
    accent: true,
  },
];

const offerLines: Line[] = [
  {
    text: "I'll personally look at your current ads, funnel, and strategy.",
    accent: false,
  },
  { text: "No pitch. No pressure.", accent: true },
  {
    text: "I'll tell you exactly what's wrong — and what it's costing you.",
    accent: false,
  },
  {
    text: "If you want my help fixing it, great. If not, you still walk away knowing the truth.",
    accent: false,
  },
];

const urgencyLines: Line[] = [
  { text: "I review a limited number of setups personally.", accent: false },
  {
    text: "Not because it sounds good — but because a real review takes real time.",
    accent: false,
  },
  {
    text: "If you're here, you're probably already losing money.",
    accent: true,
  },
  { text: "The longer you wait, the more you lose.", accent: true },
  { text: "This is the easiest decision you'll make today.", accent: false },
];

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div
      className="min-h-screen font-sans"
      style={{ backgroundColor: "oklch(0.082 0 0)" }}
    >
      {/* Floating WhatsApp button */}
      <a
        href={WA_AUDIT}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-5 z-50 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg pulse-ring"
        style={{ backgroundColor: "oklch(0.72 0.17 150)" }}
        aria-label="Chat on WhatsApp"
        data-ocid="whatsapp.button"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>

      <main>
        {/* ── HERO / HEADLINE ── */}
        <section
          id="hero"
          className="pt-16 pb-12 sm:pt-24 sm:pb-16 px-4"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -10%, oklch(0.879 0.169 85 / 0.07) 0%, transparent 70%)",
          }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <motion.div variants={fadeUp} initial="hidden" animate="visible">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-8 border"
                style={{
                  borderColor: "oklch(0.35 0 0)",
                  color: "oklch(0.55 0 0)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: "oklch(0.72 0.17 150)" }}
                />
                For business owners wasting money on ads
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.04] tracking-tight mb-6">
                <span className="block text-foreground">
                  Your Ads Are Running.
                </span>
                <span
                  className="block"
                  style={{ color: "oklch(0.879 0.169 85)" }}
                >
                  Your Money Is Leaking.
                </span>
                <span className="block text-foreground">
                  And Every Day You Wait,
                </span>
                <span className="block text-foreground">You Lose More.</span>
              </h1>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.15 }}
            >
              <p
                className="text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-3"
                style={{ color: "oklch(0.72 0 0)" }}
              >
                You&apos;re not bad at business.
              </p>
              <p
                className="text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-3"
                style={{ color: "oklch(0.72 0 0)" }}
              >
                You&apos;re just getting{" "}
                <span className="text-foreground font-semibold">
                  bad marketing advice.
                </span>
              </p>
              <p
                className="text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
                style={{ color: "oklch(0.55 0 0)" }}
              >
                I&apos;ve seen this exact situation kill good businesses — and I
                can show you exactly what&apos;s going wrong in yours.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10">
                <CTAButton
                  href={WA_AUDIT}
                  variant="yellow"
                  ocid="hero.primary_button"
                >
                  WhatsApp me &lsquo;AUDIT&rsquo; — I&apos;ll review your setup
                </CTAButton>
              </div>
            </motion.div>
          </div>
        </section>

        <SectionDivider />

        {/* ── PAIN + AGITATION ── */}
        <section className="py-16 px-4">
          <div className="max-w-2xl mx-auto">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <SectionLabel>The Real Problem</SectionLabel>
              <Heading className="mb-8">
                Sound{" "}
                <span style={{ color: "oklch(0.879 0.169 85)" }}>
                  Familiar?
                </span>
              </Heading>
              <ul className="flex flex-col gap-5">
                <PainItem>
                  You&apos;re running ads but sales are not coming
                </PainItem>
                <PainItem>
                  You&apos;re getting clicks, maybe even leads — but no profit
                </PainItem>
                <PainItem>
                  Your agency keeps saying &ldquo;give it time&rdquo; while your
                  budget burns
                </PainItem>
                <PainItem>
                  You&apos;re posting content, boosting posts, running
                  campaigns... still stuck
                </PainItem>
                <PainItem>
                  Somewhere money is leaking.{" "}
                  <span className="text-foreground font-semibold">
                    You just can&apos;t see where.
                  </span>
                </PainItem>
              </ul>
            </motion.div>
          </div>
        </section>

        <SectionDivider />

        {/* ── WHY THIS IS HAPPENING ── */}
        <section
          className="py-16 px-4"
          style={{ backgroundColor: "oklch(0.105 0 0)" }}
        >
          <div className="max-w-2xl mx-auto">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <SectionLabel>Why This Is Happening</SectionLabel>
              <Heading className="mb-8">It&apos;s Not Your Fault</Heading>
              <div className="flex flex-col gap-4">
                {whyLines.map((line) => (
                  <CopyLine
                    key={line.text}
                    text={line.text}
                    accent={line.accent}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <SectionDivider />

        {/* ── UNIQUE POSITIONING ── */}
        <section className="py-16 px-4">
          <div className="max-w-2xl mx-auto">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <SectionLabel>My Approach</SectionLabel>
              <Heading className="mb-8">
                I Do It{" "}
                <span style={{ color: "oklch(0.879 0.169 85)" }}>
                  Differently
                </span>
              </Heading>
              <div className="flex flex-col gap-4 mb-10">
                {differentLines.map((line) => (
                  <CopyLine
                    key={line.text}
                    text={line.text}
                    accent={line.accent}
                  />
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <CTAButton
                  href={WA_CHECK}
                  variant="green"
                  ocid="positioning.primary_button"
                >
                  Send &lsquo;CHECK&rsquo; — I&apos;ll show you what&apos;s
                  leaking
                </CTAButton>
              </div>
            </motion.div>
          </div>
        </section>

        <SectionDivider />

        {/* ── CURIOSITY SECTION ── */}
        <section
          className="py-16 px-4"
          style={{ backgroundColor: "oklch(0.105 0 0)" }}
        >
          <div className="max-w-2xl mx-auto">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <SectionLabel>What I&apos;ve Found</SectionLabel>
              <Heading className="mb-8">
                What I&apos;ve Found in{" "}
                <span style={{ color: "oklch(0.879 0.169 85)" }}>
                  9 Out of 10
                </span>{" "}
                Businesses
              </Heading>
              <div className="flex flex-col gap-4">
                {curiosityLines.map((line) => (
                  <CopyLine
                    key={line.text}
                    text={line.text}
                    accent={line.accent}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <SectionDivider />

        {/* ── SOFT OFFER ── */}
        <section className="py-16 px-4">
          <div className="max-w-2xl mx-auto">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <SectionLabel>The Offer</SectionLabel>
              <Heading className="mb-8">
                Here&apos;s What I&apos;m Offering
              </Heading>
              <div
                className="rounded-2xl p-6 sm:p-8 border mb-10"
                style={{
                  backgroundColor: "oklch(0.115 0 0)",
                  borderColor: "oklch(0.22 0 0)",
                }}
              >
                <div className="flex flex-col gap-4">
                  {offerLines.map((line) => (
                    <CopyLine
                      key={line.text}
                      text={line.text}
                      accent={line.accent}
                    />
                  ))}
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <CTAButton
                  href={WA_AUDIT}
                  variant="yellow"
                  ocid="offer.primary_button"
                >
                  WhatsApp me &lsquo;AUDIT&rsquo; — I&apos;ll review your setup
                </CTAButton>
              </div>
            </motion.div>
          </div>
        </section>

        <SectionDivider />

        {/* ── OBJECTION HANDLING ── */}
        <section
          className="py-16 px-4"
          style={{ backgroundColor: "oklch(0.105 0 0)" }}
        >
          <div className="max-w-2xl mx-auto">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <SectionLabel>Objections</SectionLabel>
              <Heading className="mb-8">Before You Think...</Heading>
              <div className="flex flex-col gap-4" data-ocid="objections.list">
                <ObjectionItem
                  q="I've tried agencies before."
                  a="So have most people I've helped. That's exactly why I work differently."
                />
                <ObjectionItem
                  q="This will be expensive."
                  a="This conversation is free. What's expensive is continuing to waste ad spend every month."
                />
                <ObjectionItem
                  q="This won't work for my business."
                  a="I've seen this problem in e-commerce, services, clinics, coaches, and local businesses. The pattern is the same."
                />
              </div>
            </motion.div>
          </div>
        </section>

        <SectionDivider />

        {/* ── URGENCY + FINAL CTAs ── */}
        <section
          className="py-16 px-4"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 100%, oklch(0.879 0.169 85 / 0.06) 0%, transparent 70%)",
          }}
        >
          <div className="max-w-2xl mx-auto">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <SectionLabel>Last Thing</SectionLabel>
              <Heading className="mb-8">One Last Thing</Heading>
              <div className="flex flex-col gap-4 mb-12">
                {urgencyLines.map((line) => (
                  <CopyLine
                    key={line.text}
                    text={line.text}
                    accent={line.accent}
                  />
                ))}
              </div>

              <div className="flex flex-col gap-4" data-ocid="cta.list">
                <CTAButton
                  href={WA_AUDIT}
                  variant="yellow"
                  ocid="cta.primary_button"
                >
                  WhatsApp me &lsquo;AUDIT&rsquo; — I&apos;ll review your setup
                </CTAButton>
                <CTAButton
                  href={WA_CHECK}
                  variant="green"
                  ocid="cta.secondary_button"
                >
                  Send &lsquo;CHECK&rsquo; — I&apos;ll show you what&apos;s
                  leaking
                </CTAButton>
                <CTAButton href={WA_FIX} variant="outline" ocid="cta.button">
                  Text &lsquo;FIX MY ADS&rsquo; to get started now
                </CTAButton>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer
        className="py-8 px-4 border-t text-center"
        style={{ borderColor: "oklch(0.18 0 0)" }}
      >
        <p
          className="text-sm mb-2 font-semibold"
          style={{ color: "oklch(0.45 0 0)" }}
        >
          Sociban Digital Solution Private Limited
        </p>
        <p className="text-xs" style={{ color: "oklch(0.35 0 0)" }}>
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
            style={{ color: "oklch(0.55 0 0)" }}
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
