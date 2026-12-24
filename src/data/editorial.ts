import { DAY, NIGHT, OG_SITE_CARD } from './og-card.mjs';
import { SITE } from './site';

/** Approved personal positioning. Article bodies remain in their content collections. */
export const EDITORIAL = {
  hero: {
    day: DAY,
    night: NIGHT,
    lead: 'I’m Rob, a founder and a dad. I write about the work I can hand off to AI and what’s worth closing my laptop for.',
    place: 'Ottawa, Ontario',
    working: 'Rob working on his laptop by a window overlooking Ottawa.',
    reading: 'Rob reading a book beside the same window at night.',
    pause: 'Pause animation',
    resume: 'Resume animation',
    thinking: 'What I’m thinking',
    newsletter: 'Get essays by email',
    newsletterShort: 'By email',
    excerpts: {
      '/writing/i-want-my-analog-life-back/': 'If an AI note-taker gets me home in time for dinner, who’s still at work fixing the email?',
      '/writing/what-should-a-dashboard-do/': 'I built a dashboard that clinic owners liked showing off to their friends. It didn’t do much to help them run the clinic.',
      '/writing/help-me-know-what-to-ask-next/': 'I built the software equivalent of a video store with every movie and no Staff Picks shelf.',
    },
    portraitAlt: 'Rob Saric in a blue blazer',
  },
  writing: {
    title: 'Start here.',
    intro: 'Notes on building things, working with people, and changing my mind. Some from this week’s work. Some I’ve been turning over for years.',
    pageTitle: 'Writing',
    pageDescription: 'Essays by Rob Saric on small teams, useful AI, building companies and making room for life beyond the screen.',
    featuredHref: '/writing/what-should-a-dashboard-do/',
    analogHref: '/writing/i-want-my-analog-life-back/',
    supportingHref: '/writing/help-me-know-what-to-ask-next/',
    readEssay: 'Read the essay',
    pageHeading: 'Writing',
    pageIntro: 'Essays on building companies, making sense of AI, and life outside work.',
    latest: 'Latest writing',
    earlier: 'Earlier writing',
    earlierIntro: 'A few pieces from the archive. Kept as written, with their original dates. I don’t expect every opinion to age perfectly.',
    all: 'All writing',
    archive: 'Explore the full archive',
  },
  process: {
    heading: 'Start with the people.',
    intro: 'Design thinking means getting close enough to understand the problem. Systems thinking means noticing what happens around it.',
    caption: 'How I try to work. Select a step.',
    staticCaption: 'How I try to work.',
    steps: [
      { label: 'Listen', title: 'Find the friction.', text: 'Watch the work. Ask what gets repeated, what falls between people, and what they’ve already tried.', note: '“Why do we keep explaining this?”' },
      { label: 'Make', title: 'Build something useful.', text: 'Try the smallest thing that helps. A clearer handoff can matter more than another feature.', note: 'One small change. A real task.' },
      { label: 'Learn', title: 'Let reality answer.', text: 'Put it in people’s hands. Notice what helps, admit what doesn’t, and change it.', note: 'Did it actually make the day better?' },
    ],
  },
  work: {
    caretrics: {
      name: 'Caretrics',
      link: 'Explore Caretrics',
      href: SITE.caretricsUrl,
    },
    crxo: {
      name: 'CRXO',
      link: 'Visit CRXO',
      href: SITE.crxoUrl,
    },
  },
  building: {
    title: 'What I’m building',
    description: 'Why I’m building Caretrics for practitioners who own clinics and CRXO for small teams responsible for the software they build with AI.',
    heading: 'What I’m building.',
    lead: 'I want more people to own the business they work in. I want them to be able to leave it for the evening, too.',
    whyLink: 'Why this work',
    caretrics: {
      heading: 'The second shift starts after the last patient leaves.',
      problem: 'You can be booked solid and still wonder if you’ll make payroll. Who hasn’t paid for care you’ve already given? Which patients were due back but never booked?',
      approach: 'My co-founder, Kate Giesbrecht, runs a clinic and treats patients. We built Caretrics so the team can sit down together on Monday, see what needs attention in their Jane.app records and decide who’ll take it from there.',
      show: 'On ClinicOperations, Kate and I ask practitioners about the day they opened their doors, the mistakes they made and how they learned to run a business while caring for people.',
      guestLink: 'Tell your story on ClinicOperations',
      guestHref: 'https://www.clinicoperations.com/be-a-guest',
      showHeading: 'What do you do differently now?',
      takeaway: 'We ask each guest to walk us through one thing another owner could try at their clinic next week.',
      ledger: {
        title: 'One clinic’s balances over 120 days old',
        start: 'July 5',
        end: 'Nov 15',
        change: '51% lower',
        summary: 'Over 19 weeks, the clinic’s oldest unpaid balances fell from US$123,066 to US$59,902.',
        detail: 'The biller started with the oldest claims. She showed us what mattered between calls. She needed to see the history for the right visit, save her next step and land back on her list. We changed Caretrics and she tried it on her own claims.',
        breakdown: 'Payments accounted for 95% of the drop. Adjustments made up the rest.',
        source: 'Weekly balances from the clinic’s Jane.app records, July to November 2026. One clinic’s result.',
        link: 'Read the clinic stories',
        href: 'https://caretrics.com/case-studies',
        // Published weekly ledger. Every entry is the balance at the end of that week in US dollars.
        balances: [123066, 111154, 101335, 100434, 101941, 106084, 103847, 101025, 97341, 97866,
          99617, 96819, 98083, 93713, 93162, 87139, 80230, 76007, 64422, 59902],
      },
    },
    whyHeading: 'Why this work matters to me.',
    why: [
      'I grew up in a loving, blue-collar family in Windsor. My dad worked midnights for thirty straight years. He never complained. He made me breakfast before school, showed up to all my practices and believed in me relentlessly.',
      'He’d grown up sharing a home with nineteen other people, without the support he later gave me. My mom lost her dad when she was two, and later lost her mother to kidney failure. Both knew what it meant to go without. They gave the people around them kindness and love without keeping score.',
      'I think about those breakfasts when I talk about having time outside work. I want a clinic owner to be able to leave the office knowing the team has things covered. I want a founder to be able to look a customer in the eye and explain what happens to their data. Both are good reasons to build software.',
    ],
    storyLink: 'What I learned from my dad',
    crxo: {
      heading: 'I can ask AI to write the code. I still owe you an answer.',
      body: 'If a clinic owner asks me where their data goes, I need to know what we’ve connected to Caretrics. That’s a hard question for a small team to keep up with when a coding agent can add a new service in minutes.',
      approach: 'Raj Thukral, a chief information security officer, and I built CRXO so founders can check the code on their own machines. It shows which AI services are connected and what their agents have permission to do.',
      question: 'Which AI services receive customer information, and what do they keep?',
      checked: 'What I can check in the code',
      code: 'Our public Caretrics report lists the AI providers CRXO found in the version we checked. That gives me a list of places to look.',
      verify: 'What I still have to check',
      agreement: 'I’d trace what we actually send to each service. Then Raj and I would check our account settings and agreements to see how long each provider can keep it.',
      reportLink: 'Read the Caretrics report',
      reportHref: 'https://crxo.com/trust/caretrics',
      workingTogether: 'Through Togetheren, Raj and I work directly with small teams on technology and security decisions. A customer question you’re unsure how to answer is a good place to start.',
    },
    skillnav: {
      heading: 'An experiment called SkillNav.',
      body: 'Rene and I are testing a way for training providers to help someone get a course approved at work. The provider can put two options in one quote that their contact can take straight to Finance.',
      link: 'See the SkillNav product preview',
      href: 'https://www.skillnav.com/',
    },
    closingHeading: 'Building something of your own?',
    closingBody: 'At Athlete Builder, we had customers and I still couldn’t make the economics work. It’s one reason I write about the decisions I’d make differently. If you’re starting a business around something you know well, I’d like to hear what you’re figuring out.',
    contactLink: 'Tell me what you’re working on',
  },
  personal: {
    heading: 'A little about me.',
    body: 'My dad worked midnights for thirty years. He’d come home and make me breakfast before school. Now that I’m a dad, I think a lot about what it took to be there.',
    bodyTwo: 'One thing I miss about the 1990s is how much easier it was to give someone your whole evening. I want more of that time with my family, my friends and the people around me.',
    link: 'A little more about me',
  },
  about: {
    title: 'About',
    heading: 'I care about the people doing the work.',
    intro: 'I’m Rob. A founder, a dad, and someone who tends to ask one more question about why a thing works the way it does.',
    backgroundHeading: 'What shaped how I work.',
    background: [
      'I grew up in a blue-collar family in Windsor and now live in Ottawa. My career has included leadership roles at Trend Micro, Pythian and Mitel, years in software and systems architecture, and the messier education of building companies.',
      'Some ideas worked better than others. Athlete Builder found customers in youth sports, but I couldn’t make the economics work. That experience is part of how I think about building now.',
      'Healthcare became personal during my dad’s long illness. Later, building Dentallytics and working through clinic operations helped shape Caretrics. I care about the person trying to make the system work, not just the software.',
    ],
    missionHeading: 'Small teams deserve good tools.',
    mission: [
      'A small business can hold an extraordinary amount of knowledge in a few people’s heads. I’m interested in helping those people put it to work without adding another layer of administration.',
      'I want the tools we build to make people more capable, and leave them in control.',
    ],
    lifeHeading: 'And life deserves more than a screen.',
    life: [
      'I’m a dad of two. I’ve spent more than a decade mentoring through Big Brothers Big Sisters. I like athletics, travel and making things, including the projects that never become a business.',
      'I want children to have room to be bored, play outside, and figure things out together. Their attention should not be treated as inventory.',
      'I’m also a builder who uses AI and social platforms. That doesn’t excuse me from questioning Big Tech, or the way products compete for our attention. It gives me a responsibility to look closely at what I’m helping create.',
    ],
    hikingAlt: 'Rob outdoors with a backpack',
    photos: {
      familyAlt: 'Rob with his family in a park',
      familyCaption: 'Family day at the park.',
      togetherAlt: 'Rob carrying his child outdoors',
      togetherCaption: 'Outside together.',
      hikingCaption: 'Time on the trail.',
    },
    unpluggedLink: 'The conversation at Unplugged Canada',
  },
  connect: {
    heading: 'Let’s keep the conversation going.',
    body: 'Follow along for what I’m building, what I’m questioning, and what I’m learning from other people.',
    follow: 'Follow on LinkedIn',
    email: 'Or write to me',
  },
  newsletter: {
    heading: 'My essays',
    headingAccent: 'by email.',
    body: 'I’ll send you new essays from this site. I write about building a business, where AI helps my team and what’s worth closing the laptop for.',
    action: 'Send me the next essay',
    cadence: 'Check your inbox to confirm. Unsubscribe whenever you like.',
    sample: 'Read an essay first',
    sampleHref: '/writing/i-want-my-analog-life-back/',
    follow: 'Follow me on LinkedIn',
  },
  article: {
    subscribe: 'Get the next essay',
    heading: 'Read next',
    followHeading: 'More on small teams and useful technology.',
    followBody: 'I share new writing and what I’m learning as I build on LinkedIn.',
    authorDetail: 'Founder, dad, champion of small teams.',
  },
  contact: {
    heading: 'Work with me.',
    portraitAlt: 'Rob Saric smiling in a dark sweater',
    description: 'Work with Rob Saric and Raj Thukral through Togetheren for part-time technology and security leadership, or write to Rob directly.',
    opening: 'Should we build this ourselves?',
    approach: 'Before I answer, I’d like to watch someone do the job once. Where do they have to stop? Whose answer are they waiting for? Sometimes changing one step saves a team from having to maintain another piece of software.',
    body: 'At Togetheren, Raj Thukral and I work alongside your team on one monthly retainer. I lead product and technology. Raj leads security and risk.',
    invitation: 'Bring one decision to a 15-minute conversation with me. If there’s a fit, Raj joins us to plan the first month.',
    action: 'How we work at Togetheren',
    personal: 'Just want to write?',
    note: 'Tell me what you’re building, what’s happening at your clinic or where you disagree with something I wrote.',
  },
  footer: {
    line: OG_SITE_CARD.heading,
    archive: 'Earlier writing',
    principles: 'What I believe',
    source: 'Site source',
  },
} as const;

export const EARLIER_WRITING = [
  { id: 'building-a-startup-requires-self-awareness', summary: 'On persistence, personal limits, and getting to know the person building the company: you.' },
  { id: 'treat-contractors-well', summary: 'What client projects taught me about trust and treating contractors as part of the team.' },
  { id: 'great-systems-need-to-create-flow', summary: 'A design question I keep coming back to: how do people find their rhythm in a system?' },
] as const;

// Ordered editorial choices. Later choices are used only when an earlier one
// is unavailable in this build, including when the chosen essay is a draft.
export const NEXT_READS: Record<string, readonly { href: string; reason: string }[]> = {
  '/writing/help-me-know-what-to-ask-next/': [
    { href: '/writing/what-should-a-dashboard-do/', reason: 'Once you decide what needs attention, how do you learn whether the work helped?' },
    { href: '/archive/great-systems-need-to-create-flow/', reason: 'An earlier look at designing around the person using the system.' },
  ],
  '/writing/i-want-my-analog-life-back/': [
    { href: '/writing/help-me-know-what-to-ask-next/', reason: 'Why useful software gives you somewhere to begin.' },
    { href: '/archive/great-systems-need-to-create-flow/', reason: 'An earlier look at designing for flow, and what makes an experience worth having.' },
  ],
  '/writing/what-should-a-dashboard-do/': [
    { href: '/writing/help-me-know-what-to-ask-next/', reason: 'How an insight helps you reach the next question worth asking.' },
  ],
  '/archive/building-a-startup-requires-self-awareness/': [
    { href: '/writing/help-me-know-what-to-ask-next/', reason: 'What an early Caretrics tool taught me about where people need to start.' },
    { href: '/archive/treat-contractors-well/', reason: 'How the way you work with others shapes what you build.' },
  ],
  '/archive/treat-contractors-well/': [
    { href: '/writing/help-me-know-what-to-ask-next/', reason: 'Meeting people where they are when you build for them.' },
    { href: '/archive/great-systems-need-to-create-flow/', reason: 'Designing systems around the people who use them.' },
  ],
  '/archive/great-systems-need-to-create-flow/': [
    { href: '/writing/i-want-my-analog-life-back/', reason: 'A question I’m asking now: when should a useful product let us leave?' },
    { href: '/archive/building-a-startup-requires-self-awareness/', reason: 'Looking more closely at our own limits as builders.' },
  ],
  // Added 2026-11-14 for the archive posts that appear most in search, by
  // page-level Search Console impressions, Oct 14 to Nov 10 2026: 1,425, 28
  // and 25 (16, 0 and 0 clicks). None linked to current writing before this.
  // The Alan Turing post (23) has no next read on purpose: no current essay
  // connects honestly to a post about persecution and staying true to yourself.
  '/archive/7-of-the-most-extraordinary-people-you-probably-do-not-know-but-should/': [
    { href: '/writing/i-want-my-analog-life-back/', reason: 'What should the tools we build give back to the people who use them?' },
  ],
  '/archive/entering-beast-mode/': [
    { href: '/writing/i-want-my-analog-life-back/', reason: 'When a team finishes sooner, who decides what happens to the time it saves?' },
    { href: '/archive/building-a-startup-requires-self-awareness/', reason: 'Looking more closely at our own limits as builders.' },
  ],
  '/archive/great-coders-are-artists/': [
    { href: '/writing/help-me-know-what-to-ask-next/', reason: 'Designing software around where the person using it is starting.' },
    { href: '/archive/great-systems-need-to-create-flow/', reason: 'Designing systems around the people who use them.' },
  ],
};
