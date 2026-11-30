export const tools = [
  { slug: 'vision', name: 'Vision', icon: 'compass', group: 'Direction', headline: 'Give everyone the same map.', summary: 'Connect your purpose and long-term targets to decisions people make every week.', points: ['Write your purpose, values, and long-term destination in one place.', 'Translate annual outcomes into priorities for the next quarter.', 'Review the plan with the team before committing to new work.'], sample: ['Core purpose', 'Three-year picture', 'Annual outcomes', 'Quarterly focus'] },
  { slug: 'priorities', name: 'Priorities', icon: 'target', group: 'Execution', headline: 'Make the quarter count.', summary: 'Give each quarterly goal an owner, clear milestones, and a status your whole team can see.', points: ['Choose a small number of measurable outcomes.', 'Name the person accountable for each result.', 'Update status weekly and discuss goals that need attention.'], sample: ['Launch customer onboarding', 'Publish pricing guide', 'Improve renewal handoff'] },
  { slug: 'scorecards', name: 'Scorecards', icon: 'chart', group: 'Performance', headline: 'See what changed this week.', summary: 'Track the numbers that drive performance and catch small changes before they become big surprises.', points: ['Pick leading measures and assign a metric owner.', 'Set a target and compare results week by week.', 'Turn an exception into an issue for the next meeting.'], sample: ['Qualified conversations', 'On-time delivery', 'Customer health'] },
  { slug: 'meetings', name: 'Meetings', icon: 'calendar', group: 'Execution', headline: 'Give every meeting a job.', summary: 'Start with a shared agenda and leave with decisions, owners, and follow-up.', points: ['Build a repeatable agenda with a time box for each section.', 'Review scorecards and priorities together.', 'Capture decisions and to-dos as the conversation happens.'], sample: ['Check-in', 'Review the numbers', 'Solve issues', 'Confirm actions'] },
  { slug: 'issues', name: 'Issues', icon: 'flag', group: 'Execution', headline: 'Solve the issue behind the issue.', summary: 'Keep a shared queue of obstacles, prioritize the ones that matter, and record what you decide.', points: ['Capture the issue when it comes up.', 'Rank by impact before the meeting.', 'Name the root cause and give the next action an owner.'], sample: ['Slow approval handoff', 'Unclear renewal ownership', 'Duplicate intake forms'] },
  { slug: 'to-dos', name: 'To-dos', icon: 'check', group: 'Execution', headline: 'Close the loop on commitments.', summary: 'Give every action an owner and a due date, then check progress in one shared list.', points: ['Write actions that are small enough to complete in a week.', 'Check owner and due date before closing a meeting.', 'Bring overdue actions back into the next conversation.'], sample: ['Send kickoff notes', 'Review hiring plan', 'Update onboarding checklist'] },
  { slug: 'accountability', name: 'Accountability Chart', icon: 'people', group: 'People', headline: 'Make ownership visible.', summary: 'Define the seats, responsibilities, and reporting lines that make your team work.', points: ['Document seats by responsibility before attaching names.', 'Give each seat a short list of accountable outcomes.', 'Revisit your chart when new priorities change the team structure.'], sample: ['Leadership', 'Operations', 'Customer Success'] },
  { slug: 'feedback', name: 'Feedback & 1-on-1s', icon: 'message', group: 'People', headline: 'Make time for better conversations.', summary: 'Use consistent prompts, agreed actions, and regular check-ins to support your people.', points: ['Give both participants time to prepare.', 'Use examples and agree on one actionable next step.', 'Review commitments at the next conversation.'], sample: ['Recent wins', 'Support needed', 'Growth commitment'] },
  { slug: 'processes', name: 'Playbooks', icon: 'book', group: 'Knowledge', headline: 'Make good work repeatable.', summary: 'Document the important steps, handoffs, and decisions that keep everyday work predictable.', points: ['Start with a high-frequency process with unclear handoffs.', 'Write the shortest guide that a teammate can follow.', 'Assign a maintainer and schedule a periodic review.'], sample: ['New customer kickoff', 'Weekly metrics review', 'Quarterly planning'] },
  { slug: 'assessments', name: 'Assessments', icon: 'clipboard', group: 'Performance', headline: 'Find the next place to improve.', summary: 'Use a repeatable team health check to identify gaps and decide which change to make first.', points: ['Gather independent input before discussing results.', 'Compare the themes, then choose one improvement.', 'Check the same signals again at the end of the quarter.'], sample: ['Direction', 'Execution', 'Team health'] },
  { slug: 'insights', name: 'Insights', icon: 'activity', group: 'Performance', headline: 'Read the patterns behind the numbers.', summary: 'Review metrics, meeting follow-through, and priorities together to see where execution needs attention.', points: ['Compare recent results against a meaningful baseline.', 'Review stalled priorities and overdue actions alongside KPIs.', 'Share a short summary with the people who can act on it.'], sample: ['Performance trend', 'Priority completion', 'Follow-through'] },
  { slug: 'headlines', name: 'Headlines', icon: 'message', group: 'People', headline: 'Get the right news to the right people.', summary: 'Give teams a shared place for wins, risks, and updates that need their attention.', points: ['Choose the audience for each update.', 'Keep context short and state what people should do next.', 'Bring unresolved announcements into the meeting agenda.'], sample: ['Customer win', 'New teammate', 'Launch update'] },
];

export const solutions = [
  { slug: 'leadership-teams', name: 'Leadership teams', icon: 'compass', headline: 'Give strategy a weekly rhythm.', summary: 'Keep goals, numbers, and decisions visible to the people responsible for moving the business forward.', tools: ['vision', 'scorecards', 'priorities'], steps: ['Agree on a clear picture of success.', 'Assign owners for measures and priorities.', 'Run a weekly review that ends with decisions.'] },
  { slug: 'growing-businesses', name: 'Growing businesses', icon: 'activity', headline: 'Build habits that grow with you.', summary: 'Give teams a shared way to plan, meet, and follow through as more people join the business.', tools: ['accountability', 'meetings', 'processes'], steps: ['Clarify responsibilities before adding complexity.', 'Document the handoffs that cause the most rework.', 'Create a meeting rhythm people can sustain.'] },
  { slug: 'coaches', name: 'Coaches & advisors', icon: 'people', headline: 'Keep the work moving between sessions.', summary: 'Give client teams a workspace for plans, commitments, and practical follow-through between coaching conversations.', tools: ['vision', 'priorities', 'assessments'], steps: ['Set a baseline with a team assessment.', 'Capture quarter goals together during your session.', 'Review progress and surface obstacles at the next check-in.'] },
  { slug: 'operating-systems', name: 'Operating systems', icon: 'layers', headline: 'Put your operating system to work.', summary: 'Use a flexible set of tools for quarterly planning, weekly meetings, and measurement across operating frameworks.', tools: ['vision', 'meetings', 'scorecards'], steps: ['Map your existing plan and meeting cycle.', 'Give each practice a home in the workspace.', 'Review the health of the system every quarter.'] },
];

export const articles = [
  { slug: 'weekly-meeting-agenda', title: 'A weekly meeting worth keeping', category: 'Meetings', minutes: 5, theme: 'pine', icon: 'calendar', summary: 'A practical agenda for moving from status updates to decisions your team can act on.', sections: [
    ['Start with a decision-oriented agenda', 'Open with a quick check-in, review exceptions in the numbers, then spend most of the meeting on the decisions that require the team. Make updates available before the meeting so everyone has the same context.'],
    ['Time-box the conversation', 'Try five minutes to check in, ten to review measures, ten to review priorities, and thirty to solve issues. Save a few minutes at the end to read back owners and deadlines.'],
    ['Use the same closing question every week', 'Ask each owner to say what they will do and when, then start the next meeting by reviewing those commitments. Over a few weeks, the team can see which decisions consistently turn into action.'],
  ] },
  { slug: 'scorecard-that-works', title: 'Build a scorecard your team will actually use', category: 'Performance', minutes: 6, theme: 'sky', icon: 'chart', summary: 'Choose numbers that prompt action, assign owners, and make the weekly review useful.', sections: [
    ['Choose measures with a short feedback loop', 'A useful weekly measure changes often enough to guide action. New qualified conversations or onboarding milestones completed can tell you earlier whether the team is on course.'],
    ['Put targets and owners in the same place', 'Give each measure a clear definition, target, and single owner. If the owner cannot explain how the number is collected, simplify the definition or choose a more reliable signal.'],
    ['Turn misses into decisions', 'Flag results outside the expected range. Ask whether the change is an anomaly, an emerging pattern, or an issue the team can solve this week. Write follow-up actions where everyone can see them.'],
  ] },
  { slug: 'quarterly-planning', title: 'Turn a quarterly plan into weekly action', category: 'Planning', minutes: 7, theme: 'lime', icon: 'target', summary: 'Break down a big outcome into visible milestones, one owner, and a cadence your team can keep.', sections: [
    ['Begin with an outcome', 'Describe what will be true by the end of the quarter. An outcome like “first-value time falls from ten days to seven” gives the team room to decide how to do the work.'],
    ['Put milestones on the calendar', 'Choose two or three checkpoints that show tangible progress. Ask the owner to flag dependencies early and agree on when they need a decision from the rest of the team.'],
    ['Review the evidence each week', 'Record whether each priority is on track and point to the evidence. If it needs attention, add a specific issue for the next meeting and agree on who will unblock it.'],
  ] },
  { slug: 'clear-accountability', title: 'What clear accountability looks like', category: 'People', minutes: 4, theme: 'cream', icon: 'people', summary: 'Design seats around outcomes and make handoffs easy to understand.', sections: [
    ['Define responsibility before adding names', 'List the work the business needs to do, then group related outcomes into seats. A seat should name the decisions and results it owns.'],
    ['Make handoffs explicit', 'Write what the receiving teammate needs, when they expect it, and how they know the work is ready. Try this with one messy handoff before expanding the approach.'],
    ['Review when the work changes', 'Bring the chart into quarterly planning. If two people claim the same decision or nobody owns an outcome, resolve the gap before assigning another initiative.'],
  ] },
  { slug: 'root-cause', title: 'How to get past the symptoms', category: 'Meetings', minutes: 5, theme: 'lime', icon: 'flag', summary: 'Use a simple issue-solving conversation to agree on what needs to change.', sections: [
    ['Name the observable problem', 'Start with a specific event and its effect on the team or customer. Ask everyone to separate what they saw from their explanation for what happened.'],
    ['Test the likely cause', 'Look for a repeated pattern and ask what evidence would show that a proposed cause is wrong. Invite people close to the work to describe the process.'],
    ['Agree on a small change', 'Choose an action that can reduce the problem or help the team learn more. Write down who owns it and when the team will review the result.'],
  ] },
  { slug: 'document-a-playbook', title: 'Write a playbook people can follow', category: 'People', minutes: 6, theme: 'pine', icon: 'book', summary: 'Document the decisions and handoffs that make a recurring process reliable.', sections: [
    ['Pick a process worth repeating', 'Choose work that happens often and goes wrong when an experienced teammate is away. Talk through a recent example with the people who do the work.'],
    ['Describe the trigger, steps, and result', 'Write what starts the process, what each person does, and what finished work looks like. Add screenshots or example outputs only where they answer a recurring question.'],
    ['Ask someone to use it', 'Give the draft to someone who was not involved in writing it. Notice the questions they ask and use them to adjust the document before giving it an owner.'],
  ] },
];

export const templates = [
  { slug: 'meeting-template', title: 'Weekly leadership agenda', category: 'Meetings', theme: 'pine', icon: 'calendar', summary: 'A 60-minute agenda with time boxes and a follow-up log.', lines: ['Check-in (5 minutes): Share one win and one concern.', 'Scorecard (10 minutes): Flag metrics outside their target.', 'Quarterly priorities (10 minutes): Review risks and blockers.', 'Issue solving (30 minutes): Agree on decisions and owners.', 'Wrap-up (5 minutes): Read back actions and due dates.'] },
  { slug: 'scorecard-template', title: 'Weekly scorecard starter', category: 'Performance', theme: 'sky', icon: 'chart', summary: 'A starter layout for measures, goals, and weekly results.', lines: ['Choose a leading measure.', 'Write down how it is calculated and who reports it.', 'Set a target with a clear unit.', 'Track values for at least four weeks.', 'Add a follow-up action when a result misses the target.'] },
  { slug: 'quarter-template', title: 'Quarterly priority worksheet', category: 'Planning', theme: 'lime', icon: 'target', summary: 'Write a clear outcome and checkpoints for your next quarter.', lines: ['Describe the intended result in one sentence.', 'Define how you will know it is complete.', 'Assign one owner and an end date.', 'Set two or three milestones.', 'Record dependencies and the date of your first check-in.'] },
];

export const integrations = [
  { slug: 'google-calendar', name: 'Google Calendar', category: 'Calendar', mark: '31', color: '#3b63d9', summary: 'Keep your operating meetings visible alongside your existing schedule.' },
  { slug: 'microsoft-outlook', name: 'Microsoft Outlook', category: 'Calendar', mark: 'O', color: '#0066bc', summary: 'Plan leadership meetings around the commitments already on your calendar.' },
  { slug: 'asana', name: 'Asana', category: 'Tasks', mark: '•••', color: '#bf3e5d', summary: 'Map meeting follow-up to the projects your team already manages.' },
  { slug: 'clickup', name: 'ClickUp', category: 'Tasks', mark: 'C', color: '#7652cc', summary: 'Keep the context around priorities and tasks together.' },
  { slug: 'todoist', name: 'Todoist', category: 'Tasks', mark: '≋', color: '#bd4635', summary: 'Bring meeting actions into a familiar personal task workflow.' },
  { slug: 'microsoft-teams', name: 'Microsoft Teams', category: 'Collaboration', mark: 'T', color: '#5650aa', summary: 'Give meeting participants a familiar place to collaborate.' },
  { slug: 'slack', name: 'Slack', category: 'Collaboration', mark: '#', color: '#6c3869', summary: 'Share follow-up context with the teammates who need it.' },
  { slug: 'zapier', name: 'Zapier', category: 'Automation', mark: '✳', color: '#b94821', summary: 'Design a handoff between routine events and other tools in your stack.' },
];

export const plans = [
  { name: 'Starter', monthly: 0, yearly: 0, note: 'For a small team defining how it works.', features: ['Vision and values', 'One shared team', 'Starter templates'] },
  { name: 'Team', monthly: 13, yearly: 10, note: 'For teams building a weekly cadence.', features: ['Everything in Starter', 'Meetings and to-dos', 'Weekly scorecards', 'Quarterly priorities'] },
  { name: 'Scale', monthly: 18, yearly: 15, note: 'For organizations aligning several teams.', features: ['Everything in Team', 'Accountability charts', 'Team insights', 'Shared playbooks'] },
  { name: 'Advisory', monthly: 24, yearly: 20, note: 'For coaches and multi-team operators.', features: ['Everything in Scale', 'Client workspaces', 'Assessment templates', 'Facilitator toolkit'] },
];

export const faqs = [
  ['What is a business operating system?', 'It is the set of habits, tools, and decisions that help a team set direction, meet regularly, measure performance, and follow through on work. Seventy.io brings those activities into one workspace.'],
  ['Can I try a sample workspace?', 'Yes. Open the interactive demo to work with sample priorities, metrics, and meeting agendas. Changes you make there are stored in the browser you use.'],
  ['Can I use my existing operating framework?', 'Yes. The frontend shows flexible tools for vision, quarterly priorities, weekly scorecards, issues, and meeting facilitation. Teams can use the terminology and cadence that suit their operating framework.'],
  ['What happens to form submissions?', 'Trial, contact, and sign-in screens demonstrate the experience in the browser. The contact and trial forms confirm completion on screen. Account creation, email delivery, and billing require a connected service.'],
  ['How can my team get started?', 'Start with a shared vision and one team scorecard. Add a weekly meeting, then connect each agreed action to an owner and a due date. The help center includes a checklist.'],
];

export const webinars = [
  { slug: 'first-weekly-meeting', title: 'Plan your first weekly leadership meeting', icon: 'calendar', theme: 'pine', category: 'Workshop', summary: 'Use a sample agenda to practice reviewing metrics, solving an issue, and confirming actions.', lines: ['Pick a regular time and invite people who can make decisions.', 'Review the sample agenda and agree on time boxes.', 'Try the meeting timer, then write down one action per decision.'] },
  { slug: 'better-scorecards', title: 'Build a better weekly scorecard', icon: 'chart', theme: 'sky', category: 'Workshop', summary: 'Practice choosing measures, defining targets, and turning changes into useful conversations.', lines: ['Choose two leading indicators and one outcome.', 'Set measurable targets and give each metric a reporting owner.', 'Discuss the biggest exception using an Issues queue.'] },
];

export const stories = [
  { slug: 'shared-weekly-rhythm', title: 'One weekly rhythm across three teams', icon: 'activity', theme: 'pine', category: 'Sample workflow', summary: 'See how a fictional operations team can replace separate weekly check-ins with a shared rhythm.', lines: ['Create a weekly agenda for each department.', 'Use the same definitions for the measures that matter across departments.', 'Bring cross-team blockers to a leadership meeting with named owners.'] },
  { slug: 'clearer-client-handoffs', title: 'From sale to kickoff with a clear owner', icon: 'people', theme: 'lime', category: 'Sample workflow', summary: 'Walk through a fictional team’s process for handing a new client from sales to onboarding.', lines: ['Set an explicit point where customer ownership changes.', 'Publish a playbook with required inputs and a kickoff checklist.', 'Add time to first kickoff to the weekly scorecard.'] },
];

export const toolPath = (slug) => '/features/' + slug;
export const solutionPath = (slug) => '/solutions/' + slug;
export const articlePath = (slug) => '/blog/' + slug;
export const templatePath = (slug) => '/templates/' + slug;
export const integrationPath = (slug) => '/integrations/' + slug;
export const webinarPath = (slug) => '/webinars/' + slug;
export const storyPath = (slug) => '/customer-stories/' + slug;

