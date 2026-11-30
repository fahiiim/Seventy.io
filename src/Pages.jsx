import React, { useState } from 'react';
import { ArrowRight, Check, ChevronRight, Download, Play, Search } from 'lucide-react';
import {
  articles, articlePath, faqs, integrations, integrationPath, plans, solutions, solutionPath,
  stories, storyPath, templates, templatePath, tools, toolPath, webinars, webinarPath,
} from './content';
import { Link, useRoute } from './router';
import { WorkflowVisual } from './Home';
import { Button, CtaBand, EditorialCard, Eyebrow, FAQ, Glyph, Logo, PageIntro, TextLink, ToolCard } from './ui';

function Filters({ options, active, onChange, label }) {
  return <div className="tabs" aria-label={label}>{options.map((option) => <button key={option} type="button" aria-pressed={active === option} onClick={() => onChange(option)}>{option}</button>)}</div>;
}

export function Features() {
  const [group, setGroup] = useState('All tools');
  const groups = ['All tools', ...new Set(tools.map((item) => item.group))];
  const visible = group === 'All tools' ? tools : tools.filter((item) => item.group === group);
  return <>
    <PageIntro label="The platform" title="A workspace for the way your business runs." summary="Set direction, review performance, and keep weekly commitments visible with tools that work together." />
    <section className="section catalog-section"><div className="wrap"><Filters options={groups} active={group} onChange={setGroup} label="Filter tools" />
      <div className="cards-grid tools-grid">{visible.map((item) => <ToolCard key={item.slug} item={item} />)}</div>
    </div></section>
    <CtaBand />
  </>;
}

const demoSlugs = {
  accountability: 'people', processes: 'playbooks', insights: 'scorecards',
};
export const toolDemoPath = (slug) => '/workspace/' + (demoSlugs[slug] || slug);

export function Feature({ item }) {
  const related = tools.filter((other) => other.slug !== item.slug).sort((first, second) => Number(second.group === item.group) - Number(first.group === item.group)).slice(0, 3);
  return <>
    <section className="detail-hero"><div className="wrap intro-grid">
      <div><Link className="breadcrumb" to="/features">Platform <ChevronRight size={15} /> {item.name}</Link>
        <span className="glyph-box detail-icon"><Glyph name={item.icon} size={27} /></span><h1>{item.headline}</h1><p>{item.summary}</p>
        <div className="button-row"><Button to={toolDemoPath(item.slug)}>Try {item.name.toLowerCase()} <ArrowRight size={17} /></Button><Button to="/features" variant="outline">All tools</Button></div>
      </div><WorkflowVisual item={item} />
    </div></section>
    <section className="section"><div className="wrap">
      <div className="section-heading"><div><Eyebrow>First steps</Eyebrow><h2>Put {item.name.toLowerCase()} to work.</h2></div></div>
      <div className="cards-grid">{item.points.map((point) => <div className="step-card" key={point}><span className="glyph-box"><Check size={21} /></span><h3>{point}</h3></div>)}</div>
    </div></section>
    <section className="section resource-section"><div className="wrap"><div className="section-heading"><div><Eyebrow>Related tools</Eyebrow><h2>Connect the next step.</h2></div></div><div className="cards-grid">{related.map((tool) => <ToolCard key={tool.slug} item={tool} />)}</div></div></section>
    <CtaBand />
  </>;
}

export function Solutions() {
  return <>
    <PageIntro label="Solutions" title="Build a rhythm that fits the work." summary="Start with a weekly routine that matches the way you lead, plan, and make decisions." />
    <section className="section catalog-section"><div className="wrap solution-grid">{solutions.map((item) => <Link className="solution-card" key={item.slug} to={solutionPath(item.slug)}><span className="glyph-box"><Glyph name={item.icon} /></span><h2>{item.name}</h2><p>{item.summary}</p><ArrowRight size={21} /></Link>)}</div></section>
    <CtaBand />
  </>;
}

export function Solution({ item }) {
  return <>
    <PageIntro label={item.name} title={item.headline} summary={item.summary}><div className="button-row"><Button to="/demo">Explore the demo <Play size={16} /></Button><Button to="/contact" variant="outline">Contact us</Button></div></PageIntro>
    <section className="section"><div className="wrap"><div className="section-heading"><div><Eyebrow>Start here</Eyebrow><h2>Set up your first cycle.</h2></div></div>
      <div className="cards-grid">{item.steps.map((step) => <div className="step-card" key={step}><span className="glyph-box"><Check size={22} /></span><h3>{step}</h3></div>)}</div>
    </div></section>
    <section className="section resource-section"><div className="wrap"><div className="section-heading"><div><Eyebrow>Recommended tools</Eyebrow><h2>Give the routine a home.</h2></div></div><div className="cards-grid">{item.tools.map((slug) => <ToolCard key={slug} item={tools.find((tool) => tool.slug === slug)} />)}</div></div></section>
    <CtaBand />
  </>;
}

const comparison = [
  ['Vision and values', 0], ['Shared team workspace', 0], ['Meeting agenda and timer', 1], ['Weekly scorecards', 1],
  ['Quarterly priorities', 1], ['Accountability charts', 2], ['Insights and playbooks', 2], ['Client workspace previews', 3], ['Assessment templates', 3],
];
export function Pricing() {
  const [cycle, setCycle] = useState('Yearly');
  return <>
    <PageIntro label="Pricing" title="Room for the way you work." summary="Compare example plans for a single team, a growing company, or a coaching practice." />
    <section className="section catalog-section"><div className="wrap">
      <Filters options={['Yearly', 'Monthly']} active={cycle} onChange={setCycle} label="Billing cycle" />
      <div className="pricing-grid">{plans.map((plan) => <article key={plan.name} className={'price-card' + (plan.name === 'Scale' ? ' featured-plan' : '')}>
        <div><h2>{plan.name}</h2><p>{plan.note}</p></div><div className="plan-price"><strong>${cycle === 'Yearly' ? plan.yearly : plan.monthly}</strong><span>per seat / month</span></div>
        <Button to={'/signup?plan=' + plan.name.toLowerCase()} variant={plan.name === 'Scale' ? 'primary' : 'outline'}>Preview {plan.name}</Button>
        <ul>{plan.features.map((feature) => <li key={feature}><Check size={17} />{feature}</li>)}</ul>
      </article>)}</div>
      <p className="fine-print">Illustrative pricing in USD. The frontend preview does not collect payment.</p>
    </div></section>
    <section className="section resource-section"><div className="wrap"><div className="section-heading"><div><Eyebrow>Plan comparison</Eyebrow><h2>See what’s included.</h2></div></div>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Plan comparison"><table className="comparison"><thead><tr><th scope="col">Features</th>{plans.map((plan) => <th key={plan.name} scope="col">{plan.name}</th>)}</tr></thead><tbody>
        {comparison.map(([label, from]) => <tr key={label}><th scope="row">{label}</th>{plans.map((plan, index) => <td key={plan.name}>{index >= from ? <Check size={18} aria-label="Included" role="img" /> : <span aria-label="Unavailable">—</span>}</td>)}</tr>)}
      </tbody></table></div>
    </div></section>
    <section className="section"><div className="wrap faq-layout"><div><Eyebrow>Questions</Eyebrow><h2>Before you begin.</h2></div><FAQ items={faqs} /></div></section>
    <CtaBand />
  </>;
}

const collections = {
  blog: { label: 'The journal', title: 'Ideas for a better week.', summary: 'Read practical guides on planning, meetings, accountability, and measuring the work.', data: articles, path: articlePath, filter: true },
  templates: { label: 'Templates', title: 'Start with a working draft.', summary: 'Download editable worksheets for planning priorities, running a meeting, and reviewing performance.', data: templates, path: templatePath },
  webinars: { label: 'Workshops', title: 'Practice the weekly rhythm.', summary: 'Work through guided exercises using sample meeting, planning, and scorecard scenarios.', data: webinars, path: webinarPath },
  'customer-stories': { label: 'Workflow examples', title: 'See what the work looks like.', summary: 'Explore fictional scenarios that show how a team can connect its plans, meetings, and follow-up.', data: stories, path: storyPath },
};
export function Collection({ name }) {
  const collection = collections[name];
  const [category, setCategory] = useState('All');
  const visible = category === 'All' ? collection.data : collection.data.filter((item) => item.category === category);
  return <>
    <PageIntro label={collection.label} title={collection.title} summary={collection.summary} />
    <section className="section catalog-section"><div className="wrap">
      {collection.filter && <Filters options={['All', ...new Set(collection.data.map((item) => item.category))]} active={category} onChange={setCategory} label="Article categories" />}
      <div className="cards-grid">{visible.map((item) => <EditorialCard key={item.slug} item={item} to={collection.path(item.slug)} />)}</div>
    </div></section><CtaBand />
  </>;
}

export function ResourceDetail({ collectionName, item }) {
  const collection = collections[collectionName];
  const download = 'data:text/markdown;charset=utf-8,' + encodeURIComponent('# ' + item.title + '\n\n' + (item.lines || []).map((line, index) => (index + 1) + '. ' + line).join('\n') + '\n\nOwner:\nDue date:\nNotes:\n');
  return <>
    <article>
      <PageIntro label={item.category} title={item.title} summary={item.summary}>
        <Link className="breadcrumb" to={'/' + collectionName}>Back to {collection.label.toLowerCase()}</Link>
      </PageIntro>
      <section className="section reading-section"><div className="reading-wrap">
        {item.sections ? item.sections.map(([heading, copy]) => <section key={heading}><h2>{heading}</h2><p>{copy}</p></section>) : <>
          <h2>{collectionName === 'templates' ? 'Worksheet' : 'Walkthrough'}</h2><ol>{item.lines.map((line) => <li key={line}>{line}</li>)}</ol>
          {collectionName === 'templates' ? <Button to={download} download={item.slug + '.md'}>Download worksheet <Download size={17} /></Button> : <Button to="/demo">Try it in the demo <ArrowRight size={17} /></Button>}
        </>}
      </div></section>
    </article>
    <section className="section resource-section"><div className="wrap"><div className="section-heading"><div><Eyebrow>Keep exploring</Eyebrow><h2>More from {collection.label.toLowerCase()}.</h2></div></div>
      <div className="cards-grid">{collection.data.filter((other) => item.slug !== other.slug).slice(0, 3).map((other) => <EditorialCard key={other.slug} item={other} to={collection.path(other.slug)} />)}</div>
    </div></section>
  </>;
}

export function Resources() {
  return <>
    <PageIntro label="Resources" title="Make good work repeatable." summary="Find a starting point for your first meeting, your next quarterly plan, or a specific question about the operating rhythm." />
    <section className="section catalog-section"><div className="wrap solution-grid">
      {[
        ['Read the journal', 'Field guides for planning, measurement, and facilitation.', 'book', '/blog'],
        ['Download templates', 'Ready-to-edit meeting, priority, and scorecard worksheets.', 'clipboard', '/templates'],
        ['Try a workshop', 'Guided exercises with practical examples.', 'calendar', '/webinars'],
        ['Get help', 'Answers and first steps for using the demo.', 'message', '/help'],
      ].map(([name, copy, icon, to]) => <Link className="solution-card" key={to} to={to}><span className="glyph-box"><Glyph name={icon} /></span><h2>{name}</h2><p>{copy}</p><ArrowRight size={20} /></Link>)}
    </div></section>
    <section className="section resource-section"><div className="wrap"><div className="section-heading"><div><Eyebrow>The journal</Eyebrow><h2>Start with a practical guide.</h2></div><TextLink to="/blog">All articles</TextLink></div>
      <div className="cards-grid">{articles.slice(0, 3).map((item) => <EditorialCard key={item.slug} item={item} to={articlePath(item.slug)} />)}</div>
    </div></section><CtaBand />
  </>;
}

export function Integrations() {
  const [category, setCategory] = useState('All');
  const visible = category === 'All' ? integrations : integrations.filter((item) => item.category === category);
  return <>
    <PageIntro label="Integrations" title="Bring your toolkit with you." summary="Explore example connections for calendars, tasks, collaboration, and routine handoffs." />
    <section className="section catalog-section"><div className="wrap">
      <Filters options={['All', ...new Set(integrations.map((item) => item.category))]} active={category} onChange={setCategory} label="Integration categories" />
      <div className="cards-grid">{visible.map((item) => <Link className="tool-card" key={item.slug} to={integrationPath(item.slug)}>
        <span className="glyph-box integration-icon" style={{ color: item.color }}>{item.mark}</span><span className="card-category">{item.category}</span><h2>{item.name}</h2><p>{item.summary}</p><span className="card-link">See example <ArrowRight size={16} /></span>
      </Link>)}</div>
    </div></section>
  </>;
}

const integrationRecipes = {
  Calendar: ['Choose one recurring leadership meeting.', 'Decide which calendar holds the event and who maintains it.', 'Agree which changes need to be reflected in both places.'],
  Tasks: ['Pick one meeting action to send to an existing project.', 'Agree which fields to carry across, such as owner and due date.', 'Choose where completion will be tracked.'],
  Collaboration: ['Choose the team channel for weekly decisions.', 'Agree what context to share, including owners and deadlines.', 'Link teammates back to the source of the decision.'],
  Automation: ['Choose a repeatable event such as a newly assigned action.', 'Define the data required for the destination.', 'Test the handoff using sample information before connecting real data.'],
};
export function Integration({ item }) {
  return <><PageIntro label={item.category + ' integration'} title={item.name} summary={item.summary}><Link className="breadcrumb" to="/integrations">All integrations</Link></PageIntro>
    <section className="section reading-section"><div className="reading-wrap"><h2>Example setup</h2><ol>{integrationRecipes[item.category].map((step) => <li key={step}>{step}</li>)}</ol><p>Connections are illustrative in this frontend preview.</p><Button to="/demo" variant="outline">Explore the demo</Button></div></section>
  </>;
}

export function Demo() {
  return <>
    <section className="detail-hero"><div className="wrap intro-grid"><div><Eyebrow>Interactive demo</Eyebrow><h1>Try a real week with a sample team.</h1><p>Visit Northstar Studio to update a priority, run a meeting timer, log metrics, or close a to-do. Changes stay in this browser.</p>
      <div className="button-row"><Button to="/workspace">Open sample workspace <ArrowRight size={18} /></Button></div>
    </div><WorkflowVisual item={tools.find((item) => item.slug === 'meetings')} /></div></section>
    <section className="section"><div className="wrap"><div className="section-heading"><div><Eyebrow>Try it yourself</Eyebrow><h2>Pick a first task.</h2></div></div>
      <div className="cards-grid">{[
        ['Update a weekly number', '/workspace/scorecards', 'chart', 'Change a metric and see how it compares with the target.'],
        ['Run an agenda', '/workspace/meetings', 'calendar', 'Start the meeting timer and move through the agenda.'],
        ['Close a to-do', '/workspace/to-dos', 'check', 'Add or complete a task and return to it after refreshing.'],
      ].map(([title, to, icon, copy]) => <Link className="tool-card" key={to} to={to}><span className="glyph-box"><Glyph name={icon} /></span><h2>{title}</h2><p>{copy}</p><span className="card-link">Try it <ArrowRight size={16} /></span></Link>)}</div>
    </div></section>
  </>;
}

export function Help() {
  const [query, setQuery] = useState('');
  const visible = faqs.filter(([question, answer]) => (question + ' ' + answer).toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <PageIntro label="Help center" title="Find your next step." summary="Search common questions or follow a practical guide to a first workflow.">
      <label className="search-field intro-search"><Search size={20} /><input type="search" aria-label="Search help questions" placeholder="Search questions" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
    </PageIntro>
    <section className="section"><div className="wrap faq-layout"><div><Eyebrow>Help topics</Eyebrow><h2>Common questions.</h2><TextLink to="/contact">Contact us</TextLink></div><div aria-live="polite">{visible.length ? <FAQ items={visible} /> : <p>No questions match your search.</p>}</div></div></section>
    <section className="section resource-section"><div className="wrap"><div className="section-heading"><div><Eyebrow>Get started</Eyebrow><h2>Build your first routine.</h2></div></div><div className="cards-grid">{templates.map((item) => <EditorialCard key={item.slug} item={item} to={templatePath(item.slug)} />)}</div></div></section>
  </>;
}

export function About() {
  return <>
    <PageIntro label="About Seventy.io" title="Better work starts with a clearer week." summary="We designed Seventy.io around a simple idea. A team should be able to see where it’s going, what changed this week, and who owns the next step." />
    <section className="section"><div className="wrap intro-grid"><div><Eyebrow>What we believe</Eyebrow><h2>Make the important work visible.</h2><p>Good operating habits start with shared plans, useful meetings, and commitments people can revisit. Seventy.io gives those habits a home.</p><TextLink to="/features">Explore the platform</TextLink></div>
      <div className="about-manifesto">{['A shared direction', 'A regular review', 'A clear next action'].map((text, index) => <div key={text}><span className="glyph-box"><Glyph name={['compass', 'chart', 'check'][index]} /></span><strong>{text}</strong></div>)}</div>
    </div></section><CtaBand />
  </>;
}

export function Updates() {
  return <>
    <PageIntro label="Product updates" title="What’s new in Seventy.io." summary="See what you can try in the current frontend preview." />
    <section className="section reading-section"><div className="reading-wrap"><section><Eyebrow>Frontend release</Eyebrow><h2>Explore a sample workspace.</h2><p>See the weekly pulse, update scores and priorities, add actions, and use the agenda timer for a sample meeting. Demo changes stay in your browser.</p><TextLink to="/workspace">Open the workspace</TextLink></section>
      <section><h2>Take a worksheet with you.</h2><p>Download editable templates for agenda planning, quarterly priorities, and weekly scorecards.</p><TextLink to="/templates">Browse templates</TextLink></section>
    </div></section>
  </>;
}

const formCopy = {
  signup: { label: 'Get started', title: 'Start with a sample workspace.', summary: 'Preview team onboarding, then explore a workspace with example data.', action: 'Preview onboarding', complete: 'Your onboarding preview is ready.' },
  contact: { label: 'Contact', title: 'Tell us what you’re working on.', summary: 'Preview the contact flow for product, coaching, and support questions.', action: 'Preview submission', complete: 'The form submitted successfully in this preview. No message was sent.' },
  login: { label: 'Log in', title: 'Welcome to Seventy.io.', summary: 'Try the sign-in flow and open the sample workspace.', action: 'Open sign-in preview', complete: 'Your sign-in preview is ready.' },
};

export function FormPage({ kind }) {
  const { search } = useRoute();
  const plan = new URLSearchParams(search).get('plan');
  const planName = plans.find((item) => item.name.toLowerCase() === plan)?.name;
  const copy = formCopy[kind];
  const [complete, setComplete] = useState(false);
  const signup = kind === 'signup';
  const contact = kind === 'contact';
  return <section className="form-page"><div className="wrap intro-grid">
    <div className="form-hero"><Eyebrow>{copy.label}</Eyebrow><h1>{copy.title}</h1><p>{copy.summary}</p>
      <div className="form-benefit"><span className="glyph-box"><Glyph name={contact ? 'message' : 'grid'} /></span><div><strong>{contact ? 'Need an answer right now?' : 'Prefer to look around first?'}</strong><TextLink to={contact ? '/help' : '/demo'}>{contact ? 'Open the help center' : 'Explore the demo'}</TextLink></div></div>
    </div>
    <div className="form-card">
      {complete ? <div className="form-success" role="status"><span className="glyph-box"><Check size={24} /></span><h2>{copy.complete}</h2><Button to={contact ? '/help' : '/workspace'}>{contact ? 'Visit help center' : 'Open sample workspace'} <ArrowRight size={17} /></Button>{contact && <Button variant="outline" onClick={() => setComplete(false)}>Start a new message</Button>}</div> : <>
        <Logo /><h2>{signup && planName ? 'Preview ' + planName : contact ? 'Contact form' : signup ? 'Workspace setup' : 'Sign-in preview'}</h2>
        <form onSubmit={(event) => { event.preventDefault(); setComplete(true); }}>
          {(signup || contact) && <label>Full name<input autoComplete="name" name="name" placeholder="Alex Morgan" required /></label>}
          <label>Email address<input type="email" autoComplete="email" name="email" placeholder="alex@example.com" required /></label>
          {signup && <label>Company or team<input autoComplete="organization" name="organization" placeholder="Northstar Studio" required /></label>}
          {contact && <><label>Topic<select name="topic" defaultValue=""><option value="" disabled>Choose a topic</option><option>Product questions</option><option>Coaching</option><option>Support</option><option>Other</option></select></label>
            <label>Message<textarea name="message" rows={4} placeholder="How can we help?" required /></label></>}
          <Button type="submit">{copy.action} <ArrowRight size={17} /></Button>
          <p className="fine-print">{contact ? 'Preview only. Entries are cleared after submission.' : 'Sample experience. You can use an example address.'}</p>
        </form>
      </>}
    </div>
  </div></section>;
}

const policy = {
  privacy: ['Privacy for this preview', 'The Seventy.io frontend demonstrates marketing and workspace flows. Demo workspace changes are stored locally in this browser. Form entries are used only to validate and preview the form on screen.', 'To remove demo data, use Reset sample data in workspace settings or clear this site’s browser storage.'],
  terms: ['Terms for this preview', 'This is an interactive frontend demonstration. Example plans, workflows, people, and metrics illustrate how the interface works.', 'Use sample information when exploring the workspace and forms. Features such as accounts, paid plans, and integrations require connected services.'],
};
export function Policy({ kind }) {
  const [title, ...paragraphs] = policy[kind];
  return <><PageIntro label="Seventy.io" title={title} summary="Information about the browser-based demonstration." /><section className="section reading-section"><div className="reading-wrap">{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section></>;
}

export function SiteMap({ pages }) {
  return <><PageIntro label="Site map" title="Find a page." summary="Browse public pages, tools, guides, and the interactive workspace." /><section className="section catalog-section"><div className="wrap sitemap-grid">{Object.entries(pages).filter(([route]) => route !== '/sitemap').map(([to, page]) => <TextLink to={to} key={to}>{page.label}</TextLink>)}</div></section></>;
}

export function NotFound() {
  return <PageIntro label="Page not found" title="This page has moved on." summary="Use the navigation or head back home to find what you need."><div className="button-row"><Button to="/">Back home <ArrowRight size={17} /></Button><Button variant="outline" to="/resources">Browse resources</Button></div></PageIntro>;
}


