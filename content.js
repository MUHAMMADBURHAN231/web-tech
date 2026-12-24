/* Skills, courses, roadmap and journal. Edit here; the page rebuilds itself. */
/* level: 1 foundational understanding, 2 practiced in coursework, 3 applied in a project */
window.LEVELS = { 1: 'Foundational understanding', 2: 'Practiced in coursework', 3: 'Applied in a project' };
window.SKILLS = [
  { group: 'Interfaces', items: [
    { name: 'Product and UI design', level: 3, note: 'I can take a product from rough flow to screens and a small design system.', proof: ['awam-sehat', 'Awam Sehat'] },
    { name: 'HTML, CSS and JavaScript', level: 3, note: 'I can build a responsive site with form validation and motion, like this one.', proof: ['globe', 'Globe'] },
    { name: 'React and Next.js', level: 3, note: 'I can build and connect screens. I still lean on AI tools for unfamiliar patterns.', proof: ['screenloop', 'ScreenLoop'] },
    { name: 'Usability evaluation', level: 2, note: 'I have run heuristic reviews and cognitive walkthroughs in my HCI course.', proof: null }
  ]},
  { group: 'Agents and AI', items: [
    { name: 'Agent workflows', level: 3, note: 'I can split a task between agents and check their output in code.', proof: ['screenloop', 'ScreenLoop'] },
    { name: 'Retrieval', level: 3, note: 'I can set up embedding search and debug why a relevant result is missing.', proof: ['brand-memory', 'Brand Memory OS'] },
    { name: 'Prompt and output design', level: 3, note: 'I can define structured outputs and decide what happens when they fail.', proof: ['screenloop', 'ScreenLoop'] },
    { name: 'Computer vision', level: 2, note: 'I have worked through edge detection and image transformations.', proof: null }
  ]},
  { group: 'Foundations', items: [
    { name: 'Python and FastAPI', level: 3, note: 'I can build and test a small API behind a product.', proof: ['brand-memory', 'Brand Memory OS'] },
    { name: 'Databases', level: 2, note: 'I am studying advanced databases and have used MongoDB in a project.', proof: ['brand-memory', 'Brand Memory OS'] },
    { name: 'Algorithms', level: 1, note: 'I know the core ideas. Working out complexity from code is still slow for me.', proof: null }
  ]},
  { group: 'Working with people', items: [
    { name: 'Leading and teaching', level: 3, note: 'As General Secretary of the UMT Inter AI Club I ran programs for students at different levels.', proof: null },
    { name: 'Client communication', level: 3, note: 'I have handled web and store projects for clients in several countries.', proof: null }
  ]}
];
window.LEARNING = ['Writing evaluation sets for agents', 'Automated tests in CI', 'Streaming interfaces for long AI replies', 'Vector search in PostgreSQL'];
window.GAPS = [
  ['Evaluation at scale', 'My retrieval numbers come from small samples. I need labelled test sets.'],
  ['Production operations', 'I have deployed small apps, but I have not run an AI product under real load.'],
  ['Coding without assistance', 'I use AI tools heavily, so I am practising explaining and rewriting key parts by hand.']
];
window.COURSES = [
  ['Web Technologies', 'Semantic pages, CSS layout and JavaScript. This portfolio is the course project.'],
  ['Human Computer Interaction', 'Heuristic evaluation, cognitive walkthroughs and Fitts’s Law. I use these to review AI interfaces.'],
  ['Advanced Database Management Systems', 'Query processing and transactions, which matter once agents read and write real data.'],
  ['Analysis of Algorithms', 'Reasoning about cost. Useful when a workflow makes many calls.'],
  ['Computer Vision', 'Image transformations and edge detection, a base for multimodal products.'],
  ['Secure Software Development', 'Threat modelling with STRIDE, which I apply to tools that agents can call.']
];
/* status: done | now | planned */
window.ROADMAP = [
  { when: 'July to August 2026', title: 'Ship two agent prototypes', status: 'done',
    output: 'ScreenLoop and Brand Memory OS, both public on GitHub.',
    done: 'Each repository has setup instructions, automated tests and a written list of limits.',
    learn: [['FastAPI documentation', 'https://fastapi.tiangolo.com/']] },
  { when: 'December 2026 to January 2027', title: 'Foundations: explain my own code', status: 'now',
    output: 'This portfolio, plus one ScreenLoop module rewritten by hand.',
    done: 'I can rebuild the quote checker from an empty file and explain each step without notes.',
    learn: [['MDN: JavaScript guide', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide'], ['web.dev: Learn CSS', 'https://web.dev/learn/css']] },
  { when: 'February to March 2027', title: 'Applied practice: measure retrieval', status: 'planned',
    output: 'A public set of 50 labelled questions with a results table.',
    done: 'The score is calculated on every push, and I can show one change that improved it.',
    learn: [['pgvector documentation', 'https://github.com/pgvector/pgvector'], ['GitHub Actions documentation', 'https://docs.github.com/en/actions']] },
  { when: 'April to June 2027', title: 'Build the tutor workspace', status: 'planned',
    output: 'The student chat for UMT AI Tutor 2.0, with streaming replies and citations.',
    done: 'Used in at least one pilot section, and passes a WCAG 2.2 AA review of the main flow.',
    learn: [['WCAG 2.2 quick reference', 'https://www.w3.org/WAI/WCAG22/quickref/']] },
  { when: 'July to August 2027', title: 'Portfolio: host and document', status: 'planned',
    output: 'A hosted ScreenLoop demo and two updated case studies with real test results.',
    done: 'A visitor can try the demo without installing anything.',
    learn: [['Docker: get started', 'https://docs.docker.com/get-started/']] },
  { when: 'September to October 2027', title: 'Prepare for a first role', status: 'planned',
    output: 'Fifteen tailored applications and five mock interviews.',
    done: 'Every application links to one relevant case study, and I keep notes on each interview.',
    learn: [['Tech Interview Handbook', 'https://www.techinterviewhandbook.org/']] }
];
window.JOURNAL = [
  { date: '2026-08-26', show: '26 August 2026', topic: 'Retrieval', title: 'The right answer was there, and my threshold threw it away',
    learned: 'Embedding similarity compares how two texts are written as well as what they mean. A campaign brief says what you want to do. An email tries to sell. Even when they are about the same thing, they can score low.',
    challenge: 'Brand Memory OS kept saying it had no evidence for real uploads, although the demo worked. A relevant campaign was scoring 0.27 against a threshold of 0.35.',
    solved: 'I compared the text on both sides and saw the mismatch. Each email is now restated as an intent, using its subject, heading and call to action, before it is embedded. The same campaign scored 0.38, and unrelated briefs stayed at 0.15 or below.',
    better: 'I set the new threshold from a handful of examples. I should have built a labelled set first, and that is now on my roadmap.',
    ref: ['Read the write-up in the repository', 'https://github.com/MUHAMMADBURHAN231/brand-memory-os'],
    code: 'brief:  "introduce the winter roast to active subscribers"\nbefore: raw email copy            0.27  (dropped at 0.35)\nafter:  email restated as intent  0.38  (kept at 0.30)' },
  { date: '2026-07-21', show: '21 July 2026', topic: 'Agent reliability', title: 'A quote is only evidence if it is really in the document',
    learned: 'A structured output can match the schema and still be wrong. The shape tells you nothing about whether the content is true.',
    challenge: 'ScreenLoop asks for exact resume quotes. The model sometimes changed a bullet character, joined two lines or paraphrased, so honest evidence and invented evidence failed in the same way.',
    solved: 'I separated the cases. Bullet characters are normalised, a quote is repaired only if a continuous match exists in the resume, and a paraphrase counts for less. The server also recalculates the score.',
    better: 'I fixed these cases as they appeared. Collecting failures in one test file from the start would have shown the pattern sooner.',
    ref: ['See the ScreenLoop code', 'https://github.com/MUHAMMADBURHAN231/screenloop'], code: '' },
  { date: '2026-03-26', show: '26 March 2026', topic: 'Deployment', title: 'It printed on my laptop and nowhere else',
    learned: 'Some packages depend on software outside the project. Puppeteer needs a browser, and a basic Node host does not come with one.',
    challenge: 'I was building a small service that turns Neon Drifts orders into delivery slips as PDFs. It ran locally, but the deployment needed Chromium.',
    solved: 'I moved the service to Docker. The image installs Chromium and fonts, and an environment variable tells Puppeteer where to find the browser.',
    better: 'The first version still opened a new browser for each request. I later kept one instance open and reused it. Next time I will test inside the container from the first day.',
    ref: ['See the PDF service code', 'https://github.com/MUHAMMADBURHAN231/neon-drifts-pdf-api'],
    code: 'RUN apt-get install -y chromium fonts-freefont-ttf\nENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium' }
];
/* Passages the hero search can answer from. Nothing else is ever shown. */
window.PASSAGES = [
  { k: 'who burhan name student introduction background about', t: 'Muhammad Burhan is a computer science student at UMT Lahore preparing to become an AI product engineer.', href: '#about', from: 'About' },
  { k: 'career pathway role job goal ai product engineer why motivation choose', t: 'He is preparing for AI product engineering: designing the interface and building the agent workflow behind it.', href: '#pathway', from: 'Career pathway' },
  { k: 'internship hire hiring available work opportunity looking entry level role recruit', t: 'He is looking for an internship or junior role in AI product engineering or applied AI.', href: '#pathway', from: 'Career pathway' },
  { k: 'agent agents multi workflow screenloop resume screening evidence built', t: 'ScreenLoop screens resumes with three agents, and its server checks every quoted piece of evidence.', href: 'case-study.html?p=screenloop', from: 'ScreenLoop case study' },
  { k: 'retrieval rag search embedding embeddings threshold brand memory email', t: 'In Brand Memory OS he fixed retrieval that dropped relevant results: the same campaign went from 0.27 to 0.38.', href: 'case-study.html?p=brand-memory', from: 'Brand Memory OS case study' },
  { k: 'design ui ux interface figma awam sehat health healthcare designer', t: 'He designed the interface and visual identity for Awam Sehat, a health guidance prototype.', href: 'case-study.html?p=awam-sehat', from: 'Awam Sehat case study' },
  { k: 'tutor final year project fyp university umt students teaching', t: 'His final year project is UMT AI Tutor 2.0, a team project that is still in progress.', href: 'case-study.html?p=ai-tutor', from: 'UMT AI Tutor 2.0 case study' },
  { k: 'react front end frontend javascript globe todo live demo canvas', t: 'Globe is a live to-do app built with React, TypeScript and a 2D canvas.', href: 'case-study.html?p=globe', from: 'Globe case study' },
  { k: 'gap gaps weakness weak missing cannot improve learn learning limits not good', t: 'His main gaps are evaluation at scale, running AI products under real load, and coding without AI assistance.', href: '#skills', from: 'Skills' },
  { k: 'skill skills technology technologies stack tools python fastapi know can do', t: 'He works with Python, FastAPI, React, Next.js and interface design, each linked to a project where possible.', href: '#skills', from: 'Skills' },
  { k: 'education degree university course courses study graduate graduation studying', t: 'He is studying for a BS in Computer Science at UMT Lahore and expects to graduate in 2027.', href: '#education', from: 'Education' },
  { k: 'experience worked job client clients freelance company clever converters', t: 'He works as a technical assistant and AI developer at UMT, and has delivered web projects for clients since 2021.', href: '#about', from: 'About' },
  { k: 'plan roadmap next future milestone 2027 timeline goals', t: 'His roadmap runs to October 2027. The next milestone is a public test set for retrieval.', href: '#roadmap', from: 'Roadmap' },
  { k: 'resume cv download pdf', t: 'His one-page resume is available as a PDF.', href: '#resume', from: 'Resume' },
  { k: 'contact email reach message linkedin github talk', t: 'The quickest way to reach him is email. LinkedIn and GitHub links are in the resume section.', href: '#contact', from: 'Contact' },
  { k: 'club leadership lead community general secretary event teach', t: 'He was General Secretary of the UMT Inter AI Club for 2025 to 2026.', href: '#education', from: 'Education' }
];
