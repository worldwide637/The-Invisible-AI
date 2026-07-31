import { ScentWord, ScentAuditSample, BonusItem, Testimonial } from '../types';

export const SCENT_DICTIONARY: ScentWord[] = [
  {
    id: '1',
    aiWord: 'Tapestry',
    category: 'Metaphor',
    whyItSmells: 'Used 99% of the time by ChatGPT to describe emotions, history, or relationships.',
    humanReplacement: 'Knot / Chaos / Mess / Web',
    genreExample: 'AI: "A complex tapestry of emotions washed over her." → Human: "Her chest felt tight, like someone had yanked a knot inside her ribcage."'
  },
  {
    id: '2',
    aiWord: 'Delve',
    category: 'Verb',
    whyItSmells: 'Dead giveaway academic AI verb never used in raw gritty pulp fiction.',
    humanReplacement: 'Dig / Cut into / Tear through',
    genreExample: 'AI: "He decided to delve deeper into her past." → Human: "He started digging through her old files until 3 AM."'
  },
  {
    id: '3',
    aiWord: 'Testament to',
    category: 'Summary',
    whyItSmells: 'Classic AI preachy conclusion at the end of emotional scenes.',
    humanReplacement: '[Cut entire phrase; show physical scar/reaction]',
    genreExample: 'AI: "Her endurance was a testament to her strength." → Human: "She wiped the blood off her lip and stood up."'
  },
  {
    id: '4',
    aiWord: 'Beacon of hope',
    category: 'Metaphor',
    whyItSmells: 'Overused high-school essay trope that ruins dark mafia or werewolf suspense.',
    humanReplacement: 'Lifeline / Flare / Light',
    genreExample: 'AI: "Alpha Blake was a beacon of hope for the pack." → Human: "If Blake died tonight, the pack wouldn\'t survive until dawn."'
  },
  {
    id: '5',
    aiWord: 'Washed over',
    category: 'Adjective',
    whyItSmells: 'Passive, vague emotion placeholder AI generates when it lacks sensory specifics.',
    humanReplacement: 'Hit / Slapped / Stung / Burned',
    genreExample: 'AI: "Relief washed over Maya." → Human: "Maya\'s shoulders dropped and she finally exhaled."'
  },
  {
    id: '6',
    aiWord: 'In conclusion / Ultimately',
    category: 'Summary',
    whyItSmells: 'Moralizing paragraph wrapper ChatGPT insists on sticking at scene endings.',
    humanReplacement: '[DELETE SECTION SUMMARY - End on cliffhanger action]',
    genreExample: 'AI: "Ultimately, love would conquer all in the pack." → Human: "He locked the door and pulled out the blade."'
  },
  {
    id: '7',
    aiWord: 'Intricate dance',
    category: 'Metaphor',
    whyItSmells: 'Used repeatedly for fight scenes, arguments, or romance tension.',
    humanReplacement: 'Standoff / Cat-and-mouse / Duel',
    genreExample: 'AI: "Their eyes met in an intricate dance of power." → Human: "Neither of them dared to blink first."'
  },
  {
    id: '8',
    aiWord: 'Sapphire / Emerald eyes',
    category: 'Adjective',
    whyItSmells: 'Cliché gemstone eye descriptions pinned to every Alpha or Mafia boss.',
    humanReplacement: 'Cold gray / Dark / Piercing / Bloodshot',
    genreExample: 'AI: "His piercing sapphire orbs gleamed in the dark." → Human: "His eyes were hard, black, and completely unreadable."'
  },
  {
    id: '9',
    aiWord: 'Multitude of',
    category: 'Adjective',
    whyItSmells: 'Formal non-fiction filler phrasing.',
    humanReplacement: 'Dozen / Dozens / Hundreds / Endless',
    genreExample: 'AI: "She faced a multitude of challenges." → Human: "She had three problems, and all of them could kill her."'
  },
  {
    id: '10',
    aiWord: 'A surge of',
    category: 'Adjective',
    whyItSmells: 'Generic filler for sudden feelings (a surge of anger, a surge of desire).',
    humanReplacement: '[Use physical sensation: heat in throat, ice in veins]',
    genreExample: 'AI: "A surge of panic gripped his heart." → Human: "Cold sweat broke out across the back of his neck."'
  }
];

export const SCENT_AUDIT_SAMPLES: ScentAuditSample[] = [
  {
    id: 'sample-werewolf',
    genre: 'Werewolf',
    title: 'Alpha\'s Rejected Rejection Scene',
    aiVersion: 'A complex tapestry of emotions washed over Lyra as Alpha Blake stepped into the dimly lit hallway. His sapphire eyes gleamed with an intricate intensity, serving as a testament to his dominance over the Bloodmoon pack. Ultimately, Lyra knew that delving deeper into his dark secrets would lead to danger, yet a surge of undeniable passion bound them together.',
    scentScore: 94,
    flaggedWords: ['complex tapestry', 'washed over', 'sapphire eyes', 'intricate', 'testament to', 'Ultimately', 'delving deeper', 'surge of'],
    humanVersion: 'The floorboards creaked before Blake even opened his mouth. Lyra pressed her spine against the damp concrete wall, watching his shadow stretch across the hallway. His eyes weren\'t human: they held that dull silver shine wolves get right before a kill. She swallowed down the taste of iron. One wrong breath, and he\'d smell the fear on her collarbone.',
    editorVerdict: 'REJECTED: "AI Scent detected in opening 30 seconds. Robotic cadence, gemstone eyes, preachy summary at end."'
  },
  {
    id: 'sample-mafia',
    genre: 'Mafia',
    title: 'Don Vincenzo\'s Warehouse Standoff',
    aiVersion: 'In the shadowy warehouse, Don Vincenzo stood as a beacon of power amidst the chaotic tapestry of the Milanese underworld. A multitude of thoughts crossed his mind as he delved into the enemy\'s demands. Ultimately, his brutal response was a testament to the unyielding honor of the family.',
    scentScore: 98,
    flaggedWords: ['beacon of power', 'tapestry', 'multitude of thoughts', 'delved into', 'Ultimately', 'testament to'],
    humanVersion: 'Vincenzo didn\'t bother wiping the gun oil off his knuckles. He flicked his cigarette onto the wet concrete and stepped over the shattered crate of 9mm ammo. "You brought three men to my dock," he said softly, clicking the safety off his Glock. "Your boss must hate your guts."',
    editorVerdict: 'REJECTED: "Smells like ChatGPT prompt 4.0. No blood, no grit, sounds like an essay summary."'
  },
  {
    id: 'sample-romance',
    genre: 'Romance',
    title: 'The Billionaire\'s Secret Contract',
    aiVersion: 'A surge of electric tension echoed in the penthouse as Julian signed the contract. Their eyes engaged in an intricate dance of silent negotiation. Her beauty was a testament to his temptation, and as desire washed over him, he realized their lives were forever intertwined in a tapestry of passion.',
    scentScore: 91,
    flaggedWords: ['surge of', 'intricate dance', 'testament to', 'washed over', 'tapestry of passion'],
    humanVersion: 'Julian pushed the pen across the glass desk. The nib clicked once against the steel trim. "Sign page twelve," he said, not looking up from his laptop screen. "And don\'t touch the scotch on your way out." Clara\'s fingers trembled, but she didn\'t drop the pen. She needed the five million dollars before the clinic shut down at midnight.',
    editorVerdict: 'REJECTED: "Zero tension. Generic AI romance filler. Human editors will mark this within 2 pages."'
  }
];

export const BONUSES: BonusItem[] = [
  {
    id: 'b1',
    number: 'BONUS #1',
    title: 'The Ultimate Scent-Kill Dictionary',
    subtitle: '100+ AI Words & Human Replacements',
    description: 'The cheat-sheet that flags every robotic word in your draft before you hit send. Instantly swap 100+ overused AI buzzwords, vague adjectives, and preachy scene conclusions with high-impact pulp fiction phrasing.',
    value: '₦35,000 / $45 Value',
    iconName: 'BookOpen',
    badge: 'MUST HAVE TOOL'
  },
  {
    id: 'b2',
    number: 'BONUS #2',
    title: 'The USD Platform Directory',
    subtitle: 'High-Paying Sites Currently Hiring Fiction Writers',
    description: 'Direct list of verified platforms, pay rates per 1,000 words ($0.80 - $2.50+), editor contacts, and specific genre demand (Werewolf, Mafia, Billionaire CEO, Secret Baby) paying directly to Nigerian Domiciliary accounts.',
    value: '₦45,000 / $60 Value',
    iconName: 'Globe',
    badge: 'DOM ACCOUNT ALERTS'
  },
  {
    id: 'b3',
    number: 'BONUS #3',
    title: 'The Voice-Planting Vault',
    subtitle: 'Pre-Made Guides for Alpha Characters',
    description: 'Ready-to-use psychological blueprints for cold Mafia Dons, ruthless Alpha Werewolves, and possessive Billionaires. Gives your AI outputs instant raw character voice so scenes don\'t read like polite chatbots.',
    value: '₦30,000 / $40 Value',
    iconName: 'Zap',
    badge: 'PLUG & PLAY'
  },
  {
    id: 'b4',
    number: 'BONUS #4',
    title: 'The Submission Hygiene Checklist',
    subtitle: 'Make Your Doc Look 100% Human & Professional',
    description: 'Formatting standard, dialogue rules, character sheet setup, and document metadata scrub so editors open your file and immediately stamp it "APPROVED FOR CONTRACT".',
    value: '₦20,000 / $25 Value',
    iconName: 'CheckCircle',
    badge: 'EDITOR FRIENDLY'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Tunde A.',
    location: 'Ibadan, Oyo State',
    genre: 'Werewolf & Alpha Fiction',
    earnings: '$1,420 Earned (Dom Account)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    quote: 'Omo, I was getting rejected 4 times out of 5 on WebNovel and GoodNovel. The editors kept telling me my chapters felt "generated." After applying the 4-layer Scent Audit in this playbook, my very first Mafia series got approved at $1.20 per 1k words. Got my first $800 alert last month!',
    proofBadge: 'Verified Contract Proof',
    date: '2 weeks ago'
  },
  {
    id: 't2',
    name: 'Chidimma N.',
    location: 'Enugu, Nigeria',
    genre: 'Billionaire Romance',
    earnings: '$950 Earned in 3 Weeks',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80',
    quote: 'I used to think I needed $200 courses or secret ChatGPT 4.0 plugins. I didn\'t know it was just the "Scent" ruining my stories! The Scent-Kill dictionary alone saved my life. Removed "tapestry" and "testament to" from my vocabulary forever. Now I submit 3 chapters a day without sweat.',
    proofBadge: 'Approved Writer',
    date: '3 weeks ago'
  },
  {
    id: 't3',
    name: 'Emeka O.',
    location: 'Lagos, Nigeria',
    genre: 'Mafia Standoff & Dark Romance',
    earnings: '$2,100 Dom Alert',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    quote: 'If you write for pay per word platforms, abeg stop copy-pasting raw ChatGPT. The editors have seen millions of those. The Layering Process in Section 4 is the real secret sauce. My editor actually complimented my "human touch" last week!',
    proofBadge: 'Dom Account Verified',
    date: '1 month ago'
  }
];

export const SECTION_BLUEPRINTS = [
  {
    num: '01',
    title: 'SECTION 1: THE MIRROR',
    subtitle: 'Direct Challenge & Pattern Interrupt',
    objective: 'Stops the scroll by calling out the raw truth: "Magic Prompts" don\'t fix AI Scent. Resonates deeply with data burn & rejection emails.',
    triggers: ['Empathy', 'Validation of effort', 'Contrarian hook', 'Naira devaluation pain point']
  },
  {
    num: '02',
    title: 'SECTION 2: THE HIDDEN COST',
    subtitle: 'Emotional Agitation & Future Loss',
    objective: 'Moves the pain from financial to personal identity: wasting youth, digital gatekeepers, shame of stuck talent.',
    triggers: ['Loss aversion', 'Identity threat', 'Urgency to break the cycle']
  },
  {
    num: '03',
    title: 'SECTION 3: THE INVISIBLE WALL',
    subtitle: 'Exposing the Editor\'s Filter',
    objective: 'Explains WHY rejections happen. Editors use eyes, not software, to spot rhythmic monotony and preachy summaries.',
    triggers: ['Authority insight', 'Debunking prompt myths', 'Visual recognition of AI flaws']
  },
  {
    num: '04',
    title: 'SECTION 4: THE SHIFT',
    subtitle: 'The 4-Layer Production Pipeline',
    objective: 'Introduces the solution: AI as raw material generator, layered with skeleton, sensory, and human emotion.',
    triggers: ['Paradigm shift', 'System vs Luck', 'Professional secret revealed']
  },
  {
    num: '05',
    title: 'SECTION 5: THE PATH',
    subtitle: 'Process Mindset & Scent Audit',
    objective: 'Bridges raw concept to exact technical execution: Plot density mapping + Scent Audits.',
    triggers: ['Actionable clarity', 'Framework thinking']
  },
  {
    num: '06',
    title: 'SECTION 6: THE VEHICLE',
    subtitle: 'Introducing The Invisible AI Ghostwriter',
    objective: 'Presents the Playbook as the engineered shortcut with Primary CTA #1.',
    triggers: ['Product introduction', 'Trench-tested credibility', 'Primary CTA 1']
  },
  {
    num: '07',
    title: 'SECTION 7: THE PROOF',
    subtitle: 'Engineering Results Over Theory',
    objective: 'Demonstrates real transformation from rejected author to approved USD earner.',
    triggers: ['Social proof', 'Before/After contrast', 'Instant result promise']
  },
  {
    num: '08',
    title: 'SECTION 8: THE EDGE',
    subtitle: 'The 4-Piece Shortcut Pack (Bonuses)',
    objective: 'Piles on massive perceived value with Scent Dictionary, USD Platform Directory, Voice Vault, and Hygiene Checklist.',
    triggers: ['Stacking value', 'Risk removal', 'Primary CTA 2']
  },
  {
    num: '09',
    title: 'SECTION 9: THE INVITATION',
    subtitle: 'The Two Choices Crossroads',
    objective: 'Forces a clear binary choice: keep gambling data on magic prompts OR master the professional pipeline.',
    triggers: ['Fork in the road', 'Fear of staying stagnant vs. desire for USD alerts']
  },
  {
    num: '10',
    title: 'SECTION 10: THE CLOSE',
    subtitle: 'Final Close & Urgency',
    objective: 'Seals the transaction with the invisible hand closing & Primary CTA #3.',
    triggers: ['Final urgency', 'Empowerment', 'Primary CTA 3']
  }
];
