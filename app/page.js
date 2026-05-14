"use client";

import HeroBackground from "./components/HeroBackground";
import MobileMenu from "./components/MobileMenu";
import TypewriterText from "./components/TypewriterText";
import { useScrollReveal } from "./hooks/useScrollReveal";

export default function Home() {
  const pageRef = useScrollReveal();

  return (
    <div ref={pageRef}>
      {/* ═══ Top Navigation ═══ */}
      <nav
        id="main-nav"
        className="flex justify-between items-center w-full px-margin-desktop h-20 z-50 bg-background border-b border-surface-border sticky top-0"
      >
        <a
          href="#"
          className="font-headline-lg text-headline-lg text-digital-red uppercase tracking-tighter"
        >
          AISOC.CLOUD
        </a>
        <div className="hidden md:flex items-center gap-8 font-label-caps text-label-caps uppercase">
          <a
            href="#"
            className="text-digital-red border-b-2 border-digital-red pb-1"
          >
            Home
          </a>
          <a
            href="#"
            className="text-secondary hover:text-digital-red transition-colors duration-300"
          >
            Integrations
          </a>
          <a
            href="#"
            className="text-secondary hover:text-digital-red transition-colors duration-300"
          >
            Pricing
          </a>
          <a
            href="#"
            className="text-secondary hover:text-digital-red transition-colors duration-300"
          >
            About Us
          </a>
        </div>
        <a
          href="#"
          className="hidden md:inline-flex bg-digital-red text-white font-headline-md px-6 py-2 uppercase hover:bg-white hover:text-digital-red transition-colors duration-300 btn-pulse"
        >
          REQUEST A QUOTE
        </a>
        <MobileMenu />
      </nav>

      <main>
        {/* ═══ Hero Section ═══ */}
        <section
          id="hero"
          className="relative min-h-[60vh] md:min-h-[921px] flex flex-col justify-center px-margin-desktop py-16 md:py-24 grid-bg overflow-hidden border-b border-surface-border"
        >
          {/* Canvas background effect */}
          <HeroBackground />

          {/* Scanlines overlay */}
          <div className="absolute inset-0 scanlines pointer-events-none opacity-50 z-[1]" />
          
          {/* Laser sweeper */}
          <div className="hero-scan-line" />

          <div className="relative z-10 max-w-5xl">
            <div className="flex items-start md:items-center gap-2 mb-8 text-digital-red font-code-sm text-code-sm uppercase">
              <span className="w-2 h-2 rounded-full bg-digital-red animate-pulse mt-1 md:mt-0 shrink-0" />
              <TypewriterText text="[SYS_STATUS: ACTIVE THREAT MONITORING]" delay={500} speed={30} />
            </div>

            <h1 className="font-display-lg text-display-lg md:text-[120px] leading-none mb-8 text-white uppercase break-words glitch-hover" data-text="STOP CYBER THREATS BEFORE THEY STRIKE">
              STOP CYBER THREATS{" "}
              <span className="text-digital-red block md:inline">BEFORE THEY STRIKE</span>
            </h1>

            <p className="font-body-lg text-body-lg text-secondary max-w-2xl mb-12 border-l-2 border-digital-red pl-6">
              Unparalleled performance - AI that detects threats in under 20
              seconds.
            </p>

            <div className="flex flex-wrap gap-6">
              <a
                href="#"
                className="bg-digital-red text-white font-headline-md px-8 py-4 uppercase hover:bg-white hover:text-digital-red transition-colors duration-300 btn-pulse w-full md:w-auto text-center"
              >
                VIEW ALL INTEGRATIONS
              </a>
            </div>
          </div>

          {/* Decorative Terminal Element */}
          <div className="absolute right-[64px] bottom-12 w-80 bg-surface-container-low border border-surface-border p-4 font-code-sm text-code-sm text-terminal-gray hidden lg:block z-10">
            <div><TypewriterText text="> INIT_AISOC_CORE..." delay={800} /></div>
            <div className="text-digital-red">
              <TypewriterText text="> WARNING: ANOMALY DETECTED" delay={2000} />
            </div>
            <div><TypewriterText text="> ANALYZING VECTOR..." delay={3200} /></div>
            <div className="text-threat-low">
              <TypewriterText text="> THREAT NEUTRALIZED [19.4s]" delay={4800} speed={20} />
            </div>
          </div>
        </section>

        {/* ═══ Section 1: Cybersecurity without compromise ═══ */}
        <section
          id="about"
          className="px-margin-desktop py-16 md:py-24 border-b border-surface-border bg-surface"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-[1440px] mx-auto">
            <div className="reveal-left">
              <h2 className="font-headline-lg text-headline-lg uppercase mb-8">
                Cybersecurity <br />
                without <span className="text-digital-red">compromise</span>
              </h2>
              <a
                href="#"
                className="inline-block border border-surface-border px-6 py-3 font-code-sm text-code-sm uppercase hover:border-digital-red hover:text-digital-red transition-colors w-full md:w-auto text-center"
              >
                MORE ABOUT US
              </a>
            </div>
            <div className="space-y-8 font-body-md text-secondary reveal-right">
              <p className="p-6 border border-surface-border bg-surface-container-low">
                <span className="text-digital-red font-code-sm block mb-2">
                  // OVERVIEW
                </span>
                The Artificial Intelligence Security Operation Centre (AISOC) is
                a highly advanced platform designed to assist organisations in
                detection and management of cybersecurity threats...
              </p>
              <p className="p-6 border border-digital-red bg-surface-container-low drop-shadow-[0_0_8px_rgba(255,0,0,0.15)] relative">
                <span className="absolute -top-3 left-4 bg-surface px-2 text-digital-red font-code-sm text-[10px]">
                  CRITICAL CAPABILITY
                </span>
                AISOC harnesses artificial intelligence, ML, and automation
                delivering next generation SOC operations. AISOC detects
                anomalies, insider threats, and zero-day activity in under 20
                seconds.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ Section 2: Stats ═══ */}
        <section
          id="stats"
          className="px-margin-desktop py-16 md:py-24 border-b border-surface-border grid-bg"
        >
          <div className="max-w-[1440px] mx-auto">
            <div className="mb-16 reveal">
              <h2 className="font-headline-lg text-headline-lg uppercase text-center mb-4">
                100% Compliance.{" "}
                <span className="text-digital-red block md:inline">No alert is missed</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
              <div className="border border-surface-border bg-background p-8 relative hover:border-digital-red transition-colors group card-hover">
                <div className="absolute top-0 right-0 w-8 h-8 border-l border-b border-surface-border group-hover:border-digital-red" />
                <div className="font-display-lg text-[72px] text-digital-red mb-4 mobile-stat-number leading-none">
                  94%
                </div>
                <p className="font-code-sm text-secondary uppercase">
                  AISOC boasts 94% accuracy in spotting false alarms
                </p>
              </div>
              <div className="border border-surface-border bg-background p-8 relative hover:border-digital-red transition-colors group card-hover">
                <div className="absolute top-0 right-0 w-8 h-8 border-l border-b border-surface-border group-hover:border-digital-red" />
                <div className="font-display-lg text-[72px] text-digital-red mb-4 mobile-stat-number leading-none">
                  80%
                </div>
                <p className="font-code-sm text-secondary uppercase">
                  AISOC reduces security alerts needing IT investigation by 80%
                </p>
              </div>
              <div className="border border-surface-border bg-background p-8 relative hover:border-digital-red transition-colors group card-hover">
                <div className="absolute top-0 right-0 w-8 h-8 border-l border-b border-surface-border group-hover:border-digital-red" />
                <span className="material-symbols-outlined text-[64px] text-digital-red mb-6 block mobile-stat-icon">
                  tune
                </span>
                <p className="font-code-sm text-secondary uppercase">
                  AISOC can quickly identify misconfigurations in critical
                  systems. Plus, it will assist in fine-tuning SIEM alert rules
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Section 3: Creating business value ═══ */}
        <section
          id="business-value"
          className="px-margin-desktop py-16 md:py-24 border-b border-surface-border"
        >
          <div className="max-w-[1440px] mx-auto">
            <h2 className="font-headline-lg text-headline-lg uppercase mb-16 border-b border-surface-border pb-4 reveal flex flex-col md:flex-row md:items-center">
              <span>Creating business value</span>
              <span className="text-terminal-gray text-headline-md md:ml-4 mt-2 md:mt-0">
                [SIEM FOCUS]
              </span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-surface-border reveal">
              <div className="bg-surface p-6 md:p-12">
                <p className="font-code-sm text-secondary mb-4">
                  &gt; Many companies invest in SIEM technology for
                  compliance...
                </p>
                <p className="font-code-sm text-secondary mb-4">
                  &gt; The market has been searching for an innovative solution
                  harnessing recent progress in the data science and artificial
                  intelligence fields...
                </p>
                <p className="font-code-sm text-secondary">
                  &gt; Data science cybersecurity: Security AI and automation
                  will become a vital part of businesses protecting themselves
                  from cyber-attacks...
                </p>
              </div>
              <div className="bg-surface p-6 md:p-12 flex flex-col justify-center items-start gap-8 border-t lg:border-t-0 lg:border-l border-surface-border">
                <div className="border-l-4 border-digital-red pl-6">
                  <div className="font-display-lg text-[96px] text-digital-red mobile-huge-number leading-none tracking-tight">
                    204<span className="text-headline-lg ml-2">DAYS</span>
                  </div>
                  <div className="font-code-sm text-secondary uppercase mt-2">
                    average to identify a data breach...
                  </div>
                </div>
                <div className="border-l-4 border-threat-low pl-6">
                  <div className="font-display-lg text-[96px] text-threat-low mobile-huge-number leading-none tracking-tight">
                    $1.76<span className="text-headline-lg ml-2">M</span>
                  </div>
                  <div className="font-code-sm text-secondary uppercase mt-2">
                    average savings for organisations that use security AI and
                    automation extensively...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Section 4 & 5: Partners, Frameworks, Mission ═══ */}
        <section
          id="capabilities"
          className="px-margin-desktop py-16 md:py-24 border-b border-surface-border bg-surface-container-lowest"
        >
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Needs */}
            <div className="space-y-12 reveal-left">
              <h2 className="font-headline-lg text-headline-lg uppercase">
                Meeting customer needs
              </h2>
              <div className="space-y-6 stagger-children">
                <div className="flex gap-4 items-start border border-surface-border p-6 hover:border-digital-red transition-colors card-hover">
                  <span className="material-symbols-outlined text-digital-red text-3xl shrink-0">
                    handshake
                  </span>
                  <div>
                    <h3 className="font-code-sm text-digital-red uppercase mb-2">
                      // STRATEGIC PARTNERS
                    </h3>
                    <p className="font-code-sm text-secondary">
                      We partnered with Logpoint on the integration...
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start border border-surface-border p-6 hover:border-digital-red transition-colors card-hover">
                  <span className="material-symbols-outlined text-digital-red text-3xl shrink-0">
                    account_tree
                  </span>
                  <div>
                    <h3 className="font-code-sm text-digital-red uppercase mb-2">
                      // FRAMEWORKS
                    </h3>
                    <p className="font-code-sm text-secondary">
                      AISOC uses the MITRE ATT&amp;CK framework...
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start border border-surface-border p-6 hover:border-digital-red transition-colors card-hover">
                  <span className="material-symbols-outlined text-digital-red text-3xl shrink-0">
                    psychology
                  </span>
                  <div>
                    <h3 className="font-code-sm text-digital-red uppercase mb-2">
                      // PREDICTIONS
                    </h3>
                    <p className="font-code-sm text-secondary">
                      AISOC performs a prediction for every alert using AI/ML
                      techniques...
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Mission/Vision */}
            <div className="space-y-12 reveal-right">
              <h2 className="font-headline-lg text-headline-lg uppercase">
                Core Directives
              </h2>
              <div className="bg-background border border-surface-border p-8 relative card-hover">
                <div
                  className="absolute top-0 right-0 w-16 h-16 bg-surface-border"
                  style={{
                    clipPath: "polygon(100% 0, 0 0, 100% 100%)",
                  }}
                />
                <h3 className="font-headline-md text-digital-red uppercase mb-4">
                  MISSION
                </h3>
                <p className="font-code-sm text-secondary">
                  We aim to revolutionise cybersecurity by making it universally
                  accessible...
                </p>
                <div className="w-full h-px bg-surface-border my-8" />
                <h3 className="font-headline-md text-digital-red uppercase mb-4">
                  VISION
                </h3>
                <p className="font-code-sm text-secondary">
                  We aspire to lead the way in shaping a future where
                  cybersecurity is inclusive...
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Section 6: Value Prop ═══ */}
        <section
          id="value-prop"
          className="px-margin-desktop py-16 md:py-32 border-b border-surface-border bg-digital-red text-white text-center"
        >
          <div className="max-w-4xl mx-auto reveal">
            <h2 className="font-display-lg text-display-lg uppercase mb-8 leading-tight glitch-hover" data-text="AISOC performance is unmatched">
              AISOC performance is unmatched
            </h2>
            <p className="font-code-sm text-lg uppercase bg-black/20 p-6 md:p-8 inline-block border border-black/30 text-left md:text-center">
              AISOC speeds up the investigation process and amplifies the skills
              of IT professionals... Over 90% certainty, AISOC marks these as
              anomalies...
            </p>
          </div>
        </section>

        {/* ═══ Section 8: Testimonials ═══ */}
        <section
          id="testimonials"
          className="px-margin-desktop py-16 md:py-24 border-b border-surface-border grid-bg"
        >
          <div className="max-w-[1440px] mx-auto">
            <h2 className="font-headline-lg text-headline-lg uppercase mb-16 text-center reveal">
              Intel Reports
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 stagger-children">
              <div className="bg-surface border border-surface-border p-10 relative card-hover">
                <span className="text-digital-red font-display-lg absolute -top-4 left-6 opacity-50">
                  &quot;
                </span>
                <p className="font-code-sm text-secondary mb-8 mt-4 relative z-10">
                  &quot;We are really excited that AISOC is providing API
                  integration with Guardis...&quot;
                </p>
                <div className="border-t border-surface-border pt-4">
                  <span className="font-code-sm text-white uppercase block">
                    - Guardix
                  </span>
                </div>
              </div>
              <div className="bg-surface border border-surface-border p-10 relative card-hover">
                <span className="text-digital-red font-display-lg absolute -top-4 left-6 opacity-50">
                  &quot;
                </span>
                <p className="font-code-sm text-secondary mb-8 mt-4 relative z-10">
                  &quot;METCLOUD is one of the most advanced cloud security
                  providers in the UK...&quot;
                </p>
                <div className="border-t border-surface-border pt-4">
                  <span className="font-code-sm text-white uppercase block">
                    - Ian Vickers, CEO, METCLOUD
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ═══ Footer ═══ */}
      <footer
        id="footer"
        className="flex flex-col md:flex-row justify-between items-start md:items-center w-full px-margin-desktop py-12 gap-8 bg-background border-t border-surface-border"
      >
        <div className="flex flex-col gap-4">
          <div className="font-headline-lg text-headline-lg text-digital-red uppercase tracking-tighter mb-4">
            AISOC.CLOUD
          </div>
          <p className="font-code-sm text-secondary text-xs uppercase">
            © 2026-27 AISOC. All Rights Reserved.
          </p>
          <p className="font-code-sm text-terminal-gray text-[10px] uppercase mt-4 max-w-[250px] leading-relaxed">
            This is a mockup demo landing page made by Arcnetic Private Limited for aisoc.cloud.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 w-full md:w-auto">
          <div className="flex flex-col gap-2 font-code-sm text-xs uppercase">
            <span className="text-terminal-gray mb-2">// NAVIGATION</span>
            <a
              href="#"
              className="text-secondary hover:text-digital-red transition-colors"
            >
              Home
            </a>
            <a
              href="#"
              className="text-secondary hover:text-digital-red transition-colors"
            >
              AISOC
            </a>
            <a
              href="#"
              className="text-secondary hover:text-digital-red transition-colors"
            >
              About Us
            </a>
            <a
              href="#"
              className="text-secondary hover:text-digital-red transition-colors"
            >
              Request a Quote
            </a>
            <a
              href="#"
              className="text-secondary hover:text-digital-red transition-colors"
            >
              Book a Demo
            </a>
          </div>
          <div className="flex flex-col gap-2 font-code-sm text-xs uppercase">
            <span className="text-terminal-gray mb-2">// POLICIES</span>
            <a
              href="#"
              className="text-secondary hover:text-digital-red transition-colors"
            >
              Terms and Conditions
            </a>
            <a
              href="#"
              className="text-secondary hover:text-digital-red transition-colors"
            >
              AISOC Integration Guide
            </a>
            <a
              href="#"
              className="text-secondary hover:text-digital-red transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-secondary hover:text-digital-red transition-colors"
            >
              END USER LICENSE AGREEMENT (EULA) - AISOC
            </a>
          </div>
          <div className="flex flex-col gap-2 font-code-sm text-xs uppercase sm:col-span-2 md:col-span-1">
            <span className="text-terminal-gray mb-2">// COMM LINK</span>
            <a
              href="tel:03303303040"
              className="text-secondary hover:text-digital-red transition-colors"
            >
              0330 330 3040
            </a>
            <a
              href="mailto:hello@aisoc.cloud"
              className="text-secondary hover:text-digital-red transition-colors"
            >
              hello@aisoc.cloud
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
