import type { Lesson } from './types'

export const PHYSIOLOGY_LESSONS: Lesson[] = [
  {
    slug: 'membrane-transport',
    title: 'Membrane Transport: Diffusion, Osmosis and Pumps',
    subject: 'Physiology',
    minutes: 7,
    intro: 'Every cell is separated from its surroundings by a lipid bilayer that lets some substances pass freely and blocks others. It sets cell volume and electrical signals.',
    sections: [
      {
        heading: 'The membrane as a selective barrier',
        paragraphs: [
          'The plasma membrane is a double layer of phospholipids with water-facing heads on the outside and fatty tails pointing inward. Small uncharged molecules such as oxygen and carbon dioxide dissolve in this fatty core and cross easily, while ions and large polar molecules such as glucose cross very slowly without help. Embedded proteins provide the controlled routes: channels form water-filled pores, carriers bind a substance and change shape, and pumps use energy to move substances against a gradient.',
          'Selectivity comes from the size and charge of a channel pore and from specific binding sites on carriers. A potassium channel, for example, is shaped so that potassium ions pass far more readily than sodium ions, even though sodium is smaller when stripped of water.',
        ],
        bullets: [
          'Lipid-soluble gases cross the bilayer directly by simple diffusion.',
          'Ions need channels because the fatty core repels charged particles.',
          'Carriers are specific and can become saturated when all binding sites are occupied.',
        ],
      },
      {
        heading: 'Diffusion and facilitated diffusion',
        paragraphs: [
          'Diffusion is net movement from a region of higher concentration to one of lower concentration, driven by random molecular motion. The rate rises with a steeper gradient, a larger surface area, and a shorter distance, and it falls as molecular size increases. These relationships explain why alveolar walls are extremely thin and why capillaries are never far from the cells they supply.',
          'Facilitated diffusion uses a carrier or channel but still moves downhill, so it needs no direct input of ATP. Glucose entry into most cells through GLUT transporters is the classic example. Because carriers are finite, facilitated diffusion saturates.',
        ],
      },
      {
        heading: 'Osmosis and tonicity',
        paragraphs: [
          'Osmosis is movement of water across a membrane that allows water to pass more readily than solute. Water moves toward the side with the higher concentration of solute that cannot cross, until osmotic pressure is balanced or the solute itself redistributes. Cells therefore swell in a hypotonic solution, shrink in a hypertonic solution, and keep their volume in an isotonic solution.',
          'Tonicity describes the effect of a solution on cell volume and depends only on solutes that cannot cross the membrane. A solution can have the same total osmolarity as plasma yet still be hypotonic if its solute, such as urea, crosses freely. Thus 0.9 percent sodium chloride is effectively isotonic, while 5 percent dextrose becomes hypotonic once glucose is metabolised.',
        ],
        bullets: [
          'Osmolarity counts all solute particles; tonicity counts only non-penetrating particles.',
          'Red cells swell and may burst in distilled water.',
          'Brain cells are especially vulnerable to rapid shifts in plasma tonicity.',
        ],
      },
      {
        heading: 'Active transport and the sodium-potassium pump',
        paragraphs: [
          'Primary active transport moves a substance against its electrochemical gradient using energy released by splitting ATP. The most important example is the sodium-potassium ATPase, present in almost every cell membrane. For each ATP hydrolysed, the pump moves three sodium ions out of the cell and two potassium ions in, so it is electrogenic and makes the inside slightly more negative.',
          'This pump maintains low intracellular sodium and high intracellular potassium. Those gradients power secondary active transport, in which sodium flowing downhill drags another substance with it, as in sodium-glucose cotransport in the gut and kidney. It also prevents cell swelling by removing leaked sodium.',
        ],
      },
      {
        heading: 'Vesicular transport',
        paragraphs: [
          'Large molecules and particles cross by vesicles rather than through proteins. In endocytosis the membrane pinches off a vesicle; receptors capture substances such as LDL cholesterol. In exocytosis a vesicle fuses with the membrane and releases its contents, the mechanism behind neurotransmitter release and hormone secretion.',
          'Vesicular transport needs energy and calcium. Botulinum toxin paralyses muscle by blocking such vesicle fusion.',
        ],
      },
    ],
    table: {
      title: 'Main modes of membrane transport',
      headers: ['Mode', 'Energy needed', 'Direction', 'Example'],
      rows: [
        ['Simple diffusion', 'No', 'Down gradient', 'Oxygen across alveolar wall'],
        ['Facilitated diffusion', 'No', 'Down gradient', 'Glucose through GLUT carriers'],
        ['Primary active transport', 'Yes, ATP directly', 'Against gradient', 'Sodium-potassium pump'],
        ['Secondary active transport', 'Yes, via sodium gradient', 'Against gradient', 'Sodium-glucose cotransport'],
        ['Exocytosis', 'Yes', 'Out of cell in vesicles', 'Insulin secretion'],
      ],
    },
    keyPoints: [
      'The lipid bilayer blocks ions and large polar molecules; proteins provide selective routes.',
      'Diffusion rate increases with gradient and area and decreases with distance.',
      'Tonicity depends only on non-penetrating solutes, not total osmolarity.',
      'The sodium-potassium pump moves 3 sodium ions out and 2 potassium ions in per ATP.',
      'Sodium gradients created by the pump power secondary active transport.',
    ],
    traps: [
      'Calling facilitated diffusion active transport: it uses a carrier but moves downhill without ATP.',
      'Assuming an iso-osmotic solution is always isotonic: penetrating solutes such as urea break this rule.',
      'Reversing the pump stoichiometry: it is 3 sodium out and 2 potassium in, not the other way round.',
      'Forgetting saturation: carriers have a maximum rate, simple diffusion does not.',
    ],
    summary: 'Membrane transport ranges from passive diffusion down gradients to ATP-driven pumps and vesicular traffic. The sodium-potassium pump sits at the centre of the system, maintaining ion gradients, cell volume, and the driving force for secondary transport.',
    mcqs: [
      {
        question: 'For each ATP hydrolysed, the sodium-potassium pump moves:',
        options: ['3 sodium out and 2 potassium in', '2 sodium out and 3 potassium in', '3 sodium in and 2 potassium out', '1 sodium out and 1 potassium in'],
        answer: 0,
        explanation: 'The pump exports 3 sodium ions and imports 2 potassium ions per ATP, making it electrogenic.',
      },
      {
        question: 'A red blood cell placed in a hypertonic solution will:',
        options: ['Swell and burst', 'Stay the same size', 'Shrink as water leaves', 'Take up sodium and swell'],
        answer: 2,
        explanation: 'Water moves by osmosis toward the higher concentration of non-penetrating solute, so the cell loses water and shrinks.',
      },
      {
        question: 'Which feature distinguishes facilitated diffusion from simple diffusion?',
        options: ['It moves against a gradient', 'It requires ATP', 'It can become saturated', 'It only occurs in the kidney'],
        answer: 2,
        explanation: 'Carriers are finite in number, so facilitated diffusion reaches a maximum rate when all binding sites are occupied.',
      },
      {
        question: 'Sodium-glucose cotransport in the intestine is an example of:',
        options: ['Primary active transport', 'Secondary active transport', 'Simple diffusion', 'Exocytosis'],
        answer: 1,
        explanation: 'Glucose moves uphill using energy stored in the sodium gradient created by the sodium-potassium pump.',
      },
      {
        question: 'Which substance crosses the lipid bilayer most easily without a protein?',
        options: ['Sodium ion', 'Glucose', 'Amino acid', 'Oxygen'],
        answer: 3,
        explanation: 'Oxygen is small and lipid soluble, so it dissolves in the fatty core of the membrane and diffuses directly.',
      },
    ],
  },
  {
    slug: 'cardiac-cycle',
    title: 'The Cardiac Cycle, Step by Step',
    subject: 'Physiology',
    minutes: 8,
    intro: 'The cardiac cycle is the sequence of contraction and relaxation that fills the ventricles and ejects blood into the aorta and pulmonary artery. Understanding pressures and valve movements during one beat explains heart sounds, murmurs, and the shape of pressure traces.',
    sections: [
      {
        heading: 'Overview: systole and diastole',
        paragraphs: [
          'At a resting heart rate near 70 beats per minute, one cycle lasts about 0.8 seconds. Ventricular systole, when the ventricles contract and eject, takes roughly one third of the cycle, and diastole, when they relax and fill, takes the remaining two thirds. As heart rate rises, diastole shortens much more than systole, which is why very fast rates reduce filling and can lower stroke volume.',
          'Valves open and close passively in response to pressure differences; they are not pulled open by muscle. Atrioventricular valves, the mitral and tricuspid, prevent backflow into the atria during systole. Semilunar valves, the aortic and pulmonary, prevent backflow from the great arteries during diastole.',
        ],
        bullets: [
          'Typical resting pressures: left ventricle up to about 120 mmHg in systole, aorta about 120/80 mmHg.',
          'Right-sided pressures are far lower: right ventricle about 25/5 mmHg.',
          'Stroke volume at rest is about 70 ml and cardiac output about 5 litres per minute.',
        ],
      },
      {
        heading: 'Ventricular filling and atrial contraction',
        paragraphs: [
          'Diastole begins when ventricular pressure falls below atrial pressure and the atrioventricular valves open. Most filling happens passively and rapidly in early diastole, then slows as pressures equalise in diastasis. At the end of diastole the atria contract and top up ventricular volume, contributing roughly the last 20 to 30 percent of filling at rest.',
          'The volume in the ventricle at the end of filling is the end-diastolic volume, about 120 ml in a typical adult. The atrial contribution matters more when the ventricle is stiff, as in hypertrophy, or when heart rate is high and passive filling time is short.',
        ],
      },
      {
        heading: 'Isovolumetric contraction and ejection',
        paragraphs: [
          'Ventricular contraction raises pressure sharply. Once ventricular pressure exceeds atrial pressure, the atrioventricular valves close, producing the first heart sound. For a brief period all valves are closed, so volume stays constant while pressure climbs; this is isovolumetric contraction.',
          'When left ventricular pressure exceeds aortic pressure, near 80 mmHg, the aortic valve opens and ejection begins. Ejection is fastest early, then slows as pressure falls. About 70 ml leaves the ventricle, leaving an end-systolic volume near 50 ml. The fraction ejected, stroke volume divided by end-diastolic volume, is the ejection fraction, normally about 55 to 70 percent.',
        ],
        bullets: [
          'First heart sound: closure of mitral and tricuspid valves at the start of systole.',
          'Second heart sound: closure of aortic and pulmonary valves at the start of diastole.',
          'No blood flows during either isovolumetric phase because all valves are shut.',
        ],
      },
      {
        heading: 'Isovolumetric relaxation',
        paragraphs: [
          'After ejection, ventricular muscle relaxes and pressure falls steeply. When ventricular pressure drops below aortic pressure, the aortic valve closes and the second heart sound is heard. All valves are again closed for a short interval, so volume remains at end-systolic volume while pressure plummets; this is isovolumetric relaxation.',
          'Once ventricular pressure falls below atrial pressure, the atrioventricular valves open and filling resumes. Relaxation is an active, energy-requiring process because calcium must be pumped back into storage. In ischaemia relaxation slows early, so diastolic dysfunction can appear before systolic failure.',
        ],
      },
      {
        heading: 'Control of stroke volume',
        paragraphs: [
          'Stroke volume is set by preload, afterload, and contractility. Preload is the stretch of ventricular muscle at end-diastole, largely determined by end-diastolic volume; within limits, greater stretch produces a stronger contraction, the Frank-Starling mechanism. Afterload is the load against which the ventricle ejects, mainly arterial pressure and vascular resistance.',
          'Contractility is the intrinsic strength of contraction at a given preload and afterload, increased by sympathetic stimulation and circulating adrenaline. Cardiac output equals heart rate multiplied by stroke volume, so output can rise through either variable, although extreme tachycardia eventually cuts filling and output falls.',
        ],
      },
    ],
    table: {
      title: 'Phases of the left-sided cardiac cycle',
      headers: ['Phase', 'Valves', 'Volume change', 'Key event'],
      rows: [
        ['Ventricular filling', 'Mitral open, aortic closed', 'Increases to about 120 ml', 'Atrial contraction at the end'],
        ['Isovolumetric contraction', 'All closed', 'No change', 'First heart sound'],
        ['Ejection', 'Aortic open, mitral closed', 'Falls by about 70 ml', 'Peak pressure near 120 mmHg'],
        ['Isovolumetric relaxation', 'All closed', 'No change', 'Second heart sound'],
      ],
    },
    keyPoints: [
      'Valves move passively with pressure gradients across them.',
      'Diastole shortens most as heart rate rises, limiting filling at fast rates.',
      'Isovolumetric phases have all valves closed and constant ventricular volume.',
      'Ejection fraction is stroke volume divided by end-diastolic volume, normally 55 to 70 percent.',
      'Cardiac output equals heart rate multiplied by stroke volume.',
    ],
    traps: [
      'Thinking atrial contraction provides most filling: most filling is passive, atrial systole adds the final portion.',
      'Placing the first heart sound at valve opening: it marks atrioventricular valve closure.',
      'Confusing preload with arterial pressure: afterload is the arterial load, preload is end-diastolic stretch.',
      'Assuming faster heart rate always raises output: extreme tachycardia reduces filling and stroke volume.',
    ],
    summary: 'Each beat moves through filling, isovolumetric contraction, ejection, and isovolumetric relaxation, with valves responding to pressure differences. Stroke volume, set by preload, afterload, and contractility, combines with heart rate to give cardiac output.',
    mcqs: [
      {
        question: 'The first heart sound is produced by:',
        options: ['Opening of the aortic valve', 'Closure of the atrioventricular valves', 'Closure of the semilunar valves', 'Atrial contraction'],
        answer: 1,
        explanation: 'Rising ventricular pressure closes the mitral and tricuspid valves at the start of systole, generating the first sound.',
      },
      {
        question: 'During isovolumetric contraction:',
        options: ['Blood is ejected into the aorta', 'The mitral valve is open', 'Ventricular pressure falls', 'All valves are closed and volume is constant'],
        answer: 3,
        explanation: 'The atrioventricular valves have closed but ventricular pressure has not yet exceeded aortic pressure, so volume cannot change.',
      },
      {
        question: 'A patient has end-diastolic volume 140 ml and end-systolic volume 56 ml. Ejection fraction is:',
        options: ['40 percent', '50 percent', '60 percent', '84 percent'],
        answer: 2,
        explanation: 'Stroke volume is 84 ml, and 84 divided by 140 gives an ejection fraction of 60 percent.',
      },
      {
        question: 'As heart rate rises from 70 to 180 beats per minute, the phase that shortens most is:',
        options: ['Ejection', 'Isovolumetric contraction', 'Diastole', 'Atrial contraction'],
        answer: 2,
        explanation: 'Diastole bears most of the shortening, which reduces filling time and can lower stroke volume.',
      },
      {
        question: 'The Frank-Starling mechanism states that:',
        options: ['Greater end-diastolic stretch increases force of contraction', 'Higher afterload increases stroke volume', 'Sympathetic stimulation slows the heart', 'Ejection fraction is fixed at all volumes'],
        answer: 0,
        explanation: 'Within physiological limits, increased preload stretches cardiac muscle fibres and produces a stronger contraction.',
      },
    ],
  },
  {
    slug: 'acid-base-balance',
    title: 'Acid-Base Balance and Blood pH',
    subject: 'Physiology',
    minutes: 8,
    intro: 'Enzymes and ion channels work only within a narrow range of hydrogen ion concentration, so arterial blood pH is held close to 7.4. Buffers, the lungs, and the kidneys share the work of resisting and correcting acid-base disturbances.',
    sections: [
      {
        heading: 'Why pH is tightly controlled',
        paragraphs: [
          'Normal arterial pH ranges from about 7.35 to 7.45, with 7.4 as the usual reference point. Because the pH scale is logarithmic, a fall of 0.3 units means hydrogen ion concentration has roughly doubled. Even modest changes alter protein shape, enzyme activity, potassium distribution, and the responsiveness of the heart and blood vessels to adrenaline.',
          'The body produces acid continuously. Metabolism generates carbon dioxide, which forms carbonic acid, plus fixed acids from protein and phosphate metabolism. A healthy system must excrete this load while defending bicarbonate, the main extracellular buffer base.',
        ],
        bullets: [
          'Acidaemia means blood pH below 7.35; alkalaemia means pH above 7.45.',
          'Acidosis and alkalosis describe processes; acidaemia and alkalaemia describe the resulting pH.',
          'Normal arterial carbon dioxide pressure is about 40 mmHg and bicarbonate about 24 mmol per litre.',
        ],
      },
      {
        heading: 'Buffer systems',
        paragraphs: [
          'Buffers bind or release hydrogen ions and so limit pH change within seconds, although they do not remove acid from the body. The bicarbonate system is the most important extracellular buffer because both of its components are regulated: carbon dioxide by the lungs and bicarbonate by the kidneys. Its relationship is captured by the Henderson-Hasselbalch equation, in which pH depends on the ratio of bicarbonate to dissolved carbon dioxide.',
          'Inside cells, proteins and phosphate act as buffers, and haemoglobin buffers hydrogen ions in red cells while carrying carbon dioxide to the lungs. Bone carbonate provides a slower, long-term reserve that can be drawn on during chronic acidosis, at a cost to bone strength.',
        ],
      },
      {
        heading: 'Respiratory control',
        paragraphs: [
          'Ventilation adjusts carbon dioxide within minutes. Chemoreceptors in the brainstem and carotid bodies sense rising carbon dioxide and hydrogen ions and increase breathing, blowing off carbon dioxide and pulling pH back up. Conversely, hypoventilation retains carbon dioxide and lowers pH.',
          'A primary change in carbon dioxide is a respiratory disorder: hypoventilation causes respiratory acidosis, and hyperventilation causes respiratory alkalosis. The respiratory system also compensates for metabolic disorders, for example by deep rapid breathing in diabetic ketoacidosis, but compensation never fully normalises pH.',
        ],
        bullets: [
          'Respiratory acidosis: high carbon dioxide, for example in severe asthma or opioid overdose.',
          'Respiratory alkalosis: low carbon dioxide, for example in anxiety-driven hyperventilation or at altitude.',
          'Respiratory compensation is fast but partial.',
        ],
      },
      {
        heading: 'Renal control',
        paragraphs: [
          'The kidneys regulate bicarbonate over hours to days. They reclaim filtered bicarbonate in the proximal tubule and generate new bicarbonate when they excrete hydrogen ions bound to phosphate or as ammonium. In acidosis, ammonium production and hydrogen ion excretion rise; in alkalosis, bicarbonate is excreted in urine.',
          'Renal compensation for a chronic respiratory disorder is therefore slow but powerful. A patient with long-standing lung disease and high carbon dioxide will have a raised bicarbonate that brings pH closer to normal. This is why a near-normal pH with abnormal carbon dioxide and bicarbonate usually signals a compensated chronic disorder rather than health.',
        ],
      },
      {
        heading: 'Reading a blood gas systematically',
        paragraphs: [
          'Start with pH to see whether acidaemia or alkalaemia is present. Next examine carbon dioxide: if it moves in the direction that explains the pH, the disorder is respiratory. Then examine bicarbonate: if it explains the pH, the disorder is metabolic. Finally check whether the other variable has moved in the compensating direction and whether the anion gap suggests added acid.',
          'The anion gap, sodium minus chloride and bicarbonate, rises when unmeasured acids accumulate, as in lactic acidosis or ketoacidosis. A normal gap metabolic acidosis, such as that from diarrhoea, instead reflects bicarbonate loss with chloride retention. Distinguishing these patterns points toward the underlying cause and treatment.',
        ],
      },
    ],
    table: {
      title: 'Primary acid-base disorders',
      headers: ['Disorder', 'pH', 'Carbon dioxide', 'Bicarbonate', 'Example cause'],
      rows: [
        ['Respiratory acidosis', 'Low', 'High', 'Normal, then high', 'Hypoventilation'],
        ['Respiratory alkalosis', 'High', 'Low', 'Normal, then low', 'Hyperventilation'],
        ['Metabolic acidosis', 'Low', 'Normal, then low', 'Low', 'Ketoacidosis, diarrhoea'],
        ['Metabolic alkalosis', 'High', 'Normal, then high', 'High', 'Vomiting, diuretics'],
      ],
    },
    keyPoints: [
      'Arterial pH is normally 7.35 to 7.45, centred near 7.4.',
      'Buffers act in seconds, lungs in minutes, kidneys over hours to days.',
      'pH depends on the ratio of bicarbonate to carbon dioxide.',
      'Compensation moves pH toward normal but does not fully correct it.',
      'A raised anion gap points to accumulation of unmeasured acid.',
    ],
    traps: [
      'Calling a normal pH proof of no disorder: compensated disorders can have near-normal pH.',
      'Expecting compensation to overshoot: compensation never overcorrects pH to the opposite side.',
      'Confusing acidosis with acidaemia: one is a process, the other is the measured pH.',
      'Ignoring the anion gap in metabolic acidosis and missing ketoacidosis or lactate.',
    ],
    summary: 'Blood pH reflects the balance between carbon dioxide controlled by the lungs and bicarbonate controlled by the kidneys, with buffers providing immediate defence. Systematic reading of pH, carbon dioxide, bicarbonate, and anion gap identifies the primary disorder and its compensation.',
    mcqs: [
      {
        question: 'Normal arterial blood pH is closest to:',
        options: ['6.8', '7.0', '7.8', '7.4'],
        answer: 3,
        explanation: 'Arterial pH is tightly held between about 7.35 and 7.45, centred near 7.4.',
      },
      {
        question: 'A patient who hyperventilates from anxiety will develop:',
        options: ['Respiratory acidosis', 'Respiratory alkalosis', 'Metabolic acidosis', 'Metabolic alkalosis'],
        answer: 1,
        explanation: 'Blowing off carbon dioxide lowers carbonic acid and raises pH, a respiratory alkalosis.',
      },
      {
        question: 'In diabetic ketoacidosis, deep rapid breathing represents:',
        options: ['The primary disorder', 'Respiratory compensation for metabolic acidosis', 'Renal compensation', 'A buffer system failure'],
        answer: 1,
        explanation: 'Increased ventilation lowers carbon dioxide to partially offset the metabolic acid load.',
      },
      {
        question: 'Which organ provides the slowest but most powerful compensation?',
        options: ['Lungs', 'Liver', 'Kidneys', 'Skin'],
        answer: 2,
        explanation: 'Renal adjustment of bicarbonate and hydrogen ion excretion takes hours to days but can almost normalise pH.',
      },
      {
        question: 'A raised anion gap is expected in:',
        options: ['Lactic acidosis', 'Diarrhoea', 'Vomiting', 'Hyperventilation'],
        answer: 0,
        explanation: 'Lactate is an unmeasured anion, so its accumulation widens the anion gap.',
      },
    ],
  },
  {
    slug: 'respiratory-physiology',
    title: 'Ventilation and Gas Exchange',
    subject: 'Physiology',
    minutes: 8,
    intro: 'The respiratory system moves air into alveoli and transfers oxygen into blood while removing carbon dioxide. Its performance depends on lung mechanics, matching of ventilation to blood flow, and the way gases are carried in blood.',
    sections: [
      {
        heading: 'Mechanics of breathing',
        paragraphs: [
          'Inspiration at rest is active: the diaphragm contracts and flattens while external intercostal muscles lift the ribs, expanding the chest and lowering pressure inside the pleural space. Air flows in until alveolar pressure equals atmospheric pressure. Quiet expiration is largely passive, driven by elastic recoil of the lungs and chest wall as inspiratory muscles relax.',
          'Compliance describes how easily the lungs expand for a given pressure change, and surfactant secreted by type II alveolar cells increases compliance by reducing surface tension. Without enough surfactant, as in premature infants, alveoli collapse and breathing becomes hard work. Airway resistance, mainly set by airway radius, rises sharply when bronchi constrict in asthma.',
        ],
        bullets: [
          'Tidal volume at rest is about 500 ml.',
          'Respiratory rate at rest is about 12 to 16 breaths per minute.',
          'Minute ventilation equals tidal volume multiplied by respiratory rate.',
        ],
      },
      {
        heading: 'Lung volumes and capacities',
        paragraphs: [
          'Spirometry measures volumes that move in and out of the mouth. Tidal volume is the air in a normal breath, inspiratory reserve volume is the extra that can be inhaled after a normal inspiration, and expiratory reserve volume is the extra that can be exhaled after a normal expiration. Residual volume, about 1.2 litres, remains after maximal expiration and cannot be measured by simple spirometry.',
          'Capacities combine volumes. Vital capacity is the maximum that can be exhaled after a maximum inhalation, roughly 4.5 to 5 litres in a young adult man, and total lung capacity adds residual volume to vital capacity, reaching about 6 litres. Functional residual capacity, the air left at the end of quiet expiration, is about 2.4 litres and keeps alveoli open between breaths.',
        ],
        bullets: [
          'Vital capacity equals inspiratory reserve plus tidal plus expiratory reserve volumes.',
          'Total lung capacity equals vital capacity plus residual volume.',
          'Obstructive disease traps air and raises residual volume; restrictive disease lowers total lung capacity.',
        ],
      },
      {
        heading: 'Dead space and alveolar ventilation',
        paragraphs: [
          'Not all inspired air reaches alveoli. About 150 ml fills the conducting airways, the anatomical dead space, where no gas exchange occurs. Alveolar ventilation, the fresh air reaching alveoli each minute, equals tidal volume minus dead space, multiplied by respiratory rate, and it is this value that determines arterial carbon dioxide.',
          'Shallow rapid breathing is therefore inefficient.',
        ],
      },
      {
        heading: 'Gas exchange and ventilation-perfusion matching',
        paragraphs: [
          'Oxygen and carbon dioxide cross the alveolar-capillary membrane by diffusion down partial pressure gradients. Alveolar oxygen pressure is about 100 mmHg while incoming venous blood is near 40 mmHg, so oxygen moves into blood; carbon dioxide moves the opposite way down its smaller but highly diffusible gradient. Equilibration is normally complete before blood leaves the capillary.',
          'Efficient exchange also needs ventilation matched to perfusion. In upright lungs both ventilation and blood flow increase toward the bases, but perfusion increases more, so the ventilation-perfusion ratio is highest at the apex and lowest at the base. Wasted ventilation or wasted perfusion lowers overall efficiency and can cause hypoxaemia.',
        ],
      },
      {
        heading: 'Carriage of gases and control of breathing',
        paragraphs: [
          'Almost all oxygen travels bound to haemoglobin, with only a small amount dissolved in plasma; arterial oxygen content therefore depends mainly on haemoglobin concentration and its saturation. The oxygen-haemoglobin dissociation curve is sigmoid, loading efficiently in the lungs and unloading in tissues, and it shifts right with increased carbon dioxide, acidity, and temperature, aiding release where metabolism is active.',
          'Breathing is controlled by brainstem centres responding chiefly to carbon dioxide through central chemoreceptors that sense pH changes in cerebrospinal fluid. Peripheral chemoreceptors in the carotid bodies respond strongly to falling arterial oxygen, especially below about 60 mmHg, and also to carbon dioxide and acidity.',
        ],
      },
    ],
    table: {
      title: 'Typical lung volumes in a young adult',
      headers: ['Volume or capacity', 'Typical value', 'Meaning'],
      rows: [
        ['Tidal volume', '500 ml', 'Air in one quiet breath'],
        ['Inspiratory reserve volume', '3.0 litres', 'Extra air inhaled after quiet inspiration'],
        ['Expiratory reserve volume', '1.2 litres', 'Extra air exhaled after quiet expiration'],
        ['Residual volume', '1.2 litres', 'Air remaining after maximal expiration'],
        ['Vital capacity', '4.7 litres', 'Maximum exhaled after maximum inhalation'],
        ['Total lung capacity', '5.9 litres', 'All air in lungs after maximum inhalation'],
      ],
    },
    keyPoints: [
      'Quiet inspiration is active; quiet expiration is mainly passive recoil.',
      'Surfactant lowers surface tension and prevents alveolar collapse.',
      'Alveolar ventilation, not minute ventilation, sets arterial carbon dioxide.',
      'Gas exchange needs both diffusion and matched ventilation and perfusion.',
      'Central chemoreceptors respond mainly to carbon dioxide via pH.',
    ],
    traps: [
      'Trying to measure residual volume with simple spirometry: it never leaves the lungs, so other methods are needed.',
      'Equating minute ventilation with alveolar ventilation and ignoring dead space.',
      'Assuming dissolved oxygen is the main form carried: haemoglobin carries the overwhelming majority.',
      'Saying low oxygen is the main drive to breathe at rest: carbon dioxide is the dominant stimulus.',
    ],
    summary: 'Ventilation depends on respiratory muscles, compliance, and airway resistance, while gas exchange depends on diffusion and matching of air to blood flow. Alveolar ventilation controls carbon dioxide, and haemoglobin carries nearly all the oxygen delivered to tissues.',
    mcqs: [
      {
        question: 'Typical tidal volume at rest in an adult is about:',
        options: ['150 ml', '1200 ml', '500 ml', '3000 ml'],
        answer: 2,
        explanation: 'A quiet breath moves roughly 500 ml, of which about 150 ml fills anatomical dead space.',
      },
      {
        question: 'Surfactant is produced by:',
        options: ['Type I alveolar cells', 'Type II alveolar cells', 'Goblet cells', 'Ciliated cells'],
        answer: 1,
        explanation: 'Type II pneumocytes secrete surfactant, reducing surface tension and keeping alveoli open.',
      },
      {
        question: 'Alveolar ventilation is calculated as:',
        options: ['Tidal volume minus dead space, times rate', 'Tidal volume times rate', 'Vital capacity times rate', 'Residual volume times rate'],
        answer: 0,
        explanation: 'Only air reaching alveoli counts, so dead space is subtracted from each tidal breath before multiplying by rate.',
      },
      {
        question: 'The main stimulus to breathing under normal conditions is:',
        options: ['Falling arterial oxygen', 'Falling blood pressure', 'Rising body temperature', 'Rising arterial carbon dioxide'],
        answer: 3,
        explanation: 'Central chemoreceptors sense pH changes driven by carbon dioxide and adjust ventilation accordingly.',
      },
      {
        question: 'A rightward shift of the oxygen-haemoglobin curve means:',
        options: ['Haemoglobin holds oxygen more tightly', 'Less oxygen is carried in total', 'Oxygen is released more readily to tissues', 'Carbon dioxide carriage stops'],
        answer: 2,
        explanation: 'Acidity, carbon dioxide, and heat shift the curve right, lowering affinity and aiding unloading in active tissues.',
      },
    ],
  },
  {
    slug: 'renal-physiology',
    title: 'How the Kidney Filters Blood',
    subject: 'Physiology',
    minutes: 9,
    intro: 'The kidneys filter about 180 litres of plasma each day and then reclaim almost all of it, adjusting water and solute excretion to keep the internal environment stable. This lesson follows filtrate through the nephron and explains how filtration is measured and controlled.',
    sections: [
      {
        heading: 'The nephron and glomerular filtration',
        paragraphs: [
          'Each kidney contains about a million nephrons, each beginning with a glomerulus, a tuft of capillaries surrounded by Bowman capsule. Blood pressure forces protein-free fluid across the filtration barrier of endothelium, basement membrane, and podocyte foot processes. Cells and most plasma protein stay in blood, while water, ions, glucose, and small solutes enter the tubule.',
          'Glomerular filtration rate, or GFR, is the volume filtered per minute and is about 125 ml per minute in a healthy young adult, equivalent to roughly 180 litres per day. Filtration depends on hydrostatic pressure pushing fluid out, opposed by plasma oncotic pressure and pressure in Bowman capsule. Constriction of the afferent arteriole lowers GFR, while constriction of the efferent arteriole initially raises it.',
        ],
        bullets: [
          'Normal GFR is about 125 ml per minute, or 180 litres per day.',
          'Daily urine output is only about 1 to 2 litres because most filtrate is reabsorbed.',
          'The filtration barrier normally excludes cells and nearly all albumin.',
        ],
      },
      {
        heading: 'Reabsorption along the tubule',
        paragraphs: [
          'The proximal convoluted tubule reclaims the bulk of filtrate: about two thirds of sodium, water, and chloride, plus virtually all glucose and amino acids. Sodium reabsorption here drives water movement, so fluid leaving the proximal tubule has similar osmolarity to plasma but much smaller volume. Bicarbonate is also reclaimed in this segment.',
          'The loop of Henle creates a concentrated medulla. The descending limb is permeable to water, while the thick ascending limb pumps out sodium, potassium, and chloride through a cotransporter but is impermeable to water, diluting tubular fluid. This countercurrent arrangement builds the osmotic gradient that later allows concentrated urine to form.',
        ],
        bullets: [
          'Proximal tubule: bulk reabsorption of sodium, water, glucose, and bicarbonate.',
          'Thick ascending limb: salt reabsorption without water, target of loop diuretics.',
          'Distal tubule and collecting duct: fine adjustment under hormonal control.',
        ],
      },
      {
        heading: 'Hormonal control of salt and water',
        paragraphs: [
          'Aldosterone, released from the adrenal cortex when blood volume falls or potassium rises, increases sodium reabsorption in the distal nephron in exchange for potassium and hydrogen ion secretion. The renin-angiotensin system links low renal perfusion to aldosterone release and vasoconstriction, defending blood pressure.',
          'Antidiuretic hormone, also called vasopressin, is released from the posterior pituitary when plasma osmolarity rises. It inserts aquaporin channels into collecting duct cells, letting water leave the tubule toward the concentrated medulla and producing a small volume of concentrated urine. Without this hormone, large volumes of dilute urine are lost.',
        ],
      },
      {
        heading: 'Autoregulation and clearance',
        paragraphs: [
          'Renal blood flow and GFR stay fairly constant across a wide range of arterial pressures through autoregulation. Stretch of afferent arteriolar smooth muscle triggers constriction when pressure rises, and tubuloglomerular feedback adjusts arteriolar tone according to salt delivery sensed by the macula densa.',
          'Clearance measures how effectively a substance is removed from plasma: urine concentration multiplied by urine flow rate, divided by plasma concentration. Inulin, filtered but neither reabsorbed nor secreted, gives true GFR. Creatinine clearance approximates GFR in practice, and rising plasma creatinine signals falling filtration, although muscle mass influences its production.',
        ],
      },
      {
        heading: 'Other renal functions',
        paragraphs: [
          'Beyond excretion, the kidney regulates acid-base balance by excreting hydrogen ions and generating bicarbonate, controls potassium and calcium balance, and produces hormones. Erythropoietin from the kidney stimulates red cell production in bone marrow, which is why chronic kidney disease causes anaemia.',
          'The kidney also activates vitamin D to calcitriol, increasing intestinal calcium absorption. Loss of these endocrine functions explains several features of chronic kidney failure: anaemia, bone disease, acidosis, and potassium retention. Understanding normal physiology therefore predicts the pattern of disease.',
        ],
      },
    ],
    table: {
      title: 'Nephron segments and their main roles',
      headers: ['Segment', 'Main transport', 'Key point'],
      rows: [
        ['Glomerulus', 'Filtration of plasma', 'GFR about 125 ml per minute'],
        ['Proximal tubule', 'Bulk sodium, water, glucose reabsorption', 'About two thirds of filtrate reclaimed'],
        ['Loop of Henle', 'Salt out, water handling differs by limb', 'Builds medullary osmotic gradient'],
        ['Distal tubule', 'Sodium chloride reabsorption', 'Target of thiazide diuretics'],
        ['Collecting duct', 'Water and sodium fine tuning', 'Acts under ADH and aldosterone'],
      ],
    },
    keyPoints: [
      'GFR is about 125 ml per minute, roughly 180 litres filtered daily.',
      'The proximal tubule performs bulk reabsorption, including all glucose normally.',
      'The loop of Henle creates the medullary gradient needed to concentrate urine.',
      'Aldosterone retains sodium; ADH retains water.',
      'Creatinine clearance approximates GFR and plasma creatinine rises as GFR falls.',
    ],
    traps: [
      'Confusing urine output with GFR: about 180 litres are filtered but only 1 to 2 litres leave as urine.',
      'Saying ADH acts on the proximal tubule: its key site is the collecting duct.',
      'Assuming efferent constriction lowers GFR: moderate efferent constriction raises filtration pressure.',
      'Treating creatinine as a perfect GFR marker: muscle mass and secretion affect it.',
    ],
    summary: 'The kidney filters a huge volume at the glomerulus, reclaims most of it along the tubule, and uses aldosterone and ADH for fine control of salt and water. Autoregulation protects filtration, and endocrine roles in red cell production and vitamin D activation complete its functions.',
    mcqs: [
      {
        question: 'Normal GFR in a healthy young adult is about:',
        options: ['12.5 ml per minute', '60 ml per minute', '125 ml per minute', '500 ml per minute'],
        answer: 2,
        explanation: 'GFR near 125 ml per minute equals about 180 litres of filtrate per day.',
      },
      {
        question: 'Virtually all filtered glucose is normally reabsorbed in the:',
        options: ['Glomerulus', 'Loop of Henle', 'Collecting duct', 'Proximal convoluted tubule'],
        answer: 3,
        explanation: 'Sodium-glucose cotransporters in the proximal tubule reclaim glucose completely at normal plasma levels.',
      },
      {
        question: 'ADH increases water reabsorption mainly by:',
        options: ['Constricting the afferent arteriole', 'Inserting aquaporins into collecting duct cells', 'Increasing GFR', 'Blocking sodium reabsorption'],
        answer: 1,
        explanation: 'ADH triggers aquaporin insertion, making the collecting duct permeable to water.',
      },
      {
        question: 'Aldosterone acts to:',
        options: ['Retain sodium and excrete potassium', 'Increase sodium excretion', 'Retain potassium and excrete sodium', 'Dilute the urine'],
        answer: 0,
        explanation: 'Aldosterone promotes distal sodium reabsorption in exchange for potassium and hydrogen ion secretion.',
      },
      {
        question: 'Inulin clearance measures GFR accurately because inulin is:',
        options: ['Secreted by the tubule', 'Reabsorbed completely', 'Filtered but neither reabsorbed nor secreted', 'Bound to plasma protein'],
        answer: 2,
        explanation: 'A substance handled only by filtration has a clearance exactly equal to GFR.',
      },
    ],
  },
  {
    slug: 'endocrine-system',
    title: 'The Endocrine System and Hormone Feedback',
    subject: 'Physiology',
    minutes: 8,
    intro: 'Endocrine glands release hormones into the blood to coordinate growth, metabolism, reproduction, and responses to stress over minutes to days. Feedback loops keep hormone levels within range and explain most patterns seen in endocrine disease.',
    sections: [
      {
        heading: 'Hormone types and signalling',
        paragraphs: [
          'Hormones fall into broad chemical families. Peptide hormones such as insulin are water soluble, travel freely in plasma, and bind receptors on the cell surface, triggering second messengers inside the cell. Steroid hormones such as cortisol are lipid soluble, travel bound to carrier proteins, cross the membrane, and bind intracellular receptors that alter gene transcription.',
          'These properties predict speed and duration. Peptide hormones act within seconds to minutes and are cleared quickly, while steroid and thyroid hormones act over hours and last longer. Only the free, unbound fraction of a hormone is biologically active, so changes in carrier proteins can alter total measured levels without changing effect.',
        ],
        bullets: [
          'Peptide hormones: surface receptors, fast onset, short half-life.',
          'Steroid hormones: intracellular receptors, slower onset, longer action.',
          'Thyroid hormones behave like steroids despite being derived from an amino acid.',
        ],
      },
      {
        heading: 'Negative feedback and axes',
        paragraphs: [
          'Most hormone systems use negative feedback: the output hormone suppresses its own further release. In the hypothalamic-pituitary-thyroid axis, hypothalamic TRH stimulates pituitary TSH, which stimulates thyroid hormone release, and thyroid hormone then inhibits both TRH and TSH. The result is a stable set point with rapid correction of disturbances.',
          'Axis patterns localise disease. If thyroid hormone is low because the thyroid gland itself fails, TSH rises as the pituitary tries to compensate, a primary disorder. If thyroid hormone is low with a low or normal TSH, the fault lies in the pituitary or hypothalamus. The same logic applies to cortisol and ACTH and to sex steroids and gonadotrophins.',
        ],
        bullets: [
          'Primary gland failure: target hormone low, pituitary hormone high.',
          'Pituitary failure: target hormone low, pituitary hormone low or inappropriately normal.',
          'Positive feedback is rare and self-amplifying, as in the LH surge before ovulation.',
        ],
      },
      {
        heading: 'The pituitary gland',
        paragraphs: [
          'The anterior pituitary secretes growth hormone, prolactin, TSH, ACTH, and the gonadotrophins LH and FSH under control of hypothalamic releasing and inhibiting hormones delivered through a portal blood supply. Dopamine tonically inhibits prolactin, so interruption of the pituitary stalk raises prolactin while other anterior hormones fall.',
          'The posterior pituitary does not make hormones; it stores and releases ADH and oxytocin produced in hypothalamic neurones. ADH regulates water balance at the kidney, and oxytocin drives uterine contraction and milk ejection. This anatomical distinction is a frequent source of exam questions.',
        ],
      },
      {
        heading: 'Key peripheral glands',
        paragraphs: [
          'The thyroid sets basal metabolic rate through thyroxine and triiodothyronine, increasing oxygen consumption, heat production, and sensitivity to adrenaline. Parathyroid hormone defends blood calcium by acting on bone, kidney, and indirectly the gut through vitamin D activation.',
          'The adrenal cortex produces cortisol, which supports blood pressure and glucose during stress, aldosterone for salt balance, and small amounts of sex steroids. The adrenal medulla releases adrenaline and noradrenaline for rapid fight-or-flight responses. Pancreatic islets release insulin to lower blood glucose and glucagon to raise it, balancing fuel storage and release.',
        ],
      },
      {
        heading: 'Rhythms, stress, and testing',
        paragraphs: [
          'Many hormones follow daily rhythms. Cortisol peaks in the early morning and falls to its lowest near midnight, so a random cortisol value is hard to interpret without timing. Growth hormone is released in pulses, especially during deep sleep, and single measurements are therefore of limited use.',
          'Dynamic tests exploit feedback. Giving dexamethasone should suppress cortisol in a healthy axis, and failure to suppress suggests autonomous cortisol excess. Conversely, stimulation tests check reserve when deficiency is suspected. Interpreting endocrine results always requires the paired pituitary and target hormone values together.',
        ],
      },
    ],
    table: {
      title: 'Major endocrine axes',
      headers: ['Axis', 'Pituitary hormone', 'Target gland hormone', 'Main role'],
      rows: [
        ['Thyroid', 'TSH', 'Thyroxine and T3', 'Metabolic rate'],
        ['Adrenal', 'ACTH', 'Cortisol', 'Stress response and glucose'],
        ['Gonadal', 'LH and FSH', 'Sex steroids', 'Reproduction'],
        ['Growth', 'Growth hormone', 'IGF-1 from liver', 'Growth and metabolism'],
        ['Water balance', 'ADH from posterior pituitary', 'Acts on kidney directly', 'Water reabsorption'],
      ],
    },
    keyPoints: [
      'Peptide hormones use surface receptors; steroid hormones use intracellular receptors.',
      'Negative feedback stabilises hormone levels around a set point.',
      'Paired pituitary and target hormone levels localise the site of failure.',
      'The posterior pituitary releases ADH and oxytocin made in the hypothalamus.',
      'Hormone rhythms and pulses affect how tests must be timed and interpreted.',
    ],
    traps: [
      'Reading a target hormone alone without its pituitary hormone and missing the site of disease.',
      'Saying the posterior pituitary synthesises ADH: it stores and releases hormone made in the hypothalamus.',
      'Ignoring carrier proteins: total hormone can change while free active hormone stays normal.',
      'Testing cortisol at a random time and over-interpreting the result given its daily rhythm.',
    ],
    summary: 'Hormones signal through surface or intracellular receptors according to their chemistry, and negative feedback axes keep levels controlled. Comparing pituitary and target gland hormones, with attention to timing, allows precise localisation of endocrine disorders.',
    mcqs: [
      {
        question: 'Steroid hormones act mainly by:',
        options: ['Binding surface receptors and raising cAMP', 'Binding intracellular receptors and altering gene transcription', 'Opening ion channels directly', 'Being converted to peptides'],
        answer: 1,
        explanation: 'Lipid-soluble steroids cross the membrane and regulate gene expression through intracellular receptors.',
      },
      {
        question: 'Low thyroxine with a high TSH indicates:',
        options: ['Primary thyroid failure', 'Pituitary failure', 'Hypothalamic failure', 'Normal function'],
        answer: 0,
        explanation: 'The pituitary raises TSH to compensate for a failing thyroid gland, showing intact feedback.',
      },
      {
        question: 'ADH is synthesised in the:',
        options: ['Posterior pituitary', 'Anterior pituitary', 'Hypothalamus', 'Kidney'],
        answer: 2,
        explanation: 'ADH is made in hypothalamic neurones and only stored and released from the posterior pituitary.',
      },
      {
        question: 'Dopamine normally has which effect on prolactin?',
        options: ['Stimulates its release', 'Inhibits its release', 'No effect', 'Converts it to growth hormone'],
        answer: 1,
        explanation: 'Tonic dopamine inhibition keeps prolactin low; stalk interruption removes this brake and prolactin rises.',
      },
      {
        question: 'Cortisol levels are normally highest:',
        options: ['At midnight', 'After meals only', 'During deep sleep only', 'In the early morning'],
        answer: 3,
        explanation: 'Cortisol follows a circadian rhythm with an early morning peak and a midnight trough.',
      },
    ],
  },
]
