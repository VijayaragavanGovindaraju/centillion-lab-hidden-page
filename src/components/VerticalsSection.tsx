import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { IndustryDeck } from './IndustryDeck';
import { layers, siteData } from '../data/siteData';
import { MOTION_RULES, withViewTransition } from '../design/motion';
import { jumpTo, useInspector } from './inspectorActions';
import './sections-editorial.css';

const { verticals } = siteData;
const ids = verticals.map((v) => v.id);

const PRACTICE_QUOTES = [
  {
    code: 'PH',
    role: 'Pharma & Clinical Architecture',
    quote:
      'Unifying Pharma Clinical Systems and Cloud Lakehouses inside Palantir Foundry turns cohort reconciliation into auditable, GxP-ready operations.',
    outcome: '05 Foundry Layers · 100% Audit Lineage & RBAC',
  },
  {
    code: 'BF',
    role: 'BFSI Fraud & Risk Engineering',
    quote:
      'High-concurrency streaming bound directly to BFSI Risk Graphs and the Enterprise Ontology gives investigators real-time scoring with deterministic audit trails.',
    outcome: '04 Governance Pillars · 10 Core Modules',
  },
  {
    code: 'ON',
    role: 'Semantic & Kinetic Ontology',
    quote:
      'Data, Logic, Action, and Security across the 5-Layer Foundry Stack keep AIP Logic, AIP Evals, Workshop, and OSDK apps synchronized with a shared state.',
    outcome: '100% Audit Lineage & RBAC across all workspaces',
  },
] as const;

export function VerticalsSection() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [chosen, setChosen] = useState(0);
  const [hoveredCase, setHoveredCase] = useState<number>(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const reduced = Boolean(useReducedMotion());
  const inspect = useInspector();

  const change = (i: number) => {
    if (i === active) return;
    setDirection(i - active);
    setActive(i);
    setChosen(0);
    setHoveredCase(0);
  };

  const activeQuote = PRACTICE_QUOTES[quoteIdx];

  return (
    <section id="verticals" className="ds-section" aria-labelledby="industry-title">
      <div className="ds-container">
        <header data-section-motion className="ds-section-header">
          <div data-section-track className="ds-type-micro">
            <span>05 / 07 — INDUSTRY BLUEPRINTS</span>
          </div>

          <div className="ds-section-header-row">
            <h2 id="industry-title" data-section-title className="ds-type-h2">
              Architected for <em className="kw-paren">regulated</em>{' '}
              <span className="kw-circle">industries.</span>
            </h2>

            <p className="ds-type-lead ds-section-sub">
              These reference blueprints cover Pharma Clinical Systems, BFSI Risk Graphs, and the
              5-Layer Semantic &amp; Kinetic Ontology.
            </p>
          </div>
        </header>

        <div
          className="ds-vertical-tabs"
          role="tablist"
          aria-label="Industry blueprints"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              change((active + 1) % verticals.length);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              change((active - 1 + verticals.length) % verticals.length);
            }
          }}
        >
          {verticals.map((v, i) => (
            <button
              key={v.id}
              id={`tab-${v.id}`}
              type="button"
              role="tab"
              data-ds
              className="ds-chip"
              aria-selected={active === i}
              aria-controls={`panel-${v.id}`}
              onClick={() => change(i)}
            >
              <span>0{i + 1}</span>
              <span>{v.tab}</span>
            </button>
          ))}
        </div>

        <IndustryDeck
          ids={ids}
          active={active}
          direction={direction}
          select={change}
          render={(i) => {
            const v = verticals[i];
            const previewItem = v.useCases[hoveredCase] ?? v.useCases[0];
            const flowNodes = previewItem.architecture.split('→').map((s) => s.trim());

            return (
              <div>
                {/* Case-study large top visual + tag chips */}
                <div className="ds-blueprint-visual">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="ds-type-micro">{v.code}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {v.metrics.map((metric) => (
                        <span key={metric} className="ds-sticker">
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="ds-case-preview-flow">
                    {flowNodes.map((node, idx) => (
                      <span key={node} className="inline-flex items-center gap-2">
                        <span className="ds-case-preview-node">{node}</span>
                        {idx < flowNodes.length - 1 && <span aria-hidden="true">→</span>}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="ds-blueprint-card-inner">
                  <div>
                    <h3 className="ds-type-h3 mb-3">{v.headline}</h3>
                    <p className="ds-type-body mb-4">{v.summary}</p>

                    {/* Architectural metrics block */}
                    <span className="ds-type-micro block mb-2">Grounded Architecture Metrics</span>
                    <div className="ds-blueprint-results">
                      {v.metrics.map((m) => {
                        const [k, val] = m.split(':');
                        return (
                          <div key={m} className="ds-result-tile">
                            <span className="ds-type-micro block mb-1">{k}</span>
                            <strong className="font-display text-sm font-semibold">{val}</strong>
                          </div>
                        );
                      })}
                    </div>

                    <span className="ds-type-micro block mb-2">
                      Hover to preview · Click to inspect the use case
                    </span>

                    <div className="ds-case-list">
                      {v.useCases.map((item, j) => (
                        <div key={item.name} className="ds-case-item">
                          <button
                            type="button"
                            data-ds
                            data-cursor="OPEN"
                            id={`case-${v.id}${j}`}
                            className="ds-case-btn"
                            aria-haspopup="dialog"
                            aria-pressed={chosen === j}
                            onMouseEnter={() => setHoveredCase(j)}
                            onFocus={() => setHoveredCase(j)}
                            onClick={() => {
                              setChosen(j);
                              setHoveredCase(j);
                              inspect({
                                title: item.name,
                                fields: {
                                  industry: v.title,
                                  architecture: item.architecture,
                                  illustrative_impact: item.impact,
                                },
                                description: item,
                                action: {
                                  label: '[ Scope this use case ↗ ]',
                                  run: () => {
                                    document.getElementById('contact')?.dispatchEvent(
                                      new CustomEvent('scope:industry', {
                                        detail: { industry: i, useCase: item },
                                      }),
                                    );
                                    jumpTo('contact');
                                  },
                                },
                              });
                            }}
                          >
                            <span>
                              0{j + 1} / {item.name}
                            </span>
                            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="ds-layers-panel">
                    <div>
                      <span className="ds-type-micro block mb-3">
                        5-Layer Reference Architecture
                      </span>
                      <ol className="ds-layers-stack">
                        {layers.map((layer, n) => (
                          <li key={layer}>
                            <span className="ds-type-micro">
                              Layer 0{n + 1} / {layer}
                            </span>
                            <strong className="text-sm font-medium">{v.layers[n]}</strong>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <p className="text-xs leading-relaxed m-0">
                      Architectural focus: {previewItem.impact}
                    </p>
                  </div>
                </div>
              </div>
            );
          }}
        />

        {/* Testimonial / Architectural Perspective Strip with Avatar Selector */}
        <div className="ds-testimonial-strip" aria-label="Architecture perspectives by vertical">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="ds-type-micro">ARCHITECTURAL PERSPECTIVE // VERTICAL NOTES</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Select practice lead">
              {PRACTICE_QUOTES.map((q, idx) => (
                <button
                  key={q.code}
                  type="button"
                  data-ds
                  aria-pressed={quoteIdx === idx}
                  className="ds-avatar-btn"
                  onClick={() => withViewTransition(() => setQuoteIdx(idx))}
                >
                  <span className="ds-avatar-circle" aria-hidden="true">
                    {q.code}
                  </span>
                  <span>{q.role}</span>
                </button>
              ))}
            </div>
          </div>

          <motion.blockquote
            key={activeQuote.code}
            initial={reduced ? false : { opacity: 0.45, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={MOTION_RULES.spring.gentle}
            className="m-0"
          >
            <p className="font-display text-xl sm:text-3xl font-medium tracking-[-0.025em] leading-[1.2] m-0">
              “{activeQuote.quote}”
            </p>
            <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--ds-border)]">
              <span className="ds-type-micro">{activeQuote.role}</span>
              <span className="ds-type-micro">{activeQuote.outcome}</span>
            </footer>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
