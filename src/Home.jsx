import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarDays, ChartNoAxesColumnIncreasing, Check, ChevronDown, Circle, Clock3, LayoutGrid, Plus } from 'lucide-react';
import { articles, articlePath, faqs, integrations, plans, solutions, solutionPath, tools, toolPath } from './content';
import { Link } from './router';
import { Button, CtaBand, DemoButton, EditorialCard, Eyebrow, FAQ, Glyph, Mark, Pager, TextLink, ToolCard } from './ui';

const panels = [
  { slug: 'overview', name: 'Overview', icon: 'grid' },
  { slug: 'scorecards', name: 'Scorecards', icon: 'chart' },
  { slug: 'priorities', name: 'Priorities', icon: 'target' },
  { slug: 'meetings', name: 'Meetings', icon: 'calendar' },
  { slug: 'to-dos', name: 'To-dos', icon: 'check' },
];

const weeklyValues = [
  ['Mon', 49, 30], ['Tue', 67, 48], ['Wed', 58, 39], ['Thu', 80, 54], ['Fri', 71, 51], ['Sat', 93, 64], ['Sun', 85, 60],
];

export function TrendBars() {
  return <div className="trend-bars" role="img" aria-label="Sample weekly check-ins increased from Monday to Sunday">
    <div className="trend-axis"><span>100</span><span>75</span><span>50</span><span>25</span></div>
    <div className="trend-plot">{weeklyValues.map(([day, actual, target]) => <div className="bar-group" key={day}>
      <div className="bar-pair"><i style={{ height: actual + '%' }} /><i style={{ height: target + '%' }} /></div><span>{day}</span>
    </div>)}</div>
  </div>;
}

function PreviewOverview() {
  return <>
    <div className="preview-metrics">
      <div><span>Priorities on track</span><strong>84<sup>%</sup></strong><small><ArrowUpRight size={10} /> 8% this week</small></div>
      <div><span>To-dos completed</span><strong>28<sup>/32</sup></strong><small><ArrowUpRight size={10} /> 4 this week</small></div>
      <div><span>Meeting score</span><strong>9.2<sup>/10</sup></strong><small><ArrowUpRight size={10} /> 0.5 this week</small></div>
    </div>
    <div className="preview-lower">
      <div className="preview-card preview-chart"><div className="preview-card-title"><strong>Weekly activity</strong><span><i /> Check-ins</span></div><TrendBars /></div>
      <div className="preview-card preview-priorities"><div className="preview-card-title"><strong>Top priorities</strong></div>
        {[['Launch onboarding', '72%'], ['Improve renewals', '56%'], ['Ship reporting', '88%']].map(([text, progress], index) => <div className="mini-priority" key={text}>
          <span><i className={'priority-dot tone-' + index} />{text}</span><div><i style={{ width: progress }} /></div>
        </div>)}
      </div>
    </div>
    <div className="preview-foot"><span><i /> All changes saved</span><span>Northstar Studio · Sample workspace</span></div>
  </>;
}

function PreviewList({ slug }) {
  const item = tools.find((tool) => tool.slug === slug);
  const statuses = slug === 'meetings' ? ['5 min', '10 min', '30 min', '5 min'] : ['On track', 'In review', 'On track', 'In review'];
  return <div className="preview-card preview-list">
    <div className="preview-card-title"><strong>{item.name}</strong><span>Sample {slug === 'meetings' ? 'agenda' : 'items'}</span></div>
    {item.sample.map((text, index) => <div className="preview-list-row" key={text}><Glyph name={item.icon} size={15} /><span>{text}</span><small>{statuses[index]}</small></div>)}
    <Link to={'/workspace/' + slug}>Try {item.name.toLowerCase()} in the demo <ArrowRight size={13} /></Link>
  </div>;
}

function ProductPreview() {
  const [selected, setSelected] = useState('overview');
  const current = panels.find((panel) => panel.slug === selected);
  return <div className="hero-visual">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-halo" aria-hidden="true" />
    <div className="preview-window">
      <div className="preview-top"><span><i /><i /><i /></span><span><Mark /> Northstar Studio</span><Link to="/demo" aria-label="Open interactive demo"><ArrowUpRight size={14} /></Link></div>
      <div className="preview-shell">
        <div className="preview-sidebar" aria-label="Dashboard preview views">
          <div className="preview-team"><span>N</span><span>Northstar<small>Leadership team</small></span><ChevronDown size={11} /></div>
          {panels.map(({ slug, name, icon }) => <button key={slug} onClick={() => setSelected(slug)} type="button" aria-pressed={selected === slug}><Glyph name={icon} size={14} /><span>{name}</span></button>)}
          <div className="preview-person"><span>AM</span><span>Alex Morgan</span></div>
        </div>
        <div className="preview-content">
          <div className="preview-heading"><div><span>LEADERSHIP TEAM</span><h2>{selected === 'overview' ? 'Weekly pulse' : current.name}</h2></div><span className="preview-date"><CalendarDays size={12} /> This week</span></div>
          {selected === 'overview' ? <PreviewOverview /> : <PreviewList slug={selected} />}
        </div>
      </div>
    </div>
    <div className="hero-float"><div><Check size={16} strokeWidth={3} /></div><span><strong>Priority complete</strong><small>Customer kickoff playbook</small></span><span className="float-now">Now</span></div>
    <span className="visual-caption"><span /> INTERACTIVE PRODUCT PREVIEW</span>
  </div>;
}

const focus = [
  { slug: 'scorecards', label: 'See the numbers', headline: 'Catch the signal early.', description: 'Put the measures that matter in front of the people who can act on them. Compare a result against its target and make the next decision in the same meeting.' },
  { slug: 'meetings', label: 'Run the meeting', headline: 'Give the conversation a direction.', description: 'Guide the team through a repeatable agenda. Time each section and capture follow-up while everyone is still in the room.' },
  { slug: 'priorities', label: 'Move the quarter', headline: 'Know which goals need your attention.', description: 'Give each quarterly priority a named owner. Review progress in one place and bring blocked work into the weekly conversation.' },
  { slug: 'to-dos', label: 'Follow through', headline: 'Leave with a clear next step.', description: 'Connect decisions to an owner and due date. Review incomplete work at the start of your next meeting.' },
];

export function WorkflowVisual({ item }) {
  const rows = item.sample;
  return <div className="workflow-visual">
    <div className="workflow-frame">
      <div className="workflow-top"><span className="glyph-box"><Glyph name={item.icon} /></span><div><strong>{item.name}</strong><span>Leadership team · Sample data</span></div><Link className="icon-button" to={'/workspace/' + (item.slug === 'accountability' ? 'people' : item.slug === 'processes' ? 'playbooks' : item.slug)} aria-label={'Open ' + item.name + ' demo'}><ArrowUpRight size={18} /></Link></div>
      {item.slug === 'scorecards' ? <><div className="workflow-chart-title"><strong>Weekly activity</strong><span>Last seven days</span></div><TrendBars /></> : rows.map((row, index) => <div className="workflow-row" key={row}><span className="row-icon">{index === 0 ? <Check size={15} /> : <Circle size={15} />}</span><span>{row}</span><small>{item.slug === 'meetings' ? <><Clock3 size={13} /> {[5, 10, 30, 5][index]} min</> : index === 0 ? 'Ready' : 'Next up'}</small></div>)}
      <div className="workflow-foot"><span><span className="live-dot" /> Sample workspace</span><Link to="/demo">Open demo</Link></div>
    </div>
  </div>;
}

function Spotlight() {
  const [active, setActive] = useState(0);
  const selection = focus[active];
  return <section className="section spotlight-section"><div className="wrap">
    <div className="section-heading"><div><Eyebrow>How it works</Eyebrow><h2>From plan to progress.</h2></div><p>Each step feeds the next. What you learn this week helps you decide what to do next week.</p></div>
    <div className="tabs spotlight-tabs" aria-label="Workflow examples">{focus.map((item, index) => <button key={item.slug} type="button" aria-pressed={index === active} onClick={() => setActive(index)}><Glyph name={tools.find((tool) => tool.slug === item.slug).icon} size={17} />{item.label}</button>)}</div>
    <div className="spotlight-body">
      <div className="spotlight-copy"><h3>{selection.headline}</h3><p>{selection.description}</p><TextLink to={toolPath(selection.slug)}>Explore {tools.find((item) => item.slug === selection.slug).name.toLowerCase()}</TextLink><Pager count={focus.length} index={active} onChange={setActive} /></div>
      <WorkflowVisual item={tools.find((tool) => tool.slug === selection.slug)} />
    </div>
  </div></section>;
}

function OperatingStrip() {
  return <div className="operating-strip"><div className="wrap rhythm-row">
    <span className="rhythm-label">One operating rhythm</span>
    <span><Glyph name="compass" /> Set direction</span>
    <span><Glyph name="target" /> Own the work</span>
    <span><ChartNoAxesColumnIncreasing size={22} /> Track progress</span>
    <span><LayoutGrid size={21} /> Stay aligned</span>
  </div></div>;
}

export function Home() {
  return <>
    <section className="home-hero"><div className="wrap hero-layout">
      <div className="hero-copy">
        <Eyebrow>Business operating software</Eyebrow>
        <h1>Good strategy.<br /><em>Better Mondays.</em></h1>
        <p>Bring goals, meetings, and metrics into one workspace. Give everyone a clear view of what matters and what comes next.</p>
        <div className="button-row"><Button to="/signup">Start free <ArrowRight size={19} aria-hidden="true" /></Button><DemoButton /></div>
        <div className="hero-note"><Check size={15} aria-hidden="true" /> No credit card required to explore the demo.</div>
      </div>
      <ProductPreview />
    </div></section>
    <OperatingStrip />
    <section className="section tools-section"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>The platform</Eyebrow><h2>Keep the work connected.</h2></div><p>Give direction, performance, and follow-through a shared home. Start with the tools your team uses every week.</p></div>
      <div className="cards-grid tools-grid">{tools.slice(0, 6).map((item) => <ToolCard item={item} key={item.slug} />)}</div>
      <div className="section-end"><Button to="/features" variant="outline">See all platform tools <ArrowRight size={17} /></Button></div>
    </div></section>
    <Spotlight />
    <section className="section solutions-section"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>Solutions</Eyebrow><h2>Built for the way you lead.</h2></div><p>Adapt the same operating habits to a leadership team, a growing business, or a coaching practice.</p></div>
      <div className="solution-grid">{solutions.map((item) => <Link className="solution-card" key={item.slug} to={solutionPath(item.slug)}><span className="glyph-box"><Glyph name={item.icon} /></span><h3>{item.name}</h3><p>{item.summary}</p><ArrowUpRight size={20} aria-hidden="true" /></Link>)}</div>
    </div></section>
    <section className="section integrations-band"><div className="wrap intro-grid">
      <div><Eyebrow>Integrations</Eyebrow><h2>Work with the tools you know.</h2><p>Explore how the calendar, project, and collaboration tools you already use could fit your weekly routine.</p><TextLink to="/integrations">Browse integrations</TextLink></div>
      <div className="integration-orbit">{integrations.slice(0, 6).map((item) => <Link key={item.slug} to={'/integrations/' + item.slug} className="integration-mini"><span style={{ color: item.color }}>{item.mark}</span>{item.name}</Link>)}</div>
    </div></section>
    <section className="section"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>Pricing</Eyebrow><h2>Find a plan for your team.</h2></div><p>See example tiers for different stages of your operating rhythm.</p></div>
      <div className="mini-plans">{plans.map((plan) => <Link key={plan.name} to="/pricing" className="mini-plan"><span>{plan.name}</span><strong>${plan.yearly}<small> / seat per month</small></strong><p>{plan.note}</p><ArrowUpRight size={18} aria-hidden="true" /></Link>)}</div>
    </div></section>
    <section className="section resource-section"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>The journal</Eyebrow><h2>Make a better week.</h2></div><TextLink to="/resources">Explore all resources</TextLink></div>
      <div className="cards-grid">{articles.slice(0, 3).map((item) => <EditorialCard key={item.slug} item={item} to={articlePath(item.slug)} />)}</div>
    </div></section>
    <section className="section"><div className="wrap faq-layout"><div><Eyebrow>Questions</Eyebrow><h2>Before you begin.</h2><TextLink to="/help">Visit the help center</TextLink></div><FAQ items={faqs} /></div></section>
    <CtaBand />
  </>;
}

