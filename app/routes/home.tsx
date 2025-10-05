import type { Route } from "./+types/home";
import { json } from "@remix-run/node";

/* =========================================================
   META
========================================================= */
export function meta({}: Route.MetaArgs) {
  const title =
    "FinanceBento | Bite-Sized Personal Finance Lessons, Calculators, and Finance History Stories";
  const description =
    "FinanceBento serves up bite-sized finance wisdom: budgeting, saving, investing, debt payoff tips, and fascinating finance-history stories - all explained with Bento-box style diagrams.";
  const url = "https://financebento.com/";
  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: [
        "personal finance tips",
        "budgeting calculator",
        "savings goal calculator",
        "investing for beginners",
        "finance history explained",
        "debt payoff strategies",
        "compound interest calculator",
        "bento style finance lessons",
      ].join(", "),
    },
    { name: "robots", content: "index,follow,max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${url}og-image.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { rel: "canonical", href: url },
    { name: "theme-color", content: "#059669" }, // emerald green
  ];
}

/* =========================================================
   LOADER
========================================================= */
export function loader() {
  return json({ nowISO: new Date().toISOString() });
}

/* =========================================================
   PAGE
========================================================= */
export default function Home({ loaderData: { nowISO } }: Route.ComponentProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "FinanceBento",
        url: "https://financebento.com/",
        description:
          "Bite-sized finance lessons and calculators: budgeting, saving, investing, debt payoff, and finance-history explained visually.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is FinanceBento?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "FinanceBento is a free learning hub that explains personal-finance topics, budgeting strategies, calculators, and finance-history stories in easy Bento-box style diagrams.",
            },
          },
          {
            "@type": "Question",
            name: "Are the tools and lessons free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. All core articles, visual explainers, and calculators on FinanceBento are free to use. Optional premium workbooks may be added later.",
            },
          },
          {
            "@type": "Question",
            name: "Who is FinanceBento for?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It’s designed for young adults, students, and self-learners who want simple explanations of saving, investing, debt management, and finance history.",
            },
          },
          {
            "@type": "Question",
            name: "Which calculators are included?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Popular free tools include a Budget-Planner, Savings-Goal Calculator, Debt Snowball vs Avalanche tool, Emergency-Fund Estimator, and Compound-Interest visualizer.",
            },
          },
          {
            "@type": "Question",
            name: "Do you give investment advice?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "FinanceBento provides only educational content - no personalized financial or investment advice. Always do your own research or consult a professional advisor.",
            },
          },
        ],
      },
    ],
  };

  return (
    <main className="bg-emerald-50/20 text-emerald-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* TOP BAR */}
      <div className="w-full border-b border-emerald-100 bg-emerald-50/40">
        <div className="mx-auto max-w-7xl px-4 py-2 text-sm text-emerald-700">
          Free finance tools • Last updated{" "}
          {new Date(nowISO).toLocaleDateString()}
        </div>
      </div>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-5">
            <h1 className="text-4xl font-extrabold tracking-tight text-emerald-900">
              Bento-Box Style Finance Lessons & Tools
            </h1>
            <p className="text-lg text-emerald-800">
              Learn <strong>budgeting, saving, investing</strong>, and
              <strong>finance history stories</strong> visually - like pieces of
              a bento meal, simple and organized. Try free calculators and
              explore fascinating stories that shaped money and markets.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#calculators"
                className="rounded-xl border border-emerald-300 bg-white px-4 py-2 text-emerald-800 shadow-sm hover:bg-emerald-100"
              >
                Try Free Calculators
              </a>
              <a
                href="#stories"
                className="rounded-xl border border-emerald-300 bg-white px-4 py-2 text-emerald-800 shadow-sm hover:bg-emerald-100"
              >
                Read Finance Stories
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-emerald-900">
              Featured Topics
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-emerald-800 sm:grid-cols-2">
              <li>• Budgeting Basics</li>
              <li>• Compound Interest Explained</li>
              <li>• Debt Snowball vs Avalanche</li>
              <li>• Finance History Stories</li>
            </ul>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section
        id="learn"
        className="mx-auto max-w-7xl px-4 py-16 space-y-12 leading-relaxed text-emerald-900"
      >
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-emerald-900">
            Why FinanceBento Works
          </h2>
          <p>
            FinanceBento organizes complex money topics into{" "}
            <strong>“bento-style compartments”</strong>
            so you can focus on one concept at a time - whether that’s how
            compound interest grows savings, how to build a monthly budget, or
            the origin story of central banks.
          </p>
          <p>
            Our approach is designed for <strong>visual learners</strong>: clean
            diagrams, timelines, and Bento-box cards that reduce finance
            anxiety.
          </p>
        </div>

        {/* CALCULATORS PREVIEW */}
        <div id="calculators" className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Free Finance Calculators
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Budget Planner:</strong> allocate monthly income across
              needs, wants, and savings goals.
            </li>
            <li>
              <strong>Savings Goal Calculator:</strong> set a target amount and
              timeline to see monthly savings required.
            </li>
            <li>
              <strong>Compound Interest Visualizer:</strong> watch your
              investment grow over years with charts.
            </li>
            <li>
              <strong>Debt Snowball vs Avalanche Tool:</strong> compare two
              strategies for paying off loans faster.
            </li>
            <li>
              <strong>Emergency Fund Estimator:</strong> determine how much to
              keep aside for unexpected events.
            </li>
          </ul>
        </div>

        {/* FINANCE HISTORY STORIES */}
        <div id="stories" className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Bite-Sized Finance History Stories
          </h2>
          <p>
            Discover how global finance evolved - explained like{" "}
            <strong>Bento story cards</strong>:
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-xl border border-emerald-200 bg-white/60 p-4 shadow-sm">
              <h3 className="text-lg font-semibold text-emerald-900">
                The Tulip Mania of 1637
              </h3>
              <p className="text-sm">
                Learn about one of the earliest recorded market bubbles and its
                lasting lessons for investors.
              </p>
            </article>
            <article className="rounded-xl border border-emerald-200 bg-white/60 p-4 shadow-sm">
              <h3 className="text-lg font-semibold text-emerald-900">
                Birth of Paper Money
              </h3>
              <p className="text-sm">
                Follow the history of banknotes from ancient China to modern
                central banking.
              </p>
            </article>
            <article className="rounded-xl border border-emerald-200 bg-white/60 p-4 shadow-sm">
              <h3 className="text-lg font-semibold text-emerald-900">
                The Great Depression
              </h3>
              <p className="text-sm">
                A short illustrated timeline of the 1929 stock-market crash and
                its worldwide effects.
              </p>
            </article>
          </div>
        </div>

        {/* WHO IT'S FOR */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Who Should Use FinanceBento
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-white/60 p-4 shadow-sm">
              <h3 className="font-semibold text-emerald-900">
                Students & Young Adults
              </h3>
              <p>
                Learn to budget, save early, and avoid high-interest debt traps.
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-white/60 p-4 shadow-sm">
              <h3 className="font-semibold text-emerald-900">New Investors</h3>
              <p>
                Understand compound growth, index funds, and risk vs return
                basics.
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-white/60 p-4 shadow-sm">
              <h3 className="font-semibold text-emerald-900">
                Debt-Payoff Planners
              </h3>
              <p>
                Use our calculators to test Snowball vs Avalanche repayment
                strategies.
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-white/60 p-4 shadow-sm">
              <h3 className="font-semibold text-emerald-900">
                Curious Historians
              </h3>
              <p>
                Explore pivotal stories in money history that shaped modern
                economies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
   LONG-FORM CONTENT ABOVE FAQ
========================================================= */}
      <section
        id="learn-more"
        className="mx-auto max-w-7xl px-4 py-16 space-y-12 leading-relaxed text-emerald-900"
      >
        {/* --- Personal Finance Basics --- */}
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-emerald-900">
            Master the Basics of Personal Finance
          </h2>
          <p>
            FinanceBento was created to help you understand the **building
            blocks of money management** without jargon. Whether you’re opening
            your first bank account, paying down credit-card debt, or curious
            about how compound interest works, this site organizes key topics
            into clear **“Bento-box style compartments”** so you can focus on
            one piece at a time.
          </p>
          <p>
            Our lessons emphasize **clarity, visual learning, and small
            actionable steps**. Instead of throwing spreadsheets and acronyms at
            you, FinanceBento explains concepts with **clean diagrams,
            bite-sized stories, and interactive calculators** that let you
            experiment with real numbers.
          </p>
        </div>

        {/* --- 50/30/20 Rule Section --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Start Budgeting with the 50/30/20 Rule
          </h2>
          <p>
            One of the simplest ways to begin budgeting is the **50/30/20
            framework**:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>50% for Needs:</strong> housing, groceries, utilities,
              transportation, insurance.
            </li>
            <li>
              <strong>30% for Wants:</strong> dining out, streaming services,
              hobbies, non-essentials.
            </li>
            <li>
              <strong>20% for Savings & Debt Payoff:</strong> emergency fund,
              retirement contributions, extra debt payments.
            </li>
          </ul>
          <p>
            FinanceBento’s free <strong>Budget-Planner Calculator</strong> lets
            you enter your monthly income and auto-splits it into these
            categories. You can adjust the percentages if you live in a
            high-cost city or have special savings goals.
          </p>
        </div>

        {/* --- Compound Interest --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Harness the Power of Compound Interest
          </h2>
          <p>
            Compound interest is often called the **“eighth wonder of the
            world”** because it allows your savings and investments to **grow on
            both the original amount and the accumulated interest**. Even modest
            monthly deposits can snowball over decades if you start early and
            stay consistent.
          </p>
          <p>
            Our <strong>Compound-Interest Visualizer</strong> shows how a \$100
            monthly contribution can grow to tens of thousands of dollars over
            20–30 years at an average 6–7% return - a powerful motivator for
            long-term saving.
          </p>
        </div>

        {/* --- Debt Snowball vs Avalanche --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Pay Off Debt Strategically
          </h2>
          <p>
            Many households struggle with **credit-card balances, car loans, or
            student loans**. Two popular approaches can speed up payoff:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Debt Snowball:</strong> Pay off the smallest balances
              first for quick psychological wins.
            </li>
            <li>
              <strong>Debt Avalanche:</strong> Target the highest-interest debts
              first to save on total interest paid.
            </li>
          </ul>
          <p>
            FinanceBento’s calculator compares both methods side-by-side,
            showing months-to-payoff and total interest saved so you can pick
            the approach that keeps you motivated.
          </p>
        </div>

        {/* --- Emergency Fund --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Build a Safety Net with an Emergency Fund
          </h2>
          <p>
            An emergency fund is **cash you set aside for life’s surprises** -
            medical bills, car repairs, or a sudden job loss. Most experts
            recommend saving **3–6 months of living expenses** in a high-yield
            savings account.
          </p>
          <p>
            Use our <strong>Emergency-Fund Estimator</strong> to calculate your
            personal target based on rent, utilities, and other recurring costs.
            Having this cushion reduces financial stress and prevents you from
            relying on high-interest credit during tough times.
          </p>
        </div>

        {/* --- Investing for Beginners --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Investing for Beginners Made Simple
          </h2>
          <p>
            Once your budget and emergency fund are in place, the next step is
            **investing for long-term goals** like retirement or buying a home.
            FinanceBento introduces you to the basics of **stocks, bonds, index
            funds, diversification, and risk vs return**.
          </p>
          <p>
            We focus on **long-term, consistent investing principles** - not
            speculation or day-trading - so you can build wealth steadily and
            sleep well at night.
          </p>
        </div>

        {/* --- Historical Stories --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Finance History Stories Worth Knowing
          </h2>
          <p>
            Understanding history helps you make smarter financial decisions
            today. Our **illustrated story cards** bring key milestones to life:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              The rise and burst of <strong>Tulip Mania</strong> (1630s) - early
              lesson in speculation.
            </li>
            <li>
              <strong>The Great Depression</strong> (1929) - why emergency
              savings and diversification matter.
            </li>
            <li>
              The origin of <strong>paper money</strong> in China - a shift that
              transformed global trade.
            </li>
            <li>
              <strong>Hyperinflation in 1920s Germany</strong> - a cautionary
              tale about money supply and price stability.
            </li>
          </ul>
          <p>
            These bite-sized narratives make economics and market behavior
            relatable for everyday savers and investors.
          </p>
        </div>

        {/* --- Financial Literacy Tips --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Everyday Financial Literacy Tips
          </h2>
          <p>
            A few simple habits can dramatically improve your financial health:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              Track every expense for at least a month to spot spending leaks.
            </li>
            <li>
              Automate savings transfers right after payday to “pay yourself
              first”.
            </li>
            <li>
              Review subscription services quarterly and cancel unused ones.
            </li>
            <li>
              Check your credit report annually and dispute any errors promptly.
            </li>
            <li>
              Increase retirement contributions whenever you get a raise or
              bonus.
            </li>
            <li>
              Shop insurance policies every 1–2 years to avoid overpaying for
              premiums.
            </li>
          </ul>
        </div>

        {/* --- Community & Disclaimer --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Join the FinanceBento Community
          </h2>
          <p>
            FinanceBento aims to become a supportive hub where readers can
            **share success stories, budgeting challenges, and calculator
            feedback**. Future plans include a newsletter, live webinars, and
            guest explainers by finance educators.
          </p>
          <p className="text-sm text-emerald-700">
            <strong>Disclaimer:</strong> All content is educational and not a
            substitute for professional financial or investment advice. Please
            consult a licensed advisor for personalized guidance.
          </p>
        </div>
      </section>

      {/* =========================================================
   EXPANDED LONG-FORM CONTENT ABOVE FAQ
========================================================= */}
      <section
        id="learn-more"
        className="mx-auto max-w-7xl px-4 py-16 space-y-14 leading-relaxed text-emerald-900"
      >
        {/* --- INTRODUCTION --- */}
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-emerald-900">
            FinanceBento: Bite-Sized Finance 101 with Sushi-Style Infographics
          </h2>
          <p>
            FinanceBento is designed to make{" "}
            <strong>finance education accessible and fun</strong>. Instead of
            walls of text or intimidating charts, every topic is presented like
            a<em> bento box meal</em>: neatly organized, easy to digest, and
            visually appealing. We combine{" "}
            <strong>
              engaging stories, case studies from history, clean infographics,
              and interactive calculators
            </strong>{" "}
            to help you master the basics of money and learn valuable lessons
            from the past.
          </p>
          <p>
            Our mission is to become your favorite hub for{" "}
            <strong>finance 101 lessons</strong>, timeless{" "}
            <strong>stories of economic booms and busts</strong>, and
            <strong>visual explainers</strong> that make complex concepts like
            compound interest, inflation, and diversification simple to
            understand.
          </p>
        </div>

        {/* --- CALCULATORS HIGHLIGHT --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Free Calculators to Support Smart Decisions
          </h2>
          <p>
            While stories make finance memorable, calculators make it practical.
            FinanceBento offers a growing library of{" "}
            <strong>free, mobile-friendly calculators</strong>:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Budget Planner</strong> - break down your monthly income
              into needs, wants, and savings goals.
            </li>
            <li>
              <strong>Emergency-Fund Estimator</strong> - calculate how much
              cash cushion to keep for unexpected events.
            </li>
            <li>
              <strong>Savings-Goal & Time-to-Goal Calculator</strong> - figure
              out how long it will take to reach milestones.
            </li>
            <li>
              <strong>Compound-Interest Visualizer</strong> - see how consistent
              deposits grow exponentially over time.
            </li>
            <li>
              <strong>Debt Snowball vs Avalanche Tool</strong> - compare
              strategies to pay off loans faster and save interest.
            </li>
            <li>
              <strong>Retirement-Growth Projection</strong> - understand how
              early investing shapes future nest-eggs.
            </li>
          </ul>
          <p>
            Each calculator is paired with an article explaining the concept
            behind it, so you know <em>why</em> the numbers matter, not just
            what they are.
          </p>
        </div>

        {/* --- FINANCE 101 SECTION --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Finance 101: Core Topics Explained Simply
          </h2>
          <p>
            If you’re new to money management, our{" "}
            <strong>Finance 101 library</strong>
            breaks down essential concepts into plain language with helpful
            visuals:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              How checking vs. savings accounts work, and how to avoid hidden
              fees.
            </li>
            <li>
              Understanding <strong>credit scores</strong>, credit utilization,
              and reports.
            </li>
            <li>
              Intro to <strong>interest rates</strong>, APR vs. APY, and how
              they affect borrowing and saving.
            </li>
            <li>
              How to build a <strong>realistic monthly budget</strong> and track
              spending leaks.
            </li>
            <li>
              Understanding <strong>inflation</strong> and how it erodes
              purchasing power over time.
            </li>
            <li>
              What <strong>diversification</strong> means in investing and why
              it reduces risk.
            </li>
            <li>
              The difference between{" "}
              <strong>simple vs. compound interest</strong> with sushi-plate
              diagrams.
            </li>
          </ul>
          <p>
            These lessons create a strong foundation so you can interpret news
            headlines, plan for milestones like college or homeownership, and
            make informed investment choices.
          </p>
        </div>

        {/* --- FINANCE HISTORY STORIES --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Financial Stories & Case Studies from the Past
          </h2>
          <p>
            We believe that understanding <strong>past financial events</strong>{" "}
            helps us avoid repeating mistakes. FinanceBento curates{" "}
            <strong>illustrated case studies</strong> that show how human
            behavior, innovation, and policy shaped the economy:
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-xl border border-emerald-200 bg-white/70 p-4 shadow-sm">
              <h3 className="font-semibold text-emerald-900">
                Tulip Mania (1630s)
              </h3>
              <p className="text-sm">
                How speculative frenzy around flower bulbs became one of the
                first recorded market bubbles.
              </p>
            </article>
            <article className="rounded-xl border border-emerald-200 bg-white/70 p-4 shadow-sm">
              <h3 className="font-semibold text-emerald-900">
                The South-Sea Bubble (1720)
              </h3>
              <p className="text-sm">
                A lesson in unchecked speculation and poor corporate governance
                in early-capital markets.
              </p>
            </article>
            <article className="rounded-xl border border-emerald-200 bg-white/70 p-4 shadow-sm">
              <h3 className="font-semibold text-emerald-900">
                The Great Depression (1929)
              </h3>
              <p className="text-sm">
                Why diversification and emergency savings matter: the
                stock-market crash and its global aftermath.
              </p>
            </article>
            <article className="rounded-xl border border-emerald-200 bg-white/70 p-4 shadow-sm">
              <h3 className="font-semibold text-emerald-900">
                Birth of Paper Money
              </h3>
              <p className="text-sm">
                From Tang-era China to modern central banks - how banknotes
                reshaped world trade.
              </p>
            </article>
            <article className="rounded-xl border border-emerald-200 bg-white/70 p-4 shadow-sm">
              <h3 className="font-semibold text-emerald-900">
                Hyperinflation in Weimar Germany
              </h3>
              <p className="text-sm">
                A cautionary tale on money printing, price instability, and the
                importance of sound monetary policy.
              </p>
            </article>
            <article className="rounded-xl border border-emerald-200 bg-white/70 p-4 shadow-sm">
              <h3 className="font-semibold text-emerald-900">
                2008 Global Financial Crisis
              </h3>
              <p className="text-sm">
                A timeline of the mortgage meltdown, liquidity freeze, and
                lessons for future regulation.
              </p>
            </article>
          </div>
          <p>
            These stories use **timelines, infographics, and Bento-card
            summaries** to make history feel approachable, showing how similar
            patterns appear across centuries of finance.
          </p>
        </div>

        {/* --- SUSHI-THEMED INFOGRAPHICS --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Learning Finance with Sushi-Themed Infographics
          </h2>
          <p>
            Our signature style uses{" "}
            <strong>sushi rolls, bento trays, and chopsticks metaphors</strong>
            to visualize money concepts:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              Stacking sushi rolls to show{" "}
              <strong>compound growth layers</strong> over time.
            </li>
            <li>
              A bento-tray chart dividing <strong>budget categories</strong>{" "}
              into neat compartments.
            </li>
            <li>
              Soy-sauce drizzle diagrams to illustrate how{" "}
              <strong>interest rates</strong> impact loans.
            </li>
            <li>
              Chopstick ladders to represent{" "}
              <strong>debt-repayment steps</strong>.
            </li>
            <li>
              Colorful nigiri icons for <strong>assets vs. liabilities</strong>{" "}
              in a personal balance-sheet explainer.
            </li>
          </ul>
          <p>
            These visuals make abstract math less intimidating and keep the
            site’s personality fun and memorable.
          </p>
        </div>

        {/* --- AUDIENCE & USE-CASES --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Who FinanceBento is For
          </h2>
          <p>
            FinanceBento is useful to anyone who wants{" "}
            <strong>confidence with money</strong>, but especially helpful for:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Students & Young Adults</strong> - learn to budget, save
              early, and avoid debt traps.
            </li>
            <li>
              <strong>Career-starters</strong> - understand pay-stub deductions,
              set savings goals, and build emergency funds.
            </li>
            <li>
              <strong>Families</strong> - plan for kids’ education, insurance
              coverage, and retirement early.
            </li>
            <li>
              <strong>Curious history lovers</strong> - explore economic stories
              that shaped today’s markets.
            </li>
            <li>
              <strong>Teachers & Clubs</strong> - use our visuals and
              calculators as free classroom resources.
            </li>
          </ul>
        </div>

        {/* --- LITERACY TIPS --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            Financial Literacy Habits That Pay Off
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              Track expenses for at least one month to spot overspending
              categories.
            </li>
            <li>
              Set up <strong>automatic transfers</strong> to savings right after
              each payday.
            </li>
            <li>Review subscriptions quarterly and cancel unused ones.</li>
            <li>
              Build credit by paying cards in full each month and keeping
              utilization low.
            </li>
            <li>
              Review insurance policies annually to avoid gaps or over-paying.
            </li>
            <li>
              Gradually increase retirement contributions whenever you get a
              raise.
            </li>
            <li>
              Read one finance-related story each week to keep improving
              literacy.
            </li>
          </ul>
        </div>

        {/* --- COMMUNITY & DISCLAIMER --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-emerald-900">
            A Community for Curious Finance Learners
          </h2>
          <p>
            FinanceBento plans to introduce a **community space and newsletter**
            where readers can exchange tips, share personal finance wins, and
            discuss historical case-studies. Expect occasional **animated
            infographics, guest explainers, and live Q&A sessions**.
          </p>
          <p className="text-sm text-emerald-700">
            <strong>Disclaimer:</strong> All content is educational only - not
            personalized financial advice. Please consult licensed professionals
            for individual guidance.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl font-bold text-emerald-900">
          Frequently Asked Questions
        </h2>
        <dl className="mt-6 space-y-6">
          <div>
            <dt className="font-semibold">Is FinanceBento free?</dt>
            <dd className="mt-1 text-emerald-800">
              Yes. All basic lessons, calculators, and finance stories are
              completely free.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Will you add more calculators?</dt>
            <dd className="mt-1 text-emerald-800">
              Yes. We plan to add retirement-savings, inflation-adjusted goal
              calculators, and tax-estimator widgets over time.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Do you give financial advice?</dt>
            <dd className="mt-1 text-emerald-800">
              No personalized advice - we offer educational guidance only.
              Always do your own research or seek a licensed advisor.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">
              Can I share these tools at school or work?
            </dt>
            <dd className="mt-1 text-emerald-800">
              Absolutely. All calculators and infographics are free to use for
              personal learning or classroom demonstrations.
            </dd>
          </div>
        </dl>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-emerald-200 bg-emerald-50/20 py-6 text-center text-sm text-emerald-700">
        © {new Date().getFullYear()} FinanceBento • Bite-Sized Finance Lessons
        & Tools
      </footer>
    </main>
  );
}
