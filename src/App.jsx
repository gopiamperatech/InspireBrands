import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  BadgePercent,
  BookOpen,
  Building2,
  CheckCircle2,
  Database,
  GitBranch,
  LineChart,
  ShieldCheck,
  Sparkles,
  Target,
  AlertTriangle,
  Wallet,
} from 'lucide-react';

const rawProblemRows = [
  { brand: 'Dunkin', metric: 'Sales', value: '$10,000', definition: 'Includes discounts' },
  { brand: 'BWW', metric: 'Sales', value: '$10,000', definition: 'Excludes discounts' },
];

const mappedRows = [
  { brand: 'Dunkin', raw: '$10,000', canonical: '$11,200', alignment: 82 },
  { brand: 'BWW', raw: '$10,000', canonical: '$10,000', alignment: 100 },
];

const trustRows = [
  { name: 'Dunkin POS', score: 78, status: 'Needs alignment' },
  { name: 'BWW POS', score: 92, status: 'Trusted' },
  { name: 'Baskin POS', score: 81, status: 'Moderate confidence' },
];

const discountRows = [
  { txn: 'TXN123', brand: 'Dunkin', discount: '10%', fundedBy: 'Dunkin Franchise', beneficiary: 'Customer' },
  { txn: 'TXN456', brand: 'BWW', discount: '10%', fundedBy: 'Corporate', beneficiary: 'Cross-brand' },
  { txn: 'TXN482', brand: 'Arby\'s', discount: '15%', fundedBy: 'Local Franchise', beneficiary: 'Local loyalty' },
];

const unlocks = [
  'Unified discount strategy',
  'Cross-brand loyalty',
  'Accurate franchise contribution',
  'Trusted analytics',
];

const governanceRules = [
  { rule: 'Sales must exclude discounts', status: 'Enforced', tone: 'good' },
  { rule: 'All discounts must have source attribution', status: 'Violated', tone: 'bad' },
  { rule: 'POS mapping completeness > 90%', status: 'Partial', tone: 'warn' },
];

const demoFlow = [
  {
    id: 1,
    minute: 'Minute 0–1',
    title: 'Problem Reflection',
    talkTrack:
      'Let me show you why POS cannot be the source of truth today. Same number. Different meaning. This is where governance breaks.',
    cta: 'View how the same metric means different things across brands.',
  },
  {
    id: 2,
    minute: 'Minute 1–2',
    title: 'Canonical Mapping',
    talkTrack:
      'We don’t change your systems — we align them to a standard meaning.',
    cta: 'Apply standard definition and normalize business meaning.',
  },
  {
    id: 3,
    minute: 'Minute 2–3',
    title: 'Data Trust Score',
    talkTrack:
      'Now leadership knows which data can be trusted — and which cannot.',
    cta: 'Compare confidence across POS feeds.',
  },
  {
    id: 4,
    minute: 'Minute 3–4',
    title: 'Discount Attribution',
    talkTrack:
      'Today this is invisible. Tomorrow, this becomes measurable and controllable.',
    cta: 'Track who funded the discount and who benefited.',
  },
  {
    id: 5,
    minute: 'Minute 4–5',
    title: 'Business Impact',
    talkTrack:
      'We are not solving discounting directly — we are solving the reason it cannot be solved today.',
    cta: 'Show what governance unlocks next.',
  },
];

function Card({ className = '', children }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function Button({ children, onClick, variant = 'primary', className = '', disabled = false }) {
  return (
    <button
      className={`btn ${variant === 'secondary' ? 'btn-secondary' : 'btn-primary'} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

function Badge({ children, dark = false }) {
  return <span className={`badge ${dark ? 'badge-dark' : ''}`}>{children}</span>;
}

function Progress({ value }) {
  return (
    <div className="progress">
      <div className="progress-bar" style={{ width: `${value}%` }} />
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="section-title">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
}

function ToneBadge({ tone, children }) {
  return <span className={`tone tone-${tone}`}>{children}</span>;
}

function Table({ columns, rows, renderRow }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>{rows.map(renderRow)}</tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [demoStep, setDemoStep] = useState(1);
  const [mappingApplied, setMappingApplied] = useState(false);
  const currentStep = useMemo(() => demoFlow.find((s) => s.id === demoStep), [demoStep]);

  return (
    <div className="app-shell">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      <main className="container">
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="hero-grid"
        >
          <Card className="hero-card">
            <div className="hero-content">
              <div className="hero-left">
                <div className="hero-badges">
                  <Badge dark>Client-ready demo</Badge>
                  <Badge>Governance-first</Badge>
                  <Badge>Top consulting UX</Badge>
                </div>

                <h1>Inspire Data Trust Fabric</h1>
                <p className="hero-copy">
                  From fragmented POS feeds to a trusted enterprise business truth for discounting,
                  franchise attribution, and governance-led decision making.
                </p>

                <div className="hero-stats">
                  <div className="stat-card">
                    <div className="stat-label"><Database size={16} /> POS inconsistency</div>
                    <div className="stat-value">3 brands</div>
                    <div className="stat-copy">Different definitions for the same metric</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-label"><ShieldCheck size={16} /> Trust scoring</div>
                    <div className="stat-value">78–92%</div>
                    <div className="stat-copy">Confidence in operational datasets</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-label"><Wallet size={16} /> Discount leakage</div>
                    <div className="stat-value">$2.0M</div>
                    <div className="stat-copy">Cross-brand incentive visibility gap</div>
                  </div>
                </div>
              </div>

              <div className="hero-right">
                <div className="side-title"><Target size={16} /> 5-minute executive walkthrough</div>
                <div className="step-list">
                  {demoFlow.map((step) => (
                    <button
                      key={step.id}
                      className={`step-card ${demoStep === step.id ? 'active' : ''}`}
                      onClick={() => setDemoStep(step.id)}
                    >
                      <div className="step-minute">{step.minute}</div>
                      <div className="step-title">{step.title}</div>
                      <div className="step-copy">{step.cta}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <div className="content-grid">
            <Card>
              <div className="panel-head">
                <div>
                  <div className="panel-title"><BookOpen size={18} /> Presenter talk track</div>
                  <div className="panel-subtitle">Use this verbatim in the demo.</div>
                </div>
              </div>

              <div className="current-step-box">
                <div className="eyebrow">Current step</div>
                <div className="current-step-title">{currentStep?.title}</div>
                <div className="current-step-minute">{currentStep?.minute}</div>
              </div>

              <div className="quote-box">
                <div className="quote-label"><Sparkles size={16} /> Suggested narration</div>
                <p>“{currentStep?.talkTrack}”</p>
              </div>

              <div className="two-col-actions">
                <Button variant="secondary" onClick={() => setDemoStep(Math.max(1, demoStep - 1))}>
                  Previous step
                </Button>
                <Button onClick={() => setDemoStep(Math.min(5, demoStep + 1))}>Next step</Button>
              </div>
            </Card>

            <Card>
              <div className="panel-head">
                <div>
                  <div className="panel-title"><LineChart size={18} /> Executive demo canvas</div>
                  <div className="panel-subtitle">Navigate step-by-step like a live client walkthrough.</div>
                </div>
              </div>

              <div className="tab-bar">
                {demoFlow.map((step) => (
                  <button
                    key={step.id}
                    className={`tab-pill ${demoStep === step.id ? 'active' : ''}`}
                    onClick={() => setDemoStep(step.id)}
                  >
                    {step.id}. {step.title}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={demoStep}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  {demoStep === 1 && (
                    <div className="demo-panel">
                      <SectionTitle
                        eyebrow="Minute 0–1"
                        title="Problem Reflection"
                        subtitle="Two brands. Same sales number. Different business meaning. This is why POS cannot be treated as the holy grail."
                      />
                      <Table
                        columns={['Brand', 'Metric', 'Value', 'Definition']}
                        rows={rawProblemRows}
                        renderRow={(row) => (
                          <tr key={row.brand}>
                            <td className="strong">{row.brand}</td>
                            <td>{row.metric}</td>
                            <td>{row.value}</td>
                            <td>{row.definition}</td>
                          </tr>
                        )}
                      />
                      <div className="callout warn">
                        <div className="callout-title">Same number. Different meaning.</div>
                        <div className="callout-copy">Governance breaks before analytics even begins.</div>
                      </div>
                    </div>
                  )}

                  {demoStep === 2 && (
                    <div className="demo-panel">
                      <SectionTitle
                        eyebrow="Minute 1–2"
                        title="Canonical Mapping"
                        subtitle="Normalize business meaning without changing source systems. The standard is applied through semantic mapping."
                      />
                      <div className="actions-inline">
                        <Button onClick={() => setMappingApplied(true)}>Apply Standard Definition</Button>
                        <Button variant="secondary" onClick={() => setMappingApplied(false)}>Reset View</Button>
                      </div>
                      <Table
                        columns={['Brand', 'Raw Sales', 'Adjusted Sales (Canonical)', 'Alignment']}
                        rows={mappedRows}
                        renderRow={(row) => (
                          <tr key={row.brand}>
                            <td className="strong">{row.brand}</td>
                            <td>{row.raw}</td>
                            <td>{mappingApplied ? row.canonical : '—'}</td>
                            <td>
                              <div className="align-cell">
                                <Progress value={mappingApplied ? row.alignment : 0} />
                                <span>{mappingApplied ? `${row.alignment}%` : '—'}</span>
                              </div>
                            </td>
                          </tr>
                        )}
                      />
                      <div className="callout info">
                        <div className="callout-title">We don’t change systems.</div>
                        <div className="callout-copy">We align them to a standard business meaning that leadership can trust.</div>
                      </div>
                    </div>
                  )}

                  {demoStep === 3 && (
                    <div className="demo-panel">
                      <SectionTitle
                        eyebrow="Minute 2–3"
                        title="Data Trust Score"
                        subtitle="Trust scoring turns data quality into an executive control mechanism, not just a technical report."
                      />
                      <div className="trust-grid">
                        {trustRows.map((row) => (
                          <Card key={row.name} className="mini-card">
                            <div className="trust-head">
                              <div>
                                <div className="mini-label">Dataset</div>
                                <div className="mini-title">{row.name}</div>
                              </div>
                              {row.score >= 90 ? (
                                <CheckCircle2 className="icon-good" size={18} />
                              ) : (
                                <AlertTriangle className="icon-warn" size={18} />
                              )}
                            </div>
                            <div className="trust-score">{row.score}%</div>
                            <Progress value={row.score} />
                            <div className="mini-copy">{row.status}</div>
                          </Card>
                        ))}
                      </div>
                      <div className="callout success">
                        <div className="callout-title">Leadership now sees trust, not just data.</div>
                        <div className="callout-copy">The business can decide what is safe to use and what needs remediation first.</div>
                      </div>
                    </div>
                  )}

                  {demoStep === 4 && (
                    <div className="demo-panel">
                      <SectionTitle
                        eyebrow="Minute 3–4"
                        title="Discount Attribution"
                        subtitle="Expose the funding source, beneficiary, and leakage hidden inside multi-brand franchise operations."
                      />
                      <div className="two-panel">
                        <Table
                          columns={['Transaction', 'Brand', 'Discount', 'Funded By', 'Beneficiary']}
                          rows={discountRows}
                          renderRow={(row) => (
                            <tr key={row.txn}>
                              <td className="strong">{row.txn}</td>
                              <td>{row.brand}</td>
                              <td>{row.discount}</td>
                              <td>{row.fundedBy}</td>
                              <td>{row.beneficiary}</td>
                            </tr>
                          )}
                        />
                        <div className="spotlight-card">
                          <div className="spotlight-label"><BadgePercent size={16} /> Executive spotlight</div>
                          <div className="spotlight-copy">Cross-brand discount leakage</div>
                          <div className="spotlight-value">$2.0M</div>
                          <div className="spotlight-stack">
                            <div className="spotlight-box">
                              <div className="spotlight-mini">Funding visibility</div>
                              <div>Franchise vs corporate</div>
                            </div>
                            <div className="spotlight-box">
                              <div className="spotlight-mini">Business question unlocked</div>
                              <div>Who pays, who benefits?</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {demoStep === 5 && (
                    <div className="demo-panel">
                      <SectionTitle
                        eyebrow="Minute 4–5"
                        title="Business Impact"
                        subtitle="When governance is fixed, the strategic agenda becomes executable — not hypothetical."
                      />
                      <div className="impact-grid">
                        {unlocks.map((item) => (
                          <Card key={item} className="mini-card impact-card">
                            <div className="impact-icon"><ArrowRight size={16} /></div>
                            <div className="mini-title">{item}</div>
                          </Card>
                        ))}
                      </div>
                      <div className="closing-grid">
                        <Card className="mini-card">
                          <div className="mini-title margin-bottom">Governance rules</div>
                          <div className="rules-list">
                            {governanceRules.map((item) => (
                              <div key={item.rule} className="rule-row">
                                <div>{item.rule}</div>
                                <ToneBadge tone={item.tone}>{item.status}</ToneBadge>
                              </div>
                            ))}
                          </div>
                        </Card>
                        <div className="closing-card">
                          <div className="mini-title margin-bottom">Client-ready closing line</div>
                          <p>“We are not solving discounting directly — we are solving the reason it cannot be solved today.”</p>
                          <div className="closing-meta"><Building2 size={16} /> Governance-first, franchise-aware, business-led</div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </Card>
          </div>

          <Card>
            <div className="panel-head">
              <div>
                <div className="panel-title"><GitBranch size={18} /> Solution architecture summary</div>
                <div className="panel-subtitle">The story this demo supports in the next client discussion.</div>
              </div>
            </div>
            <div className="architecture-grid">
              {[
                ['Brand POS feeds', 'Dunkin, BWW, Baskin, franchise systems'],
                ['Normalization layer', 'POS, discount, loyalty event alignment'],
                ['Canonical semantic layer', 'Standard business definitions and mappings'],
                ['Governance control tower', 'Trust scores, rules, lineage, alerts'],
                ['Business activation', 'Discounting, loyalty, analytics, future AI'],
              ].map(([title, subtitle], index) => (
                <div key={title} className="arch-card">
                  <div className="arch-index">{index + 1}</div>
                  <div className="arch-title">{title}</div>
                  <div className="arch-copy">{subtitle}</div>
                </div>
              ))}
            </div>
          </Card>
        </motion.section>
      </main>
    </div>
  );
}
