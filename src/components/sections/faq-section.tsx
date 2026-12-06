import { useState } from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { motion } from "framer-motion";
import { ArrowRight, Minus, Phone, Plus } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import { faqItems } from "@/lib/tarudhan-data";
import { reveal } from "@/lib/motion-variants";
import { SectionLabel } from "./section-label";

/* All styling is Tailwind utilities in this file; nothing for this section lives in styles.css. */

/** How many questions show before "More FAQs". The rest stay in the page (just collapsed away). */
const INITIAL = 6;

/*
 * SEO: structured data built from the SAME list the page shows, so the markup can never drift from the
 * visible text. Answers must be plain strings in tarudhan-data.ts (no JSX / HTML).
 * "<" is escaped so no answer can ever close the <script> tag early.
 */
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: String(item.answer) },
  })),
};
const faqJsonLd = JSON.stringify(faqSchema).replace(/</g, "\\u003c");

export function FAQSection() {
  const [showAll, setShowAll] = useState(false);
  const extra = faqItems.length - INITIAL;

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-secondary/45 py-16 sm:py-20 md:py-28 lg:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />

      <div className="mx-auto grid max-w-[1350px] gap-10 px-5 sm:px-8 md:gap-14 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* ---------- Left: heading ---------- */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <SectionLabel>Frequently asked questions</SectionLabel>
          {/* SEO: keyword in the H2. A real space sits between the two lines so it reads as one sentence. */}
          <h2 id="faq-heading" className="serif-display mt-4 text-balance text-[clamp(2.1rem,5.2vw,4rem)] leading-[1.04]">
            <span className="block">Tarudhan Valley FAQs:</span>{" "}
            <span className="block">any questions? We got you.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
            Straight answers about Tarudhan Valley Golf Resort in Manesar, Gurugram: homes and sizes, amenities, location, pricing and how to arrange a visit.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            {extra > 0 && (
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                aria-expanded={showAll}
                aria-controls="faq-list"
                className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-primary"
              >
                <span className="underline-offset-4 group-hover:underline">{showAll ? "Fewer FAQs" : "More FAQs"}</span>
                <ArrowRight className={`size-4 transition-transform duration-300 ${showAll ? "-rotate-90" : "group-hover:translate-x-1"}`} aria-hidden="true" />
              </button>
            )}
            <a
              href={CONTACT.phoneTel}
              aria-label={`Ask the Tarudhan Valley sales team: call ${CONTACT.phoneDisplay}`}
              className="inline-flex min-h-11 items-center gap-2 text-[15px] text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone className="size-4" aria-hidden="true" />
              Ask the sales team
            </a>
          </div>
        </motion.div>

        {/* ---------- Right: accordion ---------- */}
        <AccordionPrimitive.Root id="faq-list" type="single" collapsible defaultValue="faq-0" className="min-w-0 border-t border-foreground/25">
          {faqItems.map((item, index) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: Math.min(index, 5) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={index >= INITIAL && !showAll ? "hidden" : undefined}
            >
              <AccordionPrimitive.Item value={`faq-${index}`} className="border-b border-foreground/25">
                {/* Radix renders this Header as an <h3>, so the outline is H2 (section) then H3 (each question) */}
                <AccordionPrimitive.Header className="m-0">
                  <AccordionPrimitive.Trigger className="group flex min-h-[3.75rem] w-full items-center justify-between gap-4 py-5 text-left text-[1.0625rem] font-medium leading-snug text-foreground transition-colors hover:text-primary data-[state=open]:text-primary sm:text-lg md:py-6 md:text-[1.1875rem]">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors duration-300 group-hover:border-primary group-data-[state=open]:border-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground"
                    >
                      <Plus className="size-4 group-data-[state=open]:hidden" />
                      <Minus className="hidden size-4 group-data-[state=open]:block" />
                    </span>
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                {/* SEO: forceMount keeps EVERY answer in the page's HTML (Radix would otherwise remove closed answers
                    completely, so crawlers would only ever see the one open answer). The closed ones are hidden with CSS,
                    so visitors and screen readers still see only the open answer. Trade-off: no closing slide animation. */}
                <AccordionPrimitive.Content forceMount className="overflow-hidden data-[state=closed]:hidden data-[state=open]:animate-accordion-down">
                  <p className="max-w-2xl pb-6 pr-2 text-[0.9375rem] leading-7 text-muted-foreground sm:pr-12 md:pb-7 md:text-base md:leading-8">{item.answer}</p>
                </AccordionPrimitive.Content>
              </AccordionPrimitive.Item>
            </motion.div>
          ))}
        </AccordionPrimitive.Root>
      </div>
    </section>
  );
}