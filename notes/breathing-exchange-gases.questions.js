// Questions for NCERT Biology Class 11, Chapter 14: Breathing and Exchange of Gases. The notes page uses this file.
// Each question is: [question, [four options], right answer (0 = A, 1 = B, 2 = C, 3 = D), why]
// "questions" are basic level and "neet" are NEET level. They are practice questions, not PYQs.
// The topics called pyq are real exam questions, and the fifth part is the exam and year.

window.NEW_QUESTIONS = window.NEW_QUESTIONS || {};
NEW_QUESTIONS["breathing-exchange-gases"] = {
  organs: { title: "Respiratory organs",
    questions: [
      ["Earthworms exchange gases through their:", ["Lungs", "Moist cuticle", "Tracheal tubes", "Gills"], 1, "Insects use tracheal tubes."],
      ["The sound box is the:", ["Trachea", "Epiglottis", "Pharynx", "Larynx"], 3, "It is a cartilaginous box that helps in sound production."],
      ["Food is kept out of the larynx during swallowing by the:", ["Epiglottis", "Diaphragm", "Glottis", "Pleura"], 0, "It is a thin elastic cartilaginous flap."],
      ["The trachea divides at the level of the:", ["5th thoracic vertebra", "7th cervical vertebra", "3rd lumbar vertebra", "12th thoracic vertebra"], 0, "It forms the right and left primary bronchi."],
      ["The actual diffusion of gases takes place in the:", ["Larynx", "Alveoli", "Trachea", "Bronchi"], 1, "They are thin-walled and have many blood vessels."],
    ],
    neet: [
      ["Incomplete cartilaginous rings are absent in the:", ["Primary bronchi", "Trachea", "Tertiary bronchi", "Terminal bronchioles"], 3, "Rings support the passage only up to the initial bronchioles."],
      ["The conducting part does <b>not</b>:", ["Exchange O₂ and CO₂", "Clean the air", "Humidify the air", "Bring air to body temperature"], 0, "Exchange takes place in the alveoli and their ducts."],
    ],
  },
  mechanism: { title: "Mechanism of breathing",
    questions: [
      ["Inspiration is initiated by the contraction of the:", ["Diaphragm", "Internal intercostals", "Larynx", "Abdominal muscles"], 0, "It increases the volume of the thorax."],
      ["During inspiration, the pressure in the lungs is:", ["More than atmospheric", "Equal to atmospheric", "Zero", "Less than atmospheric"], 3, "So air moves in."],
      ["A healthy human breathes about:", ["5–8 times a minute", "70–75 times a minute", "30–40 times a minute", "12–16 times a minute"], 3, "The heart beats 70–75 times a minute."],
      ["The volume of air in breathing is measured with a:", ["Stethoscope", "Electrocardiograph", "Barometer", "Spirometer"], 3, "It helps in assessing the lungs."],
    ],
    neet: [
      ["Contraction of the external intercostal muscles increases the thoracic volume in the:", ["Dorso-ventral axis", "Neither axis", "Both axes equally", "Antero-posterior axis"], 0, "They lift the ribs and the sternum."],
      ["Assertion (A): A change in thoracic volume changes the volume of the lungs.<br>Reason (R): We cannot directly alter the pulmonary volume.", ["Both A and R are true, and R explains A", "Both A and R are true, but R does not explain A", "A is true, R is false", "A is false, R is true"], 1, "Both are true. The real reason for A is the way the lungs are set in the air-tight thorax."],
    ],
  },
  volumes: { title: "Respiratory volumes and capacities",
    questions: [
      ["Tidal volume is about:", ["1100 mL", "500 mL", "4000 mL", "2500 mL"], 1, "It is the air of one normal breath."],
      ["Air left in the lungs after a forcible expiration is the:", ["Tidal volume", "Vital capacity", "Residual volume", "Inspiratory capacity"], 2, "It averages 1100–1200 mL."],
      ["Vital capacity is equal to:", ["RV + TV", "ERV + TV + IRV", "TV + IRV", "ERV + RV"], 1, "Add RV to it to get total lung capacity."],
      ["Functional residual capacity is equal to:", ["TV + ERV", "IRV + RV", "TV + IRV", "ERV + RV"], 3, "It is the air left after a normal expiration."],
      ["Inspiratory reserve volume averages:", ["1000–1100 mL", "2500–3000 mL", "500 mL", "1100–1200 mL"], 1, "It is the largest of the four volumes."],
    ],
    neet: [
      ["If VC = 4200 mL and RV = 1200 mL, the total lung capacity is:", ["5400 mL", "3000 mL", "6600 mL", "4200 mL"], 0, "TLC = VC + RV."],
      ["If TV = 500 mL, IRV = 2800 mL and VC = 4300 mL, then ERV is:", ["1500 mL", "800 mL", "1000 mL", "3300 mL"], 2, "ERV = 4300 − 500 − 2800."],
      ["Which <b>cannot</b> be measured directly with a spirometer?", ["Tidal volume", "Vital capacity", "Expiratory reserve volume", "Residual volume"], 3, "This air never leaves the lungs."],
    ],
  },
  exchange: { title: "Exchange of gases",
    questions: [
      ["The pO₂ in the alveoli is:", ["95 mm Hg", "104 mm Hg", "159 mm Hg", "40 mm Hg"], 1, "159 is the value in atmospheric air."],
      ["The pCO₂ in the tissues is:", ["0.3 mm Hg", "40 mm Hg", "95 mm Hg", "45 mm Hg"], 3, "It is the same in deoxygenated blood."],
      ["Compared with O₂, the solubility of CO₂ is:", ["20–25 times lower", "2 times higher", "The same", "20–25 times higher"], 3, "So CO₂ diffuses more for the same pressure difference."],
      ["The number of major layers in the diffusion membrane is:", ["5", "1", "2", "3"], 3, "Alveolar epithelium, basement substance and capillary endothelium."],
      ["Gases are exchanged in the alveoli by:", ["Active transport", "Filtration", "Osmosis", "Simple diffusion"], 3, "They move down a pressure gradient."],
    ],
    neet: [
      ["O₂ moves from alveoli to blood because the pO₂ values are:", ["45 and 40 mm Hg", "104 and 40 mm Hg", "40 and 104 mm Hg", "95 and 40 mm Hg"], 1, "It moves from higher to lower partial pressure."],
      ["Statement I: A thicker diffusion membrane slows down diffusion.<br>Statement II: In the alveoli, CO₂ moves from the alveoli into the blood.", ["Both statements are correct", "Both statements are incorrect", "Only statement I is correct", "Only statement II is correct"], 2, "CO₂ moves from the blood into the alveoli."],
    ],
  },
  transport: { title: "Transport of gases",
    questions: [
      ["Most CO₂ is carried in the blood as:", ["Bicarbonate", "Carbamino-haemoglobin", "Dissolved gas", "Carbonic acid"], 0, "About 70% is carried this way."],
      ["The share of O₂ carried by RBCs is about:", ["97%", "3%", "25%", "70%"], 0, "The other 3% is dissolved in plasma."],
      ["One molecule of haemoglobin can carry a maximum of:", ["1 O₂", "4 O₂", "8 O₂", "2 O₂"], 1, "The binding is reversible."],
      ["The enzyme found in very high concentration in RBCs is:", ["Thrombin", "Amylase", "Renin", "Carbonic anhydrase"], 3, "It speeds up the formation of bicarbonate, in both directions."],
      ["The oxygen dissociation curve is:", ["Sigmoid", "Linear", "A hyperbola", "Circular"], 0, "It plots % saturation against pO₂."],
    ],
    neet: [
      ["Which set of conditions helps oxyhaemoglobin to form?", ["Low pO₂, low pCO₂, low H⁺, lower temperature", "Low pO₂, high pCO₂, high H⁺, higher temperature", "High pO₂, low pCO₂, low H⁺, lower temperature", "High pO₂, high pCO₂, high H⁺, higher temperature"], 2, "These are the conditions in the alveoli."],
      ["Every 100 mL of deoxygenated blood delivers to the alveoli about:", ["20 mL of CO₂", "4 mL of CO₂", "0.4 mL of CO₂", "5 mL of CO₂"], 1, "100 mL of oxygenated blood gives about 5 mL of O₂ to the tissues."],
      ["Carbamino-haemoglobin forms most easily when:", ["pCO₂ is low and pO₂ is high", "pCO₂ is high and pO₂ is low", "Both are high", "Both are low"], 1, "This is the condition in the tissues."],
    ],
  },
  regulation: { title: "Regulation and disorders",
    questions: [
      ["The respiratory rhythm centre is in the:", ["Medulla", "Pons", "Cerebrum", "Cerebellum"], 0, "It is mainly responsible for regulation."],
      ["The pneumotaxic centre is in the:", ["Midbrain", "Pons", "Medulla", "Hypothalamus"], 1, "It can reduce the duration of inspiration."],
      ["In emphysema, the part that is damaged is the:", ["Trachea", "Alveolar wall", "Diaphragm", "Larynx"], 1, "Cigarette smoking is a major cause."],
      ["Asthma is due to inflammation of the:", ["Alveoli", "Pharynx", "Pleura", "Bronchi and bronchioles"], 3, "It causes wheezing."],
      ["The chemosensitive area is highly sensitive to:", ["Glucose", "CO₂ and H⁺", "N₂", "O₂ only"], 1, "It signals the rhythm centre."],
    ],
    neet: [
      ["Which has a quite insignificant role in regulating respiratory rhythm?", ["Carbon dioxide", "Hydrogen ions", "The pneumotaxic centre", "Oxygen"], 3, "NCERT states this directly."],
      ["Long exposure to dust in stone-breaking can lead to:", ["Anaemia", "Asthma only", "Emphysema only", "Fibrosis"], 3, "Fibrous tissue grows and seriously damages the lungs."],
    ],
  },
  pyqneet: { title: "NEET PYQs",
    questions: [
      ["Sponges exchange O<sub>2</sub> with CO<sub>2</sub> by ____.", ["gills", "moist cuticle", "simple diffusion over their entire body surfaces", "tracheal tubes"], 2, "They have no special organs. Every cell is close to water.", "NEET 2026 re-exam"],
      ["In humans, respiration occurs in the following steps. Arrange these steps in the correct order.<br>A. Diffusion of O<sub>2</sub> and CO<sub>2</sub> between blood and tissues<br>B. Diffusion of O<sub>2</sub> and CO<sub>2</sub> across alveolar membrane<br>C. Pulmonary ventilation by which atmospheric air is drawn in and CO<sub>2</sub> rich alveolar air is released out<br>D. Cellular respiration<br>E. Transport of gases by the blood", ["C, A, B, E, D", "E, A, C, D, B", "C, B, E, A, D", "A, B, C, D, E"], 2, "Air comes in, oxygen enters the blood, the blood carries it, the tissues take it, and the cells use it.", "NEET 2026 (cancelled)"],
      ["Assertion A: During the transportation of gases, about 20-25 percent of CO<sub>2</sub> is carried by Haemoglobin as carbamino-haemoglobin.<br>Reason R: This binding is related to high pCO<sub>2</sub> and low pO<sub>2</sub> in tissues.", ["A is true but R is false", "A is false but R is true", "Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is NOT the correct explanation of A"], 2, "Tissues have more CO<sub>2</sub> and less O<sub>2</sub>, so haemoglobin picks up CO<sub>2</sub> there.", "NEET 2024 re-exam"],
      ["Match the lists.<br>A. Expiratory capacity &nbsp; B. Functional residual capacity &nbsp; C. Vital capacity &nbsp; D. Inspiratory capacity<br>I. Expiratory reserve volume + Tidal volume + Inspiratory reserve volume &nbsp; II. Tidal volume + Expiratory reserve volume &nbsp; III. Tidal volume + Inspiratory reserve volume &nbsp; IV. Expiratory reserve volume + Residual volume", ["A-II, B-I, C-IV, D-III", "A-II, B-IV, C-I, D-III", "A-III, B-II, C-IV, D-I", "A-I, B-III, C-II, D-IV"], 1, "Capacities are volumes added together. FRC is ERV + RV.", "NEET 2024"],
      ["Which of the following factors are favourable for the formation of oxyhaemoglobin in alveoli?", ["High pO<sub>2</sub> and Lesser H<sup>+</sup> concentration", "Low pCO<sub>2</sub> and High H<sup>+</sup> concentration", "Low pCO<sub>2</sub> and High temperature", "High pO<sub>2</sub> and High pCO<sub>2</sub>"], 0, "Low pCO<sub>2</sub> and a lower temperature help too.", "NEET 2024"],
      ["Select the sequence of steps in Respiration.<br>(A) Diffusion of gases (O<sub>2</sub> and CO<sub>2</sub>) across alveolar membrane.<br>(B) Diffusion of O<sub>2</sub> and CO<sub>2</sub> between blood and tissues.<br>(C) Transport of gases by the blood<br>(D) Pulmonary ventilation by which atmospheric air is drawn in and CO<sub>2</sub> rich alveolar air is released out.<br>(E) Utilisation of O<sub>2</sub> by the cells for catabolic reactions and resultant release of CO<sub>2</sub>", ["(C), (B), (A), (E), (D)", "(B), (C), (E), (D), (A)", "(A), (C), (B), (E), (D)", "(D), (A), (C), (B), (E)"], 3, "It starts with breathing and ends with the cells using oxygen.", "NEET 2023 Manipur"],
      ["Vital capacity of lung is ____.", ["IRV + ERV + TV – RV", "IRV + ERV + TV + RV", "IRV + ERV", "IRV + ERV + TV"], 3, "Residual volume is never part of it, because that air cannot be breathed out.", "NEET 2023"],
      ["Identify the region of human brain which has pneumotaxic centre that alters respiratory rate by reducing the duration of inspiration.", ["Thalamus", "Pons", "Cerebrum", "Medulla"], 1, "The rhythm centre is in the medulla, but the pneumotaxic centre is in the pons.", "NEET 2022 phase 2"],
      ["Under normal physiological conditions in human being every 100 ml of oxygenated blood can deliver ____ ml of O<sub>2</sub> to the tissues.", ["5 ml", "2 ml", "10 ml", "4 ml"], 0, "In the same way, every 100 ml of deoxygenated blood gives about 4 ml of CO<sub>2</sub> to the alveoli.", "NEET 2022"],
      ["Which of the following is not the function of conducting part of respiratory system?", ["Inhaled air is humidified", "It clears inhaled air from foreign particles", "Temperature of inhaled air is brought to body temperature", "Provides surface for diffusion of O<sub>2</sub> and CO<sub>2</sub>"], 3, "The exchange part, made of alveoli and their ducts, does this.", "NEET 2022"],
      ["Select the favourable conditions required for the formation of oxyhaemoglobin at the alveoli.", ["High pO<sub>2</sub>, high pCO<sub>2</sub>, less H<sup>+</sup>, higher temperature", "Low pO<sub>2</sub>, high pCO<sub>2</sub>, more H<sup>+</sup>, higher temperature", "High pO<sub>2</sub>, low pCO<sub>2</sub>, less H<sup>+</sup>, lower temperature", "Low pO<sub>2</sub>, low pCO<sub>2</sub>, more H<sup>+</sup>, higher temperature"], 2, "The opposite conditions in the tissues make haemoglobin let go of oxygen.", "NEET 2021"],
      ["The partial pressures (in mm Hg) of oxygen (O<sub>2</sub>) and carbon dioxide (CO<sub>2</sub>) at alveoli (the site of diffusion) are", ["pO<sub>2</sub> = 104 and pCO<sub>2</sub> = 40", "pO<sub>2</sub> = 95 and pCO<sub>2</sub> = 40", "pO<sub>2</sub> = 40 and pCO<sub>2</sub> = 45", "pO<sub>2</sub> = 159 and pCO<sub>2</sub> = 0.3"], 0, "Learn these two numbers. Oxygenated blood has pO<sub>2</sub> 95 and pCO<sub>2</sub> 40.", "NEET 2021"],
      ["Assertion (A): A person goes to high altitude and experiences 'altitude sickness' with symptoms like breathing difficulty and heart palpitations.<br>Reason (R): Due to low atmospheric pressure at high altitude, the body does not get sufficient oxygen.", ["(A) is false but (R) is true", "Both (A) and (R) are true and (R) is the correct explanation of (A)", "Both (A) and (R) are true but (R) is not the correct explanation of (A)", "(A) is true but (R) is false"], 1, "Low air pressure means low pO<sub>2</sub>, so less oxygen gets into the blood.", "NEET 2021"],
      ["Select the correct events that occur during inspiration.<br>(i) Contraction of diaphragm<br>(ii) Contraction of external inter-costal muscles<br>(iii) Pulmonary volume decreases<br>(iv) Intra pulmonary pressure increases", ["(i) and (ii)", "Only (iv)", "(iii) and (iv)", "(i), (ii) and (iv)"], 0, "The volume of the lungs goes up and the pressure inside goes down.", "NEET 2020"],
      ["Identify the wrong statement with reference to transport of oxygen.", ["Partial pressure of CO<sub>2</sub> can interfere with O<sub>2</sub> binding with haemoglobin", "Higher H<sup>+</sup> conc. in alveoli favours the formation of oxyhaemoglobin", "Binding of oxygen with haemoglobin is mainly related to partial pressure of O<sub>2</sub>", "Low pCO<sub>2</sub> in alveoli favours the formation of oxyhaemoglobin"], 1, "Less H<sup>+</sup> favours oxyhaemoglobin.", "NEET 2020"],
      ["Tidal Volume and Expiratory Reserve Volume of an athlete is 500 mL and 1000 mL respectively. What will be his Expiratory Capacity if the Residual Volume is 1200 mL?", ["1700 mL", "1500 mL", "2200 mL", "2700 mL"], 1, "Expiratory capacity = TV + ERV = 500 + 1000.", "NEET 2019"],
      ["Which of the following options correctly represents the lung conditions in asthma and emphysema, respectively?", ["Increased number of bronchioles; Increased respiratory surface", "Increased respiratory surface; Inflammation of bronchioles", "Inflammation of bronchioles; Decreased respiratory surface", "Decreased respiratory surface; Inflammation of bronchioles"], 2, "In asthma the tubes swell. In emphysema the walls of the alveoli are damaged.", "NEET 2018"],
      ["Lungs are made up of air-filled sacs, the alveoli. They do not collapse even after forceful expiration, because of", ["residual volume", "inspiratory reserve volume", "expiratory reserve volume", "tidal volume"], 0, "It is the air that stays in the lungs after the strongest breath out.", "NEET 2017"],
      ["The partial pressure of oxygen in the alveoli of the lungs is", ["less than that of carbon dioxide", "equal to that in the blood", "more than that in the blood", "less than that in the blood"], 2, "Gases move from high to low pressure, so oxygen goes into the blood.", "NEET 2016 phase 2"],
      ["Reduction in pH of blood will", ["release bicarbonate ions by the liver", "decrease the affinity of haemoglobin with oxygen", "reduce the rate of heart beat", "reduce the blood supply to the brain"], 1, "More acid means more H<sup>+</sup>, and haemoglobin lets go of oxygen.", "NEET 2016"],
      ["Name the chronic respiratory disorder caused mainly by cigarette smoking.", ["Asthma", "Respiratory acidosis", "Respiratory alkalosis", "Emphysema"], 3, "Smoke damages the walls of the alveoli.", "NEET 2016"],
    ],
    neet: [
    ],
  },
};
