import type { Lesson } from './types'

export const BLOOD_LESSONS: Lesson[] = [
  {
    slug: 'blood-composition',
    title: 'Blood Composition and Plasma Proteins',
    subject: 'Blood',
    minutes: 7,
    intro: 'Blood is a specialised connective tissue that transports oxygen, nutrients, hormones and waste products while also defending the body and limiting fluid loss after injury. Understanding its two main parts, plasma and formed elements, makes many later topics such as anemia, edema and transfusion much easier to reason through.',
    sections: [
      {
        heading: 'Whole blood at a glance',
        paragraphs: [
          'An average adult has about 5 litres of blood, roughly 7 to 8 percent of body weight, although the exact volume varies with body size and sex. When anticoagulated blood is centrifuged, plasma forms the upper layer and accounts for about 55 percent of the volume, while the formed elements settle below and account for about 45 percent. A thin buffy coat of white cells and platelets sits above the red cells.',
          'The hematocrit is the percentage of blood volume occupied by red blood cells. Typical reference ranges are about 40 to 50 percent in adult males and 36 to 46 percent in adult females, with some variation between laboratories. Blood is slightly alkaline, with an arterial pH of 7.35 to 7.45, and its red colour comes from hemoglobin inside red cells rather than from plasma, which is normally straw coloured and clear.',
        ],
        bullets: [
          'Plasma: about 55 percent of whole blood volume',
          'Formed elements: about 45 percent, mostly red blood cells',
          'Buffy coat: white blood cells and platelets, less than 1 percent',
          'Blood volume: about 5 litres in an average adult',
        ],
      },
      {
        heading: 'What plasma contains',
        paragraphs: [
          'Plasma is about 90 to 92 percent water. The remaining fraction includes plasma proteins, electrolytes such as sodium, potassium, calcium and bicarbonate, nutrients such as glucose and amino acids, waste products such as urea and creatinine, hormones, dissolved gases and small amounts of lipids carried in lipoproteins. Sodium is the main extracellular cation and determines plasma osmolality, normally about 285 to 295 milliosmoles per kilogram.',
          'Plasma must not be confused with serum. Plasma is obtained when clotting is prevented, so it still contains fibrinogen and other clotting factors. Serum is the fluid left after blood has clotted, so fibrinogen has been converted to fibrin and removed with the clot. Coagulation testing therefore needs plasma.',
        ],
      },
      {
        heading: 'The plasma proteins',
        paragraphs: [
          'Total plasma protein concentration is normally about 6.5 to 8.5 grams per decilitre, or 65 to 85 grams per litre. Albumin is the most abundant fraction at about 3.5 to 5.0 grams per decilitre and is made by the liver. Globulins together account for roughly 2.0 to 3.5 grams per decilitre and include transport proteins, complement components and immunoglobulins made by plasma cells. Fibrinogen is present at a much lower concentration, about 0.2 to 0.4 grams per decilitre, but it is essential for clot formation.',
          'The albumin to globulin ratio is normally greater than 1. A reversed ratio can occur when albumin falls, as in chronic liver disease or protein loss in urine, or when globulins rise, as in chronic inflammation or multiple myeloma. Electrophoresis separates these proteins into albumin and alpha, beta and gamma bands.',
        ],
        bullets: [
          'Albumin: most abundant, made in the liver, main contributor to oncotic pressure',
          'Globulins: transport, complement and antibody functions',
          'Fibrinogen: soluble precursor of fibrin in a clot',
          'Immunoglobulins: gamma globulins produced by plasma cells',
        ],
      },
      {
        heading: 'Functions that matter clinically',
        paragraphs: [
          'Plasma proteins generate most of the colloid oncotic pressure of plasma, about 25 millimetres of mercury, and albumin alone provides roughly 70 to 80 percent of that pressure. Oncotic pressure helps keep fluid inside capillaries and opposes filtration driven by hydrostatic pressure. When albumin falls severely, for example in nephrotic syndrome, malnutrition or advanced liver disease, fluid leaves the vascular space more easily and edema develops.',
          'Plasma proteins also act as buffers and account for about 15 percent of the buffering capacity of blood, with hemoglobin inside red cells providing a much larger share. In addition, albumin and specific globulins transport substances that dissolve poorly in water, including bilirubin, fatty acids, steroid and thyroid hormones, iron, copper and many drugs. Only the unbound fraction of a bound drug is usually active.',
        ],
      },
      {
        heading: 'Viscosity, defence and clotting',
        paragraphs: [
          'Plasma proteins, especially fibrinogen, increase viscosity, as does a high hematocrit. Immunoglobulins and complement proteins in plasma provide humoral defence against microbes, while fibrinogen and other clotting factors allow a fibrin mesh to stabilise a platelet plug after vessel injury.',
          'A low albumin is rarely a diagnosis by itself; ask whether synthesis is reduced, loss is increased, dilution has occurred or inflammation has changed hepatic production.',
        ],
      },
    ],
    table: {
      title: 'Major plasma proteins and their functions',
      headers: ['Protein', 'Typical concentration', 'Main source', 'Key functions'],
      rows: [
        ['Albumin', '3.5 to 5.0 g/dL', 'Liver', 'Oncotic pressure, transport of bilirubin, fatty acids, hormones and drugs, buffering'],
        ['Alpha globulins', 'Part of 2.0 to 3.5 g/dL globulins', 'Liver', 'Transport of lipids, hormones and metals, protease inhibition'],
        ['Beta globulins', 'Part of 2.0 to 3.5 g/dL globulins', 'Liver', 'Iron transport by transferrin, lipid transport, complement components'],
        ['Gamma globulins', 'Part of 2.0 to 3.5 g/dL globulins', 'Plasma cells', 'Antibody defence against infection'],
        ['Fibrinogen', '0.2 to 0.4 g/dL', 'Liver', 'Converted by thrombin to fibrin during clotting'],
      ],
    },
    keyPoints: [
      'Blood volume is about 5 litres, with plasma near 55 percent and formed elements near 45 percent.',
      'Hematocrit is normally about 40 to 50 percent in males and 36 to 46 percent in females.',
      'Total plasma protein is about 6.5 to 8.5 g/dL, and albumin is the largest fraction.',
      'Albumin provides most plasma oncotic pressure and transports many poorly soluble substances.',
      'Plasma contains fibrinogen, whereas serum is plasma after clotting and lacks fibrinogen.',
    ],
    traps: [
      'Calling serum and plasma the same fluid and forgetting that fibrinogen is absent from serum.',
      'Attributing edema only to low albumin and ignoring hydrostatic pressure, capillary permeability and lymphatic drainage.',
      'Assuming all globulins are antibodies; many alpha and beta globulins are transport or complement proteins.',
      'Forgetting that plasma proteins provide only about 15 percent of blood buffering, while hemoglobin provides more.',
    ],
    summary: 'Blood consists of plasma and formed elements, with red cells making up most of the cellular fraction. Plasma proteins maintain oncotic pressure, transport key substances, buffer hydrogen ions, defend against infection and support clotting, so their measurement often points toward liver, kidney, nutritional or inflammatory disease.',
    mcqs: [
      {
        question: 'Which plasma protein contributes most to colloid oncotic pressure?',
        options: ['Fibrinogen', 'Albumin', 'Gamma globulin', 'Transferrin'],
        answer: 1,
        explanation: 'Albumin is the most abundant plasma protein and provides about 70 to 80 percent of plasma oncotic pressure.',
      },
      {
        question: 'What is the main difference between plasma and serum?',
        options: ['Serum contains red blood cells', 'Plasma has no electrolytes', 'Serum lacks fibrinogen after clotting', 'Plasma is normally deep red'],
        answer: 2,
        explanation: 'Serum is obtained after clotting, so fibrinogen has been converted to fibrin and removed.',
      },
      {
        question: 'A healthy adult male is most likely to have which hematocrit?',
        options: ['25 percent', '33 percent', '45 percent', '62 percent'],
        answer: 2,
        explanation: 'The usual male hematocrit range is about 40 to 50 percent.',
      },
      {
        question: 'Plasma proteins account for approximately what share of the buffering capacity of blood?',
        options: ['About 15 percent', 'About 50 percent', 'About 75 percent', 'Almost 100 percent'],
        answer: 0,
        explanation: 'Plasma proteins provide roughly 15 percent of blood buffering, with hemoglobin contributing a larger share.',
      },
      {
        question: 'Severe hypoalbuminemia most directly promotes edema by which mechanism?',
        options: ['Raising plasma oncotic pressure', 'Lowering plasma oncotic pressure', 'Increasing lymphatic drainage', 'Reducing capillary hydrostatic pressure'],
        answer: 1,
        explanation: 'Less albumin lowers the force that retains fluid in capillaries, favouring movement of fluid into tissues.',
      },
    ],
  },
  {
    slug: 'red-blood-cells',
    title: 'Red Blood Cells and Hemoglobin',
    subject: 'Blood',
    minutes: 8,
    intro: 'Red blood cells are highly specialised carriers whose main task is to move oxygen from the lungs to the tissues and help return carbon dioxide to the lungs. Their shape, membrane, metabolism and hemoglobin content are all adapted to that single purpose, and failure at any level produces anemia or impaired oxygen delivery.',
    sections: [
      {
        heading: 'Structure and normal values',
        paragraphs: [
          'A mature red blood cell is a biconcave disc about 7 to 8 micrometres in diameter, with no nucleus and no mitochondria. The biconcave shape gives a large surface area for gas exchange and allows the cell to fold as it passes through narrow capillaries and splenic slits. Flexibility depends on a membrane skeleton rich in spectrin and ankyrin; defects in these proteins can produce spherocytes that are trapped and destroyed in the spleen.',
          'Typical red cell counts are about 4.7 to 6.1 million per microlitre in adult males and 4.2 to 5.4 million per microlitre in adult females. Hemoglobin is usually about 13.5 to 17.5 grams per decilitre in males and 12.0 to 15.5 grams per decilitre in females. Mean cell volume is normally 80 to 100 femtolitres.',
        ],
        bullets: [
          'No nucleus or mitochondria in the mature red cell',
          'Biconcave disc shape increases surface area and deformability',
          'Mean cell volume normally 80 to 100 fL',
          'Lifespan about 120 days in the circulation',
        ],
      },
      {
        heading: 'Hemoglobin structure and oxygen transport',
        paragraphs: [
          'Each hemoglobin molecule contains four globin chains, and each chain carries one heme group with a ferrous iron atom that can bind one oxygen molecule. Adult hemoglobin A, written as alpha2 beta2, makes up about 97 percent of hemoglobin in adults. Hemoglobin A2 is alpha2 delta2 and forms a small fraction, while fetal hemoglobin is alpha2 gamma2 and binds oxygen more strongly because it interacts less with 2,3-bisphosphoglycerate.',
          'Binding of oxygen to one subunit increases the affinity of the remaining subunits, producing a sigmoid oxygen dissociation curve. This cooperative binding helps hemoglobin load oxygen in the lungs and unload it in tissues. Each gram of hemoglobin can carry about 1.34 millilitres of oxygen when fully saturated, so the hemoglobin concentration is a major determinant of arterial oxygen content.',
        ],
      },
      {
        heading: 'Factors that shift oxygen release',
        paragraphs: [
          'In active tissues, increased carbon dioxide, hydrogen ions, temperature and 2,3-bisphosphoglycerate shift the oxygen dissociation curve to the right and promote oxygen unloading. The effect of carbon dioxide and hydrogen ions is called the Bohr effect. In the lungs the reverse conditions favour oxygen loading, and hemoglobin also helps carry carbon dioxide as carbamino compounds and buffers hydrogen ions generated from carbonic acid.',
          'Carbon monoxide binds hemoglobin with an affinity about 240 times greater than oxygen and also makes the remaining sites hold oxygen more tightly, so tissue delivery falls badly. Oxidation of ferrous iron to ferric iron produces methemoglobin, which cannot bind oxygen and gives blood a chocolate brown colour.',
        ],
        bullets: [
          'Right shift: more carbon dioxide, acid, heat or 2,3-bisphosphoglycerate',
          'Left shift: alkalosis, low temperature, low 2,3-bisphosphoglycerate or fetal hemoglobin',
          'Carbon monoxide: very high affinity and impaired unloading',
          'Methemoglobin: ferric iron, unable to carry oxygen',
        ],
      },
      {
        heading: 'Production of red blood cells',
        paragraphs: [
          'Red cells are produced in red bone marrow from hematopoietic stem cells through a series of precursors that gradually accumulate hemoglobin and finally expel the nucleus. The reticulocyte released into blood normally forms about 0.5 to 2.5 percent of red cells. A raised reticulocyte count suggests that the marrow is responding to blood loss or hemolysis.',
          'Erythropoietin, produced mainly by the kidney in response to reduced oxygen delivery, is the principal hormone stimulating red cell production. Iron is required for heme synthesis, while vitamin B12 and folate are required for DNA synthesis in rapidly dividing precursors. Deficiency of iron produces small pale cells, whereas deficiency of B12 or folate produces large cells with delayed nuclear maturation.',
        ],
      },
      {
        heading: 'Metabolism and destruction',
        paragraphs: [
          'Because mature red cells lack mitochondria, they depend on anaerobic glycolysis for ATP, which powers membrane pumps that maintain shape and ion balance. A side pathway, the pentose phosphate pathway, generates NADPH, which keeps glutathione reduced and protects the cell from oxidative damage. Deficiency of glucose-6-phosphate dehydrogenase makes red cells vulnerable to oxidant drugs and infections, leading to episodic hemolysis.',
          'After about 120 days, ageing red cells become less flexible and are removed mainly by macrophages in the spleen. Globin is broken down to amino acids, iron is recycled, and heme is converted first to biliverdin and then to unconjugated bilirubin. Excess hemolysis raises unconjugated bilirubin and can cause jaundice and pigment gallstones.',
        ],
      },
    ],
    table: {
      title: 'Red cell values and indices in adults',
      headers: ['Measurement', 'Typical male range', 'Typical female range', 'What it reflects'],
      rows: [
        ['Red cell count', '4.7 to 6.1 million per microlitre', '4.2 to 5.4 million per microlitre', 'Number of circulating red cells'],
        ['Hemoglobin', '13.5 to 17.5 g/dL', '12.0 to 15.5 g/dL', 'Oxygen carrying protein concentration'],
        ['Hematocrit', '40 to 50 percent', '36 to 46 percent', 'Fraction of blood volume occupied by red cells'],
        ['Mean cell volume', '80 to 100 fL', '80 to 100 fL', 'Average red cell size'],
        ['Reticulocytes', '0.5 to 2.5 percent', '0.5 to 2.5 percent', 'Recent marrow red cell output'],
      ],
    },
    keyPoints: [
      'Mature red cells are anucleate biconcave discs built for deformability and gas exchange.',
      'Hemoglobin A is alpha2 beta2, and each molecule can bind four oxygen molecules.',
      'Cooperative binding produces a sigmoid curve, and tissue acidity promotes oxygen unloading.',
      'Erythropoietin from the kidney drives red cell production, with iron, B12 and folate as essential nutrients.',
      'Old red cells are removed in the spleen after about 120 days, and heme becomes bilirubin.',
    ],
    traps: [
      'Saying mature red cells make ATP by oxidative phosphorylation; they have no mitochondria and use glycolysis.',
      'Confusing a right shift, which aids unloading, with increased affinity for oxygen.',
      'Forgetting that fetal hemoglobin binds oxygen more strongly than adult hemoglobin.',
      'Assuming a normal hemoglobin immediately after acute bleeding excludes major blood loss; plasma refill takes time.',
    ],
    summary: 'Red cells combine a flexible biconcave shape, glycolytic metabolism and hemoglobin to deliver oxygen efficiently for about 120 days. Their production is controlled by erythropoietin and depends on iron, vitamin B12 and folate, while their destruction recycles iron and produces bilirubin.',
    mcqs: [
      {
        question: 'Which feature best explains the deformability of a normal red blood cell?',
        options: ['A large central nucleus', 'A biconcave shape with a spectrin membrane skeleton', 'Many mitochondria', 'A rigid calcified wall'],
        answer: 1,
        explanation: 'The biconcave disc and flexible membrane skeleton let the cell fold through narrow vessels.',
      },
      {
        question: 'What is the globin composition of adult hemoglobin A?',
        options: ['Alpha2 gamma2', 'Alpha2 delta2', 'Beta4', 'Alpha2 beta2'],
        answer: 3,
        explanation: 'Hemoglobin A consists of two alpha chains and two beta chains.',
      },
      {
        question: 'Which change shifts the oxygen dissociation curve to the right?',
        options: ['Increased 2,3-bisphosphoglycerate', 'Alkalosis', 'Hypothermia', 'Fetal hemoglobin'],
        answer: 0,
        explanation: 'Raised 2,3-bisphosphoglycerate lowers affinity and promotes oxygen release in tissues.',
      },
      {
        question: 'Erythropoietin is produced mainly by which organ in adults?',
        options: ['Spleen', 'Liver', 'Kidney', 'Bone marrow'],
        answer: 2,
        explanation: 'Renal oxygen sensing controls erythropoietin release, which stimulates marrow red cell production.',
      },
      {
        question: 'Glucose-6-phosphate dehydrogenase deficiency causes hemolysis mainly by reducing production of what?',
        options: ['ATP from mitochondria', 'NADPH for antioxidant defence', 'Hemoglobin beta chains', 'Erythropoietin'],
        answer: 1,
        explanation: 'Less NADPH means less reduced glutathione, so oxidant stress damages the red cell.',
      },
    ],
  },
  {
    slug: 'white-blood-cells',
    title: 'White Blood Cells and the Immune Response',
    subject: 'Blood',
    minutes: 8,
    intro: 'White blood cells defend the body against infection, remove dead tissue and coordinate immune responses that range from rapid phagocytosis to highly specific antibody production. A differential white cell count is therefore not just a list of percentages; it is a clue to the type of process affecting the patient.',
    sections: [
      {
        heading: 'Counts and classification',
        paragraphs: [
          'The total white blood cell count in adults is normally about 4,000 to 11,000 cells per microlitre, or 4 to 11 times ten to the ninth power per litre. Neutrophils form the largest group at about 40 to 70 percent, followed by lymphocytes at 20 to 40 percent, monocytes at 2 to 8 percent, eosinophils at 1 to 4 percent and basophils at 0 to 1 percent. Absolute counts are often more useful than percentages.',
          'White cells are divided into granulocytes, which have prominent cytoplasmic granules and lobed nuclei, and agranulocytes, which lack obvious specific granules. Neutrophils, eosinophils and basophils are granulocytes, while lymphocytes and monocytes are agranulocytes. All arise from hematopoietic stem cells in bone marrow, although lymphocytes mature further in the thymus and peripheral lymphoid tissues.',
        ],
        bullets: [
          'Neutrophils: 40 to 70 percent, main antibacterial phagocytes',
          'Lymphocytes: 20 to 40 percent, specific immune responses',
          'Monocytes: 2 to 8 percent, precursors of macrophages',
          'Eosinophils: 1 to 4 percent, parasites and allergy',
          'Basophils: 0 to 1 percent, histamine and heparin release',
        ],
      },
      {
        heading: 'Neutrophils and acute inflammation',
        paragraphs: [
          'Neutrophils are short lived phagocytes that leave the circulation at sites of infection or tissue injury. Chemical signals attract them by chemotaxis, endothelial adhesion molecules slow them down, and they squeeze between endothelial cells by diapedesis. Once in tissue they engulf microbes, especially when the microbes are coated by antibody or complement in a process called opsonization.',
          'Inside the phagosome, neutrophils kill microbes with reactive oxygen species from the respiratory burst and with enzymes from granules such as myeloperoxidase, lysozyme and defensins. Dead neutrophils and tissue debris form pus. In severe bacterial infection the marrow releases immature band forms into blood, a pattern called a left shift, and toxic granulation may be seen on the blood film.',
        ],
      },
      {
        heading: 'Monocytes, macrophages and antigen presentation',
        paragraphs: [
          'Monocytes circulate for a short time before entering tissues, where they mature into macrophages or dendritic cells. Macrophages phagocytose microbes and dead cells, secrete cytokines that recruit other immune cells and help coordinate repair. Examples include Kupffer cells in liver and alveolar macrophages in lung.',
          'Macrophages and dendritic cells also present antigen fragments to T lymphocytes, linking innate defence to adaptive immunity. This is why a purely phagocytic view of white cells is incomplete: some cells kill directly, while others decide what the specific immune system should respond to and how strongly it should respond.',
        ],
        bullets: [
          'Monocytes enter tissues and become macrophages',
          'Macrophages clear microbes, dead cells and debris',
          'Dendritic cells are powerful antigen presenting cells',
          'Cytokines coordinate inflammation and repair',
        ],
      },
      {
        heading: 'Lymphocytes and specific immunity',
        paragraphs: [
          'Lymphocytes provide specificity and memory. B lymphocytes mature in bone marrow and, after activation, become plasma cells that secrete antibodies. T lymphocytes mature in the thymus; helper T cells coordinate immune responses through cytokines, cytotoxic T cells kill infected or abnormal cells, and regulatory T cells limit excessive responses. Natural killer cells are lymphocytes of innate immunity that can kill virus infected and tumour cells without prior sensitisation.',
          'Lymphocytosis is common in many viral infections, whereas neutrophilia is more typical of acute bacterial infection, tissue necrosis, stress or corticosteroid therapy. Lymphopenia can occur with severe infection, immunosuppressive drugs or advanced HIV infection, where helper T cells bearing CD4 are progressively lost. The pattern must always be interpreted with the clinical picture rather than in isolation.',
        ],
      },
      {
        heading: 'Eosinophils, basophils and abnormal counts',
        paragraphs: [
          'Eosinophils are important in defence against helminth parasites and are increased in allergic diseases such as asthma and hay fever. Their granules contain major basic protein and other mediators that can damage parasites but also injure host tissue. Basophils resemble tissue mast cells and release histamine, heparin and other mediators during allergic and inflammatory reactions, contributing to vasodilation and increased vascular permeability.',
          'Leukocytosis means a raised total white cell count and may be reactive, as in infection, or malignant, as in leukemia. Leukopenia means a low count and increases infection risk, especially when the absolute neutrophil count falls below about 500 cells per microlitre. Fever in a patient with severe neutropenia is an emergency because the usual signs of infection may be blunted while bacterial invasion progresses rapidly.',
        ],
      },
    ],
    table: {
      title: 'White blood cell types, proportions and roles',
      headers: ['Cell type', 'Typical percentage', 'Main role', 'Typical increase'],
      rows: [
        ['Neutrophil', '40 to 70 percent', 'Phagocytosis and killing of bacteria', 'Acute bacterial infection, stress, steroids'],
        ['Lymphocyte', '20 to 40 percent', 'Antibody production and cell mediated immunity', 'Many viral infections'],
        ['Monocyte', '2 to 8 percent', 'Macrophage precursor, phagocytosis, antigen presentation', 'Chronic infection and recovery from acute infection'],
        ['Eosinophil', '1 to 4 percent', 'Antiparasitic and allergic responses', 'Helminths, asthma, drug reactions'],
        ['Basophil', '0 to 1 percent', 'Histamine and heparin release', 'Allergy and some myeloproliferative disorders'],
      ],
    },
    keyPoints: [
      'Normal total white cell count is about 4,000 to 11,000 per microlitre.',
      'Neutrophils dominate acute bacterial defence through chemotaxis, diapedesis and phagocytosis.',
      'Monocytes become macrophages that clear debris and present antigen.',
      'B cells make antibodies, T cells coordinate and kill, and natural killer cells act without prior sensitisation.',
      'Absolute counts matter, and severe neutropenia with fever needs urgent treatment.',
    ],
    traps: [
      'Interpreting percentages without absolute counts, which can mislead when another cell line is abnormal.',
      'Assuming every leukocytosis means bacterial infection; stress, steroids, necrosis and leukemia can also raise the count.',
      'Calling lymphocytes granulocytes or placing monocytes in the granulocyte group.',
      'Forgetting that eosinophilia points toward parasites, allergy or drug reactions rather than typical bacterial infection.',
    ],
    summary: 'White blood cells combine rapid innate defence by neutrophils, monocytes, eosinophils and basophils with specific adaptive immunity by lymphocytes. The differential count helps distinguish bacterial, viral, allergic and marrow disorders, but it must be read as absolute numbers in clinical context.',
    mcqs: [
      {
        question: 'Which white cell is normally the most numerous in adult blood?',
        options: ['Lymphocyte', 'Monocyte', 'Neutrophil', 'Eosinophil'],
        answer: 2,
        explanation: 'Neutrophils normally form about 40 to 70 percent of circulating white cells.',
      },
      {
        question: 'Movement of a neutrophil through the vessel wall into tissue is called what?',
        options: ['Opsonization', 'Diapedesis', 'Chemotaxis', 'Margination'],
        answer: 1,
        explanation: 'Diapedesis is passage between endothelial cells into the tissue.',
      },
      {
        question: 'Marked eosinophilia most strongly suggests which process?',
        options: ['Acute bacterial pneumonia', 'Helminth infection or allergy', 'Iron deficiency', 'Acute blood loss'],
        answer: 1,
        explanation: 'Eosinophils rise in parasitic worm infection, allergic disease and some drug reactions.',
      },
      {
        question: 'Which cell produces antibodies after activation?',
        options: ['Plasma cell derived from a B lymphocyte', 'Neutrophil', 'Basophil', 'Monocyte'],
        answer: 0,
        explanation: 'Activated B lymphocytes differentiate into plasma cells that secrete immunoglobulin.',
      },
      {
        question: 'A left shift on a blood film refers to increased numbers of what?',
        options: ['Mature lymphocytes', 'Immature neutrophil forms such as bands', 'Eosinophils only', 'Platelets'],
        answer: 1,
        explanation: 'Severe infection or inflammation drives early release of immature neutrophils from marrow.',
      },
    ],
  },
  {
    slug: 'hemostasis',
    title: 'Platelets and Hemostasis: How Bleeding Stops',
    subject: 'Blood',
    minutes: 9,
    intro: 'Hemostasis is the controlled process that stops bleeding after vessel injury while keeping blood fluid inside intact vessels. It depends on the vessel wall, platelets and plasma clotting factors acting in sequence, followed by fibrinolysis that later removes the clot during healing.',
    sections: [
      {
        heading: 'Platelets: origin and normal values',
        paragraphs: [
          'Platelets are small anucleate fragments shed from megakaryocytes in bone marrow under the influence of thrombopoietin, produced mainly by the liver. The normal platelet count is about 150,000 to 400,000 per microlitre, and platelets circulate for about 7 to 10 days before removal, largely in the spleen. Although they have no nucleus, platelets contain granules, mitochondria, contractile proteins and membrane receptors that allow rapid activation.',
          'A low platelet count is called thrombocytopenia and increases the risk of mucocutaneous bleeding such as petechiae, gum bleeding and heavy menstrual bleeding. A very high count, thrombocytosis, may be reactive after inflammation or splenectomy, or part of a myeloproliferative disorder, and can paradoxically cause both thrombosis and bleeding when platelet function is abnormal.',
        ],
        bullets: [
          'Platelet count normally 150,000 to 400,000 per microlitre',
          'Formed from megakaryocytes, lifespan 7 to 10 days',
          'Thrombopoietin regulates production',
          'Low count favours skin and mucosal bleeding',
        ],
      },
      {
        heading: 'Primary hemostasis: the platelet plug',
        paragraphs: [
          'Immediately after injury, local vasoconstriction reduces blood flow. Exposed collagen and von Willebrand factor in the subendothelium capture passing platelets; von Willebrand factor binds the platelet glycoprotein Ib receptor and is especially important under high shear stress. Adherent platelets change shape, release granule contents and become sticky.',
          'Released adenosine diphosphate and thromboxane A2 recruit and activate more platelets. Activated platelets expose glycoprotein IIb IIIa receptors, which bind fibrinogen and link platelets together in aggregation. The resulting platelet plug is rapid but fragile, so it must be stabilised by fibrin generated through the coagulation cascade.',
        ],
      },
      {
        heading: 'Secondary hemostasis: fibrin formation',
        paragraphs: [
          'Coagulation is a cascade of enzyme activations on phospholipid surfaces in the presence of calcium ions. In the body, tissue factor exposed at the injury site binds factor VII and starts the extrinsic pathway, while contact activation involving factor XII is more important in laboratory tests than in normal physiology. Both routes converge on factor X activation.',
          'Activated factor X, with factor V, converts prothrombin, factor II, to thrombin. Thrombin then converts soluble fibrinogen, factor I, to fibrin strands and activates factor XIII, which cross links fibrin into a stable mesh. Factors II, VII, IX and X, together with proteins C and S, require vitamin K for proper function, which is why vitamin K deficiency and warfarin prolong clotting.',
        ],
        bullets: [
          'Tissue factor with factor VII starts coagulation in vivo',
          'Factor Xa and Va convert prothrombin to thrombin',
          'Thrombin converts fibrinogen to fibrin',
          'Factor XIII cross links and stabilises fibrin',
          'Vitamin K dependent factors are II, VII, IX and X',
        ],
      },
      {
        heading: 'Control and removal of clot',
        paragraphs: [
          'Healthy endothelium prevents unwanted clotting by producing nitric oxide and prostacyclin, expressing thrombomodulin and presenting heparin like molecules that enhance antithrombin activity. Activated protein C, with protein S as cofactor, inactivates factors Va and VIIIa and limits thrombin generation. These controls confine clotting to the site of injury and protect the rest of the circulation.',
          'Later, tissue plasminogen activator converts plasminogen to plasmin, which breaks down fibrin into fibrin degradation products, including D-dimer when cross linked fibrin is degraded. This fibrinolytic system restores vessel patency during healing. Drugs can exploit both sides of the balance: heparin enhances antithrombin, aspirin blocks thromboxane production, and thrombolytic drugs increase plasmin formation.',
        ],
      },
      {
        heading: 'Tests and bleeding patterns',
        paragraphs: [
          'The prothrombin time, reported with the international normalised ratio, tests the extrinsic and common pathways and is sensitive to factor VII and vitamin K deficiency or warfarin. The activated partial thromboplastin time tests the intrinsic and common pathways and is prolonged in hemophilia A, factor VIII deficiency, and hemophilia B, factor IX deficiency, as well as by heparin. Platelet count and function are assessed separately.',
          'Bleeding patterns give strong clues. Platelet or von Willebrand factor disorders tend to cause immediate mucocutaneous bleeding, petechiae and prolonged bleeding from small cuts. Clotting factor deficiency more often causes delayed bleeding into joints and muscles, as seen in hemophilia. Recognising that difference helps choose the right first test instead of ordering every test at once.',
        ],
      },
    ],
    table: {
      title: 'Selected clotting factors and their roles',
      headers: ['Factor', 'Name or note', 'Main role', 'Clinical point'],
      rows: [
        ['I', 'Fibrinogen', 'Converted to fibrin mesh', 'Low in severe liver disease and disseminated intravascular coagulation'],
        ['II', 'Prothrombin', 'Converted to thrombin', 'Vitamin K dependent'],
        ['VII', 'Stable factor', 'Binds tissue factor to start extrinsic pathway', 'Short half life, early rise in prothrombin time with warfarin'],
        ['VIII', 'Antihemophilic factor', 'Cofactor for factor IXa', 'Deficiency causes hemophilia A'],
        ['IX', 'Christmas factor', 'Activates factor X with factor VIIIa', 'Deficiency causes hemophilia B'],
        ['X', 'Stuart factor', 'Converts prothrombin to thrombin with factor Va', 'Common pathway factor'],
        ['XIII', 'Fibrin stabilising factor', 'Cross links fibrin', 'Deficiency causes delayed bleeding with normal routine tests'],
      ],
    },
    keyPoints: [
      'Normal platelet count is about 150,000 to 400,000 per microlitre, with a lifespan of 7 to 10 days.',
      'Platelet adhesion uses von Willebrand factor and glycoprotein Ib; aggregation uses fibrinogen and glycoprotein IIb IIIa.',
      'Tissue factor and factor VII initiate coagulation, leading through factor X to thrombin and fibrin.',
      'Vitamin K dependent factors are II, VII, IX and X, plus proteins C and S.',
      'Prothrombin time tests extrinsic and common pathways, while activated partial thromboplastin time tests intrinsic and common pathways.',
    ],
    traps: [
      'Saying platelets have a nucleus; they are anucleate fragments of megakaryocytes.',
      'Treating the intrinsic pathway as the main initiator in the body; tissue factor is the key trigger in vivo.',
      'Confusing platelet type mucocutaneous bleeding with hemophilia type joint and muscle bleeding.',
      'Forgetting that factor XIII deficiency can bleed despite normal prothrombin and partial thromboplastin times.',
    ],
    summary: 'Hemostasis begins with vasoconstriction and a platelet plug, is stabilised by thrombin driven fibrin formation, and is limited by endothelial anticoagulant mechanisms and later fibrinolysis. Platelet disorders and clotting factor disorders bleed in different patterns and prolong different laboratory tests.',
    mcqs: [
      {
        question: 'Which molecule links activated platelets together during aggregation?',
        options: ['Fibrinogen binding glycoprotein IIb IIIa', 'Von Willebrand factor binding glycoprotein Ib only', 'Thrombin binding collagen', 'Plasmin binding fibrin'],
        answer: 0,
        explanation: 'Fibrinogen bridges glycoprotein IIb IIIa receptors on adjacent activated platelets.',
      },
      {
        question: 'Hemophilia A is deficiency of which factor?',
        options: ['Factor VII', 'Factor IX', 'Factor VIII', 'Factor XI'],
        answer: 2,
        explanation: 'Hemophilia A is factor VIII deficiency, while hemophilia B is factor IX deficiency.',
      },
      {
        question: 'The prothrombin time mainly assesses which pathways?',
        options: ['Intrinsic only', 'Extrinsic and common', 'Platelet aggregation only', 'Fibrinolysis only'],
        answer: 1,
        explanation: 'Prothrombin time is sensitive to factor VII and common pathway factors and is used to monitor warfarin.',
      },
      {
        question: 'Aspirin reduces platelet activation mainly by blocking production of what?',
        options: ['Thromboxane A2', 'Von Willebrand factor', 'Fibrinogen', 'Protein C'],
        answer: 0,
        explanation: 'Aspirin irreversibly inhibits cyclooxygenase in platelets, reducing thromboxane A2 formation.',
      },
      {
        question: 'Which finding best fits a platelet disorder rather than hemophilia?',
        options: ['Recurrent knee hemarthrosis', 'Deep muscle hematoma', 'Petechiae and gum bleeding', 'Delayed bleeding after surgery only'],
        answer: 2,
        explanation: 'Platelet and von Willebrand disorders cause mucocutaneous bleeding such as petechiae and gum bleeding.',
      },
    ],
  },
  {
    slug: 'blood-groups',
    title: 'Blood Groups and Transfusion Basics',
    subject: 'Blood',
    minutes: 8,
    intro: 'Blood group systems describe antigens on red cell membranes and the antibodies that can destroy transfused cells if groups are mismatched. Safe transfusion depends on correct identification, grouping, antibody screening and crossmatching, not on memory of a single universal donor slogan.',
    sections: [
      {
        heading: 'The ABO system',
        paragraphs: [
          'ABO antigens are carbohydrate structures built on the H antigen on red cell membranes. People with group A have A antigen, group B have B antigen, group AB have both and group O have neither A nor B antigen. The corresponding naturally occurring antibodies in plasma follow the opposite pattern: group A plasma contains anti-B, group B contains anti-A, group O contains both anti-A and anti-B, and group AB contains neither.',
          'These ABO antibodies are mainly IgM, appear in infancy after exposure to similar carbohydrate structures in the environment and gut microbes, and can cause rapid intravascular hemolysis if incompatible red cells are transfused. This is the basis of the rule that a patient must not receive red cells carrying an antigen against which the patient has antibody.',
        ],
        bullets: [
          'Group A: A antigen, anti-B antibody',
          'Group B: B antigen, anti-A antibody',
          'Group AB: A and B antigens, no anti-A or anti-B',
          'Group O: no A or B antigen, both anti-A and anti-B',
        ],
      },
      {
        heading: 'Red cells versus plasma compatibility',
        paragraphs: [
          'For red cell transfusion, group O red cells lack A and B antigens and can usually be given to patients of any ABO group, so group O is called the universal red cell donor. Group AB patients lack anti-A and anti-B and can receive red cells from any ABO group, so they are universal red cell recipients. In emergencies, group O negative red cells are often used before the patient group is known.',
          'Plasma compatibility is reversed because the danger comes from antibodies in donor plasma attacking recipient red cells. Group AB plasma has no anti-A or anti-B and is the universal plasma donor, while group O patients, whose cells have no A or B antigen, can receive plasma from any group. Mixing up red cell and plasma rules is a classic examination and clinical error.',
        ],
      },
      {
        heading: 'The Rh system and pregnancy',
        paragraphs: [
          'The Rh system is a protein antigen system, and the D antigen is the most clinically important. People who carry D are Rh positive and those who lack it are Rh negative. Unlike ABO antibodies, anti-D is not naturally present; it forms after exposure to D positive red cells through transfusion or pregnancy, and it is mainly IgG.',
          'Because IgG crosses the placenta, anti-D in a sensitised Rh negative mother can destroy D positive fetal red cells and cause hemolytic disease of the fetus and newborn, with anemia, jaundice and in severe cases hydrops. Giving anti-D immunoglobulin to an Rh negative mother after delivery of an Rh positive baby, and after other sensitising events, clears fetal cells before she mounts her own immune response.',
        ],
        bullets: [
          'D antigen present means Rh positive',
          'Anti-D is immune, mainly IgG, and crosses the placenta',
          'Sensitisation can follow pregnancy or transfusion',
          'Anti-D immunoglobulin prevents sensitisation when given in time',
        ],
      },
      {
        heading: 'Testing before transfusion',
        paragraphs: [
          'Safe transfusion begins with correct patient identification and a properly labelled sample, because most fatal ABO errors are clerical rather than technical. The laboratory determines ABO and Rh D group, screens patient plasma for unexpected red cell antibodies and, when required, crossmatches patient plasma against donor red cells. A positive antibody screen requires identification of the antibody and selection of antigen negative units.',
          'Blood components are chosen for the specific defect. Packed red cells treat symptomatic anemia or blood loss, platelets treat bleeding with thrombocytopenia or platelet dysfunction, fresh frozen plasma supplies multiple clotting factors, and cryoprecipitate is rich in fibrinogen, factor VIII and von Willebrand factor. Components allow targeted therapy.',
        ],
      },
      {
        heading: 'Transfusion reactions and complications',
        paragraphs: [
          'An acute hemolytic transfusion reaction, usually from ABO incompatibility, can cause fever, flank pain, hypotension, disseminated intravascular coagulation and acute kidney injury, and the transfusion must be stopped immediately. Febrile nonhemolytic and allergic reactions are more common and usually less severe, but they still require assessment because early signs overlap with dangerous reactions.',
          'Other complications include transfusion related acute lung injury, transfusion associated circulatory overload, bacterial contamination, viral infection, iron overload after repeated transfusions, hyperkalemia from stored red cells and hypocalcemia from citrate anticoagulant during massive transfusion. Careful indication, consent, monitoring and documentation are therefore part of transfusion practice, not optional extras.',
        ],
      },
    ],
    table: {
      title: 'ABO red cell compatibility',
      headers: ['Recipient group', 'Recipient antibodies', 'Compatible red cell donors', 'Incompatible red cell donors'],
      rows: [
        ['O', 'Anti-A and anti-B', 'O', 'A, B, AB'],
        ['A', 'Anti-B', 'A, O', 'B, AB'],
        ['B', 'Anti-A', 'B, O', 'A, AB'],
        ['AB', 'None', 'AB, A, B, O', 'None by ABO alone'],
      ],
    },
    keyPoints: [
      'ABO antigens are on red cells, and plasma antibodies are directed against the missing antigens.',
      'Group O is the universal red cell donor, while group AB is the universal plasma donor.',
      'Anti-D is an immune IgG antibody that can cross the placenta and harm a D positive fetus.',
      'Anti-D immunoglobulin prevents sensitisation of Rh negative mothers after sensitising events.',
      'Correct identification, grouping, antibody screening and monitoring are essential for safe transfusion.',
    ],
    traps: [
      'Applying red cell universal donor rules to plasma, where compatibility is reversed.',
      'Saying anti-D is naturally occurring like ABO antibodies; it requires prior exposure.',
      'Forgetting that AB patients are universal red cell recipients but universal plasma donors.',
      'Assuming a reaction is minor without stopping and assessing, when ABO hemolysis can begin with fever.',
    ],
    summary: 'ABO and Rh D grouping explain most life threatening transfusion incompatibility, but safe practice also requires antibody screening, component selection and vigilant monitoring. Red cell and plasma compatibility run in opposite directions, and prevention of Rh sensitisation protects future pregnancies.',
    mcqs: [
      {
        question: 'A group A patient has which naturally occurring plasma antibody?',
        options: ['Anti-A', 'Anti-B', 'Both anti-A and anti-B', 'Neither antibody'],
        answer: 1,
        explanation: 'Group A red cells carry A antigen, and plasma contains anti-B.',
      },
      {
        question: 'Which group is the universal donor for plasma?',
        options: ['O', 'A', 'B', 'AB'],
        answer: 3,
        explanation: 'AB plasma lacks anti-A and anti-B, so it will not attack recipient A or B antigens.',
      },
      {
        question: 'Why can anti-D harm a fetus while ABO IgM usually causes less fetal disease?',
        options: ['Anti-D is IgG and crosses the placenta', 'Anti-D destroys platelets only', 'ABO antigens are absent from all fetal cells', 'IgM crosses the placenta more easily'],
        answer: 0,
        explanation: 'IgG is transported across the placenta, whereas IgM is too large to cross readily.',
      },
      {
        question: 'Emergency red cells before grouping are usually which type?',
        options: ['AB positive', 'O negative', 'A positive', 'B negative'],
        answer: 1,
        explanation: 'O negative red cells lack A, B and D antigens and are least likely to be hemolysed.',
      },
      {
        question: 'Cryoprecipitate is especially rich in which component?',
        options: ['Albumin', 'Hemoglobin', 'Fibrinogen', 'Immunoglobulin'],
        answer: 2,
        explanation: 'Cryoprecipitate provides concentrated fibrinogen with factor VIII and von Willebrand factor.',
      },
    ],
  },
  {
    slug: 'anemia',
    title: 'Anemia: Causes, Types and How to Classify It',
    subject: 'Blood',
    minutes: 9,
    intro: 'Anemia means a reduced hemoglobin concentration or red cell mass, so the blood carries less oxygen to tissues. It is a sign rather than a final diagnosis, and good clinical reasoning classifies it by cell size, marrow response and mechanism before choosing treatment.',
    sections: [
      {
        heading: 'Definition and clinical features',
        paragraphs: [
          'Commonly used thresholds define anemia as hemoglobin below 13 grams per decilitre in adult males, below 12 grams per decilitre in nonpregnant adult females and below 11 grams per decilitre in pregnancy, although local laboratory ranges should be checked. Symptoms depend on severity and speed of onset and include fatigue, breathlessness on exertion, palpitations, headache, dizziness and reduced exercise tolerance.',
          'Signs may include pallor of the conjunctivae and palmar creases, tachycardia and a flow murmur. Specific clues point to causes: koilonychia and angular cheilitis suggest iron deficiency, jaundice and splenomegaly suggest hemolysis, glossitis and neurological symptoms suggest vitamin B12 deficiency, and petechiae or infections suggest marrow failure affecting other cell lines as well.',
        ],
        bullets: [
          'Hemoglobin below 13 g/dL in males is a common anemia threshold',
          'Hemoglobin below 12 g/dL in nonpregnant females is a common threshold',
          'Rapid anemia causes more symptoms than slow anemia at the same level',
          'Look for cause specific signs, not pallor alone',
        ],
      },
      {
        heading: 'Classify by red cell size',
        paragraphs: [
          'Mean cell volume divides anemia into microcytic, normocytic and macrocytic groups. Microcytic anemia, with mean cell volume below 80 femtolitres, is most often due to iron deficiency, but thalassemia trait, anemia of chronic inflammation and sideroblastic anemia also enter the differential diagnosis. Iron deficiency usually shows low ferritin, low serum iron and raised total iron binding capacity.',
          'Macrocytic anemia, with mean cell volume above 100 femtolitres, is commonly caused by vitamin B12 or folate deficiency, alcohol, liver disease, hypothyroidism and drugs that interfere with DNA synthesis. Normocytic anemia is a broad group that includes acute blood loss, hemolysis, chronic kidney disease with low erythropoietin, chronic inflammation and marrow failure. Size alone never completes the diagnosis.',
        ],
      },
      {
        heading: 'Classify by mechanism and marrow response',
        paragraphs: [
          'Mechanistically, anemia results from decreased production, increased destruction or blood loss. Decreased production occurs with nutrient deficiency, marrow failure, chronic disease and kidney failure. Increased destruction is hemolysis, which may be inherited, as in sickle cell disease and hereditary spherocytosis, or acquired, as in autoimmune hemolytic anemia and mechanical valve hemolysis.',
          'The reticulocyte count shows whether the marrow is responding. A high reticulocyte count supports blood loss or hemolysis with a healthy marrow, while an inappropriately low count supports underproduction. The count must be interpreted relative to the degree of anemia, because a value inside the normal range may still be far too low for a patient with severe anemia.',
        ],
        bullets: [
          'Decreased production: nutrients, marrow, kidney or chronic disease',
          'Increased destruction: hemolysis with jaundice and raised lactate dehydrogenase',
          'Blood loss: acute or chronic, often gastrointestinal or menstrual',
          'Reticulocytes reveal whether marrow output is appropriate',
        ],
      },
      {
        heading: 'Important patterns to recognise',
        paragraphs: [
          'Iron deficiency in an adult should prompt a search for blood loss, especially gastrointestinal loss in men and postmenopausal women, rather than simple iron replacement alone. Thalassemia trait can mimic iron deficiency with very small red cells but a relatively preserved red cell count and normal ferritin, and giving iron without deficiency can cause harm. Ferritin is also an acute phase reactant, so inflammation can raise it and mask iron deficiency.',
          'Vitamin B12 deficiency causes megaloblastic anemia with large red cells, hypersegmented neutrophils and sometimes pancytopenia, plus sore tongue and neurological features such as peripheral neuropathy and subacute combined degeneration of the spinal cord. Folate deficiency causes similar blood changes without the characteristic neurological syndrome. Treating B12 deficiency with folate alone may improve the blood count while neurological damage continues.',
        ],
      },
      {
        heading: 'A practical approach',
        paragraphs: [
          'Start with history and examination: bleeding, diet, alcohol, drugs, menstrual history, pregnancy, chronic disease, family history, jaundice, dark urine and neurological symptoms. Then examine the full blood count, mean cell volume, reticulocyte count, blood film and other cell lines. A film can show spherocytes, sickle cells, schistocytes, hypersegmented neutrophils or blasts and may change management immediately.',
          'Targeted tests follow the pattern: ferritin and iron studies for microcytic anemia, B12 and folate for macrocytic anemia, and lactate dehydrogenase, haptoglobin, bilirubin and direct antiglobulin testing for suspected hemolysis. Transfusion is based on symptoms, hemodynamic stability, rate of fall and comorbidity rather than a single number, and the underlying cause must always be treated.',
        ],
      },
    ],
    table: {
      title: 'Anemia classification by mean cell volume',
      headers: ['Category', 'Mean cell volume', 'Common causes', 'Useful clues'],
      rows: [
        ['Microcytic', 'Below 80 fL', 'Iron deficiency, thalassemia trait, chronic inflammation', 'Low ferritin in iron deficiency, normal ferritin in thalassemia trait'],
        ['Normocytic', '80 to 100 fL', 'Acute blood loss, hemolysis, kidney disease, chronic disease, marrow failure', 'Reticulocyte count separates response from underproduction'],
        ['Macrocytic', 'Above 100 fL', 'Vitamin B12 deficiency, folate deficiency, alcohol, liver disease, drugs', 'Hypersegmented neutrophils in megaloblastic anemia'],
      ],
    },
    keyPoints: [
      'Anemia is reduced hemoglobin and is a sign that requires a cause to be found.',
      'Mean cell volume separates microcytic, normocytic and macrocytic anemia.',
      'Mechanisms are decreased production, increased destruction and blood loss.',
      'Reticulocyte count shows whether marrow response is appropriate for the anemia.',
      'Iron deficiency in adults needs a search for blood loss, and B12 deficiency can damage the nervous system.',
    ],
    traps: [
      'Treating iron deficiency without asking where iron or blood is being lost.',
      'Assuming every microcytic anemia is iron deficiency and missing thalassemia trait.',
      'Calling a normal reticulocyte count reassuring in severe anemia when it is inappropriately low.',
      'Giving folate alone in possible B12 deficiency and masking blood changes while neurology worsens.',
    ],
    summary: 'Anemia is classified most usefully by red cell size, reticulocyte response and mechanism of production failure, destruction or loss. Pattern recognition from history, film and targeted laboratory tests leads to treatment of the cause, with transfusion reserved for clinical need rather than a number alone.',
    mcqs: [
      {
        question: 'Which mean cell volume defines microcytic anemia?',
        options: ['Below 80 fL', '80 to 100 fL', 'Above 100 fL', 'Above 120 fL'],
        answer: 0,
        explanation: 'Microcytic red cells have a mean cell volume below 80 femtolitres.',
      },
      {
        question: 'Low ferritin with low serum iron and high total iron binding capacity most strongly indicates what?',
        options: ['Thalassemia trait', 'Iron deficiency', 'Vitamin B12 deficiency', 'Acute hemolysis'],
        answer: 1,
        explanation: 'That iron study pattern is classic for iron deficiency, although inflammation can raise ferritin.',
      },
      {
        question: 'A high reticulocyte count in anemia most often indicates what?',
        options: ['Marrow failure', 'Vitamin B12 deficiency only', 'Appropriate marrow response to loss or hemolysis', 'Chronic kidney disease'],
        answer: 2,
        explanation: 'Reticulocytosis shows increased red cell output, as after bleeding or during hemolysis.',
      },
      {
        question: 'Hypersegmented neutrophils are characteristic of which anemia?',
        options: ['Iron deficiency', 'Megaloblastic anemia from B12 or folate deficiency', 'Hereditary spherocytosis', 'Acute blood loss'],
        answer: 1,
        explanation: 'Impaired DNA synthesis in B12 or folate deficiency produces macrocytes and hypersegmented neutrophils.',
      },
      {
        question: 'Which laboratory pattern best supports hemolysis?',
        options: ['Low lactate dehydrogenase and high haptoglobin', 'Low ferritin and high platelets', 'High mean cell volume with low reticulocytes', 'Raised lactate dehydrogenase, low haptoglobin and raised unconjugated bilirubin'],
        answer: 3,
        explanation: 'Red cell destruction releases lactate dehydrogenase, consumes haptoglobin and increases bilirubin production.',
      },
    ],
  },
]
