import React, { useEffect, useRef, useState } from 'react';
import {
  Activity, ArrowRight, BookOpen, CalendarDays, ChartNoAxesColumnIncreasing, Check, ChevronDown,
  ChevronLeft, ChevronRight, CircleHelp, ClipboardList, Compass, Flag, LayoutGrid, Layers3, Menu,
  MessageCircle, PanelTop, Play, Search, Sparkles, Target, Users, X,
} from 'lucide-react';
import { articles, articlePath, integrations, integrationPath, solutions, solutionPath, templates, templatePath, tools, toolPath } from './content';
import { Link, useRoute } from './router';

const iconMap = {
  activity: Activity, book: BookOpen, calendar: CalendarDays, chart: ChartNoAxesColumnIncreasing,
  check: Check, clipboard: ClipboardList, compass: Compass, flag: Flag, layers: Layers3,
  message: MessageCircle, people: Users, target: Target, sparkles: Sparkles, grid: LayoutGrid,
};
export function Glyph({ name, size = 22, ...props }) {
  const Icon = iconMap[name] || LayoutGrid;
  return <Icon size={size} aria-hidden="true" {...props} />;
}

export function Mark() {
  return <span className="mark" aria-hidden="true"><i /><b /></span>;
}

export function Logo({ to = '/' }) {
  return <Link className="logo" to={to} aria-label="Seventy.io home"><Mark /><span>seventy<span className="logo-io">.io</span></span></Link>;
}

export function Button({ to, variant = 'primary', className = '', children, ...props }) {
  const classes = 'button button-' + variant + ' ' + className;
  if (to) return <Link className={classes} to={to} {...props}>{children}</Link>;
  return <button className={classes} type="button" {...props}>{children}</button>;
}

export function Eyebrow({ children, icon }) {
  return <span className="eyebrow">{icon ? <Glyph name={icon} size={15} /> : <span className="eyebrow-dot" />}{children}</span>;
}

export function PageIntro({ label, title, summary, children }) {
  return <section className="page-intro"><div className="wrap page-intro-inner">
    <Eyebrow>{label}</Eyebrow><h1>{title}</h1><p>{summary}</p>{children}
  </div></section>;
}

export function TextLink({ to, children, ...props }) {
  return <Link className="text-link" to={to} {...props}>{children}<ArrowRight size={16} aria-hidden="true" /></Link>;
}

export function Dialog({ open, onClose, label, children }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    if (!element.open) element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      if (element.open) element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) return null;
  return <dialog ref={dialog} className="dialog" aria-label={label} onCancel={onClose} onClick={(event) => {
    if (event.target === event.currentTarget) onClose();
  }}>
    <div className="dialog-inner">
      <button type="button" className="icon-button dialog-close" aria-label="Close dialog" onClick={onClose}><X size={21} /></button>
      {children}
    </div>
  </dialog>;
}

const navGroups = {
  Platform: {
    title: 'One place for the work of running a business.',
    link: ['/features', 'Explore the platform'],
    items: [...tools.slice(0, 6).map((item) => [toolPath(item.slug), item.name, item.icon, item.group]),
      ['/integrations', 'Integrations', 'layers', 'Explore connections']],
  },
  Solutions: {
    title: 'Build a rhythm that works for your team.',
    link: ['/solutions', 'Explore solutions'],
    items: solutions.map((item) => [solutionPath(item.slug), item.name, item.icon, item.tools.length ? 'See how it works' : 'Learn more']),
  },
  Resources: {
    title: 'Practical ideas for running a better week.',
    link: ['/resources', 'Browse resources'],
    items: [
      ['/blog', 'The journal', 'book', 'Ideas and advice'], ['/templates', 'Templates', 'clipboard', 'Ready-to-use worksheets'],
      ['/webinars', 'Workshops', 'calendar', 'Guided exercises'], ['/help', 'Help center', 'message', 'Get started'],
      ['/customer-stories', 'Workflow examples', 'people', 'See the tools in use'], ['/updates', 'Product updates', 'sparkles', 'What’s new'],
    ],
  },
};

const searchItems = [
  ...Object.values(navGroups).map(({ link }) => ({ to: link[0], label: link[1], type: 'Page' })),
  ...[['/pricing', 'Pricing and plans'], ['/demo', 'Interactive demo'], ['/contact', 'Contact'], ['/about', 'About Seventy.io'], ['/help', 'Help center'],
    ['/integrations', 'Integrations'], ['/blog', 'The journal'], ['/templates', 'Templates'], ['/webinars', 'Workshops'], ['/updates', 'Product updates']]
    .map(([to, label]) => ({ to, label, type: 'Page' })),
  ...tools.map((item) => ({ to: toolPath(item.slug), label: item.name, detail: item.summary, type: 'Tool' })),
  ...solutions.map((item) => ({ to: solutionPath(item.slug), label: item.name, detail: item.summary, type: 'Solution' })),
  ...articles.map((item) => ({ to: articlePath(item.slug), label: item.title, detail: item.summary, type: 'Article' })),
  ...templates.map((item) => ({ to: templatePath(item.slug), label: item.title, detail: item.summary, type: 'Template' })),
  ...integrations.map((item) => ({ to: integrationPath(item.slug), label: item.name, detail: item.summary, type: 'Integration' })),
];

export function SiteSearch({ open, onClose }) {
  const [query, setQuery] = useState('');
  useEffect(() => { if (!open) setQuery(''); }, [open]);
  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = searchItems.filter((item) => terms.every((term) => (item.label + ' ' + item.type + ' ' + (item.detail || '')).toLowerCase().includes(term))).slice(0, 10);

  return <Dialog open={open} onClose={onClose} label="Search Seventy.io">
    <h2>Search Seventy.io</h2>
    <label className="search-field"><Search size={20} /><input autoFocus type="search" aria-label="Search pages, tools, and guides" placeholder="Search pages, tools, and guides" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
    <div className="search-results" aria-live="polite">
      {matches.length ? matches.map((item) => <Link to={item.to} key={item.to} onClick={onClose}><span>{item.label}</span><small>{item.type}</small></Link>) : <p>No matches. Try “meetings” or “scorecards”.</p>}
    </div>
  </Dialog>;
}

export function Header() {
  const { pathname } = useRoute();
  const [group, setGroup] = useState('');
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const header = useRef(null);

  useEffect(() => { setGroup(''); setMobile(false); setSearch(false); }, [pathname]);
  useEffect(() => {
    function onPointer(event) {
      if (!header.current?.contains(event.target)) { setGroup(''); setMobile(false); }
    }
    function onKey(event) {
      if (event.key === 'Escape' && !search) {
        const target = header.current?.querySelector('[data-nav-open="true"]');
        setGroup('');
        setMobile(false);
        target?.focus();
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearch(true);
        setGroup('');
        setMobile(false);
      }
    }
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [search]);

  const selected = navGroups[group];
  const closeNav = () => { setGroup(''); setMobile(false); };
  const showSearch = () => { closeNav(); setSearch(true); };
  return <>
    <div className="announcement"><span className="announcement-dot" /><Link to="/updates">New in Seventy <span>Explore the interactive workspace</span><ArrowRight size={14} aria-hidden="true" /></Link></div>
    <header className="site-header" ref={header}>
      <div className="header-inner wrap">
        <Logo />
        <nav className={'main-nav' + (mobile ? ' is-open' : '')} aria-label="Main navigation" id="main-navigation">
          {Object.keys(navGroups).map((name) => <div className="nav-item" key={name}>
            <button type="button" className="nav-trigger" aria-expanded={group === name} aria-controls={group === name ? 'navigation-panel' : undefined} data-nav-open={group === name} onClick={() => setGroup(group === name ? '' : name)}>{name}<ChevronDown size={15} aria-hidden="true" /></button>
            {group === name && <div className="mobile-sub">
              <Link to={navGroups[name].link[0]} onClick={closeNav}>{navGroups[name].link[1]}</Link>
              {navGroups[name].items.map(([to, label]) => <Link key={to} to={to} onClick={closeNav}>{label}</Link>)}
            </div>}
          </div>)}
          <Link className="nav-trigger" to="/pricing" onClick={closeNav} aria-current={pathname === '/pricing' ? 'page' : undefined}>Pricing</Link>
          <div className="mobile-actions">
            <Button to="/login" variant="outline" onClick={closeNav}>Log in</Button>
            <Button to="/signup" onClick={closeNav}>Start free</Button>
          </div>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-toggle" aria-label="Search" type="button" onClick={showSearch}><Search size={19} /></button>
          <Link className="login-link" to="/login">Log in</Link>
          <Button to="/signup" className="header-cta">Start free <ArrowRight size={16} aria-hidden="true" /></Button>
          <button type="button" className="icon-button menu-toggle" aria-controls="main-navigation" aria-expanded={mobile} data-nav-open={mobile} aria-label={mobile ? 'Close navigation' : 'Open navigation'} onClick={() => { setMobile(!mobile); setGroup(''); }}>
            {mobile ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {selected && <div className="navigation-panel wrap" id="navigation-panel">
        <div className="nav-panel-feature"><Eyebrow>{group}</Eyebrow><p>{selected.title}</p><TextLink to={selected.link[0]} onClick={closeNav}>{selected.link[1]}</TextLink></div>
        <div className="nav-panel-items">{selected.items.map(([to, label, icon, note]) => <Link key={to} to={to} onClick={closeNav}>
          <span className="glyph-box"><Glyph name={icon} size={19} /></span><span>{label}<small>{note}</small></span>
        </Link>)}</div>
      </div>}
    </header>
    <SiteSearch open={search} onClose={() => setSearch(false)} />
  </>;
}

const footerGroups = {
  Platform: [['/features', 'Platform overview'], ['/features/meetings', 'Meetings'], ['/features/scorecards', 'Scorecards'], ['/features/priorities', 'Priorities'], ['/integrations', 'Integrations'], ['/pricing', 'Pricing']],
  Resources: [['/resources', 'Resource hub'], ['/blog', 'The journal'], ['/templates', 'Templates'], ['/webinars', 'Workshops'], ['/help', 'Help center']],
  Company: [['/about', 'About us'], ['/solutions/coaches', 'For coaches'], ['/customer-stories', 'Workflow examples'], ['/updates', 'Product updates'], ['/contact', 'Contact']],
};

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-grid">
      <div className="footer-brand"><Logo /><p>A shared workspace for teams that want a clearer, more productive week.</p>
        <form className="newsletter" onSubmit={(event) => { event.preventDefault(); setSubscribed(true); }}>
          <label htmlFor="newsletter-email">Get notes from Seventy</label>
          {subscribed ? <p role="status">Preview complete. Your address wasn’t submitted.</p> : <div><input id="newsletter-email" type="email" placeholder="Your email address" required /><button aria-label="Preview newsletter signup"><ArrowRight size={18} /></button></div>}
        </form>
      </div>
      {Object.entries(footerGroups).map(([title, links]) => <div className="footer-list" key={title}><h2>{title}</h2>{links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>)}
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Seventy.io</span><div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/sitemap">Site map</Link></div></div>
  </div></footer>;
}

export function HelpWidget() {
  const [open, setOpen] = useState(false);
  const { pathname } = useRoute();
  useEffect(() => { setOpen(false); }, [pathname]);
  return <div className="help-widget">
    {open && <aside id="quick-help" className="quick-help"><div><CircleHelp size={22} /><h2>How can we help?</h2></div><p>Find a starting point or preview getting in touch.</p><Link to="/help">Browse the help center <ChevronRight size={16} /></Link><Link to="/contact">Contact Seventy.io <ChevronRight size={16} /></Link></aside>}
    <button type="button" className="help-toggle" aria-label={open ? 'Close help' : 'Open help'} aria-expanded={open} aria-controls={open ? 'quick-help' : undefined} onClick={() => setOpen(!open)}>
      {open ? <X size={22} /> : <MessageCircle size={23} />}
    </button>
  </div>;
}

export function FAQ({ items }) {
  return <div className="faq-list">{items.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={19} /></summary><p>{answer}</p></details>)}</div>;
}

export function CtaBand({ title = 'Make next week work better.', copy = 'Try it with a sample team or open the workspace and make it your own.' }) {
  return <section className="section cta-section"><div className="wrap cta-band">
    <div><Eyebrow>Get started</Eyebrow><h2>{title}</h2><p>{copy}</p></div>
    <div className="button-row"><Button to="/signup">Start free <ArrowRight size={17} /></Button><Button to="/demo" variant="light">Explore the demo</Button></div>
  </div></section>;
}

export function ToolCard({ item }) {
  return <Link className="tool-card" to={toolPath(item.slug)}><span className="glyph-box"><Glyph name={item.icon} /></span><h3>{item.name}</h3><p>{item.summary}</p><span className="card-link">Explore tool <ArrowRight size={16} /></span></Link>;
}

export function EditorialCard({ item, to }) {
  return <Link className="editorial-card" to={to}>
    <div className={'card-art art-' + item.theme} aria-hidden="true"><div className="art-orbit" /><div className="art-tile"><Glyph name={item.icon} size={46} strokeWidth={1.35} /></div></div>
    <div className="editorial-body"><div className="metadata"><span>{item.category}</span>{item.minutes && <span>{item.minutes} min read</span>}</div><h3>{item.title}</h3><p>{item.summary}</p></div>
  </Link>;
}

export function Pager({ count, index, onChange }) {
  return <div className="pager">
    <button className="icon-button" type="button" aria-label="Previous example" onClick={() => onChange((index - 1 + count) % count)}><ChevronLeft size={20} /></button>
    <span aria-live="polite">{index + 1} / {count}</span>
    <button className="icon-button" type="button" aria-label="Next example" onClick={() => onChange((index + 1) % count)}><ChevronRight size={20} /></button>
  </div>;
}

export function DemoButton({ to = '/demo' }) {
  return <Button to={to} variant="outline"><Play size={16} aria-hidden="true" /> Explore the demo</Button>;
}

