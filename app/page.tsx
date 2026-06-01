"use client";

import { useState } from "react";
import ScrollCanvas from "@/components/ScrollCanvas";
import { HeroScrollText, FadeUp, MagneticButton, NumberCounter } from "@/components/motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";
import assetManifest from "@/content/asset-manifest.json";
import framesManifest from "@/content/frames-manifest.json";
import { ArrowUpRight, Plus } from "lucide-react";

const images = assetManifest.images as Record<string, string>;

export default function Home() {
  const [p, setP] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <Header />

      <main>
        {/* ── Scrub-cinematic hero ───────────────────────────────── */}
        <section aria-label="Recall AI">
          <ScrollCanvas
            frameCount={framesManifest.frameCount}
            pattern={framesManifest.frameUrlTemplate}
            padLength={4}
            scrollDistance={6}
            loadingLabel="Recall AI"
            loadingVariant="L1"
            onProgress={setP}
          >
            <HeroScrollText
              progress={p}
              chapters={[
                {
                  at: 0,
                  eyebrow: "Recall AI",
                  headlineLines: ["Everything you've", "said and noted."],
                  subline: "Conversations, meetings, notes — captured the moment they happen.",
                },
                {
                  at: 0.4,
                  eyebrow: "The problem",
                  headlineLines: ["Scattered across", "a hundred apps."],
                  subline: "It's all in there somewhere. Finding it is the hard part.",
                },
                {
                  at: 0.75,
                  eyebrow: "The fix",
                  headlineLines: ["One question", "brings it back."],
                  subline: "Ask in plain language. Recall finds the exact moment — instantly.",
                  cta: { label: "Start recalling", href: "#contact" },
                },
              ] as any}
              position="bottom-left"
              textColor="#0A0A0A"
              accentColor="#2A2A2A"
              accentTextColor="#F0F0EE"
            />
          </ScrollCanvas>
        </section>

        {/* ── Features ───────────────────────────────────────────── */}
        <section id="features" className="mx-auto max-w-content px-5 py-24 md:px-8 md:py-32">
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.25em] text-ink/55">What it does</p>
            <h2 className="mt-4 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-contrast md:text-6xl">
              Search what you said, not where you said it.
            </h2>
          </FadeUp>

          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.features.map((f, i) => (
              <FadeUp key={f.title} delay={i * 0.08} className="flex h-full flex-col bg-paper p-7">
                <h3 className="font-display text-xl font-semibold tracking-tight text-contrast">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{f.body}</p>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* ── How it works ───────────────────────────────────────── */}
        <section id="how" className="hairline-t bg-surface">
          <div className="mx-auto max-w-content px-5 py-24 md:px-8 md:py-32">
            <FadeUp>
              <p className="text-xs uppercase tracking-[0.25em] text-ink/55">How it works</p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-contrast md:text-5xl">
                Three steps. Then it just remembers.
              </h2>
            </FadeUp>

            <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
              {siteConfig.steps.map((s, i) => (
                <FadeUp key={s.n} delay={i * 0.1} className="border-t border-contrast/80 pt-6">
                  <span className="font-display text-5xl font-semibold tracking-tightest text-contrast/25">
                    {s.n}
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-contrast">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">{s.body}</p>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── About narrative ────────────────────────────────────── */}
        <section id="about" className="mx-auto max-w-content px-5 py-24 md:px-8 md:py-32">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
            <FadeUp className="md:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-hairline">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images["section-about"]}
                  alt="A calm, organized workspace"
                  className="h-full w-full object-cover grayscale"
                  loading="lazy"
                />
              </div>
            </FadeUp>
            <FadeUp className="md:col-span-7">
              <p className="text-xs uppercase tracking-[0.25em] text-ink/55">
                {siteConfig.about.eyebrow}
              </p>
              <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold leading-[1.1] tracking-tightest text-contrast md:text-5xl">
                {siteConfig.about.headline}
              </h2>
              {siteConfig.about.body.map((para, i) => (
                <p key={i} className="mt-5 max-w-xl text-base leading-relaxed text-ink/75">
                  {para}
                </p>
              ))}
              <dl className="mt-10 flex gap-12">
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-ink/55">Recall speed</dt>
                  <dd className="mt-2 font-display text-4xl font-semibold tracking-tightest text-contrast">
                    <NumberCounter to={40} suffix="ms" />
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-ink/55">Apps unified</dt>
                  <dd className="mt-2 font-display text-4xl font-semibold tracking-tightest text-contrast">
                    <NumberCounter to={1} />
                  </dd>
                </div>
              </dl>
            </FadeUp>
          </div>
        </section>

        {/* ── Showcase band ──────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images["section-showcase"]}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-contrast/55" />
          <div className="relative mx-auto max-w-content px-5 py-28 md:px-8 md:py-40">
            <FadeUp>
              <p className="max-w-3xl text-balance font-display text-3xl font-medium leading-[1.15] tracking-tight text-paper md:text-5xl">
                “The thing you’re looking for already exists in your own words.
                Recall just hands it back.”
              </p>
            </FadeUp>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────────────── */}
        <section id="faq" className="mx-auto max-w-content px-5 py-24 md:px-8 md:py-32">
          <FadeUp>
            <p className="text-xs uppercase tracking-[0.25em] text-ink/55">Questions</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tightest text-contrast md:text-5xl">
              Good to know.
            </h2>
          </FadeUp>
          <div className="mt-12 max-w-3xl border-t border-hairline">
            {siteConfig.faq.map((item, i) => (
              <div key={i} className="border-b border-hairline">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-display text-lg font-medium text-contrast">{item.q}</span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-ink/60 transition-transform duration-300 ${
                      openFaq === i ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    openFaq === i ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                  }`}
                >
                  <p className="overflow-hidden text-sm leading-relaxed text-ink/75">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contact / waitlist CTA ─────────────────────────────── */}
        <section id="contact" className="relative overflow-hidden hairline-t bg-surface">
          <div className="mx-auto max-w-content px-5 py-24 md:px-8 md:py-32">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
              <FadeUp>
                <h2 className="max-w-md font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-contrast md:text-6xl">
                  Start recalling.
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-ink/75">
                  {siteConfig.contact.formNote}
                </p>
                <p className="mt-8 text-sm text-ink/60">
                  Prefer email?{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-contrast underline underline-offset-4"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
              </FadeUp>

              <FadeUp>
                {submitted ? (
                  <div className="flex h-full min-h-40 flex-col justify-center rounded-2xl border border-hairline bg-paper p-8">
                    <p className="font-display text-2xl font-semibold text-contrast">
                      You’re on the list.
                    </p>
                    <p className="mt-2 text-sm text-ink/70">
                      We’ll be in touch when your spot opens.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="flex flex-col gap-4"
                  >
                    <label className="text-sm text-ink/70" htmlFor="email">
                      Work or personal email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-full border border-hairline bg-paper px-5 py-3.5 text-base text-contrast outline-none transition-colors placeholder:text-ink/40 focus:border-contrast"
                    />
                    <MagneticButton className="self-start">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-contrast px-7 py-3.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
                      >
                        {siteConfig.cta.label}
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </MagneticButton>
                  </form>
                )}
              </FadeUp>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
