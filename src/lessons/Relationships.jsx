import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, BookOpen, CheckCircle, Brain, Users, Clock, Monitor, Activity, Menu, X } from 'lucide-react';

// --- DATA: LESSON CONTENT (Refactored for Question -> Answer flow) ---
const LESSONS = [
  {
    id: 'bio-01',
    date: '06th Jan',
    topic: 'Biopsychology: Plasticity',
    slides: [
      {
        type: 'title',
        title: 'Plasticity and Functional Recovery',
        subtitle: 'Biopsychology - AQA A Level (2 Hour Lesson)',
        lo: ['Define neural plasticity and functional recovery.', 'Describe research into plasticity (Maguire et al., Draganski).', 'Explain mechanisms of recovery (Axonal sprouting, Recruitment).', 'Evaluate using research evidence and age factors.']
      },
      {
        type: 'donow',
        questions: [
          '1. What are the three main types of neurons?',
          '2. Which neurotransmitter is associated with inhibition (calming)?',
          '3. Define "action potential".',
          '4. Which lobe of the brain is associated with visual processing?',
          '5. What is the function of the myelin sheath?'
        ]
      },
      {
        type: 'feedback',
        title: 'Do Now: Answers',
        content: [
          'Sensory, Relay, Motor.',
          'GABA (or Serotonin).',
          'An electrical impulse attempting to travel down the axon.',
          'Occipital Lobe.',
          'To insulate the axon and speed up electrical transmission.'
        ]
      },
      // CYCLE 1: PLASTICITY
      {
        type: 'input',
        title: 'Input 1: Plasticity & Synaptic Pruning',
        content: [
          '**Plasticity:** The brain\'s tendency to change and adapt (functionally and physically) as a result of experience and new learning.',
          '**Gopnick et al (1999):** During infancy, the brain experiences a rapid growth in synaptic connections (peaking at ~15,000 per neuron).',
          '**Synaptic Pruning:** As we age, rarely used connections are deleted, while frequently used connections are strengthened.',
          '**Research - Maguire et al. (2000):** London Taxi Drivers had significantly more volume of grey matter in the **posterior hippocampus** than controls. Positive correlation with time on the job.',
          '**Research - Draganski et al. (2006):** Medical students showed changes in posterior hippocampus and parietal cortex 3 months before and after final exams.'
        ],
        modelInfo: 'Draw a timeline on the board contrasting "Infancy" (growth) vs "Adulthood" (pruning/specialisation).'
      },
      {
        type: 'afl',
        question: 'What is the term for the deletion of rarely used connections?'
      },
      {
        type: 'feedback',
        title: 'AFL Check',
        content: 'Synaptic Pruning'
      },
      {
        type: 'practice',
        title: 'Task 1: Data Interpretation',
        task: 'Maguire found a positive correlation between time spent as a taxi driver and volume of grey matter. \n1. Sketch what this graph would look like. \n2. Explain why we cannot conclude that driving a taxi CAUSES the brain to grow based on this study alone.',
        hint: 'Think about "Correlation vs Causation". Could they have had large hippocampi BEFORE becoming drivers?'
      },
      {
        type: 'feedback',
        title: 'Task 1 Feedback',
        content: [
          'Graph: Scattergram with upward trend (Line of best fit going up).',
          'Causation: It is a correlation. We don\'t know if driving caused the growth, OR if people with large hippocampi naturally choose to become taxi drivers (Selection bias).'
        ]
      },
      // CYCLE 2: FUNCTIONAL RECOVERY
      {
        type: 'input',
        title: 'Input 2: Functional Recovery Mechanisms',
        content: [
          '**Functional Recovery:** A form of plasticity following trauma (e.g., stroke). The brain rewires itself.',
          '**Neuronal Unmasking:** "Dormant" synapses open to allow function.',
          '**Axonal Sprouting:** The growth of new nerve endings which connect with other undamaged nerve cells to form new neuronal pathways.',
          '**Recruitment of Homologous Areas:** Similar areas on the opposite side of the brain take over specific tasks (e.g., if Broca\'s area on the left is damaged, the right equivalent might take over).'
        ]
      },
      {
        type: 'afl',
        question: 'If the left motor cortex is damaged, and the right motor cortex takes over control of the right hand, what is this called?'
      },
      {
        type: 'feedback',
        title: 'AFL Check',
        content: 'Recruitment of Homologous Areas'
      },
      {
        type: 'practice',
        title: 'Task 2: Application Scenario',
        task: 'Sarah, 25, suffered a stroke affecting her left hemisphere. Initially, she could not speak. After 6 months of intense rehab, she has regained most of her speech. \nUsing the terms "Axonal Sprouting" and "Homologous Areas", explain Sarah\'s recovery.',
        hint: 'Axonal Sprouting = new connections. Homologous = Right hemisphere helping out.'
      },
      {
        type: 'feedback',
        title: 'Task 2 Feedback',
        content: [
          'Axonal Sprouting: Undamaged neurons near the speech area grew new nerve endings to reconnect pathways.',
          'Homologous Areas: The right hemisphere (usually emotional language) may have been recruited to perform the language functions lost in the left.'
        ]
      },
      // CYCLE 3: EVALUATION & ESSAY
      {
        type: 'input',
        title: 'Input 3: Evaluation Points',
        content: [
          '**Strength: Practical Application:** Understanding plasticity has led to neurorehabilitation (movement therapy, electrical stimulation).',
          '**Limitation: Negative Plasticity:** Not all change is good. E.g., Phantom Limb Syndrome (60-80% of amputees) is due to cortical reorganization causing pain.',
          '**Limitation/Nuance: Age and Plasticity:** Functional recovery reduces with age. However, Bezzola et al. (2012) demonstrated 40 hours of golf training produced neural changes in participants aged 40-60. It does not stop, just slows.'
        ]
      },
      {
        type: 'practice',
        title: 'Extended Task: 16-Mark Essay Planning',
        task: 'Plan the following essay: "Discuss the extent to which the brain has the ability to change." (16 marks)',
        hint: 'AO1 (6 marks): Define Plasticity, Pruning, Recovery, Sprouting. \nAO3 (10 marks): Maguire (Support), Application (Rehab), Negative Plasticity (Phantom Limb), Age factors.'
      },
      {
        type: 'practice',
        title: 'Extended Task: Essay Writing',
        task: 'Write the first two paragraphs of this essay (AO1 and one PEEL paragraph for AO3). Time limit: 15 minutes.',
        hint: 'Focus on structure: Point, Evidence, Explain, Link.'
      },
      {
        type: 'review',
        title: 'Review',
        content: [
          '**Key Term Check:**',
          '- Plasticity',
          '- Synaptic Pruning',
          '- Axonal Sprouting',
          '- Homologous Recruitment'
        ]
      }
    ]
  },
  {
    id: 'bio-02',
    date: '08th Jan',
    topic: 'Biopsychology: Hemispheric Lateralisation',
    slides: [
      {
        type: 'title',
        title: 'Hemispheric Lateralisation & Split-Brain Research',
        subtitle: 'Biopsychology (2 Hour Lesson)',
        lo: ['Explain hemispheric lateralisation.', 'Outline Sperry’s split-brain research (Visual & Tactile).', 'Evaluate split-brain research (Methodology & Generalisation).']
      },
      {
        type: 'donow',
        questions: [
          '1. What is the corpus callosum?',
          '2. Define plasticity.',
          '3. Who studied London Taxi Drivers?',
          '4. What is the "somatosensory area"?',
          '5. Which hemisphere usually dominates language?'
        ]
      },
      {
        type: 'feedback',
        title: 'Do Now: Answers',
        content: [
          'A bundle of fibres connecting the two hemispheres.',
          'The brain\'s ability to change and adapt.',
          'Maguire et al.',
          'Area processing sensory information from the skin.',
          'Left Hemisphere.'
        ]
      },
      // CYCLE 1: SPERRY'S PROCEDURE
      {
        type: 'input',
        title: 'Input 1: Lateralisation & Sperry (1968)',
        content: [
          '**Lateralisation:** The idea that two halves of the brain are functionally different.',
          '**Commissurotomy:** Surgical cutting of the corpus callosum to control severe epilepsy. Prevents communication between hemispheres.',
          '**Sperry\'s Procedure:** Quasi-experiment. 11 Split-brain patients.',
          '**The T-scope:** Images flashed for 1/10th of a second to either Left Visual Field (LVF) or Right Visual Field (RVF). This speed prevents eye movement, isolating the hemisphere.'
        ],
        modelInfo: 'Draw a diagram of the visual fields crossing over. LVF -> Right Hemisphere. RVF -> Left Hemisphere.'
      },
      {
        type: 'afl',
        question: 'Why were images flashed for only 1/10th of a second?'
      },
      {
        type: 'feedback',
        title: 'AFL Check',
        content: 'To prevent the participant moving their eyes (saccadic movement) which would allow information to enter both visual fields.'
      },
      {
        type: 'practice',
        title: 'Task 1: Visual Fields',
        task: 'Draw a diagram showing a split-brain patient. An apple is shown to their LEFT visual field. \n1. Which hemisphere receives this info? \n2. Can they say "Apple"? \n3. Can they draw it? With which hand?',
        hint: 'Left Visual Field -> Right Hemisphere. Right Hemisphere has NO language, but can draw with the LEFT hand.'
      },
      {
        type: 'feedback',
        title: 'Task 1 Feedback',
        content: [
          '1. Right Hemisphere.',
          '2. No (Language is in the Left).',
          '3. Yes, with the Left Hand (controlled by Right Hemisphere).'
        ]
      },
      // CYCLE 2: FINDINGS
      {
        type: 'input',
        title: 'Input 2: Key Findings',
        content: [
          '**Describing what you see:** RVF (LH) -> Can describe. LVF (RH) -> Cannot describe ("I see nothing").',
          '**Recognition by Touch:** If object shown to LVF, they can select matching object from a grab-bag using LEFT hand. They still cannot name it.',
          '**Composite Words:** "Key" (LVF) and "Ring" (RVF). Hand selects "Key", Mouth says "Ring".',
          '**Matching Faces:** Right hemisphere (LVF) is dominant for recognising faces.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 2: The "Key-Ring" Scenario',
        task: 'A patient sees "TOAD" in their Left Visual Field and "STOOL" in their Right Visual Field. \n1. What will they SAY? \n2. What will they write with their LEFT hand?',
        hint: 'Say = Left Hemisphere (RVF). Write Left Hand = Right Hemisphere (LVF).'
      },
      {
        type: 'feedback',
        title: 'Task 2 Feedback',
        content: [
          '1. They say "STOOL" (RVF -> Left Hemisphere -> Language).',
          '2. They write "TOAD" (LVF -> Right Hemisphere -> Left Hand).'
        ]
      },
      // CYCLE 3: EVALUATION
      {
        type: 'input',
        title: 'Input 3: Evaluation',
        content: [
          '**Strength: Methodology:** Highly specialised and standardised procedure (the 1/10th second control). Internal Validity.',
          '**Limitation: Generalisation:** Sample of only 11. All had history of severe epilepsy. The epilepsy (or drugs) may have caused unique brain changes, not the surgery.',
          '**Limitation: Differences in function may be overstated:** Modern neuroscience suggests the brain is more plastic. Turk et al (2002) found a patient (JW) who developed the capacity to speak out of the right hemisphere.'
        ]
      },
      {
        type: 'practice',
        title: 'Extended Task: Essay Writing',
        task: 'Write a full PEEL paragraph evaluating Sperry\'s research. Choose either "Methodological Strengths" or "Issues with Generalisation".',
        hint: 'Point: Sperry used a standardised procedure. Evidence: 1/10th second exposure. Explain: High internal validity. Link: Supports lateralisation theory.'
      },
      {
        type: 'review',
        title: 'Debate: Nature vs Nurture',
        content: [
          '**Think-Pair-Share:**',
          'Does the fact that language is almost always in the left hemisphere suggest lateralisation is innate (Nature) or learned (Nurture)?',
          'Consider: Recruitment of homologous areas suggests potential for change (Nurture/Plasticity).'
        ]
      }
    ]
  },
  {
    id: 'rel-01',
    date: '13th Jan',
    topic: 'Relationships: Evolutionary Explanations',
    slides: [
      {
        type: 'title',
        title: 'Evolutionary Explanations for Partner Preferences',
        subtitle: 'Relationships (2 Hour Lesson)',
        lo: ['Explain sexual selection (Inter/Intra).', 'Explain Anisogamy.', 'Evaluate evolutionary explanations (Buss, Clark & Hatfield, Alpha Bias).']
      },
      {
        type: 'donow',
        questions: [
          '1. Define "genotype".',
          '2. Define "phenotype".',
          '3. Which approach focuses on the unconscious?',
          '4. What is "natural selection"?',
          '5. Name one hormone associated with aggression.'
        ]
      },
      {
        type: 'feedback',
        title: 'Do Now: Answers',
        content: [
          'Genetic makeup.',
          'Observable characteristics.',
          'Psychodynamic.',
          'Survival of the fittest/passing on adaptive traits.',
          'Testosterone.'
        ]
      },
      // CYCLE 1: THE MECHANISMS
      {
        type: 'input',
        title: 'Input 1: Anisogamy & Selection',
        content: [
          '**Anisogamy:** The fundamental difference between male and female gametes.',
          '- **Male:** Sperm (Small, mobile, created continuously, low energy cost).',
          '- **Female:** Egg (Large, static, created rarely, high energy cost).',
          '**Consequence:** "Sperm is cheap, eggs are expensive".',
          '**Strategies:**',
          '- Females must be choosy (Quality) -> **Inter-sexual selection**.',
          '- Males must compete (Quantity) -> **Intra-sexual selection**.'
        ]
      },
      {
        type: 'afl',
        question: 'Which type of selection is associated with "Female Choice"?'
      },
      {
        type: 'feedback',
        title: 'AFL Check',
        content: 'Inter-sexual selection.'
      },
      {
        type: 'practice',
        title: 'Task 1: Explain the Link',
        task: 'Write a paragraph explaining how "Anisogamy" leads to "Inter-sexual selection". Use the concept of "Parental Investment".',
        hint: 'Start with the energy cost of the egg vs sperm. Lead into why this makes females risk-averse.'
      },
      // CYCLE 2: RESEARCH SUPPORT
      {
        type: 'input',
        title: 'Input 2: Research Evidence',
        content: [
          '**Buss (1989):** Cross-cultural study (33 countries, 10,000+ people).',
          '- Findings: Women desire resources (ambition/money). Men desire reproductive value (youth/looks).',
          '**Clark & Hatfield (1989):** The "Campus Study".',
          '- Confederates approached students: "Would you go to bed with me tonight?"',
          '- **Results:** 75% of males said YES. 0% of females said YES.',
          '- Supports the idea that females are choosier and males act on quantity.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 2: Critical Thinking',
        task: 'Critique the Clark & Hatfield study. Apart from evolutionary drives, why might 0% of women say no? Think about safety and social stigma.',
        hint: 'Is it biology or is it fear of danger/being judged (Social Norms)?'
      },
      {
        type: 'feedback',
        title: 'Task 2 Feedback',
        content: [
          'Safety: Women are socialised to perceive danger in stranger encounters.',
          'Stigma: Women may be judged more harshly for "easy" sexual behaviour (Double Standard).'
        ]
      },
      // CYCLE 3: EVALUATION & ISSUES
      {
        type: 'input',
        title: 'Input 3: Evaluation & Debates',
        content: [
          '**Strength:** Research support (Buss) is cross-cultural, suggesting universality (Nature).',
          '**Limitation: Alpha Bias:** Exaggerates differences between men and women. Argues behaviour is determined by biology (Biological Determinism).',
          '**Limitation: Temporal Validity:** Bereczkei (1997) argues social change (women working) means women no longer depend on men for resources. Preferences are changing.'
        ]
      },
      {
        type: 'practice',
        title: 'Extended Task: Essay Planning',
        task: 'Plan a 16-mark essay: "Discuss evolutionary explanations for partner preferences." \nStructure: \n1. Intro (Anisogamy). \n2. Inter/Intra Selection. \n3. Buss (Support). \n4. Social/Cultural Change (Limitation). \n5. Clark & Hatfield (Support).',
        hint: 'Make sure to link the evaluation back to the theory.'
      },
      {
        type: 'review',
        title: 'Review',
        content: [
          '**Quick Fire:**',
          '- Who did the campus study? (Clark & Hatfield)',
          '- Who surveyed 33 countries? (Buss)',
          '- What is the term for egg/sperm differences? (Anisogamy)'
        ]
      }
    ]
  },
  {
    id: 'rel-02',
    date: '15th Jan',
    topic: 'Relationships: Attractiveness',
    slides: [
      {
        type: 'title',
        title: 'Factors Affecting Attraction: Physical Attractiveness',
        subtitle: 'Relationships (2 Hour Lesson)',
        lo: ['Explain the Halo Effect.', 'Explain the Matching Hypothesis.', 'Evaluate the role of physical attractiveness (Walster, Feingold, Palmer & Peterson).']
      },
      {
        type: 'donow',
        questions: [
          '1. What is anisogamy?',
          '2. What is intra-sexual selection?',
          '3. Who conducted the study on 33 countries?',
          '4. What is a "schema"?',
          '5. Define "validity".'
        ]
      },
      {
        type: 'feedback',
        title: 'Do Now: Answers',
        content: [
          'Difference in gametes (sperm vs egg).',
          'Mate competition (Male vs Male).',
          'Buss.',
          'A mental framework of beliefs/expectations.',
          'Whether a test measures what it claims to measure.'
        ]
      },
      // CYCLE 1: HALO EFFECT
      {
        type: 'input',
        title: 'Input 1: The Halo Effect',
        content: [
          '**The Halo Effect:** A cognitive bias where one positive characteristic (attractiveness) leads us to assume other positive characteristics (kind, successful, smart).',
          '**Dion et al. (1972):** "What is beautiful is good". Found attractive people were consistently rated as kind, strong, sociable, and successful.',
          '**Palmer & Peterson (2012):** Found attractive people were rated as more politically knowledgeable and competent.'
        ]
      },
      {
        type: 'afl',
        question: 'Does the Halo Effect suggest we judge personality based on looks?'
      },
      {
        type: 'feedback',
        title: 'AFL Check',
        content: 'Yes. We assume positive personality traits based on positive physical traits.'
      },
      {
        type: 'practice',
        title: 'Task 1: Real World Application',
        task: 'Discuss in pairs: How might the Halo Effect influence a job interview or a court case? Write down one example for each.',
        hint: 'Think about "lenient sentencing" or "hiring based on appearance".'
      },
      // CYCLE 2: MATCHING HYPOTHESIS
      {
        type: 'input',
        title: 'Input 2: The Matching Hypothesis',
        content: [
          '**Walster (1966):**',
          '- Ideally, we all want the most attractive partner.',
          '- However, we fear rejection.',
          '- Therefore, we compromise and select a partner who is of a similar level of "social desirability" (attractiveness) to ourselves.',
          '- **The Computer Dance Study (1966):** Initial study FAILED to support this (everyone just wanted the hot partners).',
          '- **Feingold (1988):** Meta-analysis of real couples found a strong correlation in attractiveness ratings.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 2: Study Analysis',
        task: 'Walster\'s first study failed to support the hypothesis (students just wanted the attractive dates regardless of their own looks). Why might this have happened in a "blind date" setup compared to real life?',
        hint: 'In a blind date set up by researchers, is the "Fear of Rejection" real?'
      },
      {
        type: 'feedback',
        title: 'Task 2 Feedback',
        content: [
          'Fear of Rejection: In a blind date organized by researchers, the fear of rejection is removed/lowered. In real life, asking someone out carries a social risk, so we are more careful to match.'
        ]
      },
      // CYCLE 3: COMPLEX MATCHING
      {
        type: 'input',
        title: 'Input 3: Complex Matching & Evaluation',
        content: [
          '**Complex Matching (Towhey):** People may "match" physical attractiveness with OTHER traits (e.g., Wealth, Personality). An older, wealthy man matching with a younger, attractive woman.',
          '**Individual Differences:** Towhey (1979) found that people who scored high on the MACHO scale (sexist attitudes) were influenced by looks. Low scorers were not. Shows looks aren\'t important to everyone.',
          '**Cultural Consistency:** What is considered attractive (symmetry, neotenous/baby faces) is consistent across cultures (Cunningham).'
        ]
      },
      {
        type: 'practice',
        title: 'Extended Task: Essay Writing (12 Marks)',
        task: 'Write a 12-mark essay: "Discuss physical attractiveness as a factor affecting attraction." Time: 20 minutes.',
        hint: 'Outline Halo Effect & Matching Hypothesis. Evaluate with Feingold (Support) and Towhey (Individual diffs).'
      },
      {
        type: 'review',
        title: 'Plenary',
        content: [
          'What is the key factor that stops us choosing the most attractive person?',
          '**Fear of Rejection.**'
        ]
      }
    ]
  },
  {
    id: 'rel-03',
    date: '20th Jan',
    topic: 'Relationships: Self Disclosure',
    slides: [
      {
        type: 'title',
        title: 'Factors Affecting Attraction: Self-Disclosure',
        subtitle: 'Relationships (2 Hour Lesson)',
        lo: ['Define self-disclosure.', 'Explain Social Penetration Theory (Altman & Taylor).', 'Evaluate the role of self-disclosure (Cultural diffs, Correlation vs Causation).']
      },
      {
        type: 'donow',
        questions: [
          '1. What does the "Halo Effect" suggest?',
          '2. What is the Matching Hypothesis?',
          '3. Define "reciprocity" in attachment.',
          '4. What is "internalisation" (Social Influence)?',
          '5. Who proposed Social Penetration Theory?'
        ]
      },
      {
        type: 'feedback',
        title: 'Do Now: Answers',
        content: [
          'Attractive people are assumed to be nice/smart.',
          'We choose partners of similar attractiveness.',
          'Two-way process, responding to each other\'s signals.',
          'Genuine acceptance of group norms (private and public).',
          'Altman and Taylor.'
        ]
      },
      // CYCLE 1: THEORY
      {
        type: 'input',
        title: 'Input 1: Social Penetration Theory',
        content: [
          '**Altman & Taylor (1973):** Relationships are a gradual process of revealing your inner self.',
          '**The Onion Metaphor:**',
          '- **Breadth:** Many topics, but superficial (Outer layers) - e.g., weather, job.',
          '- **Depth:** Fewer topics, but personal (Inner layers) - e.g., secrets, fears.',
          '**Reciprocity:** Ideally, if I disclose, you disclose. This builds trust.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 1: The First Date vs The 100th Date',
        task: 'Create a dialogue for a "First Date" vs a "100th Date". \nHighlight the difference in Breadth and Depth of conversation in your script.',
        hint: 'First date: "I like pizza". 100th date: "I\'m afraid of failing my parents".'
      },
      // CYCLE 2: RESEARCH & TIMING
      {
        type: 'input',
        title: 'Input 2: Timing and Satisfaction',
        content: [
          '**Sprecher & Hendrick (2004):** Strong correlation between satisfaction and self-disclosure in couples.',
          '**Laurenceau (2005):** Diary entries showed that self-disclosure led to higher intimacy.',
          '**Timing is key:** Disclosing too much too soon ("Boom and Bust") can be off-putting. It violates social norms.',
          '**Reciprocity is key:** If one person discloses and the other stays silent, trust is broken.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 2: Scenario Analysis',
        task: 'Dave tells his new girlfriend about his criminal record on their second date. She stops texting him. Why? Use the theory.',
        hint: 'He went too "Deep" too soon. Violation of norms.'
      },
      // CYCLE 3: EVALUATION
      {
        type: 'input',
        title: 'Input 3: Cultural Differences',
        content: [
          '**Cultural Differences (Tang et al, 2013):**',
          '- Individualist cultures (USA): Disclose more sexual thoughts/feelings.',
          '- Collectivist cultures (China): Disclose fewer sexual thoughts.',
          '- **Issue:** The theory is based on Western norms (Ethnocentric).',
          '**Correlation vs Causation:** Does disclosure cause satisfaction, or does being satisfied make you disclose more?'
        ]
      },
      {
        type: 'practice',
        title: 'Extended Task: Essay Planning',
        task: 'Plan a 16-mark essay. "Discuss research into self-disclosure." \nAO1: Theory (Onion, Breadth/Depth, Reciprocity). \nAO3: Sprecher (Support), Cultural Bias (Tang), Real World App (Therapy).',
        hint: 'Focus on the "Correlation vs Causation" point for a high-level analysis.'
      },
      {
        type: 'review',
        title: 'Review',
        content: [
          '1. Name the metaphor used (Onion).',
          '2. Name the two dimensions (Breadth and Depth).',
          '3. What is the issue with Western research? (Cultural bias).'
        ]
      }
    ]
  },
  {
    id: 'rel-04',
    date: '22nd Jan',
    topic: 'Relationships: Filter Theory',
    slides: [
      {
        type: 'title',
        title: 'Factors Affecting Attraction: Filter Theory',
        subtitle: 'Relationships (2 Hour Lesson)',
        lo: ['Explain Kerckhoff and Davis’s Filter Theory.', 'Identify the three levels of filters.', 'Evaluate Filter Theory (Winch, Levinger).']
      },
      {
        type: 'donow',
        questions: [
          '1. What is the "Onion Metaphor"?',
          '2. Name one researcher for Self-Disclosure.',
          '3. What is "breadth" of disclosure?',
          '4. What is a longitudinal study?',
          '5. Define "ethnocentrism".'
        ]
      },
      {
        type: 'feedback',
        title: 'Do Now: Answers',
        content: [
          'Depth of disclosure increases over time.',
          'Sprecher & Hendrick / Altman & Taylor.',
          'The range of topics discussed.',
          'Study over a long period of time.',
          'Judging other cultures by the standards of your own.'
        ]
      },
      // CYCLE 1: THE FILTERS
      {
        type: 'input',
        title: 'Input 1: The Three Filters',
        content: [
          '**Kerckhoff and Davis (1962):** Longitudinal study of student couples.',
          '**Filter 1: Social Demography:** "The Field of Availables". Factors: Proximity, Social Class, Education. We are likely to meet people who live near us and share our background.',
          '**Filter 2: Similarity in Attitudes:** "The Field of Desirables". Crucial for short-term couples (<18 months). Sharing beliefs/values promotes communication.',
          '**Filter 3: Complementarity:** Crucial for long-term couples (>18 months). Opposites attract in terms of needs (e.g., Nurturer + Need for care).'
        ]
      },
      {
        type: 'afl',
        question: 'Which filter is most important for couples together for MORE than 18 months?'
      },
      {
        type: 'feedback',
        title: 'AFL Check',
        content: 'Complementarity.'
      },
      {
        type: 'practice',
        title: 'Task 1: The Funnel',
        task: 'Draw a funnel diagram. Label the three filters. At the top, put "All people". At the bottom, put "Partner". Explain how each filter reduces the numbers.',
        hint: 'Demography removes 99% of people (distance). Similarity removes those we argue with. Complementarity keeps the bond.'
      },
      // CYCLE 2: EVIDENCE
      {
        type: 'input',
        title: 'Input 2: Research Evidence',
        content: [
          '**Support: Winch (1958):** Found that similarities of personality/interests were important in early stages, but complementarity of needs was more important in married couples.',
          '**Failure to Replicate: Levinger (1974):** Could not replicate the findings. Argued that social change means "18 months" is no longer a valid cut-off point for commitment.',
          '**Direction of Causality:** Anderson (2003) found that we don\'t choose similar partners; we BECOME similar over time (Emotional Convergence).'
        ]
      },
      {
        type: 'practice',
        title: 'Task 2: Critical Thinking',
        task: 'Why might Filter Theory be less relevant today than in 1962? Think about Tinder and remote working.',
        hint: 'Does "Proximity" matter as much with the internet? Do we filter by demography as strictly?'
      },
      {
        type: 'feedback',
        title: 'Task 2 Feedback',
        content: [
          'Technology reduces importance of Proximity (Filter 1).',
          'Modern society is more mobile and less class-segregated, so demography limits us less.'
        ]
      },
      // CYCLE 3: ESSAY
      {
        type: 'input',
        title: 'Input 3: Evaluation Summary',
        content: [
          '**Temporal Validity:** The theory assumes relationships progress linearly (Demography -> Attitudes -> Needs). Modern dating is more fluid.',
          '**Cultural Bias:** Western, individualist focus. In arranged marriages, filters are applied by parents, not the individuals.',
          '**Face Validity:** It "makes sense" - we all intuitively agree that proximity and similarity matter.'
        ]
      },
      {
        type: 'practice',
        title: 'Extended Task: Essay Writing',
        task: 'Write a full 16-mark essay on Filter Theory. Time: 25 minutes.',
        hint: 'Use Levinger and Anderson as your key evaluation points.'
      },
      {
        type: 'review',
        title: 'Review',
        content: [
          '**Check:**',
          '- What defines the "Field of Availables"? (Demography)',
          '- What defines the "Field of Desirables"? (Similarity)',
          '- Who failed to replicate the study? (Levinger)'
        ]
      }
    ]
  },
  {
    id: 'rel-05',
    date: '27th Jan',
    topic: 'Relationships: Social Exchange Theory',
    slides: [
      {
        type: 'title',
        title: 'Social Exchange Theory (SET)',
        subtitle: 'Relationships (2 Hour Lesson)',
        lo: ['Explain the assumptions of SET (Minimax, Profit).', 'Define Comparison Level (CL) and CLalt.', 'Evaluate SET (Equity, Artificial tasks).']
      },
      {
        type: 'donow',
        questions: [
          '1. Name the three filters in Filter Theory.',
          '2. Who proposed Filter Theory?',
          '3. What is operant conditioning?',
          '4. Define "Economic Theory" in psychology.',
          '5. What is "Complementarity"?'
        ]
      },
      {
        type: 'feedback',
        title: 'Do Now: Answers',
        content: [
          'Demography, Similarity, Complementarity.',
          'Kerckhoff & Davis.',
          'Learning via consequences (rewards/punishment).',
          'Theories that view relationships as exchange of resources.',
          'Partners having traits that balance each other.'
        ]
      },
      // CYCLE 1: CONCEPTS
      {
        type: 'input',
        title: 'Input 1: Economic Assumptions',
        content: [
          '**Thibaut & Kelley (1959):** Relationships are like business transactions.',
          '**Minimax Principle:** Humans are selfish. We try to minimise costs (stress, money, time) and maximise rewards (sex, companionship, praise).',
          '**Profit:** Rewards minus Costs = Profit. We stay if there is a profit.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 1: Cost-Benefit Analysis',
        task: 'Create a "Balance Sheet" for a celebrity couple (e.g., Posh and Becks). List 5 potential Rewards and 5 potential Costs of their relationship.',
        hint: 'Rewards: Image, Wealth. Costs: Lack of privacy, schedule conflicts.'
      },
      // CYCLE 2: COMPARISON LEVELS
      {
        type: 'input',
        title: 'Input 2: Comparison Levels',
        content: [
          '**Comparison Level (CL):** The amount of reward you believe you *deserve*. Based on past experience, self-esteem, and social norms. High CL = expect a lot.',
          '**Comparison Level for Alternatives (CLalt):** "Could I do better elsewhere?". "Is being single better than this?".',
          '**Prediction:** We stay if Current Profit > CLalt.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 2: Scenario Analysis',
        task: 'Jenny is in a relationship where she does all the cleaning (Cost). She stays. Why? Use CL and CLalt.',
        hint: 'Her current Profit is low. Her CL might be high (dissatisfaction). BUT her CLalt is LOW (fears being alone is worse).'
      },
      {
        type: 'feedback',
        title: 'Task 2 Feedback',
        content: [
          'CL: If she stays, she might have a LOW CL (low self-esteem).',
          'CLalt: She likely believes the alternative (being single/alone) is WORSE than the current bad relationship.'
        ]
      },
      // CYCLE 3: STAGES & EVALUATION
      {
        type: 'input',
        title: 'Input 3: Stages & Evaluation',
        content: [
          '**Stages:** Sampling (exploring), Bargaining (negotiating), Commitment (stable), Institutionalisation (norms settled).',
          '**Limitation: Equity:** SET ignores fairness. It says we want MAX profit. Equity theory says we want FAIRNESS (not too much, not too little).',
          '**Limitation: Direction of Causality:** Argyle argues we only count costs when we are ALREADY unhappy.',
          '**Limitation: Artificial Research:** Much research involves game-playing (Prisoner\'s Dilemma) with strangers, not real relationships.'
        ]
      },
      {
        type: 'practice',
        title: 'Extended Task: Essay Writing (16 marks)',
        task: 'Write a 16-mark essay on Social Exchange Theory. Time: 25 minutes.',
        hint: 'AO1: Minimax, CL, CLalt, Stages. AO3: Equity ignores fairness, Artificial research, Real world application (CBT/Couple therapy).'
      },
      {
        type: 'review',
        title: 'Review',
        content: [
          '**Quick Definitions:**',
          '- CL (What we deserve)',
          '- CLalt (What we could get elsewhere)',
          '- Minimax (Max reward, min cost)'
        ]
      }
    ]
  },
  {
    id: 'rel-06',
    date: '29th Jan',
    topic: 'Relationships: Equity Theory & Rusbult',
    slides: [
      {
        type: 'title',
        title: 'Equity Theory & Rusbult’s Investment Model',
        subtitle: 'Relationships (Double Topic - 2 Hours)',
        lo: ['Distinguish Equity from Equality.', 'Explain Rusbult’s Investment Model (Satisfaction, Alternatives, Investment).', 'Evaluate both theories.']
      },
      {
        type: 'donow',
        questions: [
          '1. What is the Minimax principle?',
          '2. What is CLalt?',
          '3. What happens if CLalt is high?',
          '4. Define "Cost" in a relationship.',
          '5. Is SET a cognitive or behavioural theory?'
        ]
      },
      {
        type: 'feedback',
        title: 'Do Now: Answers',
        content: [
          'Minimise cost, maximise reward.',
          'Comparison Level for Alternatives.',
          'We likely leave the relationship.',
          'Loss of time, stress, money, etc.',
          'Economic (elements of both). '
        ]
      },
      // CYCLE 1: EQUITY THEORY
      {
        type: 'input',
        title: 'Input 1: Equity Theory (Walster)',
        content: [
          '**Criticism of SET:** SET says we are selfish. Walster (1978) says we want **Fairness**.',
          '**Equity vs Equality:**',
          '- Equality: Everyone gets same amount.',
          '- Equity: Ratio of inputs to outputs is fair. (If you put in a lot, you should get a lot out).',
          '**Inequity:**',
          '- Over-benefitted: Feels guilt/shame.',
          '- Under-benefitted: Feels resentment/anger.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 1: Equity vs Equality',
        task: 'Draw two diagrams: one showing an "Equal" relationship, one showing an "Equitable" relationship (where one partner is disabled or works harder).',
        hint: 'Equitable might mean one puts in 80% and gets 80% of rewards, while other puts in 20% and gets 20%.'
      },
      // CYCLE 2: RUSBULT'S INVESTMENT MODEL
      {
        type: 'input',
        title: 'Input 2: Rusbult’s Investment Model',
        content: [
          '**The Problem:** SET/Equity don\'t explain why people stay in abusive relationships (High cost, low reward, high inequity).',
          '**Rusbult (2011):** Commitment is the key.',
          '**3 Factors:**',
          '1. **Satisfaction:** (Rewards > Costs).',
          '2. **Alternatives:** (Are they better?).',
          '3. **Investment Size:** Intrinsic (money, emotion) + Extrinsic (kids, house). Sunk Cost.',
          '**Formula:** Satisfaction - Alternatives + Investment = Commitment.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 2: Case Study Application',
        task: 'Apply Rusbult to " battered women". Why might they stay according to the model?',
        hint: 'Low Satisfaction, but maybe Low Alternatives (no money/home) and High Investment (Children/History).'
      },
      {
        type: 'feedback',
        title: 'Task 2 Feedback',
        content: [
          'Rusbult argues they stay because **Investment** is high and **Alternatives** (like being homeless) are low.',
          'Commitment is high despite low satisfaction.'
        ]
      },
      // CYCLE 3: MAINTENANCE MECHANISMS & EVALUATION
      {
        type: 'input',
        title: 'Input 3: Maintenance & Evaluation',
        content: [
          '**Maintenance Mechanisms:** How committed partners act.',
          '- Accommodation (not keeping score).',
          '- Willingness to sacrifice.',
          '- Positive Illusions (idealising partner).',
          '- Ridiculing Alternatives (saying other men/women are ugly/boring).',
          '**Evaluation:** Le & Agnew (Meta-analysis) supports the model across cultures. Explains abusive relationships (high explanatory power).'
        ]
      },
      {
        type: 'practice',
        title: 'Extended Task: Venn Diagram & Essay Plan',
        task: '1. Draw a Venn Diagram comparing SET, Equity, and Rusbult. \n2. Plan a 16-mark essay on Rusbult\'s Model.',
        hint: 'Common: Economic. Unique: Rusbult adds Investment/Maintenance mechanisms.'
      },
      {
        type: 'review',
        title: 'Review',
        content: [
          '**Which theory explains...**',
          '- Why we leave for a better partner? (SET/Rusbult)',
          '- Why we feel guilty getting gifts? (Equity)',
          '- Why we stay for the kids? (Rusbult)'
        ]
      }
    ]
  },
  {
    id: 'rel-07',
    date: '3rd Feb',
    topic: 'Relationships: Breakdown',
    slides: [
      {
        type: 'title',
        title: 'Duck’s Phase Model of Relationship Breakdown',
        subtitle: 'Relationships (2 Hour Lesson)',
        lo: ['Identify the four phases of breakdown.', 'Explain the threshold for each phase.', 'Evaluate the model (Resurrection, Methodological issues).']
      },
      {
        type: 'donow',
        questions: [
          '1. What is "Investment" (Rusbult)?',
          '2. What is "Inequity"?',
          '3. Define "Commitment".',
          '4. What is the difference between intrinsic and extrinsic investment?',
          '5. Who proposed the Phase Model?'
        ]
      },
      {
        type: 'feedback',
        title: 'Do Now: Answers',
        content: [
          'Resources we would lose if we left.',
          'Unfair distribution of rewards/costs.',
          'Intent to persist in a relationship.',
          'Intrinsic = put IN; Extrinsic = resulting FROM.',
          'Duck.'
        ]
      },
      // CYCLE 1: THE PHASES
      {
        type: 'input',
        title: 'Input 1: The First 3 Phases',
        content: [
          '**Duck (2007):** Breakdown is a process, not an event.',
          '**1. Intra-psychic:** "I can\'t stand this anymore." (Internal brooding, focus on faults).',
          '**2. Dyadic:** "I would be justified in withdrawing." (Confrontation, airing grievances to partner, negotiation).',
          '**3. Social:** "I mean it." (Going public, seeking support from friends, point of no return).'
        ]
      },
      {
        type: 'practice',
        title: 'Task 1: Scripting',
        task: 'Write a 3-line script for a couple in the Dyadic Phase. It must show "Confrontation" and "Negotiation".',
        hint: '"We need to talk about your spending..."'
      },
      // CYCLE 2: ENDING
      {
        type: 'input',
        title: 'Input 2: Grave-dressing & Resurrection',
        content: [
          '**4. Grave-dressing:** "It\'s now inevitable." (Spinning the story, saving face, "It wasn\'t me, it was them", creating a public narrative).',
          '**5. Resurrection Phase (Rollie & Duck, 2006):** Added later. Moving beyond the pain, using the experience for personal growth. "I\'m stronger now".'
        ]
      },
      {
        type: 'practice',
        title: 'Task 2: Celebrity Breakups',
        task: 'Think of a celebrity breakup. Identify the "Grave-dressing". How did they present the split to the media to look good?',
        hint: '"Conscious uncoupling" (Gwyneth Paltrow).'
      },
      // CYCLE 3: EVALUATION
      {
        type: 'input',
        title: 'Input 3: Evaluation',
        content: [
          '**Real World Application:** Helps in therapy. E.g., if in Intra-psychic, focus on positive thinking. If in Dyadic, focus on communication skills.',
          '**Methodological Issues:** Retrospective data. Participants give accounts AFTER the breakup, so memory is distorted. We rarely study the early phases as they happen.',
          '**Description vs Explanation:** The model describes WHAT happens, but not really WHY (unlike Flemlee\'s Fatal Attraction hypothesis).'
        ]
      },
      {
        type: 'practice',
        title: 'Extended Task: Essay Writing',
        task: 'Write a 16-mark essay: "Discuss Duck’s Phase Model." Time: 25 minutes.',
        hint: 'AO1: 4 Phases + Resurrection. AO3: Application (Therapy), Retrospective Data, Cultural Bias (Individualist).'
      },
      {
        type: 'review',
        title: 'Review',
        content: [
          '**Identify the Phase:**',
          '- "I\'ll tell my mum." (Social)',
          '- "I\'ll write a song about how bad he was." (Grave-dressing)',
          '- "I\'m thinking about leaving." (Intra-psychic)'
        ]
      }
    ]
  },
  {
    id: 'rel-08',
    date: '5th Feb',
    topic: 'Relationships: Virtual Relationships',
    slides: [
      {
        type: 'title',
        title: 'Virtual Relationships in Social Media',
        subtitle: 'Relationships (2 Hour Lesson)',
        lo: ['Explain Self-disclosure in virtual relationships (Reduced Cues vs Hyperpersonal).', 'Explain Absence of Gating.', 'Evaluate the theories.']
      },
      {
        type: 'donow',
        questions: [
          '1. Name the 4 phases of Duck’s model.',
          '2. What happens in the Grave-dressing phase?',
          '3. What is a "gate" in relationships?',
          '4. Define "CMC" (Computer Mediated Communication).',
          '5. What is the "Boom and Bust" phenomenon?'
        ]
      },
      {
        type: 'feedback',
        title: 'Do Now: Answers',
        content: [
          'Intra-psychic, Dyadic, Social, Grave-dressing.',
          'Creating a public story to save face.',
          'An obstacle to formation (e.g., stutter, looks).',
          'Interaction via screens.',
          'Revealing too much too soon online, then it ending quickly.'
        ]
      },
      // CYCLE 1: DISCLOSURE THEORIES
      {
        type: 'input',
        title: 'Input 1: CMC Theories',
        content: [
          '**Reduced Cues Theory (Sproull & Kiesler):** CMC leads to LESS disclosure because we lack non-verbal cues (tone, face). leads to De-individuation and "Flaming" (aggression).',
          '**Hyperpersonal Model (Walther):** CMC leads to MORE disclosure. We can edit ourselves (selective self-presentation). Anonymity promotes closeness. "Boom and Bust".'
        ]
      },
      {
        type: 'afl',
        question: 'Which theory suggests we disclose MORE online?'
      },
      {
        type: 'feedback',
        title: 'AFL Check',
        content: 'Hyperpersonal Model.'
      },
      {
        type: 'practice',
        title: 'Task 1: Compare and Contrast',
        task: 'Create a table comparing Reduced Cues and Hyperpersonal models. \nColumn 1: Cues available. \nColumn 2: Prediction for Disclosure. \nColumn 3: Why?',
        hint: 'Reduced Cues = Hostile/Low disclosure. Hyperpersonal = Intimate/High disclosure.'
      },
      // CYCLE 2: ABSENCE OF GATING
      {
        type: 'input',
        title: 'Input 2: Absence of Gating',
        content: [
          '**McKenna & Bargh (1999):**',
          '- FtF (Face to Face) relationships are "Gated". Gates include: Physical ugliness, stammer, social anxiety.',
          '- CMC (Computer Mediated) is "Ungated".',
          '- **Result:** Relationships develop based on personality, not looks. Once the bond is formed, the "Gates" (looks) matter less when they meet FtF.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 2: Catfish Analysis',
        task: 'Why is "Catfishing" so easy according to the Absence of Gating theory? Why do victims often stay in the relationship even when the truth is revealed?',
        hint: 'The bond is already formed on personality. The "Gate" (looks) is revealed too late to stop the bond.'
      },
      // CYCLE 3: EVALUATION
      {
        type: 'input',
        title: 'Input 3: Evaluation',
        content: [
          '**Lack of Support for Reduced Cues:** Walther argues cues aren\'t missing, they are just different (Emojis, timing of reply).',
          '**Support for Absence of Gating:** McKenna & Bargh found that 70% of relationships formed online survived more than 2 years (higher than offline stats). useful for lonely/anxious people.',
          '**Relationships are Multimodal:** We don\'t just stick to one. We talk online AND offline. Theories need to account for this mix.'
        ]
      },
      {
        type: 'practice',
        title: 'Extended Task: Essay Writing',
        task: 'Write a 16-mark essay: "Discuss research into virtual relationships." Time: 25 minutes.',
        hint: 'Structure: Hyperpersonal (AO1) -> Evaluation (AO3). Absence of Gating (AO1) -> Evaluation (AO3).'
      },
      {
        type: 'review',
        title: 'Review',
        content: [
          '**True or False:**',
          '- Reduced Cues says we disclose MORE? (False)',
          '- A "Gate" facilitates a relationship? (False, it blocks it)',
          '- Hyperpersonal suggests we can edit our image? (True)'
        ]
      }
    ]
  },
  {
    id: 'rel-09',
    date: '10th Feb',
    topic: 'Relationships: Parasocial Relationships',
    slides: [
      {
        type: 'title',
        title: 'Parasocial Relationships',
        subtitle: 'Relationships (2 Hour Lesson)',
        lo: ['Define parasocial relationships (levels).', 'Explain the Absorption-Addiction Model.', 'Explain Attachment Theory explanation.', 'Evaluate the theories.']
      },
      {
        type: 'donow',
        questions: [
          '1. What is "Absence of Gating"?',
          '2. What is "Selective Self-Presentation"?',
          '3. What is a parasocial relationship?',
          '4. Name one attachment type.',
          '5. Who is the "strange situation" associated with?'
        ]
      },
      {
        type: 'feedback',
        title: 'Do Now: Answers',
        content: [
          'Removal of barriers online.',
          'Controlling image online.',
          'One-sided relationship (usually with celebrity).',
          'Secure / Insecure-Avoidant / Insecure-Resistant.',
          'Ainsworth.'
        ]
      },
      // CYCLE 1: LEVELS
      {
        type: 'input',
        title: 'Input 1: Celebrity Attitude Scale',
        content: [
          '**Parasocial Relationship:** One-sided, unreciprocated, usually with a celebrity.',
          '**Maltby (2006) - 3 Levels:**',
          '1. **Entertainment-Social:** Gossip, fun, social interaction about the celeb.',
          '2. **Intense-Personal:** Obsessive thoughts, "soul mate" feelings.',
          '3. **Borderline Pathological:** Uncontrollable fantasies, illegal acts, stalking.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 1: Diagnose the Fan',
        task: 'Classify these statements: \nA) "I love talking about Taylor Swift with my friends." \nB) "If I walked into her house, she would be happy to see me." \nC) "I sent him 500 letters last week."',
        hint: 'A=Ent-Social, B=Intense-Personal, C=Borderline.'
      },
      {
        type: 'feedback',
        title: 'Task 1 Feedback',
        content: [
          'A = Entertainment-Social.',
          'B = Intense-Personal (Delusional thoughts).',
          'C = Borderline Pathological (Stalking behaviour).'
        ]
      },
      // CYCLE 2: ABSORPTION ADDICTION
      {
        type: 'input',
        title: 'Input 2: Absorption-Addiction Model',
        content: [
          '**McCutcheon (2002):** People form these relationships due to deficiencies in their own lives (loneliness).',
          '**Absorption:** Seeking fulfilment in celebrity worship motivates the individual to focus entirely on the celeb (Pre-occupation).',
          '**Addiction:** Just like a drug, they need increasing "doses" of the celeb to get the same buzz. Leads to extreme behaviour.'
        ]
      },
      {
        type: 'practice',
        title: 'Task 2: Application',
        task: 'Explain how "Tolerance" (from addiction) applies to Parasocial relationships.',
        hint: 'Why does just watching their movie stop being enough?'
      },
      {
        type: 'feedback',
        title: 'Task 2 Feedback',
        content: 'Tolerance: The fan needs stronger stimuli (e.g., trying to contact them, stalking) because the "high" from just listening to their music is no longer enough.'
      },
      // CYCLE 3: ATTACHMENT THEORY & EVALUATION
      {
        type: 'input',
        title: 'Input 3: Attachment Theory & Evaluation',
        content: [
          '**Attachment Theory:** Insecure-Resistant types are most likely to form these. Why? They fear rejection. Celebs do not reject you.',
          '**Evaluation - Support:** Maltby (2005) found correlation between poor body image (anorexia) and intense-personal relationships with female celebs.',
          '**Evaluation - Contradiction:** McCutcheon (2006) found NO link between insecure attachment and parasocial relationships (Challenges validity).'
        ]
      },
      {
        type: 'practice',
        title: 'Extended Task: Essay Writing',
        task: 'Write a 16-mark essay on Parasocial Relationships. Time: 25 minutes.',
        hint: 'Describe the 3 levels. Describe Absorption-Addiction. Describe Attachment. Evaluate using Maltby and McCutcheon.'
      },
      {
        type: 'review',
        title: 'Review',
        content: [
          '**Self-Check:**',
          '- Which level is the most extreme? (Borderline Pathological)',
          '- Which model uses the concept of "deficiency"? (Absorption-Addiction)',
          '- Which attachment type is linked? (Insecure-Resistant)'
        ]
      }
    ]
  }
];

// --- COMPONENTS ---

const Slide = ({ slide, active }) => {
  if (!active) return null;

  switch (slide.type) {
    case 'title':
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-12 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl shadow-inner border-4 border-indigo-200 animate-fadeIn">
          <BookOpen className="w-24 h-24 text-indigo-600 mb-6" />
          <h1 className="text-5xl font-extrabold text-indigo-900 mb-4">{slide.title}</h1>
          <h2 className="text-2xl text-indigo-600 font-medium mb-8">{slide.subtitle}</h2>
          <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl w-full">
            <h3 className="text-lg font-bold text-gray-700 mb-2 uppercase tracking-wide">Learning Objectives</h3>
            <ul className="text-left space-y-2">
              {slide.lo.map((item, idx) => (
                <li key={idx} className="flex items-start text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      );

    case 'donow':
    case 'afl':
      const isDoNow = slide.type === 'donow';
      return (
        <div className="flex flex-col h-full p-8 bg-white rounded-xl shadow-inner border-l-8 border-yellow-400 animate-fadeIn relative">
          <div className="flex items-center mb-6 border-b pb-4">
             <Clock className="w-8 h-8 text-yellow-500 mr-3" />
             <h2 className="text-3xl font-bold text-gray-800">{isDoNow ? 'Do Now Task' : 'AFL Check'}</h2>
          </div>
          <div className="flex-grow overflow-y-auto">
             {isDoNow ? (
               <div className="space-y-6">
                 {slide.questions.map((q, idx) => (
                   <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                     <p className="text-xl font-medium text-gray-800">{q}</p>
                   </div>
                 ))}
               </div>
             ) : (
               <div className="bg-blue-50 p-8 rounded-xl border border-blue-100 text-center">
                 <p className="text-2xl font-bold text-gray-800 mb-6">{slide.question}</p>
               </div>
             )}
          </div>
        </div>
      );

    case 'feedback':
      return (
        <div className="flex flex-col h-full p-8 bg-green-50 rounded-xl shadow-inner border-l-8 border-green-500 animate-fadeIn">
          <div className="flex items-center mb-6 border-b border-green-200 pb-4">
            <CheckCircle className="w-8 h-8 text-green-600 mr-3" />
            <h2 className="text-3xl font-bold text-green-900">{slide.title || 'Feedback'}</h2>
          </div>
          <div className="flex-grow flex flex-col justify-center">
             {Array.isArray(slide.content) ? (
               <ul className="space-y-4">
                 {slide.content.map((ans, idx) => (
                   <li key={idx} className="flex items-start bg-white p-4 rounded-lg shadow-sm border border-green-100">
                     <span className="font-bold text-green-600 mr-3">{idx + 1}.</span>
                     <span className="text-xl text-gray-800">{ans}</span>
                   </li>
                 ))}
               </ul>
             ) : (
               <div className="bg-white p-10 rounded-2xl shadow-sm border border-green-100 text-center">
                 <p className="text-4xl font-bold text-green-700">{slide.content}</p>
               </div>
             )}
          </div>
        </div>
      );

    case 'input':
      return (
        <div className="flex flex-col h-full p-8 bg-white rounded-xl shadow-inner border-t-8 border-blue-600 animate-fadeIn relative">
          <div className="flex items-center mb-6">
             <Brain className="w-8 h-8 text-blue-600 mr-3" />
             <h2 className="text-3xl font-bold text-gray-800">{slide.title}</h2>
          </div>
          <div className="flex-grow prose prose-lg max-w-none text-gray-700 space-y-4">
            {slide.content.map((line, idx) => (
              <p key={idx} className={line.startsWith('**') ? 'font-semibold text-gray-900 bg-gray-50 p-2 rounded' : 'ml-4 border-l-2 border-blue-200 pl-4'}>
                {line.split('**').map((part, i) => i % 2 === 1 ? <strong key={i} className="text-blue-800">{part}</strong> : part)}
              </p>
            ))}
          </div>
          {slide.modelInfo && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800 flex items-start">
               <span className="font-bold mr-2">TEACHER NOTE:</span> {slide.modelInfo}
            </div>
          )}
        </div>
      );

    case 'practice':
      return (
        <div className="flex flex-col h-full p-8 bg-white rounded-xl shadow-inner border-r-8 border-green-500 animate-fadeIn relative">
          <div className="flex items-center mb-6">
            <Activity className="w-8 h-8 text-green-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-800">{slide.title}</h2>
          </div>
          <div className="flex-grow flex flex-col items-center justify-center text-center">
             <div className="bg-gray-100 p-8 rounded-2xl shadow-sm border border-gray-300 w-full max-w-3xl relative">
               <p className="text-2xl font-bold text-gray-900 mb-6">{slide.task}</p>
               <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 inline-block text-left mb-6">
                  <span className="font-bold text-yellow-800 block mb-1">💡 Hint/Scaffold:</span>
                  <p className="text-yellow-900">{slide.hint}</p>
               </div>
             </div>
          </div>
          <div className="mt-4 text-center text-gray-500 text-sm">
            Circulate the room. Check student understanding. Provide live feedback.
          </div>
        </div>
      );

    case 'review':
      return (
        <div className="flex flex-col h-full p-8 bg-white rounded-xl shadow-inner border-b-8 border-purple-500 animate-fadeIn">
          <div className="flex items-center mb-6">
            <Monitor className="w-8 h-8 text-purple-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-800">{slide.title}</h2>
          </div>
          <div className="flex-grow space-y-4">
             {slide.content.map((point, idx) => (
               <div key={idx} className="flex items-start bg-purple-50 p-4 rounded-lg">
                 <div className="h-2 w-2 bg-purple-500 rounded-full mt-2.5 mr-3 flex-shrink-0"></div>
                 <p className="text-lg text-gray-800">
                    {point.split('**').map((part, i) => i % 2 === 1 ? <strong key={i} className="text-purple-900">{part}</strong> : part)}
                 </p>
               </div>
             ))}
          </div>
        </div>
      );
    
    default:
      return null;
  }
};

const Sidebar = ({ lessons, currentLessonId, onSelect, isOpen, toggleSidebar }) => {
  return (
    <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 shadow-2xl`}>
      <div className="p-6 border-b border-gray-700 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wider text-blue-400">PsychDeck</h1>
        <button onClick={toggleSidebar} className="lg:hidden text-gray-400 hover:text-white">
          <X className="w-6 h-6" />
        </button>
      </div>
      <nav className="p-4 overflow-y-auto h-full pb-20">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Lesson Selector</div>
        <ul className="space-y-2">
          {lessons.map(lesson => (
            <li key={lesson.id}>
              <button 
                onClick={() => { onSelect(lesson.id); if(window.innerWidth < 1024) toggleSidebar(); }}
                className={`w-full text-left p-3 rounded-lg transition-colors flex flex-col ${currentLessonId === lesson.id ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-gray-800 text-gray-300'}`}
              >
                <span className="text-xs font-mono opacity-75">{lesson.date}</span>
                <span className="font-medium text-sm truncate">{lesson.topic.split(': ')[1]}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

export default function App() {
  const [currentLessonId, setCurrentLessonId] = useState(LESSONS[0].id);
  const [slideIndex, setSlideIndex] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentLesson = LESSONS.find(l => l.id === currentLessonId) || LESSONS[0];
  const totalSlides = currentLesson.slides.length;

  const nextSlide = () => {
    if (slideIndex < totalSlides - 1) setSlideIndex(slideIndex + 1);
  };

  const prevSlide = () => {
    if (slideIndex > 0) setSlideIndex(slideIndex - 1);
  };

  const handleLessonChange = (id) => {
    setCurrentLessonId(id);
    setSlideIndex(0);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slideIndex, totalSlides]);

  return (
    <div className="flex h-screen bg-gray-200 overflow-hidden font-sans">
      <Sidebar 
        lessons={LESSONS} 
        currentLessonId={currentLessonId} 
        onSelect={handleLessonChange} 
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex-1 flex flex-col relative">
        {/* Header / Mobile Menu Toggle */}
        <header className="bg-white shadow-sm p-4 flex justify-between items-center z-10 lg:hidden">
          <button onClick={() => setSidebarOpen(true)} className="text-gray-700">
            <Menu className="w-6 h-6" />
          </button>
          <span className="font-bold text-gray-800 truncate">{currentLesson.topic}</span>
          <div className="w-6"></div> 
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-8 overflow-hidden flex flex-col justify-center items-center">
          <div className="w-full max-w-6xl h-[80vh] bg-transparent relative perspective-1000">
             {/* Render all slides but only show active one (useful for transitions if added later, keeping simple for now) */}
             <div className="w-full h-full relative">
                {currentLesson.slides.map((slide, idx) => (
                  <div key={idx} className={`absolute inset-0 transition-opacity duration-300 ${idx === slideIndex ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'}`}>
                     <Slide slide={slide} active={idx === slideIndex} />
                  </div>
                ))}
             </div>
          </div>
        </main>

        {/* Control Bar */}
        <footer className="bg-white border-t p-4 flex items-center justify-between shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-20">
          <div className="hidden md:flex flex-col">
            <span className="text-sm font-bold text-gray-800">{currentLesson.topic}</span>
            <span className="text-xs text-gray-500">{currentLesson.date}</span>
          </div>

          <div className="flex items-center space-x-6">
            <button 
              onClick={prevSlide} 
              disabled={slideIndex === 0}
              className={`p-3 rounded-full ${slideIndex === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-800 text-white hover:bg-blue-600 shadow-md transform active:scale-95 transition-all'}`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <div className="flex flex-col items-center w-32">
              <span className="text-sm font-medium text-gray-600 mb-1">Slide {slideIndex + 1} of {totalSlides}</span>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${((slideIndex + 1) / totalSlides) * 100}%` }}
                ></div>
              </div>
            </div>

            <button 
              onClick={nextSlide} 
              disabled={slideIndex === totalSlides - 1}
              className={`p-3 rounded-full ${slideIndex === totalSlides - 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-800 text-white hover:bg-blue-600 shadow-md transform active:scale-95 transition-all'}`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="hidden md:block w-32 text-right text-xs text-gray-400">
            AQA Psychology
          </div>
        </footer>
      </div>
      
      {/* CSS for custom animations inside the component for simplicity */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes slideDown {
          from { opacity: 0; height: 0; }
          to { opacity: 1; height: auto; }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out forwards;
        }
        @keyframes bounceIn {
          0% { transform: scale(0.8); opacity: 0; }
          60% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); }
        }
        .animate-bounceIn {
          animation: bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards;
        }
      `}</style>
    </div>
  );
}