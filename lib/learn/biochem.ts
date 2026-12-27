import type { Lesson } from './types'

export const BIOCHEM_LESSONS: Lesson[] = [
  {
    slug: 'glycolysis',
    title: 'Glycolysis: How Cells Split Glucose',
    subject: 'Biochemistry',
    minutes: 7,
    intro: 'Glycolysis is the universal first stage of glucose breakdown, converting one glucose molecule into two molecules of pyruvate in the cytosol. It needs no oxygen, so it can keep cells alive when oxygen is scarce, and it supplies intermediates for many other pathways.',
    sections: [
      {
        heading: 'The big picture: investment, then payoff',
        paragraphs: [
          'Think of glycolysis as a small business. First the cell invests energy: two ATP molecules are spent to phosphorylate glucose and then fructose-6-phosphate. Those phosphates trap the sugar inside the cell and make it more reactive. After the six-carbon sugar is split into two three-carbon units, the payoff phase begins. Each three-carbon unit generates two ATP by substrate-level phosphorylation, so four ATP are made in total. Subtracting the two invested leaves a net gain of two ATP per glucose.',
          'The payoff phase also produces NADH. When glyceraldehyde-3-phosphate is oxidized, NAD+ accepts electrons and becomes NADH, two molecules per glucose. What happens to that NADH depends on oxygen. With oxygen, its electrons can enter mitochondria and yield more ATP. Without oxygen, pyruvate is reduced to lactate, which regenerates NAD+ so glycolysis can continue. That route is essential in red blood cells, which lack mitochondria.',
        ],
        bullets: [
          'Location: cytosol of virtually every cell',
          'Net yield per glucose: 2 ATP, 2 NADH, 2 pyruvate',
          'Oxygen is not required; lactate formation regenerates NAD+',
          'Red blood cells depend entirely on glycolysis for ATP',
        ],
      },
      {
        heading: 'The three irreversible steps',
        paragraphs: [
          'Most glycolytic reactions are reversible and run near equilibrium, but three steps are effectively one-way and therefore control the pathway. Hexokinase (or glucokinase in liver and pancreatic beta cells) converts glucose to glucose-6-phosphate. Phosphofructokinase-1, usually called PFK-1, converts fructose-6-phosphate to fructose-1,6-bisphosphate and is the main rate-limiting step. Finally, pyruvate kinase converts phosphoenolpyruvate to pyruvate, the last ATP-generating step. Because these steps cannot simply run backwards, gluconeogenesis must use different bypass enzymes to make glucose again.',
          'Hexokinase and glucokinase illustrate tissue specialization. Hexokinase has a low Km, so it works well even when glucose is scarce, but it is inhibited by its product glucose-6-phosphate. Glucokinase has a high Km, so the liver only traps large amounts of glucose when blood glucose is high after a meal, and it is not inhibited by glucose-6-phosphate. Glucokinase is instead regulated by a regulatory protein that sequesters it in the nucleus during fasting. Mutations in glucokinase cause a mild form of maturity-onset diabetes of the young.',
        ],
      },
      {
        heading: 'Regulation: sensing energy and plenty',
        paragraphs: [
          'PFK-1 is the master switch because it commits glucose to glycolysis. It is inhibited by ATP and citrate, signals that energy and biosynthetic precursors are already abundant. It is activated by AMP, a signal of low energy, and most powerfully by fructose-2,6-bisphosphate. That molecule is made by PFK-2, a bifunctional enzyme controlled by hormones. Insulin favors PFK-2 activity in the liver, raising fructose-2,6-bisphosphate and speeding glycolysis after meals. Glucagon does the opposite through phosphorylation, lowering fructose-2,6-bisphosphate and allowing gluconeogenesis to dominate during fasting.',
          'Pyruvate kinase is also regulated. Fructose-1,6-bisphosphate feed-forward activates it, so when PFK-1 speeds up, the final step keeps pace and intermediates do not pile up. In the liver, glucagon-driven phosphorylation inactivates pyruvate kinase during fasting, preventing the liver from wasting phosphoenolpyruvate that is needed for glucose synthesis. ATP and alanine also inhibit pyruvate kinase, linking the pathway to energy status and amino acid abundance.',
        ],
        bullets: [
          'PFK-1: inhibited by ATP and citrate; activated by AMP and fructose-2,6-bisphosphate',
          'Insulin raises fructose-2,6-bisphosphate; glucagon lowers it',
          'Pyruvate kinase: activated by fructose-1,6-bisphosphate; inhibited by ATP and alanine',
          'Hexokinase is product-inhibited; glucokinase is not',
        ],
      },
      {
        heading: 'Clinical connections',
        paragraphs: [
          'Pyruvate kinase deficiency is the most common glycolytic enzyme defect causing hemolytic anemia. Red cells cannot make enough ATP, their membranes fail, and they are removed by the spleen. Because the block is late in the pathway, upstream intermediates accumulate, including 2,3-bisphosphoglycerate, which shifts the oxygen dissociation curve to the right and helps tissues unload oxygen. Arsenate poisoning offers a different lesson: arsenate can substitute for phosphate at the glyceraldehyde-3-phosphate dehydrogenase step, so glycolysis continues but the ATP normally made at the next step is lost.',
          'Cancer cells often show aerobic glycolysis (the Warburg effect), making lactate even with oxygen present to supply carbon for growth. FDG-PET imaging exploits their avid glucose uptake.',
        ],
      },
    ],
    table: {
      title: 'Key glycolytic enzymes and their regulation',
      headers: ['Enzyme', 'Reaction', 'Activated by', 'Inhibited by'],
      rows: [
        ['Hexokinase / glucokinase', 'Glucose to glucose-6-phosphate', 'Insulin (glucokinase synthesis)', 'Glucose-6-phosphate (hexokinase only)'],
        ['PFK-1', 'Fructose-6-phosphate to fructose-1,6-bisphosphate', 'Fructose-2,6-bisphosphate, AMP', 'ATP, citrate'],
        ['Pyruvate kinase', 'Phosphoenolpyruvate to pyruvate', 'Fructose-1,6-bisphosphate', 'ATP, alanine, phosphorylation (liver)'],
        ['Lactate dehydrogenase', 'Pyruvate to lactate', 'High NADH, low oxygen', 'Oxygen availability favors pyruvate oxidation'],
      ],
    },
    keyPoints: [
      'Glycolysis occurs in the cytosol and nets 2 ATP, 2 NADH, and 2 pyruvate per glucose.',
      'PFK-1 is the rate-limiting step and is most powerfully activated by fructose-2,6-bisphosphate.',
      'Hexokinase has low Km and product inhibition; hepatic glucokinase has high Km and no product inhibition.',
      'Lactate formation regenerates NAD+ so glycolysis can continue without oxygen.',
      'Pyruvate kinase deficiency causes hemolytic anemia because red cells lack mitochondria.',
    ],
    traps: [
      'Counting 4 ATP as the net yield; 2 ATP are invested, so the net gain is 2.',
      'Saying glycolysis requires oxygen; it is anaerobic, and lactate is the backup route.',
      'Confusing PFK-1, which makes fructose-1,6-bisphosphate, with PFK-2, which makes the regulator fructose-2,6-bisphosphate.',
      'Assuming glucokinase is inhibited by glucose-6-phosphate like hexokinase; it is not.',
    ],
    summary: 'Glycolysis splits glucose into two pyruvate in the cytosol, netting 2 ATP and 2 NADH without needing oxygen. Its three irreversible steps, especially PFK-1 under hormonal control through fructose-2,6-bisphosphate, let the cell match glucose breakdown to energy need and feeding state.',
    mcqs: [
      {
        question: 'A red blood cell is incubated without oxygen. What is the net ATP yield per glucose molecule metabolized to lactate?',
        options: ['0 ATP', '2 ATP', '4 ATP', '8 ATP'],
        answer: 1,
        explanation: 'Four ATP are produced in the payoff phase but two are invested early, giving a net gain of 2 ATP. Lactate formation regenerates NAD+ without adding ATP.',
      },
      {
        question: 'Which molecule is the most potent activator of phosphofructokinase-1?',
        options: ['ATP', 'Citrate', 'Fructose-2,6-bisphosphate', 'Alanine'],
        answer: 2,
        explanation: 'Fructose-2,6-bisphosphate, made by PFK-2, strongly activates PFK-1 and overrides ATP inhibition. ATP and citrate inhibit PFK-1.',
      },
      {
        question: 'After a carbohydrate-rich meal, insulin increases hepatic glycolysis mainly by which mechanism?',
        options: ['Activating PFK-2 to raise fructose-2,6-bisphosphate', 'Inhibiting glucokinase synthesis', 'Phosphorylating and activating pyruvate kinase in muscle only', 'Lowering fructose-2,6-bisphosphate'],
        answer: 0,
        explanation: 'Insulin favors the kinase activity of bifunctional PFK-2, raising fructose-2,6-bisphosphate, which activates PFK-1. Glucagon has the opposite effect.',
      },
      {
        question: 'A child has chronic hemolytic anemia and increased red cell 2,3-bisphosphoglycerate. Deficiency of which enzyme is most likely?',
        options: ['Glucose-6-phosphate dehydrogenase', 'Pyruvate kinase', 'Hexokinase in liver', 'Lactate dehydrogenase'],
        answer: 1,
        explanation: 'Pyruvate kinase deficiency starves red cells of ATP and causes upstream intermediates, including 2,3-bisphosphoglycerate, to accumulate.',
      },
      {
        question: 'Which statement about glucokinase is correct?',
        options: ['It has a low Km and is inhibited by glucose-6-phosphate', 'It is found mainly in muscle', 'It has a high Km and acts when blood glucose is high', 'It is the rate-limiting step of glycolysis'],
        answer: 2,
        explanation: 'Hepatic and beta-cell glucokinase has a high Km, so it responds to high glucose after meals and is not product-inhibited. PFK-1 is rate-limiting.',
      },
    ],
  },
  {
    slug: 'krebs-cycle',
    title: 'The Krebs Cycle (Citric Acid Cycle)',
    subject: 'Biochemistry',
    minutes: 7,
    intro: 'The Krebs cycle is the mitochondrial hub where acetyl-CoA from carbohydrates, fats, and amino acids is oxidized to carbon dioxide. Its main product is not ATP directly, but electron carriers that feed the respiratory chain.',
    sections: [
      {
        heading: 'Where it happens and what enters',
        paragraphs: [
          'The cycle takes place in the mitochondrial matrix, except for succinate dehydrogenase, which sits in the inner mitochondrial membrane as part of complex II of the electron transport chain. The entry ticket is acetyl-CoA, a two-carbon unit. Pyruvate from glycolysis is converted to acetyl-CoA by the pyruvate dehydrogenase complex, fatty acids yield acetyl-CoA through beta-oxidation, and several amino acids feed in as well. Acetyl-CoA condenses with four-carbon oxaloacetate to form six-carbon citrate, catalyzed by citrate synthase.',
          'That condensation matters for regulation and for carbon accounting. Oxaloacetate is regenerated at the end of each turn, so it acts catalytically: a small pool can process many acetyl units as long as it is replenished. When oxaloacetate is diverted to gluconeogenesis during fasting, acetyl-CoA from fatty acids cannot enter the cycle efficiently and is instead converted to ketone bodies in the liver. This single fact explains much of starvation and diabetic ketoacidosis physiology.',
        ],
        bullets: [
          'Location: mitochondrial matrix; succinate dehydrogenase is in the inner membrane',
          'Input: acetyl-CoA plus oxaloacetate gives citrate',
          'Oxaloacetate is regenerated each turn and acts catalytically',
          'Low oxaloacetate in fasting diverts acetyl-CoA to ketone bodies',
        ],
      },
      {
        heading: 'One turn, step by step in outline',
        paragraphs: [
          'Citrate is rearranged to isocitrate by aconitase. Then two oxidative decarboxylations follow: isocitrate dehydrogenase produces alpha-ketoglutarate, carbon dioxide, and NADH; alpha-ketoglutarate dehydrogenase produces succinyl-CoA, carbon dioxide, and another NADH. Those two carbons lost as carbon dioxide correspond in number, though not immediately in identity, to the two carbons that entered as acetyl-CoA. Next, succinyl-CoA synthetase makes GTP by substrate-level phosphorylation, the only direct high-energy phosphate of the cycle.',
          'The remaining steps regenerate oxaloacetate. Succinate dehydrogenase oxidizes succinate to fumarate and reduces FAD to FADH2, passing electrons directly into the respiratory chain. Fumarase hydrates fumarate to malate, and malate dehydrogenase oxidizes malate back to oxaloacetate, producing the third NADH. Per acetyl-CoA, the tally is 3 NADH, 1 FADH2, 1 GTP, and 2 carbon dioxide. Per glucose, which gives two acetyl-CoA, double those numbers.',
        ],
        bullets: [
          'Per acetyl-CoA: 3 NADH, 1 FADH2, 1 GTP, 2 CO2',
          'Per glucose: 6 NADH, 2 FADH2, 2 GTP from the cycle alone',
          'Only one substrate-level phosphorylation: succinyl-CoA to succinate',
          'Succinate dehydrogenase equals complex II and uses FAD',
        ],
      },
      {
        heading: 'Regulation by energy signals',
        paragraphs: [
          'The cycle is controlled mainly at its three irreversible steps: citrate synthase, isocitrate dehydrogenase, and alpha-ketoglutarate dehydrogenase. Isocitrate dehydrogenase is the key regulated step, activated by ADP and calcium and inhibited by ATP and NADH. Alpha-ketoglutarate dehydrogenase is inhibited by its products succinyl-CoA and NADH and activated by calcium. Calcium activation is elegant physiology: when muscle contracts, calcium rises in the cytosol and mitochondria, simultaneously signaling work and switching on the enzymes that supply ATP for that work.',
          'Supply of substrates also governs flux. Pyruvate dehydrogenase, the gatekeeper before the cycle, is inhibited by phosphorylation, acetyl-CoA, NADH, and ATP, and activated by dephosphorylation in response to insulin, calcium, and pyruvate itself. In well-fed states it channels glucose carbon into oxidation or fat synthesis. During fasting, fatty acid oxidation raises acetyl-CoA and NADH, switching pyruvate dehydrogenase off and sparing glucose for tissues that truly need it.',
        ],
      },
      {
        heading: 'More than energy: a biosynthetic crossroads',
        paragraphs: [
          'Cycle intermediates are starting materials for building molecules. Citrate exported to the cytosol provides acetyl-CoA for fatty acid and cholesterol synthesis. Alpha-ketoglutarate and oxaloacetate are linked by transamination to glutamate and aspartate. Succinyl-CoA combines with glycine in the first step of heme synthesis. Because intermediates are withdrawn for biosynthesis, they must be replenished by anaplerotic reactions, most importantly pyruvate carboxylase converting pyruvate to oxaloacetate, activated by acetyl-CoA.',
          'Clinical biochemistry reinforces these links. Thiamine deficiency impairs pyruvate dehydrogenase and alpha-ketoglutarate dehydrogenase, both of which need thiamine pyrophosphate, causing lactic acidosis and neurologic signs. Mutations in fumarase or succinate dehydrogenase predispose to certain tumors, an early clue that cycle metabolites can act as signals, not merely fuel. Fluoroacetate, a poison, is converted to fluorocitrate and blocks aconitase, shutting the cycle down.',
        ],
      },
    ],
    table: {
      title: 'Yield and key enzymes of one Krebs cycle turn',
      headers: ['Step', 'Enzyme', 'Product of note'],
      rows: [
        ['Citrate formation', 'Citrate synthase', 'Citrate from acetyl-CoA and oxaloacetate'],
        ['Isocitrate to alpha-ketoglutarate', 'Isocitrate dehydrogenase', 'NADH and CO2; main regulated step'],
        ['Alpha-ketoglutarate to succinyl-CoA', 'Alpha-ketoglutarate dehydrogenase', 'NADH and CO2; needs thiamine'],
        ['Succinyl-CoA to succinate', 'Succinyl-CoA synthetase', 'GTP by substrate-level phosphorylation'],
        ['Succinate to fumarate', 'Succinate dehydrogenase (complex II)', 'FADH2'],
        ['Malate to oxaloacetate', 'Malate dehydrogenase', 'NADH; oxaloacetate regenerated'],
      ],
    },
    keyPoints: [
      'One acetyl-CoA yields 3 NADH, 1 FADH2, 1 GTP, and 2 CO2 in the mitochondrial matrix.',
      'Isocitrate dehydrogenase is the main regulated step, activated by ADP and calcium, inhibited by ATP and NADH.',
      'Succinate dehydrogenase is both a cycle enzyme and complex II, and it produces FADH2.',
      'Oxaloacetate is catalytic; when it is scarce, acetyl-CoA is diverted to ketone bodies.',
      'Cycle intermediates feed fat, amino acid, and heme synthesis and are replenished by anaplerosis.',
    ],
    traps: [
      'Claiming the cycle directly makes most ATP; it makes mainly NADH and FADH2 for oxidative phosphorylation.',
      'Forgetting to double the yield per glucose, since two acetyl-CoA enter.',
      'Placing the cycle in the cytosol; it is mitochondrial, unlike glycolysis.',
      'Saying acetyl-CoA can net-convert to glucose in humans; its carbons are lost as CO2 and pyruvate dehydrogenase is irreversible.',
    ],
    summary: 'The Krebs cycle oxidizes acetyl-CoA to carbon dioxide in the mitochondrial matrix, producing 3 NADH, 1 FADH2, and 1 GTP per turn. Regulated by energy signals and calcium, it also supplies intermediates for biosynthesis, making it the central crossroads of metabolism.',
    mcqs: [
      {
        question: 'How many NADH molecules are produced by the Krebs cycle from one molecule of glucose, counting only cycle reactions?',
        options: ['2', '3', '6', '10'],
        answer: 2,
        explanation: 'Each acetyl-CoA gives 3 NADH, and one glucose yields two acetyl-CoA, so the cycle produces 6 NADH per glucose.',
      },
      {
        question: 'Which enzyme is both a Krebs cycle enzyme and part of the electron transport chain?',
        options: ['Aconitase', 'Fumarase', 'Malate dehydrogenase', 'Succinate dehydrogenase'],
        answer: 3,
        explanation: 'Succinate dehydrogenase is complex II of the respiratory chain and reduces FAD to FADH2 while forming fumarate.',
      },
      {
        question: 'During prolonged fasting, hepatic acetyl-CoA is diverted to ketone bodies mainly because of what?',
        options: ['Oxaloacetate is used for gluconeogenesis and is scarce', 'Citrate synthase is absent in liver', 'NAD+ cannot enter mitochondria', 'Pyruvate dehydrogenase is hyperactive'],
        answer: 0,
        explanation: 'With oxaloacetate drawn toward glucose synthesis, acetyl-CoA cannot condense to citrate efficiently and instead forms ketone bodies.',
      },
      {
        question: 'Thiamine deficiency impairs which pair of enzymes?',
        options: ['Citrate synthase and fumarase', 'Pyruvate dehydrogenase and alpha-ketoglutarate dehydrogenase', 'Succinate dehydrogenase and malate dehydrogenase', 'Hexokinase and pyruvate kinase'],
        answer: 1,
        explanation: 'Both oxidative decarboxylation complexes require thiamine pyrophosphate, so deficiency causes lactic acidosis and neurologic dysfunction.',
      },
      {
        question: 'Which reaction replenishes oxaloacetate by anaplerosis?',
        options: ['Pyruvate carboxylase converting pyruvate to oxaloacetate', 'Lactate dehydrogenase converting pyruvate to lactate', 'Pyruvate kinase forming pyruvate', 'Citrate lyase forming acetyl-CoA'],
        answer: 0,
        explanation: 'Pyruvate carboxylase, activated by acetyl-CoA, is the major anaplerotic reaction refilling cycle intermediates.',
      },
    ],
  },
  {
    slug: 'electron-transport-chain',
    title: 'Electron Transport Chain and Oxidative Phosphorylation',
    subject: 'Biochemistry',
    minutes: 8,
    intro: 'The electron transport chain converts the energy stored in NADH and FADH2 into a proton gradient across the inner mitochondrial membrane. ATP synthase then uses that gradient to make most of the ATP a cell obtains from glucose.',
    sections: [
      {
        heading: 'The chemiosmotic idea',
        paragraphs: [
          'Oxidative phosphorylation rests on a simple physical idea proposed by Peter Mitchell: electron transfer and ATP synthesis are coupled indirectly through a proton gradient, not by a shared chemical intermediate. Complexes I, III, and IV pump protons from the mitochondrial matrix into the intermembrane space as electrons flow toward oxygen. Protons flow back through ATP synthase, driving rotation of its central stalk and ATP synthesis from ADP and phosphate.',
          'Oxygen is the final electron acceptor at complex IV, where electrons, protons, and oxygen combine to form water. Without oxygen, NADH cannot be reoxidized and aerobic metabolism stalls; cells fall back on lactate formation. Cyanide and carbon monoxide kill by blocking complex IV.',
        ],
        bullets: [
          'Protons are pumped by complexes I, III, and IV, not by complex II',
          'Oxygen is reduced to water at complex IV (cytochrome c oxidase)',
          'ATP synthase is complex V; proton flow drives its rotation',
          'Cyanide and carbon monoxide inhibit complex IV',
        ],
      },
      {
        heading: 'Following the electrons',
        paragraphs: [
          'NADH donates electrons to complex I, which passes them to ubiquinone, also called coenzyme Q, a mobile carrier dissolved in the membrane. Complex II receives electrons from succinate via FADH2 and also reduces ubiquinone, but it pumps no protons, which is why FADH2 yields less ATP than NADH. Ubiquinol carries electrons to complex III, which passes them to cytochrome c, a small mobile protein in the intermembrane space. Cytochrome c delivers electrons to complex IV, and oxygen accepts them at the end.',
          'Modern P/O ratios reflect proton counting. NADH oxidation pumps about ten protons, and roughly four protons are needed per ATP delivered to the cytosol, giving about 2.5 ATP per NADH. FADH2 enters after complex I, pumps about six protons, and yields about 1.5 ATP. Older textbooks used 3 and 2, giving 38 ATP per glucose; the modern total is about 30 to 32, depending on which shuttle moves cytosolic NADH electrons into mitochondria. The malate-aspartate shuttle preserves NADH yield, while the glycerol phosphate shuttle yields FADH2 and less ATP.',
        ],
        bullets: [
          'NADH yields about 2.5 ATP; FADH2 yields about 1.5 ATP',
          'Total per glucose: about 30 to 32 ATP, depending on the shuttle used',
          'Ubiquinone and cytochrome c are the two mobile carriers',
          'Electrons flow from lower to higher reduction potential toward oxygen',
        ],
      },
      {
        heading: 'Coupling, uncoupling, and control',
        paragraphs: [
          'Normally electron transport and ATP synthesis are tightly coupled: if ADP is scarce, the proton gradient builds up, pumping becomes harder, and respiration slows. This respiratory control matches fuel oxidation to ATP demand. Uncouplers break the link by letting protons leak back without making ATP, so energy is released as heat and oxygen consumption rises. The classic chemical uncoupler 2,4-dinitrophenol was once used for weight loss but caused fatal hyperthermia. Brown adipose tissue uses a physiological uncoupler, uncoupling protein 1, to generate heat in newborns and hibernating animals.',
          'Inhibitors dissect the chain at specific points and are favorite exam material. Rotenone and amytal block complex I. Antimycin A blocks complex III. Cyanide, azide, and carbon monoxide block complex IV. Oligomycin blocks ATP synthase itself, which secondarily stalls electron transport because protons cannot return. A useful reasoning rule follows: an inhibitor blocks electron flow and oxygen use, while an uncoupler increases oxygen use but decreases ATP production.',
        ],
      },
      {
        heading: 'When mitochondria fail',
        paragraphs: [
          'Mitochondrial DNA encodes thirteen proteins of the respiratory chain, and it is inherited maternally. Mutations therefore pass from mother to all her children, with variable severity because cells contain a mixture of normal and mutant mitochondria, called heteroplasmy. Tissues with high energy demand suffer most: brain, retina, skeletal and cardiac muscle, and pancreatic beta cells. Disorders such as MELAS and Leber hereditary optic neuropathy illustrate strokes, lactic acidosis, blindness, and muscle weakness arising from defective oxidative phosphorylation.',
          'Electron leak at complexes I and III produces superoxide, countered by superoxide dismutase and glutathione systems. Excess leakage contributes to ischemia-reperfusion injury.',
        ],
      },
    ],
    table: {
      title: 'Respiratory chain complexes and classic inhibitors',
      headers: ['Complex', 'Name / input', 'Pumps protons', 'Inhibited by'],
      rows: [
        ['I', 'NADH dehydrogenase', 'Yes', 'Rotenone, amytal'],
        ['II', 'Succinate dehydrogenase (FADH2)', 'No', 'Malonate'],
        ['III', 'Cytochrome bc1 complex', 'Yes', 'Antimycin A'],
        ['IV', 'Cytochrome c oxidase (oxygen to water)', 'Yes', 'Cyanide, carbon monoxide, azide'],
        ['V', 'ATP synthase', 'Uses gradient', 'Oligomycin'],
      ],
    },
    keyPoints: [
      'Complexes I, III, and IV pump protons; complex II does not, so FADH2 yields less ATP than NADH.',
      'NADH gives about 2.5 ATP, FADH2 about 1.5 ATP, and glucose about 30 to 32 ATP in total.',
      'Oxygen is the final electron acceptor and is reduced to water at complex IV.',
      'Uncouplers increase oxygen consumption while decreasing ATP synthesis, releasing heat.',
      'Mitochondrial DNA is maternally inherited, and heteroplasmy causes variable severity.',
    ],
    traps: [
      'Using the old 38 ATP total without noting modern values of about 30 to 32.',
      'Saying complex II pumps protons; it feeds electrons to ubiquinone without pumping.',
      'Confusing oligomycin, which blocks ATP synthase, with an uncoupler, which dissipates the gradient.',
      'Assuming mitochondrial disease follows Mendelian inheritance; it is maternal.',
    ],
    summary: 'The respiratory chain passes electrons from NADH and FADH2 to oxygen, pumping protons at complexes I, III, and IV to build a gradient. ATP synthase harvests that gradient, yielding about 2.5 ATP per NADH and 1.5 per FADH2, with coupling that can be regulated, uncoupled for heat, or poisoned at defined points.',
    mcqs: [
      {
        question: 'A patient exposed to cyanide develops severe lactic acidosis despite normal arterial oxygen. Cyanide acts by inhibiting which complex?',
        options: ['Complex I', 'Complex II', 'Complex III', 'Complex IV'],
        answer: 3,
        explanation: 'Cyanide binds cytochrome c oxidase, complex IV, preventing oxygen reduction. Cells cannot reoxidize NADH and switch to lactate production.',
      },
      {
        question: 'Why does FADH2 yield less ATP than NADH?',
        options: ['FADH2 cannot enter mitochondria', 'Its electrons enter at complex II, bypassing proton pumping at complex I', 'FADH2 is oxidized in the cytosol only', 'Complex II consumes ATP'],
        answer: 1,
        explanation: 'Electrons from FADH2 enter via complex II, which pumps no protons, so fewer protons are translocated and about 1.5 rather than 2.5 ATP are made.',
      },
      {
        question: 'Brown fat generates heat through uncoupling protein 1. What happens to oxygen consumption and ATP synthesis when uncoupling increases?',
        options: ['Both decrease', 'Oxygen consumption increases and ATP synthesis decreases', 'Both increase', 'Oxygen consumption decreases and ATP synthesis increases'],
        answer: 1,
        explanation: 'Protons leak back without driving ATP synthase, so respiration accelerates to rebuild the gradient while energy is released as heat.',
      },
      {
        question: 'Oligomycin decreases respiration in isolated mitochondria. Its direct target is which structure?',
        options: ['ATP synthase', 'Cytochrome c', 'Ubiquinone', 'Complex I'],
        answer: 0,
        explanation: 'Oligomycin blocks the proton channel of ATP synthase. The gradient rises and electron transport stalls secondarily.',
      },
      {
        question: 'A mother with a mitochondrial DNA mutation has children with widely different severity of disease. This variability is best explained by what?',
        options: ['X-linked inheritance', 'Heteroplasmy', 'Anticipation from trinucleotide repeats', 'Genomic imprinting'],
        answer: 1,
        explanation: 'Cells contain mixtures of normal and mutant mitochondria. The proportion, called heteroplasmy, differs between tissues and siblings.',
      },
    ],
  },
  {
    slug: 'enzymes-and-kinetics',
    title: 'Enzymes and Enzyme Kinetics',
    subject: 'Biochemistry',
    minutes: 8,
    intro: 'Enzymes are biological catalysts that speed reactions by lowering activation energy without changing the overall free energy change. Kinetics describes how fast they work and how drugs and metabolites alter that speed.',
    sections: [
      {
        heading: 'How enzymes catalyze',
        paragraphs: [
          'An enzyme binds substrate at its active site, a pocket whose shape and chemistry complement the transition state of the reaction even better than the substrate itself. By stabilizing that high-energy transition state, the enzyme lowers activation energy and accelerates the reaction, sometimes by many orders of magnitude. The enzyme emerges unchanged and can repeat the cycle. Crucially, enzymes do not change the equilibrium of a reaction or its delta G; they only change how quickly equilibrium is reached. A thermodynamically unfavorable step still needs coupling to an exergonic one, such as ATP hydrolysis.',
          'Many enzymes need helpers. Cofactors are inorganic ions such as zinc or magnesium. Coenzymes are organic carriers, often derived from vitamins, such as NAD+ from niacin or thiamine pyrophosphate from thiamine. The protein part alone is the apoenzyme; protein plus cofactor is the active holoenzyme. Without its coenzyme, the protein cannot work, explaining vitamin deficiency effects.',
        ],
        bullets: [
          'Enzymes lower activation energy; they do not change delta G or equilibrium',
          'Active site complements the transition state',
          'Apoenzyme plus cofactor equals holoenzyme',
          'Many coenzymes are vitamin-derived, linking nutrition to metabolism',
        ],
      },
      {
        heading: 'Michaelis-Menten kinetics',
        paragraphs: [
          'When substrate concentration is low, reaction velocity rises almost linearly as more active sites are occupied. As substrate increases, velocity bends toward a maximum, Vmax, reached when every enzyme molecule is saturated. The Michaelis constant, Km, is the substrate concentration at which velocity is half of Vmax. Km is a property of the enzyme-substrate pair under given conditions and gives a rough sense of affinity: a low Km means half-maximal speed at low substrate, suggesting high affinity, while a high Km suggests lower affinity. Hexokinase and glucokinase are the classic contrast.',
          'Vmax depends on how much enzyme is present and how fast each molecule turns over, expressed as kcat. Adding more enzyme raises Vmax but does not change Km. This distinction is tested constantly. Lineweaver-Burk plots linearize the curve by plotting reciprocal velocity against reciprocal substrate concentration; the y-intercept gives 1/Vmax and the x-intercept gives minus 1/Km. The plot clearly shows how inhibitors change the constants.',
        ],
        bullets: [
          'Km: substrate concentration at half Vmax; low Km suggests high affinity',
          'Vmax rises with enzyme amount; Km does not',
          'kcat is turnover number per enzyme molecule per second',
          'Lineweaver-Burk: y-intercept 1/Vmax, x-intercept -1/Km',
        ],
      },
      {
        heading: 'Inhibition: competitive, noncompetitive, uncompetitive',
        paragraphs: [
          'A competitive inhibitor resembles the substrate and binds the active site. Enough substrate can outcompete it, so Vmax is unchanged, but more substrate is needed to reach half-maximal speed, so apparent Km increases. Methotrexate competing with folate for dihydrofolate reductase and statins competing with HMG-CoA are clinical examples. A noncompetitive inhibitor binds elsewhere and reduces the amount of effective enzyme, lowering Vmax while Km stays the same; adding substrate cannot overcome it. Heavy metals and many allosteric inhibitors behave this way in simplified models.',
          'Uncompetitive inhibitors bind only the enzyme-substrate complex, lowering both Vmax and Km. They matter for some herbicides and drugs and appear in advanced questions. Irreversible inhibitors form covalent bonds and permanently inactivate enzyme; aspirin acetylates cyclooxygenase, and organophosphates phosphorylate acetylcholinesterase. Recovery then requires synthesis of new enzyme, which explains why aspirin effect on platelets, which cannot make new protein, lasts the platelet lifespan.',
        ],
      },
      {
        heading: 'Regulation and clinical measurement',
        paragraphs: [
          'Cells regulate enzymes by changing their amount, through gene expression and degradation, and by changing activity of existing molecules. Allosteric enzymes have regulatory sites separate from the active site and often show sigmoidal kinetics rather than a simple hyperbola; PFK-1 and hemoglobin-like cooperativity belong here. Covalent modification, especially phosphorylation, switches enzymes on or off within seconds under hormonal control. Zymogens are inactive precursors activated by cleavage, a safety device for digestive proteases and clotting factors.',
          'Clinicians measure enzyme activity in blood as a window into tissue injury. When cells die, intracellular enzymes leak out: creatine kinase and troponin in myocardial injury, alanine and aspartate aminotransferases in liver injury, lipase in pancreatitis. Isoenzymes, tissue-specific forms of the same enzyme, sharpen localization.',
        ],
      },
    ],
    table: {
      title: 'How inhibitors change Km and Vmax',
      headers: ['Inhibition type', 'Binds to', 'Km', 'Vmax', 'Example'],
      rows: [
        ['Competitive', 'Active site', 'Increases', 'Unchanged', 'Methotrexate, statins'],
        ['Noncompetitive', 'Allosteric site', 'Unchanged', 'Decreases', 'Heavy metals (simplified model)'],
        ['Uncompetitive', 'Enzyme-substrate complex', 'Decreases', 'Decreases', 'Glyphosate-type inhibitors'],
        ['Irreversible', 'Covalent bond at active site', 'Not applicable', 'Effectively decreases', 'Aspirin on cyclooxygenase'],
      ],
    },
    keyPoints: [
      'Enzymes lower activation energy and speed reactions without altering delta G or equilibrium.',
      'Km is the substrate concentration at half Vmax; low Km suggests high affinity.',
      'More enzyme raises Vmax but leaves Km unchanged.',
      'Competitive inhibition raises Km with unchanged Vmax; noncompetitive lowers Vmax with unchanged Km.',
      'Allosteric regulation, phosphorylation, and zymogen activation control enzyme activity in cells.',
    ],
    traps: [
      'Saying enzymes make unfavorable reactions favorable; they only accelerate reaching equilibrium.',
      'Claiming competitive inhibitors lower Vmax; excess substrate overcomes them, so Vmax is unchanged.',
      'Interpreting high Km as high affinity; the relationship is inverse.',
      'Forgetting that irreversible inhibition lasts until new enzyme is synthesized.',
    ],
    summary: 'Enzyme kinetics quantifies catalysis through Km and Vmax and predicts how inhibitors and regulators change reaction rates. Those principles explain drug action from statins to aspirin and why leaked enzymes in blood signal tissue injury.',
    mcqs: [
      {
        question: 'An inhibitor increases apparent Km but Vmax remains unchanged when substrate is raised. What type of inhibition is this?',
        options: ['Noncompetitive', 'Competitive', 'Uncompetitive', 'Irreversible'],
        answer: 1,
        explanation: 'Competitive inhibitors bind the active site and can be outcompeted by substrate, raising apparent Km while Vmax stays the same.',
      },
      {
        question: 'Enzyme A has Km 0.1 mM and enzyme B has Km 10 mM for the same substrate. Which statement is correct?',
        options: ['B has higher affinity', 'A reaches half Vmax at lower substrate concentration', 'A must have higher Vmax', 'Km depends on enzyme concentration'],
        answer: 1,
        explanation: 'A lower Km means half-maximal velocity at lower substrate concentration, suggesting higher affinity. Km is independent of enzyme amount.',
      },
      {
        question: 'Doubling the amount of enzyme in an assay will have which effect?',
        options: ['Km doubles', 'Vmax doubles and Km is unchanged', 'Both Km and Vmax halve', 'Neither changes'],
        answer: 1,
        explanation: 'Vmax is proportional to total enzyme concentration, while Km is an intrinsic property of the enzyme-substrate pair.',
      },
      {
        question: 'Aspirin irreversibly acetylates cyclooxygenase. Why does its antiplatelet effect last for days after one dose?',
        options: ['Platelets cannot synthesize new enzyme', 'Aspirin is stored in fat', 'Cyclooxygenase Km increases permanently', 'Platelets divide rapidly'],
        answer: 0,
        explanation: 'Platelets lack nuclei and cannot replace inactivated cyclooxygenase, so function returns only as new platelets are produced.',
      },
      {
        question: 'Which change is produced by an enzyme in a reaction?',
        options: ['More negative delta G', 'Shifted equilibrium toward products', 'Lower activation energy', 'Consumption of the enzyme'],
        answer: 2,
        explanation: 'Enzymes stabilize the transition state and lower activation energy. They do not change delta G, equilibrium, or get consumed.',
      },
    ],
  },
  {
    slug: 'vitamins',
    title: 'Vitamins: Fat-Soluble and Water-Soluble',
    subject: 'Biochemistry',
    minutes: 9,
    intro: 'Vitamins are organic micronutrients the body cannot make in sufficient amounts, yet needs for vision, clotting, antioxidant defense, and coenzyme function. Their solubility predicts storage, toxicity, and how deficiency develops.',
    sections: [
      {
        heading: 'Solubility decides storage and risk',
        paragraphs: [
          'Fat-soluble vitamins A, D, E, and K are absorbed with dietary fat, packaged into chylomicrons, and stored in liver and adipose tissue. Stores last weeks to months, so deficiency develops slowly, but excess accumulates and toxicity is a real risk, especially with supplements. Malabsorption of fat, as in cystic fibrosis, cholestasis, or pancreatic insufficiency, threatens all four together. Water-soluble vitamins, the B complex and vitamin C, dissolve in body fluids, are excreted in urine, and have limited stores. Deficiency can appear within weeks, while toxicity is less common though not impossible, as niacin flushing and pyridoxine neuropathy show.',
          'Always ask why deficiency exists: poor intake, malabsorption, pregnancy, alcohol use, or drugs. Isoniazid inactivates pyridoxine, methotrexate blocks folate, and warfarin blocks vitamin K recycling.',
        ],
        bullets: [
          'Fat-soluble: A, D, E, K; stored, toxicity risk, malabsorption matters',
          'Water-soluble: B complex and C; limited stores, urinary excretion',
          'Ask about diet, alcohol, malabsorption, pregnancy, and interfering drugs',
          'Vitamin B12 is the exception: large liver stores last years',
        ],
      },
      {
        heading: 'Fat-soluble vitamins in practice',
        paragraphs: [
          'Vitamin A, as retinal, is essential for vision, and as retinoic acid it regulates gene expression and epithelial differentiation. Deficiency causes night blindness, dry eyes, and Bitot spots, and it remains a leading preventable cause of childhood blindness worldwide. Excess is teratogenic and hepatotoxic, a caution with isotretinoin therapy. Vitamin D acts as a hormone: after hydroxylation in liver and kidney to calcitriol, it increases intestinal calcium absorption and bone mineralization. Deficiency causes rickets in children and osteomalacia in adults, while excess causes hypercalcemia.',
          'Vitamin E, mainly alpha-tocopherol, protects membranes from oxidative damage; deficiency, usually from fat malabsorption, causes hemolytic anemia and neurologic signs such as ataxia and loss of proprioception. Vitamin K is required to gamma-carboxylate clotting factors II, VII, IX, and X and proteins C and S, allowing them to bind calcium. Deficiency prolongs prothrombin time and causes bleeding, including hemorrhagic disease of the newborn, prevented by a vitamin K injection at birth. Warfarin exploits this pathway by blocking vitamin K recycling.',
        ],
        bullets: [
          'A: vision and epithelia; deficiency night blindness; excess teratogenic',
          'D: calcium and bone; deficiency rickets or osteomalacia; excess hypercalcemia',
          'E: membrane antioxidant; deficiency hemolysis and ataxia',
          'K: carboxylates factors II, VII, IX, X; deficiency bleeding, prolonged PT',
        ],
      },
      {
        heading: 'B vitamins as coenzymes',
        paragraphs: [
          'Most B vitamins become coenzymes for energy and biosynthetic pathways. Thiamine (B1) as thiamine pyrophosphate supports pyruvate and alpha-ketoglutarate dehydrogenases and transketolase; deficiency causes beriberi and Wernicke encephalopathy, especially with alcohol use. Riboflavin (B2) forms FAD and FMN for redox reactions, and deficiency causes cheilosis and glossitis. Niacin (B3) forms NAD and NADP; deficiency causes pellagra with dermatitis, diarrhea, and dementia. Pantothenic acid (B5) is part of coenzyme A, and biotin (B7) carries carbon dioxide in carboxylase reactions; raw egg white avidin can bind biotin.',
          'Pyridoxine (B6) as pyridoxal phosphate is central to amino acid metabolism and neurotransmitter and heme synthesis; deficiency causes sideroblastic anemia and seizures, while excess causes sensory neuropathy. Folate (B9) carries one-carbon units for nucleotide synthesis, and deficiency causes megaloblastic anemia and neural tube defects, which is why supplementation before conception matters. Cobalamin (B12) is needed for methionine synthase and methylmalonyl-CoA mutase; deficiency also causes megaloblastic anemia but adds neurologic damage from dorsal and lateral column demyelination. Giving folate alone can improve the anemia while B12 neurologic injury progresses, a classic trap.',
        ],
      },
      {
        heading: 'Vitamin C and putting it together',
        paragraphs: [
          'Vitamin C, ascorbic acid, is a reducing agent and cofactor for prolyl and lysyl hydroxylases that stabilize collagen. Deficiency, scurvy, therefore shows bleeding gums, perifollicular hemorrhages, poor wound healing, and anemia. Vitamin C also enhances non-heme iron absorption by keeping iron in the ferrous state. Humans cannot synthesize it because the final enzyme of the pathway is a pseudogene, an evolutionary loss shared with other primates.',
          'For examinations, link each vitamin to one job, one syndrome, and its context: alcohol and thiamine, vegan diet and B12, pregnancy and folate, fat malabsorption and A, D, E, K.',
        ],
      },
    ],
    table: {
      title: 'Signature vitamin deficiency syndromes',
      headers: ['Vitamin', 'Key function', 'Deficiency hallmark'],
      rows: [
        ['A', 'Vision, epithelial differentiation', 'Night blindness, xerophthalmia'],
        ['D', 'Calcium absorption, bone mineralization', 'Rickets, osteomalacia'],
        ['E', 'Membrane antioxidant', 'Hemolysis, ataxia'],
        ['K', 'Carboxylation of clotting factors', 'Bleeding, prolonged PT'],
        ['B1 thiamine', 'Oxidative decarboxylation coenzyme', 'Beriberi, Wernicke encephalopathy'],
        ['B3 niacin', 'NAD and NADP precursor', 'Pellagra: dermatitis, diarrhea, dementia'],
        ['B9 folate', 'One-carbon transfer', 'Megaloblastic anemia, neural tube defects'],
        ['B12 cobalamin', 'Methionine synthase, methylmalonyl-CoA mutase', 'Megaloblastic anemia plus neurologic signs'],
        ['C', 'Collagen hydroxylation, antioxidant', 'Scurvy: bleeding gums, poor healing'],
      ],
    },
    keyPoints: [
      'Fat-soluble A, D, E, K are stored and can be toxic; water-soluble B and C have limited stores, except B12.',
      'Vitamin K carboxylates factors II, VII, IX, and X; warfarin blocks its recycling.',
      'Thiamine deficiency causes beriberi and Wernicke encephalopathy; niacin deficiency causes pellagra.',
      'Folate and B12 deficiency both cause megaloblastic anemia, but only B12 causes dorsal column neurologic damage.',
      'Vitamin C is required for collagen hydroxylation; deficiency is scurvy.',
    ],
    traps: [
      'Treating megaloblastic anemia with folate before excluding B12 deficiency, masking anemia while neurology worsens.',
      'Assuming water-soluble vitamins cannot be toxic; excess B6 causes neuropathy and niacin causes flushing.',
      'Forgetting newborn vitamin K prophylaxis against hemorrhagic disease.',
      'Attributing night blindness to vitamin D; it is vitamin A, while D concerns calcium and bone.',
    ],
    summary: 'Vitamins divide by solubility into stored fat-soluble A, D, E, and K and largely unstored water-soluble B complex and C. Each has a defined biochemical role, from coenzymes to collagen and clotting, and a signature deficiency syndrome that makes clinical sense once the mechanism is known.',
    mcqs: [
      {
        question: 'A patient taking warfarin has a markedly prolonged prothrombin time. Warfarin acts by impairing which vitamin?',
        options: ['Vitamin A', 'Vitamin D', 'Vitamin K', 'Vitamin C'],
        answer: 2,
        explanation: 'Warfarin blocks vitamin K recycling, preventing gamma-carboxylation of factors II, VII, IX, and X.',
      },
      {
        question: 'Megaloblastic anemia with loss of vibration sense and proprioception most suggests deficiency of which vitamin?',
        options: ['Folate', 'Vitamin B12', 'Vitamin B6', 'Niacin'],
        answer: 1,
        explanation: 'B12 deficiency causes megaloblastic anemia plus dorsal and lateral column demyelination. Folate deficiency lacks the neurologic syndrome.',
      },
      {
        question: 'A malnourished patient with alcohol use disorder develops confusion, ataxia, and ophthalmoplegia. Which vitamin should be given urgently?',
        options: ['Thiamine', 'Riboflavin', 'Biotin', 'Vitamin E'],
        answer: 0,
        explanation: 'This is Wernicke encephalopathy from thiamine deficiency. Thiamine should be given before or with glucose.',
      },
      {
        question: 'Bleeding gums, perifollicular hemorrhages, and poor wound healing indicate deficiency of which vitamin?',
        options: ['Vitamin K', 'Vitamin C', 'Vitamin A', 'Pantothenic acid'],
        answer: 1,
        explanation: 'Scurvy from vitamin C deficiency impairs collagen hydroxylation, weakening vessels and connective tissue.',
      },
      {
        question: 'Which group is correctly classified as fat-soluble?',
        options: ['B1, B2, B3, B6', 'A, D, E, K', 'C, folate, biotin, B12', 'A, C, D, folate'],
        answer: 1,
        explanation: 'Vitamins A, D, E, and K are fat-soluble, absorbed with fat and stored in liver and adipose tissue.',
      },
    ],
  },
  {
    slug: 'glycogen-metabolism',
    title: 'Glycogen Synthesis and Breakdown',
    subject: 'Biochemistry',
    minutes: 7,
    intro: 'Glycogen is the branched storage polymer of glucose in liver and muscle, built after meals and broken down between them. Its metabolism is a model of hormonal control through phosphorylation cascades.',
    sections: [
      {
        heading: 'Why store glucose as glycogen',
        paragraphs: [
          'Free glucose in high concentration would exert osmotic pressure and leak from cells, so the body polymerizes it into glycogen, a compact branched molecule that stores thousands of glucose units with little osmotic effect. Branching also creates many chain ends, allowing rapid simultaneous release when glucose is urgently needed. The liver stores glycogen to maintain blood glucose for the whole body, especially the brain. Muscle stores glycogen for its own contraction and cannot share it directly, because muscle lacks glucose-6-phosphatase and therefore cannot release free glucose into blood.',
          'That tissue difference explains many clinical patterns. Hepatic glycogen breakdown raises blood glucose during fasting and exercise. Muscle glycogen breakdown feeds glycolysis locally, producing glucose-6-phosphate that enters glycolysis without spending the hexokinase ATP, a small energetic advantage during intense work. Epinephrine stimulates breakdown in both tissues, while glucagon acts mainly on liver because muscle lacks glucagon receptors.',
        ],
        bullets: [
          'Liver glycogen maintains blood glucose; muscle glycogen serves muscle only',
          'Muscle lacks glucose-6-phosphatase, so it cannot release free glucose',
          'Branching gives many ends for rapid synthesis and breakdown',
          'Glucagon acts on liver; epinephrine acts on liver and muscle',
        ],
      },
      {
        heading: 'Synthesis: glycogenesis',
        paragraphs: [
          'Synthesis begins with glucose-6-phosphate converted to glucose-1-phosphate by phosphoglucomutase. Glucose-1-phosphate reacts with UTP to form UDP-glucose, the activated donor, catalyzed by UDP-glucose pyrophosphorylase. Glycogen synthase then adds glucose units from UDP-glucose to growing chains in alpha-1,4 linkages. Glycogen synthase cannot start a new chain from scratch; it needs a primer provided by glycogenin, a protein that attaches the first glucose units to itself and remains at the core of the granule.',
          'Branching enzyme creates alpha-1,6 branch points by transferring a segment of chain to a nearby glucose residue. Branches increase solubility and the number of ends available to synthase and phosphorylase. Insulin promotes glycogenesis after meals by activating protein phosphatase-1, which dephosphorylates and activates glycogen synthase while inactivating phosphorylase kinase and glycogen phosphorylase. Synthesis and breakdown are therefore reciprocally controlled, avoiding a futile cycle.',
        ],
        bullets: [
          'Activated donor: UDP-glucose',
          'Glycogen synthase makes alpha-1,4 bonds; branching enzyme makes alpha-1,6 bonds',
          'Glycogenin primes new glycogen particles',
          'Insulin activates glycogen synthase by dephosphorylation',
        ],
      },
      {
        heading: 'Breakdown: glycogenolysis',
        paragraphs: [
          'Breakdown is not simply synthesis in reverse. Glycogen phosphorylase cleaves alpha-1,4 bonds by phosphorolysis, using inorganic phosphate to release glucose-1-phosphate rather than free glucose. This conserves energy because the phosphate bond is retained. Phosphorylase stops a few residues from a branch point, where debranching enzyme takes over: its transferase activity moves a short segment, and its glucosidase activity hydrolyzes the final alpha-1,6 bond, releasing one free glucose per branch. Glucose-1-phosphate is converted to glucose-6-phosphate for glycolysis in muscle or dephosphorylated to glucose in liver.',
          'Regulation uses a phosphorylation cascade that amplifies hormonal signals. Glucagon or epinephrine raises cyclic AMP, activating protein kinase A, which activates phosphorylase kinase, which phosphorylates and activates glycogen phosphorylase. The same kinase phosphorylates and inactivates glycogen synthase. In muscle, calcium released during contraction binds calmodulin within phosphorylase kinase, linking contraction directly to fuel mobilization. AMP also allosterically activates muscle phosphorylase when energy is low, while ATP and glucose-6-phosphate restrain it when energy is plentiful.',
        ],
      },
      {
        heading: 'Glycogen storage diseases',
        paragraphs: [
          'Inherited enzyme defects reveal the pathway by their phenotypes. Von Gierke disease, deficiency of glucose-6-phosphatase, traps glucose in liver, causing severe fasting hypoglycemia, hepatomegaly, lactic acidosis, hyperlipidemia, and hyperuricemia. Pompe disease, deficiency of lysosomal alpha-1,4-glucosidase, causes glycogen accumulation in lysosomes, especially cardiac and skeletal muscle, with hypertrophic cardiomyopathy in infants; enzyme replacement therapy exists. McArdle disease, deficiency of muscle glycogen phosphorylase, causes exercise intolerance, cramps, and myoglobinuria, with a characteristic second wind as blood-borne fuels arrive.',
          'Other defects follow the same logic. Cori disease, debranching enzyme deficiency, gives milder hypoglycemia and abnormal glycogen with short outer branches. Andersen disease, branching enzyme deficiency, produces poorly branched glycogen that injures liver. Comparing these disorders is an efficient way to learn the pathway: locate the blocked enzyme, predict which tissue suffers, and predict whether fasting hypoglycemia, muscle symptoms, or organ enlargement dominates.',
        ],
      },
    ],
    table: {
      title: 'Selected glycogen storage diseases',
      headers: ['Disease', 'Deficient enzyme', 'Hallmark features'],
      rows: [
        ['Von Gierke (type I)', 'Glucose-6-phosphatase', 'Severe fasting hypoglycemia, hepatomegaly, lactic acidosis'],
        ['Pompe (type II)', 'Lysosomal alpha-1,4-glucosidase', 'Cardiomyopathy, muscle weakness'],
        ['Cori (type III)', 'Debranching enzyme', 'Mild hypoglycemia, hepatomegaly, short branches'],
        ['Andersen (type IV)', 'Branching enzyme', 'Poorly branched glycogen, liver injury'],
        ['McArdle (type V)', 'Muscle glycogen phosphorylase', 'Exercise cramps, second wind, myoglobinuria'],
      ],
    },
    keyPoints: [
      'Liver glycogen supplies blood glucose; muscle glycogen supplies muscle only because muscle lacks glucose-6-phosphatase.',
      'Synthesis uses UDP-glucose and glycogen synthase for alpha-1,4 bonds, with branching enzyme for alpha-1,6 bonds.',
      'Breakdown by glycogen phosphorylase releases glucose-1-phosphate by phosphorolysis.',
      'Glucagon and epinephrine activate breakdown through cyclic AMP and phosphorylation; insulin promotes synthesis.',
      'Von Gierke, Pompe, and McArdle diseases map to glucose-6-phosphatase, lysosomal glucosidase, and muscle phosphorylase.',
    ],
    traps: [
      'Saying muscle glycogen raises blood glucose; without glucose-6-phosphatase it cannot.',
      'Describing breakdown as hydrolysis to free glucose; phosphorylase releases glucose-1-phosphate.',
      'Confusing branching enzyme in synthesis with debranching enzyme in breakdown.',
      'Attributing glucagon action to muscle; muscle lacks glucagon receptors, epinephrine is its signal.',
    ],
    summary: 'Glycogen stores glucose compactly in liver for the body and in muscle for local work. Insulin favors synthesis through UDP-glucose and glycogen synthase, while glucagon and epinephrine trigger phosphorylase-mediated breakdown, with storage diseases illustrating each enzymatic step.',
    mcqs: [
      {
        question: 'Why can muscle glycogen not directly raise blood glucose during fasting?',
        options: ['Muscle lacks glycogen phosphorylase', 'Muscle lacks glucose-6-phosphatase', 'Muscle glycogen has no branches', 'Glucagon destroys muscle glycogen'],
        answer: 1,
        explanation: 'Without glucose-6-phosphatase, muscle cannot convert glucose-6-phosphate to free glucose for export, so its glycogen serves local glycolysis.',
      },
      {
        question: 'Glycogen phosphorylase releases which product from alpha-1,4 bonds?',
        options: ['Free glucose', 'UDP-glucose', 'Glucose-1-phosphate', 'Glucose-6-phosphate directly'],
        answer: 2,
        explanation: 'Phosphorylase uses inorganic phosphate to cleave bonds, releasing glucose-1-phosphate and conserving the phosphate bond energy.',
      },
      {
        question: 'An infant has severe fasting hypoglycemia, hepatomegaly, lactic acidosis, and hyperuricemia. Which enzyme is deficient?',
        options: ['Muscle phosphorylase', 'Branching enzyme', 'Glucose-6-phosphatase', 'Lysosomal glucosidase'],
        answer: 2,
        explanation: 'Von Gierke disease from glucose-6-phosphatase deficiency prevents hepatic glucose release and shunts glucose-6-phosphate to lactate, lipids, and uric acid pathways.',
      },
      {
        question: 'Exercise-induced cramps with a second wind phenomenon suggest McArdle disease, a deficiency of which enzyme?',
        options: ['Muscle glycogen phosphorylase', 'Debranching enzyme', 'Glycogen synthase', 'Phosphoglucomutase'],
        answer: 0,
        explanation: 'Without muscle phosphorylase, glycogen cannot fuel early exercise. Symptoms ease when blood glucose and fatty acids delivery increase.',
      },
      {
        question: 'Insulin promotes glycogen synthesis mainly by which mechanism?',
        options: ['Raising cyclic AMP', 'Activating protein phosphatase-1 to dephosphorylate glycogen synthase', 'Phosphorylating glycogen synthase', 'Inhibiting UDP-glucose formation'],
        answer: 1,
        explanation: 'Insulin signaling activates protein phosphatase-1, which activates glycogen synthase and inactivates the breakdown enzymes.',
      },
    ],
  },
]
