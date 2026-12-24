/* Add a project: copy one object, change the id, and it appears in the gallery
   and gets its own page at case-study.html?p=<id>. */
window.PROJECTS = [
{
  id: 'screenloop', title: 'ScreenLoop', color: 'teal',
  tagline: 'Resume screening by three agents, where every score shows its evidence.',
  categories: ['agents', 'interface'], status: 'Working prototype', team: 'Individual', dates: 'July 2026',
  role: 'Everything: product idea, agent design, interface and testing decisions',
  tech: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'OpenAI API'],
  cover: { src: 'assets/img/screenloop-results.webp', w: 1200, h: 750, alt: 'ScreenLoop results screen: 15 candidates ranked, with one candidate marked as rescued from rank 13 to rank 4' },
  links: [{ label: 'ScreenLoop source code on GitHub', url: 'https://github.com/MUHAMMADBURHAN231/screenloop' }],
  overview: 'ScreenLoop reads a batch of resumes against a job description. One agent structures each resume, a second scores it requirement by requirement, and a third argues for the people the second one ranked low. I built it for OpenAI Build Week.',
  problem: 'Most AI screeners return a number. A recruiter cannot defend a number to a candidate, and people with unusual job titles get filtered out without anyone noticing.',
  users: 'Recruiters who screen large batches and need to explain why someone was or was not shortlisted.',
  objectives: ['Tie every score to a quote from the original resume', 'Catch false negatives before the shortlist is final', 'Keep the recruiter as the person who decides', 'Out of scope: sending outreach, scanned PDFs, user accounts'],
  approach: ['The orchestrator is plain Python with no agent framework, so each handoff can be read and tested.', 'The server checks that each quote really appears in the resume and recalculates the score itself. It does not trust the model’s arithmetic.', 'Progress streams to the page over server-sent events, with polling as a fallback.'],
  features: ['Live progress for the Parser, Evaluator and Advocate', 'An evidence panel with the quote behind each requirement', 'An Advocate that can trigger a re-score and keeps both results', 'JSON and Markdown export of the full audit trail', 'A sample mode that needs no API key'],
  evidence: [
    { src: 'assets/img/screenloop-results.webp', w: 1200, h: 750, alt: 'Agent pipeline finished, summary figures and the ranked results table', cap: 'Sample mode with 15 synthetic resumes. Casey Rivera moved from rank 13 to rank 4.' },
    { src: 'assets/img/screenloop-evidence.webp', w: 1200, h: 750, alt: 'Side panel listing resume quotes that support each requirement', cap: 'The evidence panel. Each quote is checked against the original resume.' }
  ],
  challenges: [
    { c: 'The model paraphrased quotes or changed the bullet characters, so real evidence failed the exact-match check.', s: 'I normalised bullet prefixes, repaired quotes only when a contiguous match existed, and downgraded paraphrases instead of accepting them.' },
    { c: 'One failed agent call could spoil the whole batch.', s: 'Failures are isolated per candidate. Anyone who cannot be scored goes to manual review without a rank.' }
  ],
  testing: ['The repository has 20 backend tests covering grounding, failure handling and the API.', 'Rerun on 24 December 2026 without an API key: 19 passed. The remaining test covers live mode and needs a key.'],
  results: ['In the sample batch the Advocate surfaced three overlooked candidates.', 'The largest change was a score of 16 rising to 80 after the evidence was reviewed.'],
  limits: ['Tested on synthetic resumes only. It has not been checked for bias and is not ready for real hiring.', 'No login and no database. Runs are stored as local files.'],
  lessons: ['Checking model output in ordinary code earned more trust than a longer prompt did.', 'An agent whose job is to disagree is useful when mistakes are quiet.'],
  next: ['Host the sample mode so nobody has to install it', 'Run the tests on every push', 'Measure how often the Advocate is wrong'],
  ai: 'Built with Codex in Cursor. The repository’s CODEX_LOG.md lists what the tools produced. The no-framework design, the Advocate and the evidence rule were my decisions.'
},
{
  id: 'ai-tutor', title: 'UMT AI Tutor 2.0', color: 'indigo',
  tagline: 'A course tutor that plans how to teach before it answers.',
  categories: ['agents', 'interface', 'retrieval'], status: 'In progress', team: 'Team of three', dates: 'Since September 2026',
  role: 'Team member, with a focus on product and interface design. Built with Muhammad Umair Khan and Muhammad Hammad, advised by Muhammad Rumaan.',
  tech: ['Next.js', 'FastAPI', 'PostgreSQL', 'pgvector', 'OpenAI Agents SDK'],
  cover: { src: 'assets/img/tutor-flow.svg', w: 1200, h: 750, alt: 'Diagram of the tutor flow: student question, router, planner, tutor with approved course material, and evaluator' },
  links: [{ label: 'Ask me for a walkthrough', url: 'index.html#contact' }],
  overview: 'This is our final year project and the successor to the course tutors already used at UMT. Lecturers set up a tutor for their own section. Students get help that follows the course and does not simply hand over the answer.',
  problem: 'The first version was more than 250 separate custom GPTs. Each one had to be maintained by hand, and lecturers could not create or adjust their own. General chatbots have a different problem: they have never seen the course outline and give full solutions on request.',
  users: 'UMT students who need help outside class, and lecturers who want to see which concepts are causing trouble.',
  objectives: ['Answer from approved course material and cite it', 'Let a lecturer publish a tutor without technical help', 'Choose a teaching move (hint, attempt, explanation) before writing a reply', 'Out of scope for the pilot: every course at the university'],
  approach: ['A router works out what the student wants. A planner picks the teaching move within the lecturer’s rules. Only then does the tutor write.', 'Retrieval is limited to the student’s own section.', 'In the interface I treat planning time as part of the experience: the student sees a short planning state and then the teaching move, not an unexplained pause.'],
  features: ['Course setup from outline, weekly plan and slides', 'Tutor chat with source citations', 'Lecturer controls for hints and full solutions', 'A class view of concepts that need attention'],
  evidence: [{ src: 'assets/img/tutor-flow.svg', w: 1200, h: 750, alt: 'Planned tutor flow with router, planner, tutor and evaluator', cap: 'The planned flow, redrawn for this site. The team repository is private.' }],
  challenges: [
    { c: 'Planning adds a delay before the first word appears.', s: 'We show a planning state that turns into the reply, so the wait has a visible reason.' },
    { c: 'If the plan stays hidden, the tutor looks like any other chatbot.', s: 'A small label on the reply names the teaching move, such as “contrasting example”.' }
  ],
  testing: ['No results to report yet. Targets in our proposal: at least 90% of test answers grounded in course material, and the first part of a reply within 3 seconds for 95% of requests.', 'The pilot plan is at least three course sections.'],
  results: ['The project is still being built. What exists today is the proposal, the architecture and the interface design work.'],
  limits: ['Everything on this page about the pilot is a plan, not an outcome.', 'The code cannot be shared publicly at the moment.'],
  lessons: ['A tutor needs a teaching decision as much as it needs a good answer.', 'Lecturers are users too, and their setup flow decides whether the product is used at all.'],
  next: ['Finish the student workspace', 'Write the grounded-answer test set', 'Run the first pilot section'],
  ai: 'AI tools were used for drafting and design exploration. The team owns the architecture and product decisions.'
},
{
  id: 'brand-memory', title: 'Brand Memory OS', color: 'saffron',
  tagline: 'Campaign suggestions that cite the brand’s own past emails, or refuse.',
  categories: ['retrieval', 'agents'], status: 'Working prototype', team: 'Individual', dates: 'August 2026',
  role: 'Product direction, retrieval fixes, email structure parser and testing',
  tech: ['Python', 'FastAPI', 'MongoDB', 'React', 'Sentence Transformers'],
  cover: { src: 'assets/img/brand-memory-landing.webp', w: 1200, h: 800, alt: 'Brand Memory OS landing page on dark green with the headline “Every send inherits your best work.”' },
  links: [{ label: 'Brand Memory OS source code on GitHub', url: 'https://github.com/MUHAMMADBURHAN231/brand-memory-os' }],
  overview: 'Brand Memory OS stores a brand’s approved emails. Given a new campaign idea, it finds similar past work, suggests a layout made of blocks the brand has really used, and blocks the export when a claim breaks the brand’s rules. I built it for Builder Fest.',
  problem: 'Email marketers often start each campaign from nothing. Generic AI copy ignores what the brand has sent before and can include claims it is not allowed to make.',
  users: 'Agency marketers who manage email for several brands.',
  objectives: ['Cite a past campaign for every suggestion', 'Refuse to suggest anything when the evidence is weak', 'Enforce banned claims without relying on a model', 'Out of scope: designing or sending the final email'],
  approach: ['Emails are parsed into an ordered list of blocks with fixed rules and no model call, so the same email always gives the same result.', 'Briefs and past emails are rewritten in the same style before they are compared.', 'The public demo is read-only, and the API enforces that as well as the page.'],
  features: ['Three-field campaign brief', 'Retrieval that weighs wording, layout and category', 'Block-by-block structure with sources', 'Hard stop on prohibited claims', 'Human approval before researched guidelines take effect'],
  evidence: [
    { src: 'assets/img/retrieval-scores.svg', w: 1200, h: 620, alt: 'Bar chart of similarity scores. Before the fix a relevant campaign scored 0.27, under the 0.35 threshold. After it, the campaign scores 0.38, above the new 0.30 threshold, and unrelated briefs stay at 0.15 or below.', cap: 'Similarity scores recorded in the repository before and after the retrieval fix.' },
    { src: 'assets/img/brand-memory-landing.webp', w: 1200, h: 800, alt: 'Brand Memory OS landing page', cap: 'Landing page, running locally.' }
  ],
  challenges: [
    { c: 'A clearly relevant campaign scored 0.27 against a 0.35 threshold and was dropped, so real uploads returned nothing.', s: 'Briefs describe intent and emails are sales copy. I restated each email as intent before embedding it, and the same campaign rose to 0.38.' },
    { c: 'The hand-written demo data hid that bug, because it never passed through the real parser.', s: 'The demo is now real email HTML going through the same pipeline. That exposed two more parser bugs, and both have tests.' }
  ],
  testing: ['The email structure tests were rerun on 24 December 2026: all 37 passed.', 'The API smoke tests need a running database and were not part of that rerun.'],
  results: ['Relevant campaigns clear the new 0.30 threshold, while unrelated briefs stay at 0.15 or below.', 'Weak evidence still leads to a refusal, which is the behaviour I wanted.'],
  limits: ['The scores come from a small sample, not a large evaluation set.', 'Research and written explanations need an API key.'],
  lessons: ['Demo data should take the same path as user data.', 'When similarity looks wrong, check whether the two texts are written for the same purpose.'],
  next: ['Build a labelled retrieval test set', 'Host a public demo', 'Export the plan as a PDF'],
  ai: 'The first version was generated with Emergent, an AI app builder. The structure parser, retrieval fix and tests were added afterwards with AI coding assistance, as the commit history shows.'
},
{
  id: 'awam-sehat', title: 'Awam Sehat', color: 'magenta',
  tagline: 'Guidance to the right health facility, in Urdu, Roman Urdu or English.',
  categories: ['interface', 'agents'], status: 'Early prototype', team: 'Startup team', dates: 'Since November 2025',
  role: 'Co-founder. I designed the product interface and visual identity and work on operations. Umair Khan and Hammad lead the architecture and AI engineering.',
  tech: ['Interface design', 'Design system', 'OpenAI Agents SDK', 'MCP', 'Google Maps API'],
  cover: { src: 'assets/img/awam-admin.webp', w: 1200, h: 545, alt: 'Awam Sehat admin portal listing health programs with their status and edit controls' },
  links: [{ label: 'Ask me for a walkthrough', url: 'index.html#contact' }],
  overview: 'Awam Sehat is a chat assistant that helps people work out where to go for care and which public programs they might qualify for. Behind it, separate agents handle questions, eligibility and nearby facilities.',
  problem: 'Finding the right hospital or understanding a program like Sehat Card is confusing, especially for people who are not comfortable with English or with forms.',
  users: 'Citizens looking for guidance, plus administrators who keep programs and facilities up to date.',
  objectives: ['Let people ask in the language they already type in', 'Make each answer’s reasoning open to inspection', 'Give administrators one place to manage programs', 'Out of scope: diagnosis or replacing a clinician'],
  approach: ['The citizen side is a single conversation, because chat is already familiar.', 'A “View reasoning” link opens the agent’s steps without crowding the reply.', 'The admin portal uses plain tables and tabs so that updating a program feels like editing a list.'],
  features: ['Chat in Urdu, Roman Urdu and English', 'Program and facility management', 'A health analytics view', 'A standing reminder to consult a professional'],
  evidence: [
    { src: 'assets/img/awam-chat.webp', w: 1200, h: 674, alt: 'Awam Sehat chat in Roman Urdu about health programs and an appointment', cap: 'Citizen chat in Roman Urdu, from our November 2025 deck.' },
    { src: 'assets/img/awam-admin.webp', w: 1200, h: 545, alt: 'Admin portal programs table', cap: 'Admin portal: program management.' },
    { src: 'assets/img/awam-analytics.webp', w: 1200, h: 554, alt: 'Health analytics dashboard with case trends', cap: 'Analytics view with prototype data, not public health figures.' }
  ],
  challenges: [
    { c: 'Long agent replies turned into dense paragraphs, which you can see in the chat screenshot.', s: 'Still open. Replies need to become short steps with one clear next action.' },
    { c: 'Selling directly to patients did not look workable for us.', s: 'We paused feature work to study who would pay for navigation, such as employers and health programs.' }
  ],
  testing: ['The evidence here is a prototype walkthrough. There has been no clinical evaluation and no formal usability study.'],
  results: ['A working prototype of the chat and admin portal, and a clearer view of what must be validated first.'],
  limits: ['It should not be used for medical decisions.', 'We have no verified usage data to report.'],
  lessons: ['A strong demo does not prove that someone will buy it.', 'In health, showing uncertainty is part of good interface design.'],
  next: ['Redesign replies as short steps', 'Run usability sessions in Urdu', 'Validate one paying customer type'],
  ai: 'Team project. AI tools were used in design and development, and the engineering credit belongs to the wider team.'
},
{
  id: 'globe', title: 'Globe', color: 'sky',
  tagline: 'A to-do list that builds an object as you finish tasks.',
  categories: ['interface', 'frontend'], status: 'Live', team: 'Individual', dates: 'July 2026',
  role: 'Concept, interaction design and front-end direction',
  tech: ['React', 'TypeScript', 'Vite', 'Canvas 2D', 'localStorage'],
  cover: { src: 'assets/img/globe-stage.webp', w: 1200, h: 750, alt: 'Globe app with four finished tasks and a notebook being assembled on a round stage' },
  links: [{ label: 'Open the Globe live app', url: 'https://globe-todo.vercel.app' }, { label: 'Globe source code on GitHub', url: 'https://github.com/MUHAMMADBURHAN231/Globe-To-do-list' }],
  overview: 'Globe is a one-screen to-do list. Every finished task drops a piece onto a stage, and finishing the list completes an object such as a notebook, mug or lamp.',
  problem: 'Ticking a box gives very little back. I wanted progress you can see without adding points, streaks or menus.',
  users: 'Students and freelancers who keep short daily or weekly lists.',
  objectives: ['Show progress as something physical', 'Keep the whole app on one screen', 'Work without an account or a server', 'Out of scope: calendars, sharing and reminders'],
  approach: ['One object is chosen per list and split into as many pieces as there are tasks.', 'The stage is drawn on a 2D canvas, which avoids loading a 3D library.', '“Brain dump” splits a messy paragraph into tasks using rules, so it works offline.'],
  features: ['Separate daily and weekly lists', 'Brain dump text splitter', 'History with a viewer you can rotate', 'Light and dark themes'],
  evidence: [
    { src: 'assets/img/globe-stage.webp', w: 1200, h: 750, alt: 'Four of six pieces of a notebook placed on the stage', cap: 'Four tasks done, two pieces left.' },
    { src: 'assets/img/globe-tasks.webp', w: 1200, h: 750, alt: 'Globe with six open tasks and an empty stage', cap: 'The same list before any task is finished.' }
  ],
  challenges: [
    { c: 'People could not tell what an unfinished shape was meant to be.', s: 'Objects gained names, a piece counter and more detailed blueprints.' },
    { c: 'Splitting free text into tasks without a model is error-prone.', s: 'I kept the rules small and added a script that checks the parser against sample text.' }
  ],
  testing: ['The production build was rerun on 24 December 2026 and completed: about 70 kB of JavaScript after compression.', 'I also added, completed and counted tasks in Chrome during that check.'],
  results: ['The app is live and works without an account.'],
  limits: ['Data stays in one browser. Clearing site data removes it.', 'The canvas is visual, so progress also needs to stay readable as text.'],
  lessons: ['One satisfying response is worth more than several features.', 'A rule-based approach was enough here. Not everything needs a model.'],
  next: ['Better screen reader announcements when a piece lands', 'Export and import of lists'],
  ai: 'Written with Cursor, which is credited in the commits. The concept and interaction decisions are mine.'
}
];
window.PROJECT_FILTERS = [['all', 'All'], ['agents', 'Agents'], ['interface', 'Interface'], ['retrieval', 'Retrieval'], ['frontend', 'Front end']];
