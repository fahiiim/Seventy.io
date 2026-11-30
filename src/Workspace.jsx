import React, { useEffect, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, Flag, Menu, Pause, Play,
  Plus, RotateCcw, Settings, Trash2, X,
} from 'lucide-react';
import { Link } from './router';
import { Button, Dialog, Glyph, Logo } from './ui';

export const workspaceSections = [
  ['overview', 'Overview', 'grid'], ['vision', 'Vision', 'compass'], ['priorities', 'Priorities', 'target'],
  ['scorecards', 'Scorecards', 'chart'], ['meetings', 'Meetings', 'calendar'], ['issues', 'Issues', 'flag'],
  ['to-dos', 'To-dos', 'check'], ['people', 'People', 'people'], ['feedback', '1-on-1s', 'message'],
  ['playbooks', 'Playbooks', 'book'], ['assessments', 'Assessments', 'clipboard'], ['headlines', 'Headlines', 'message'],
  ['settings', 'Settings', 'settings'],
];

const STORE_KEY = 'seventy-io.workspace.v1';
const sample = {
  name: 'Northstar Studio',
  vision: { purpose: 'Make running a small business feel more manageable for the people behind it.', values: 'Take ownership. Share the context. Keep improving.', picture: 'A dependable team with a predictable client experience and a clear path for growth.', annual: 'Shorten onboarding to seven days and improve quarterly retention.' },
  tasks: [
    { id: 't1', title: 'Send the kickoff recap', owner: 'Alex Morgan', due: '', done: false },
    { id: 't2', title: 'Review the hiring plan', owner: 'Morgan Lee', due: '', done: false },
    { id: 't3', title: 'Publish the customer kickoff checklist', owner: 'Casey Brooks', due: '', done: true },
  ],
  priorities: [
    { id: 'p1', title: 'Launch customer onboarding', owner: 'Alex Morgan', status: 'On track', progress: 72 },
    { id: 'p2', title: 'Improve renewals handoff', owner: 'Casey Brooks', status: 'Needs attention', progress: 56 },
    { id: 'p3', title: 'Ship weekly reporting', owner: 'Morgan Lee', status: 'On track', progress: 88 },
  ],
  metrics: [
    { id: 'm1', title: 'Qualified conversations', owner: 'Morgan Lee', target: 20, values: [17, 22, 24, 23], unit: '' },
    { id: 'm2', title: 'On-time delivery', owner: 'Alex Morgan', target: 95, values: [93, 94, 96, 98], unit: '%' },
    { id: 'm3', title: 'Customer health', owner: 'Casey Brooks', target: 8, values: [8.1, 8.5, 8.4, 8.7], unit: '/10' },
  ],
  issues: [
    { id: 'i1', title: 'Slow approval handoff', owner: 'Morgan Lee', priority: 'High', done: false },
    { id: 'i2', title: 'Clarify renewal ownership', owner: 'Casey Brooks', priority: 'Medium', done: false },
  ],
  people: [
    { id: 'a1', title: 'Team lead', owner: 'Alex Morgan', note: 'Owns operating priorities and delivery.' },
    { id: 'a2', title: 'Operations', owner: 'Morgan Lee', note: 'Owns processes and weekly reporting.' },
    { id: 'a3', title: 'Customer Success', owner: 'Casey Brooks', note: 'Owns onboarding and customer health.' },
  ],
  feedback: [{ id: 'f1', title: 'Working agreement check-in', owner: 'Alex Morgan', note: 'Discuss the last handoff, what could be clearer, and one next action.' }],
  playbooks: [{ id: 'b1', title: 'New customer kickoff', owner: 'Casey Brooks', note: 'Confirm the handoff, schedule a kickoff call, and document the first milestone.' }],
  headlines: [{ id: 'h1', title: 'Kickoff playbook published', owner: 'Casey Brooks', note: 'The current version is available in Playbooks for next week’s new customers.' }],
  assessments: { Direction: 4, Execution: 3, 'Team health': 4 },
  meetingNotes: '',
};

const owners = ['Alex Morgan', 'Morgan Lee', 'Casey Brooks'];
const initialState = () => structuredClone(sample);

function useWorkspace() {
  const [data, setData] = useState(initialState);
  const [storage, setStorage] = useState('loading');
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (saved) {
        try {
          const record = JSON.parse(saved);
          if (record && typeof record === 'object' && !Array.isArray(record)) setData({ ...initialState(), ...record });
        } catch {
          localStorage.removeItem(STORE_KEY);
        }
      }
      setStorage('ready');
    } catch {
      setStorage('unavailable');
    }
  }, []);
  useEffect(() => {
    if (storage !== 'ready') return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }
    catch { setStorage('unavailable'); }
  }, [data, storage]);

  const set = (field, value) => setData((previous) => ({
    ...previous, [field]: typeof value === 'function' ? value(previous[field]) : value,
  }));
  return { data, set, reset: () => setData(initialState()), storage };
}

const initials = (name) => name.split(' ').filter(Boolean).map((part) => part[0]).slice(0, 2).join('');
const makeId = () => globalThis.crypto?.randomUUID?.() ?? String(Date.now()) + Math.random();
const statusTone = (status) => status === 'Complete' || status === 'On track' ? 'good' : 'warning';

function Avatar({ name }) {
  return <span className="avatar" title={name}>{initials(name)}</span>;
}

function WorkspaceOverview({ data }) {
  const completed = data.tasks.filter((item) => item.done).length;
  const onTrack = data.priorities.filter((item) => item.status !== 'Needs attention').length;
  const issues = data.issues.filter((item) => !item.done).length;
  return <>
    <div className="workspace-greeting"><span>LEADERSHIP TEAM</span><h2>Weekly pulse</h2><p>Review the commitments and numbers that guide the team.</p></div>
    <div className="workspace-stats">
      <Link to="/workspace/priorities"><Glyph name="target" /><span>Priorities on track</span><strong>{onTrack}<small> / {data.priorities.length}</small></strong></Link>
      <Link to="/workspace/to-dos"><Glyph name="check" /><span>To-dos completed</span><strong>{completed}<small> / {data.tasks.length}</small></strong></Link>
      <Link to="/workspace/issues"><Flag size={22} /><span>Open issues</span><strong>{issues}</strong></Link>
    </div>
    <div className="workspace-columns">
      <section className="workspace-card"><div className="workspace-card-heading"><h3>Quarterly priorities</h3><Link to="/workspace/priorities">View all <ArrowRight size={15} /></Link></div>
        {data.priorities.slice(0, 5).map((item) => <div className="workspace-summary-row" key={item.id}><div><strong>{item.title}</strong><small>{item.owner}</small></div><span className={'status ' + statusTone(item.status)}>{item.status}</span></div>)}
      </section>
      <section className="workspace-card"><div className="workspace-card-heading"><h3>Latest scorecard</h3><Link to="/workspace/scorecards">View all <ArrowRight size={15} /></Link></div>
        {data.metrics.map((item) => <div className="workspace-summary-row" key={item.id}><div><strong>{item.title}</strong><small>Target {item.target}{item.unit}</small></div><span className={'status ' + (item.values.at(-1) >= item.target ? 'good' : 'warning')}>{item.values.at(-1)}{item.unit}</span></div>)}
      </section>
    </div>
    <section className="workspace-card next-meeting"><div><span className="glyph-box"><CalendarDays size={23} /></span><div><h3>Weekly leadership meeting</h3><p>Five agenda sections, from check-in to confirmed next actions.</p></div></div><Button to="/workspace/meetings" variant="outline">Open agenda <ArrowRight size={16} /></Button></section>
  </>;
}

const listModes = {
  tasks: { singular: 'to-do', action: 'Add to-do', summary: 'Capture next actions and mark them complete as the team follows through.' },
  priorities: { singular: 'priority', action: 'Add priority', summary: 'Track the outcomes your team is accountable for this quarter.' },
  issues: { singular: 'issue', action: 'Add issue', summary: 'Capture blockers and prioritize the conversations that will unblock work.' },
  people: { singular: 'seat', action: 'Add seat', summary: 'See who is accountable for each role and where responsibilities sit.' },
  feedback: { singular: 'check-in', action: 'Add check-in', summary: 'Prepare a shared prompt and capture a next step for one-on-ones.' },
  playbooks: { singular: 'playbook', action: 'Add playbook', summary: 'Write down the process a teammate needs to repeat.' },
  headlines: { singular: 'headline', action: 'Add headline', summary: 'Keep important updates in one place for the next team check-in.' },
};

function EditRecord({ mode, record, onClose, onSave }) {
  const priority = mode === 'priorities';
  const task = mode === 'tasks';
  const issue = mode === 'issues';
  return <Dialog open onClose={onClose} label={record.id ? 'Edit ' + listModes[mode].singular : listModes[mode].action}>
    <h2>{record.id ? 'Edit ' + listModes[mode].singular : listModes[mode].action}</h2>
    <form className="workspace-form" onSubmit={(event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const title = form.get('title').trim();
      if (!title) { event.currentTarget.elements.title.setCustomValidity('Enter a title.'); event.currentTarget.reportValidity(); return; }
      const entry = { ...record, id: record.id || makeId(), title, owner: form.get('owner') };
      if (priority) { entry.status = form.get('status'); entry.progress = entry.status === 'Complete' ? 100 : Number(form.get('progress')); }
      else if (task) { entry.due = form.get('due'); entry.done = record.done ?? false; }
      else if (issue) { entry.priority = form.get('priority'); entry.done = record.done ?? false; }
      else entry.note = form.get('note').trim();
      onSave(entry);
    }}>
      <label>Title<input autoFocus name="title" defaultValue={record.title} required maxLength={120} onInput={(event) => event.currentTarget.setCustomValidity('')} /></label>
      <label>Owner<select name="owner" defaultValue={record.owner || owners[0]}>{owners.map((owner) => <option key={owner}>{owner}</option>)}</select></label>
      {priority && <><label>Status<select name="status" defaultValue={record.status || 'On track'}><option>On track</option><option>Needs attention</option><option>Complete</option></select></label><label>Progress (%)<input name="progress" type="number" min="0" max="100" defaultValue={record.progress ?? 0} required /></label></>}
      {task && <label>Due date<input type="date" name="due" defaultValue={record.due} /></label>}
      {issue && <label>Priority<select name="priority" defaultValue={record.priority || 'Medium'}><option>High</option><option>Medium</option><option>Low</option></select></label>}
      {!priority && !task && !issue && <label>Notes<textarea rows={4} name="note" defaultValue={record.note} maxLength={1500} /></label>}
      <div className="button-row"><Button type="submit">Save {listModes[mode].singular}</Button><Button variant="outline" onClick={onClose}>Cancel</Button></div>
    </form>
  </Dialog>;
}

function RecordList({ mode, items, setItems }) {
  const [filter, setFilter] = useState('All');
  const [editor, setEditor] = useState(null);
  const [remove, setRemove] = useState(null);
  const canComplete = mode === 'tasks' || mode === 'issues';
  const visible = filter === 'All' ? items : items.filter((item) => item.done === (filter === 'Complete'));
  const copy = listModes[mode];
  const toggle = (id) => setItems((previous) => previous.map((item) => item.id === id ? { ...item, done: !item.done } : item));
  return <>
    <div className="workspace-view-heading"><p>{copy.summary}</p><Button onClick={() => setEditor({})}><Plus size={18} /> {copy.action}</Button></div>
    {canComplete && <div className="tabs workspace-filters" aria-label="Filter by status">{['All', 'Open', 'Complete'].map((name) => <button key={name} type="button" onClick={() => setFilter(name)} aria-pressed={name === filter}>{name}</button>)}</div>}
    <div className="workspace-card records">
      {visible.length ? visible.map((item) => <div className="record" key={item.id}>
        {canComplete ? <input className="record-check" type="checkbox" aria-label={'Mark ' + item.title + ' complete'} checked={item.done} onChange={() => toggle(item.id)} /> : <Avatar name={item.owner} />}
        <div className="record-main"><strong className={item.done ? 'done' : undefined}>{item.title}</strong><small>{[item.owner, item.due].filter(Boolean).join(' · ')}</small>{item.note && <p>{item.note}</p>}
          {mode === 'priorities' && <div className="record-progress"><progress max="100" value={item.progress} aria-label={item.title + ' progress'} /><small>{item.progress}%</small></div>}
        </div>
        {item.status && <span className={'status ' + statusTone(item.status)}>{item.status}</span>}
        {item.priority && <span className={'status ' + (item.priority === 'High' ? 'warning' : '')}>{item.priority}</span>}
        <button type="button" className="table-action" onClick={() => setEditor(item)} aria-label={'Edit ' + item.title}>Edit</button>
        <button type="button" className="icon-button delete-record" onClick={() => setRemove(item)} aria-label={'Delete ' + item.title}><Trash2 size={17} /></button>
      </div>) : <p className="empty-state">No {copy.singular}s to show.</p>}
    </div>
    {editor && <EditRecord mode={mode} record={editor} onClose={() => setEditor(null)} onSave={(entry) => {
      setItems((previous) => previous.some((item) => item.id === entry.id) ? previous.map((item) => item.id === entry.id ? entry : item) : [...previous, entry]);
      setEditor(null);
    }} />}
    <Dialog open={!!remove} onClose={() => setRemove(null)} label={'Delete ' + copy.singular}>
      <h2>Delete {copy.singular}?</h2><p>{remove?.title}</p><div className="button-row"><Button variant="danger" onClick={() => { setItems((previous) => previous.filter((item) => item.id !== remove.id)); setRemove(null); }}>Delete</Button><Button variant="outline" onClick={() => setRemove(null)}>Cancel</Button></div>
    </Dialog>
  </>;
}

function Scorecards({ metrics, setMetrics }) {
  const [editing, setEditing] = useState(null);
  return <>
    <div className="workspace-view-heading"><p>Log this week’s numbers and review them against their targets.</p></div>
    <div className="workspace-card table-scroll" role="region" aria-label="Weekly scorecard" tabIndex={0}><table className="score-table">
      <thead><tr>{['Metric', 'Owner', 'Target', 'Week 1', 'Week 2', 'Week 3', 'This week', ''].map((label) => <th scope="col" key={label}>{label || <span className="sr-only">Action</span>}</th>)}</tr></thead>
      <tbody>{metrics.map((metric) => <tr key={metric.id}><th scope="row">{metric.title}</th><td>{metric.owner}</td><td>{metric.target}{metric.unit}</td>{metric.values.map((value, index) => <td key={index}>{index === 3 ? <span className={'status ' + (value >= metric.target ? 'good' : 'warning')}>{value}{metric.unit}</span> : value + metric.unit}</td>)}<td><button type="button" className="table-action" onClick={() => setEditing(metric)} aria-label={'Update ' + metric.title}>Update</button></td></tr>)}</tbody>
    </table></div>
    <Dialog open={!!editing} onClose={() => setEditing(null)} label="Update weekly metric">
      {editing && <><h2>{editing.title}</h2><p>Target {editing.target}{editing.unit}</p><form className="workspace-form" onSubmit={(event) => {
        event.preventDefault();
        const value = Number(new FormData(event.currentTarget).get('value'));
        setMetrics((previous) => previous.map((metric) => metric.id === editing.id ? { ...metric, values: [...metric.values.slice(0, -1), value] } : metric));
        setEditing(null);
      }}><label>This week{editing.unit === '%' ? ' (%)' : ''}<input autoFocus name="value" type="number" min="0" max={editing.unit === '%' ? 100 : editing.unit === '/10' ? 10 : undefined} step={editing.unit ? '0.1' : '1'} defaultValue={editing.values.at(-1)} required /></label><Button type="submit">Save weekly number</Button></form></>}
    </Dialog>
  </>;
}

const agenda = [
  ['Check-in', 5, 'Share one win and any urgent context.'],
  ['Scorecard review', 10, 'Flag changes in performance that need a conversation.'],
  ['Quarterly priorities', 10, 'Name any commitments that need support.'],
  ['Solve issues', 30, 'Agree on the root cause, decision, and owner.'],
  ['Wrap-up', 5, 'Read back actions and their due dates.'],
];
function Meetings({ notes, setNotes }) {
  const [active, setActive] = useState(0);
  const [remaining, setRemaining] = useState(agenda[0][1] * 60);
  const [deadline, setDeadline] = useState(null);
  const [finished, setFinished] = useState(false);
  const timer = Math.floor(remaining / 60).toString().padStart(2, '0') + ':' + (remaining % 60).toString().padStart(2, '0');

  useEffect(() => {
    if (!deadline) return;
    function tick() {
      const duration = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(duration);
      if (!duration) setDeadline(null);
    }
    tick();
    const interval = setInterval(tick, 250);
    return () => clearInterval(interval);
  }, [deadline]);

  function select(index) {
    setActive(index);
    setRemaining(agenda[index][1] * 60);
    setDeadline(null);
    setFinished(false);
  }
  return <>
    <div className="workspace-view-heading"><p>Run the weekly leadership meeting with a timed agenda and shared notes.</p></div>
    <div className="workspace-columns meeting-columns">
      <section className="workspace-card"><div className="workspace-card-heading"><h3>Agenda</h3></div>{agenda.map(([label, minutes], index) => <button key={label} className="agenda-step" type="button" onClick={() => select(index)} aria-current={index === active ? 'step' : undefined}><span>{label}</span><small>{minutes} min</small></button>)}</section>
      <section className="workspace-card meeting-timer"><h3>{finished ? 'Meeting complete' : agenda[active][0]}</h3><p>{finished ? 'Review the notes and publish the follow-up in To-dos.' : agenda[active][2]}</p>
        {!finished && <><div className="timer" aria-label="Time remaining">{timer}</div>
          <div className="button-row"><Button onClick={() => setDeadline(deadline ? null : Date.now() + (remaining || agenda[active][1] * 60) * 1000)}>{deadline ? <Pause size={17} /> : <Play size={17} />}{deadline ? 'Pause' : remaining < agenda[active][1] * 60 && remaining > 0 ? 'Resume' : 'Start timer'}</Button><Button variant="outline" onClick={() => select(active)}><RotateCcw size={16} />Reset</Button></div>
        </>}
        <div className="meeting-next">{finished ? <TextLinkWorkspace to="/workspace/to-dos">Open to-dos</TextLinkWorkspace> : <button type="button" className="table-action" onClick={() => {
          if (active === agenda.length - 1) { setDeadline(null); setFinished(true); }
          else select(active + 1);
        }}>{active === agenda.length - 1 ? 'Finish meeting' : 'Next section'} <ArrowRight size={16} /></button>}</div>
      </section>
    </div>
    <section className="workspace-card workspace-note"><label>Meeting notes<textarea rows={5} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Capture decisions and next steps…" /></label></section>
  </>;
}

function TextLinkWorkspace({ to, children }) {
  return <Link className="table-action" to={to}>{children} <ArrowRight size={16} /></Link>;
}

const visionLabels = { purpose: 'Core purpose', values: 'Core values', picture: 'Three-year picture', annual: 'Annual outcomes' };
function Vision({ value, save }) {
  const [editing, setEditing] = useState(false);
  return <><div className="workspace-view-heading"><p>Connect the purpose, values, and outcomes that guide the team.</p><Button variant="outline" onClick={() => setEditing(true)}>Edit vision</Button></div>
    <div className="workspace-columns">{Object.entries(visionLabels).map(([key, label]) => <section className="workspace-card workspace-pad" key={key}><h3>{label}</h3><p>{value[key] || 'Add this part of the vision.'}</p></section>)}</div>
    <Dialog open={editing} onClose={() => setEditing(false)} label="Edit vision"><h2>Edit vision</h2><form className="workspace-form" onSubmit={(event) => {
      event.preventDefault();
      save(Object.fromEntries([...new FormData(event.currentTarget)].map(([key, text]) => [key, text.trim()])));
      setEditing(false);
    }}>{Object.entries(visionLabels).map(([key, label]) => <label key={key}>{label}<textarea name={key} rows={2} maxLength={800} defaultValue={value[key]} /></label>)}<Button type="submit">Save vision</Button></form></Dialog>
  </>;
}

function Assessments({ scores, update }) {
  return <><div className="workspace-view-heading"><p>Rate three areas of your team’s weekly operating rhythm.</p></div><div className="workspace-card workspace-pad workspace-form">
    {Object.entries(scores).map(([name, value]) => <label className="assessment-row" key={name}>{name}<input type="range" min="1" max="5" value={value} onChange={(event) => update({ ...scores, [name]: Number(event.target.value) })} /><output>{value} / 5</output></label>)}
  </div></>;
}

function WorkspaceSettings({ data, set, reset }) {
  const [confirm, setConfirm] = useState(false);
  return <><div className="workspace-view-heading"><p>Give the sample workspace a name or restore the original data.</p></div>
    <div className="workspace-card workspace-pad"><form className="workspace-form" key={data.name} onSubmit={(event) => {
      event.preventDefault();
      const field = event.currentTarget.elements.name;
      if (!field.value.trim()) { field.setCustomValidity('Enter a workspace name.'); event.currentTarget.reportValidity(); return; }
      set('name', field.value.trim());
    }}><label>Workspace name<input name="name" defaultValue={data.name} required maxLength={60} onInput={(event) => event.currentTarget.setCustomValidity('')} /></label><Button type="submit">Save name</Button></form></div>
    <div className="workspace-card workspace-pad"><h3>Sample data</h3><p>Reset the local workspace to the starting Northstar Studio example.</p><Button variant="danger" onClick={() => setConfirm(true)}>Reset sample data</Button></div>
    <Dialog open={confirm} onClose={() => setConfirm(false)} label="Reset sample data"><h2>Reset the workspace?</h2><p>This removes changes you’ve made in the sample workspace on this browser.</p><div className="button-row"><Button variant="danger" onClick={() => { reset(); setConfirm(false); }}>Reset</Button><Button variant="outline" onClick={() => setConfirm(false)}>Cancel</Button></div></Dialog>
  </>;
}

export function Workspace({ section }) {
  const { data, set, reset, storage } = useWorkspace();
  const [menu, setMenu] = useState(false);
  const [, label] = workspaceSections.find(([slug]) => slug === section);
  const listKey = section === 'to-dos' ? 'tasks' : section;

  useEffect(() => { setMenu(false); }, [section]);
  return <div className="workspace-layout">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <aside className={'workspace-sidebar' + (menu ? ' workspace-sidebar-open' : '')} id="workspace-navigation">
      <Logo /><div className="workspace-team"><span className="avatar">{initials(data.name)}</span><div><strong>{data.name}</strong><small>Sample workspace</small></div><ChevronDown size={15} /></div>
      <nav aria-label="Workspace navigation">{workspaceSections.map(([slug, name, icon]) => <Link key={slug} to={slug === 'overview' ? '/workspace' : '/workspace/' + slug} aria-current={section === slug ? 'page' : undefined} onClick={() => setMenu(false)}>{icon === 'settings' ? <Settings size={18} /> : <Glyph name={icon} size={18} />}{name}</Link>)}</nav>
      <div className="workspace-profile"><Avatar name="Alex Morgan" /><div><strong>Alex Morgan</strong><small>Leadership team</small></div></div>
    </aside>
    <div className="workspace-main">
      <header className="workspace-topbar"><button className="icon-button workspace-menu" aria-label={menu ? 'Close workspace menu' : 'Open workspace menu'} aria-expanded={menu} aria-controls="workspace-navigation" onClick={() => setMenu(!menu)} type="button">{menu ? <X size={23} /> : <Menu size={23} />}</button><h1>{label}</h1><Link to="/">Back to Seventy.io <ArrowUpRight size={17} /></Link></header>
      <main id="main-content" tabIndex={-1} className="workspace-content">
        {storage === 'unavailable' && <p role="status" className="storage-warning">Browser storage is unavailable. Changes last until you leave this page.</p>}
        {section === 'overview' && <WorkspaceOverview data={data} />}
        {section === 'vision' && <Vision value={data.vision} save={(value) => set('vision', value)} />}
        {section === 'scorecards' && <Scorecards metrics={data.metrics} setMetrics={(value) => set('metrics', value)} />}
        {section === 'meetings' && <Meetings notes={data.meetingNotes} setNotes={(value) => set('meetingNotes', value)} />}
        {section === 'assessments' && <Assessments scores={data.assessments} update={(value) => set('assessments', value)} />}
        {section === 'settings' && <WorkspaceSettings data={data} set={set} reset={reset} />}
        {listKey in listModes && <RecordList key={listKey} mode={listKey} items={data[listKey]} setItems={(value) => set(listKey, value)} />}
      </main>
    </div>
  </div>;
}

