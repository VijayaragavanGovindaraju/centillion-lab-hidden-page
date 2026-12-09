import { useCallback, useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import { ScrollTrigger } from '../scrollMotion';
import { CapabilityBook, type CapabilityBookControls } from './CapabilityBook';
import { jumpTo, useInspector } from './inspectorActions';
import './sections-editorial.css';

const totalModules = siteData.skills.reduce((sum, group) => sum + group.items.length, 0);

const FAQ_CATEGORIES = ['General', 'Scope', 'Delivery', 'Governance', 'Legal'] as const;
type FaqCategory = (typeof FAQ_CATEGORIES)[number];

const FAQ_DATA: Record<FaqCategory, Array<{ q: string; a: string }>> = {
  General: [
    {
      q: 'Which platforms does Centillion Labs specialize in?',
      a: 'Centillion Labs is an independent implementation, architecture, and governance partner for Palantir Foundry and Palantir AIP. Our architectures map to the 5-Layer Foundry Stack, Semantic & Kinetic Ontology, 10 Core Modules, and Cloud Lakehouses.',
    },
    {
      q: 'Which industries do your blueprints target?',
      a: 'Our core practice areas focus on Pharma Clinical Systems (GxP/HIPAA), BFSI Risk Graphs (AML/KYC and underwriting), and Semantic & Kinetic Ontology operations.',
    },
  ],
  Scope: [
    {
      q: 'Can we start with a focused bootcamp before enterprise rollout?',
      a: 'Yes. Every scope moves from focused pilot validation on live data to business unit production and federated enterprise governance across all four governance pillars.',
    },
    {
      q: 'How do you connect hybrid Cloud Lakehouses without duplication?',
      a: 'We configure Data Connection Virtual Tables, HyperAuto schema synthesis, and managed Spark transforms to synchronize Foundry Datasets without creating redundant copies.',
    },
  ],
  Delivery: [
    {
      q: 'How does Centillion Labs ensure internal team ownership?',
      a: 'We pair hands-on Foundry, OSDK, Workshop, Slate, and AIP engineering with structured enablement and runbooks so internal teams own and scale the platform.',
    },
    {
      q: 'How are AIP Logic workflows validated before production?',
      a: 'Every AIP Logic workflow uses Vector Store RAG filtered by Ontology permissions, passes automated regression suites in AIP Evals, and enforces human approval gates.',
    },
  ],
  Governance: [
    {
      q: 'How are cloud compute and LLM costs governed?',
      a: 'Platform governance requires project intake triage, FinOps budget thresholds, Data Health checks, and granular attribution of Spark and model usage.',
    },
    {
      q: 'How is Zero-Trust RBAC enforced across ontologies?',
      a: 'Mandatory Access Controls, row-level security markings, IAM/SSO federation, and immutable audit logs guarantee 100% Audit Lineage & RBAC for every action.',
    },
  ],
  Legal: [
    {
      q: 'Are compliance frameworks like GxP, HIPAA, and SR 11-7 supported?',
      a: 'Yes. End-to-end Data Lineage, consent boundaries, AIP Evals traceability, and immutable audit logs are built directly into our Foundry patterns.',
    },
    {
      q: 'Are the benchmarks shown in the interactive simulator live client data?',
      a: 'Simulator scenarios are interactive architecture models designed to demonstrate resilience patterns. Palantir, Foundry, and AIP are trademarks of Palantir Technologies Inc.',
    },
  ],
};

function RollingPlusMinus({ open }: { open: boolean }) {
  return (
    <span className="ds-plusminus" data-open={open} aria-hidden="true">
      <span className="ds-plusminus-bar ds-plusminus-h" />
      <span className="ds-plusminus-bar ds-plusminus-v" />
    </span>
  );
}

export function IndexSection() {
  const inspect = useInspector();
  const reduced = Boolean(useReducedMotion());
  const bookRef = useRef<CapabilityBookControls>(null);

  const [activeDomainIndex, setActiveDomainIndex] = useState<number | null>(null);
  const [openGuarantee, setOpenGuarantee] = useState<number>(0);
  const [faqCategory, setFaqCategory] = useState<FaqCategory>('General');
  const [openFaq, setOpenFaq] = useState<number>(0);

  const handleDomainChange = useCallback((idx: number | null) => {
    setActiveDomainIndex(idx);
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh(true));
    return () => cancelAnimationFrame(raf);
  }, [activeDomainIndex, openGuarantee, faqCategory, openFaq]);

  useEffect(() => {
    const section = document.getElementById('index');
    const onOpenDomain = (event: Event) => {
      const { domainIndex } = (event as CustomEvent<{ domainIndex: number }>).detail;
      bookRef.current?.flipToDomain(domainIndex);
    };
    section?.addEventListener('book:open-domain', onOpenDomain);
    return () => section?.removeEventListener('book:open-domain', onOpenDomain);
  }, []);

  const activeFaqs = FAQ_DATA[faqCategory];

  return (
    <section
      id="index"
      className="ds-section ds-book-stage-section"
      aria-labelledby="capabilities-title"
    >
      <div className="ds-container">
        <header data-section-motion className="ds-section-header">
          <div data-section-track className="ds-type-micro">
            <span>
              06 / 07 — GREEN BOOK MATRIX · &#123;01—0{siteData.skills.length}&#125; · {totalModules}{' '}
              SPECS
            </span>
          </div>

          <div className="ds-section-header-row">
            <h2 id="capabilities-title" data-section-title className="ds-type-h2">
              All 5 Foundry layers &amp; <em className="kw-paren">10 core</em>{' '}
              <span className="kw-marker">modules.</span>
            </h2>

            <p className="ds-type-lead ds-section-sub">
              Flip through the interactive Green Book matrix or select a layer below to inspect{' '}
              Centillion Labs&apos; Foundry, Ontology, and governance architecture.
            </p>
          </div>
        </header>

        <div className="ds-book-filters" role="group" aria-label="Filter capability domains">
          <button
            id="capability-filter-all"
            type="button"
            data-ds
            className="ds-chip"
            aria-pressed={activeDomainIndex === null}
            onClick={() => bookRef.current?.flipToCover()}
          >
            All domains ({totalModules})
          </button>
          {siteData.skills.map((group, idx) => (
            <button
              key={group.domain}
              type="button"
              data-ds
              className="ds-chip"
              aria-pressed={activeDomainIndex === idx}
              onClick={() => bookRef.current?.flipToDomain(idx)}
            >
              &#123;0{idx + 1}&#125; {group.domain.replace(/^0\d \/\/ /, '')}
            </button>
          ))}
        </div>

        <CapabilityBook ref={bookRef} onDomainChange={handleDomainChange} />

        {/* Grounded Architectural Counters: 05, 10, 04 */}
        <div className="ds-award-counters" aria-label="Architecture capability counters">
          <div className="ds-award-card">
            <span className="ds-type-micro">Foundry Layers</span>
            <span className="ds-award-num">&#123;05&#125;</span>
          </div>
          <div className="ds-award-card">
            <span className="ds-type-micro">Core Modules</span>
            <span className="ds-award-num">&#123;10&#125;</span>
          </div>
          <div className="ds-award-card">
            <span className="ds-type-micro">Governance Pillars</span>
            <span className="ds-award-num">&#123;04&#125;</span>
          </div>
        </div>

        {/* Operating Guarantees: Numbered 001 / Expandable Clauses */}
        <div aria-labelledby="principles-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="ds-type-micro block mb-1">OPERATING GUARANTEES</span>
              <h3 id="principles-heading" className="ds-type-h3 m-0">
                Numbered engineering standards
              </h3>
            </div>
            <span className="ds-type-micro">001 — 00{siteData.credentials.length}</span>
          </div>

          <div className="ds-guarantee-list">
            {siteData.credentials.map((entry, idx) => {
              const [heading, detail] = entry.split(' // ');
              const isOpen = openGuarantee === idx;
              return (
                <div
                  key={entry}
                  id={`principle-${idx}`}
                  className="ds-guarantee-row"
                  data-open={isOpen}
                >
                  <button
                    type="button"
                    data-ds
                    className="ds-guarantee-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenGuarantee(isOpen ? -1 : idx)}
                  >
                    <span className="ds-type-micro">00{idx + 1} /</span>
                    <strong className="font-display text-lg sm:text-xl font-medium">
                      {heading}
                    </strong>
                    <RollingPlusMinus open={isOpen} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="ds-guarantee-panel flex flex-wrap items-center justify-between gap-4">
                          <p className="text-sm sm:text-base leading-relaxed m-0 max-w-2xl">
                            {detail}
                          </p>
                          <button
                            type="button"
                            data-ds
                            data-cursor="OPEN"
                            className="ds-btn-ghost"
                            aria-haspopup="dialog"
                            onClick={() =>
                              inspect({
                                title: heading,
                                fields: {
                                  principle_index: `00${idx + 1}`,
                                  guarantee: detail,
                                  organization: siteData.profile.name,
                                },
                                action: {
                                  label: '[ Initiate engagement ↗ ]',
                                  run: () => jumpTo('contact'),
                                },
                              })
                            }
                          >
                            <span>Inspect standard</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Categorized FAQ with Q.001 Numbering */}
        <div className="ds-faq-wrap" aria-labelledby="faq-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="ds-type-micro block mb-1">FREQUENT QUESTIONS</span>
              <h3 id="faq-heading" className="ds-type-h3 m-0">
                Architecture, scope &amp; governance index
              </h3>
            </div>
            <span className="ds-type-micro">Q.001 — Q.00{activeFaqs.length}</span>
          </div>

          <div className="ds-faq-tabs" role="tablist" aria-label="FAQ categories">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                data-ds
                className="ds-chip"
                aria-selected={faqCategory === cat}
                onClick={(e) => {
                  e.preventDefault();
                  setFaqCategory(cat);
                  setOpenFaq(0);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="ds-faq-list">
            {activeFaqs.map((item, qIdx) => {
              const isOpen = openFaq === qIdx;
              return (
                <div key={item.q} className="ds-faq-item">
                  <button
                    type="button"
                    data-ds
                    className="ds-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : qIdx)}
                  >
                    <span className="ds-type-micro">Q.00{qIdx + 1}</span>
                    <strong className="font-display text-base sm:text-lg font-medium">
                      {item.q}
                    </strong>
                    <RollingPlusMinus open={isOpen} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="ds-faq-answer">
                          <p className="ds-type-body text-sm sm:text-base m-0">{item.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
