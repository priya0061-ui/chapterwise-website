// Questions for NCERT Biology Class 11, Chapter 18: Neural Control and Coordination. The notes page uses this file.
// Each question is: [question, [four options], right answer (0 = A, 1 = B, 2 = C, 3 = D), why]
// "questions" are basic level and "neet" are NEET level. They are practice questions, not PYQs.
// The topics called pyq are real exam questions, and the fifth part is the exam and year.

window.NEW_QUESTIONS = window.NEW_QUESTIONS || {};
NEW_QUESTIONS["neural-control"] = {
  system: { title: "The neural system",
    questions: [
      ["The CNS is made of the:", ["Spinal cord and spinal nerves", "All the nerves", "Brain and spinal cord", "Brain and cranial nerves"], 2, "It is the site of information processing and control."],
      ["Fibres that carry impulses from organs to the CNS are:", ["Efferent", "Somatic only", "Afferent", "Motor"], 2, "Afferent fibres arrive at the CNS."],
      ["The somatic neural system carries impulses to:", ["Skeletal muscles", "Smooth muscles", "Cardiac muscles", "Glands"], 0, "The autonomic system is for involuntary organs."],
      ["A simple network of neurons is seen in:", ["Human", "Cockroach", "Frog", "<i>Hydra</i>"], 3, "Insects have a brain and ganglia."],
      ["Sympathetic and parasympathetic are divisions of the:", ["CNS", "Autonomic neural system", "Brain stem", "Somatic neural system"], 1, "They are part of the PNS."],
    ],
    neet: [
      ["Compared with endocrine coordination, neural coordination is:", ["Quick and point-to-point", "Quick and by hormones", "Slow and by hormones", "Slow and long-lasting"], 0, "Nerve fibres connect directly to the place."],
      ["Nerves that carry impulses between the CNS and the viscera in both directions form the:", ["Limbic system", "Cranial meninges", "Somatic neural system", "Visceral nervous system"], 3, "It is a part of the peripheral nervous system."],
    ],
  },
  neuron: { title: "The neuron",
    questions: [
      ["Nissl's granules are found in the:", ["Synaptic knob", "Axon only", "Myelin sheath", "Cell body and dendrites"], 3, "They are granular bodies."],
      ["Bipolar neurons are found in the:", ["Retina of the eye", "Spinal cord", "Cerebral cortex", "Embryo"], 0, "They have one axon and one dendrite."],
      ["The myelin sheath is formed by:", ["Synaptic vesicles", "Schwann cells", "Dendrites", "Nissl's granules"], 1, "They envelop the axon."],
      ["Gaps between two adjacent myelin sheaths are called:", ["Synaptic knobs", "Ganglia", "Nodes of Ranvier", "Synaptic clefts"], 2, "They occur only in myelinated fibres."],
      ["Neurotransmitters are stored in the:", ["Nodes of Ranvier", "Nucleus", "Synaptic vesicles", "Dendrites"], 2, "The vesicles are in the synaptic knobs."],
    ],
    neet: [
      ["Multipolar neurons are found in the:", ["Embryonic stage only", "Retina", "Heart muscle", "Cerebral cortex"], 3, "They have one axon and two or more dendrites."],
      ["Statement I: Unmyelinated fibres are enclosed by a Schwann cell.<br>Statement II: The Schwann cell does not form a myelin sheath around them.", ["Both statements are correct", "Both statements are incorrect", "Only statement I is correct", "Only statement II is correct"], 0, "In unmyelinated fibres the Schwann cell only encloses the axon. It does not wrap round it again and again, so no myelin sheath forms."],
    ],
  },
  impulse: { title: "How a nerve impulse is made and moves",
    questions: [
      ["At rest, the outer surface of the axonal membrane is:", ["Neutral", "Positively charged", "Changing all the time", "Negatively charged"], 1, "The inner surface is negative."],
      ["The sodium-potassium pump transports:", ["3 Na⁺ in for 2 K⁺ out", "3 K⁺ out for 2 Na⁺ in", "3 Na⁺ out for 2 K⁺ in", "2 Na⁺ out for 3 K⁺ in"], 2, "It needs active transport."],
      ["When a stimulus is applied, the membrane becomes freely permeable to:", ["Proteins", "K⁺", "Na⁺", "Cl⁻"], 2, "Na⁺ rushes in and the polarity reverses."],
      ["The nerve impulse is the same as the:", ["Myelin sheath", "Synaptic cleft", "Resting potential", "Action potential"], 3, "It is the potential difference at the excited site."],
      ["The resting potential is restored by the movement of:", ["K⁺ out of the axon", "K⁺ into the axon", "Proteins out of the axon", "Na⁺ into the axon"], 0, "Permeability to K⁺ rises quickly after that to Na⁺."],
    ],
    neet: [
      ["The axoplasm at rest has:", ["High K⁺ and low Na⁺", "Low K⁺ and high Na⁺", "Low K⁺ and low Na⁺", "High K⁺ and high Na⁺"], 0, "It also has negatively charged proteins."],
      ["Site A is excited and site B is ahead of it. On the outer surface the current flows from:", ["Both ways at once", "Neither", "B to A", "A to B"], 2, "On the inner surface it flows from A to B."],
      ["During depolarisation:", ["Both sides become neutral", "The inside becomes positive and the outside negative", "The outside becomes more positive", "The inside becomes more negative"], 1, "This is due to the rapid influx of Na⁺."],
    ],
  },
  synapse: { title: "Transmission across a synapse",
    questions: [
      ["The gap at a chemical synapse is the:", ["Node of Ranvier", "Synaptic knob", "Synaptic cleft", "Neural canal"], 2, "It is filled with fluid."],
      ["Which is faster?", ["Both are equal", "Chemical synapse", "Electrical synapse", "It depends on the hormone"], 2, "Current flows directly between neurons."],
      ["Receptors for neurotransmitters are on the:", ["Post-synaptic membrane", "Synaptic vesicles", "Myelin sheath", "Pre-synaptic nucleus"], 0, "Binding opens ion channels."],
      ["In our system, electrical synapses are:", ["Absent", "The most common", "Rare", "Found only in muscles"], 2, "Most of our synapses are chemical."],
    ],
    neet: [
      ["The correct order at a chemical synapse is:", ["Neurotransmitter released → vesicles fuse → ion channels open → binds receptor", "Vesicles fuse → neurotransmitter released → binds receptor → ion channels open", "Ion channels open → vesicles fuse → neurotransmitter released → binds receptor", "Binds receptor → vesicles fuse → neurotransmitter released → ion channels open"], 1, "It begins when the impulse reaches the axon terminal."],
      ["The new potential in the post-synaptic neuron is:", ["Never formed", "Excitatory or inhibitory", "Always excitatory", "Always inhibitory"], 1, "It depends on the ions that enter."],
    ],
  },
  brain: { title: "The human brain",
    questions: [
      ["The two cerebral hemispheres are connected by the:", ["Cerebral aqueduct", "Corpus callosum", "Pons", "Corpora quadrigemina"], 1, "It is a tract of nerve fibres."],
      ["Body temperature and the urge to eat and drink are controlled by the:", ["Cerebellum", "Hypothalamus", "Medulla", "Thalamus"], 1, "It lies at the base of the thalamus."],
      ["Respiration and cardiovascular reflexes are controlled by the:", ["Midbrain", "Cerebrum", "Medulla", "Pons"], 2, "It also controls gastric secretions."],
      ["The innermost layer of the meninges is the:", ["Dura mater", "Arachnoid", "Cortex", "Pia mater"], 3, "It is in contact with the brain tissue."],
      ["Corpora quadrigemina are part of the:", ["Forebrain", "Midbrain", "Hindbrain", "Spinal cord"], 1, "They are four round swellings."],
      ["Memory and communication are functions of the:", ["Motor areas", "White matter", "Association areas", "Sensory areas"], 2, "They are neither clearly sensory nor motor."],
    ],
    neet: [
      ["The brain stem consists of the:", ["Midbrain, pons and medulla", "Forebrain, pons and medulla", "Midbrain, cerebellum and pons", "Thalamus, pons and medulla"], 0, "It connects the brain and spinal cord."],
      ["Amygdala and hippocampus are parts of the:", ["Brain stem", "Cerebellum", "Limbic system", "Corpora quadrigemina"], 2, "It is involved in emotional reactions and motivation."],
      ["The cerebral cortex looks grey because of the concentration of:", ["Myelinated fibres", "Meninges", "Blood vessels", "Neuron cell bodies"], 3, "Myelinated fibres make the white matter."],
      ["The canal that passes through the midbrain is the:", ["Cerebral aqueduct", "Semicircular canal", "Neural canal", "Central canal"], 0, "It is also called the aqueduct of the brain."],
    ],
  },
  pyqneet: { title: "NEET PYQs",
    questions: [
      ["Which of the following is not a part of human central neural system?", ["Dura mater", "Arachnoid", "Pia mater", "Pericardium"], 3, "The pericardium covers the heart. The other three cover the brain.", "NEET 2026 re-exam"],
      ["The specific receptors for neurotransmitters in a synapse are present on ____.", ["Post-synaptic membrane", "Myelin sheath", "Schwann cell", "Pre-synaptic membrane"], 0, "The first neuron releases them, and the next one receives them.", "NEET 2026 (cancelled)"],
      ["Match the lists.<br>A. Schwann cells &nbsp; B. Synaptic knob &nbsp; C. Bipolar neurons &nbsp; D. Multipolar neurons<br>I. Neurotransmitter &nbsp; II. Cerebral cortex &nbsp; III. Myelin sheath &nbsp; IV. Retina", ["A-III, B-I, C-IV, D-II", "A-II, B-III, C-I, D-IV", "A-IV, B-III, C-II, D-I", "A-I, B-IV, C-II, D-III"], 0, "Bipolar neurons are in the retina, and multipolar ones in the cerebral cortex.", "NEET 2024 re-exam"],
      ["Match the lists.<br>A. Pons &nbsp; B. Hypothalamus &nbsp; C. Medulla &nbsp; D. Cerebellum<br>I. Provides additional space for Neurons, regulates posture and balance. &nbsp; II. Controls respiration and gastric secretions. &nbsp; III. Connects different regions of the brain. &nbsp; IV. Neuro secretory cells", ["A-II, B-I, C-III, D-IV", "A-II, B-III, C-I, D-IV", "A-III, B-IV, C-II, D-I", "A-I, B-III, C-II, D-IV"], 2, "Pons means bridge: it connects parts of the brain.", "NEET 2024"],
      ["Statement I: The cerebral hemispheres are connected by nerve tract known as corpus callosum.<br>Statement II: The brain stem consists of the medulla oblongata, pons and cerebrum.", ["Both Statement I and Statement II are correct", "Both Statement I and Statement II are incorrect", "Statement I is correct but Statement II is incorrect", "Statement I is incorrect but Statement II is correct"], 2, "The brain stem is the midbrain, pons and medulla oblongata.", "NEET 2024"],
      ["The parts of human brain that helps in regulation of sexual behaviour, expression of excitement, pleasure, rage, fear etc. are", ["Brain stem and epithalamus", "Limbic system and hypothalamus", "Corpora quadrigemina and hippocampus", "Corpus callosum and thalamus"], 1, "The limbic system works along with the hypothalamus.", "NEET 2023"],
      ["Select the incorrect statement regarding synapses", ["Chemical synapses use neurotransmitters", "Impulse transmission across a chemical synapse is always faster than that across an electrical synapse", "The membranes of presynaptic and postsynaptic neurons are in close proximity in an electrical synapse", "Electrical current can flow directly from one neuron into the other across the electrical synapse"], 1, "Electrical synapses are faster, but they are rare in our body.", "NEET 2022"],
      ["Which part of the brain is responsible for thermoregulation?", ["Medulla oblongata", "Cerebrum", "Corpus callosum", "Hypothalamus"], 3, "It also controls hunger and thirst.", "NEET 2019"],
      ["Nissl’s bodies are mainly composed of", ["nucleic acids and SER", "DNA and RNA", "free ribosomes and RER", "proteins and lipids"], 2, "This is why they help to make proteins.", "NEET 2018"],
      ["Which of the following structures or regions is incorrectly paired with its functions?", ["Hypothalamus: Production of releasing hormones and regulation of temperature, hunger and thirst", "Medulla oblongata: Controls respiration and cardiovascular reflexes", "Limbic system: Consists of fibre tracts that interconnect different regions of brain; controls movement", "Corpus callosum: Band of fibers connecting left and right cerebral hemispheres"], 2, "The limbic system is for emotions, not for movement.", "NEET 2018"],
      ["Receptor sites for neurotransmitters are present on", ["pre-synaptic membrane", "post-synaptic membrane", "tips of axons", "membranes of synaptic vesicles"], 1, "The neurotransmitter crosses the gap and joins to receptors there.", "NEET 2017"],
      ["Which of the following regions of the brain is incorrectly paired with its function?", ["Cerebellum - language comprehension", "Cerebrum - calculation and contemplation", "Medulla oblongata - homeostatic control", "Corpus callosum - communication between the left and right cerebral cortices"], 0, "Language belongs to the cerebrum. The cerebellum looks after balance and posture.", "AIPMT 2015"],
      ["Injury localized to the hypothalamus would most likely disrupt", ["Short-term memory", "Co-ordination during locomotion", "Executive functions, such as decision making", "Regulation of body temperature"], 3, "The hypothalamus controls body temperature, hunger and thirst.", "AIPMT 2014"],
      ["The human hind brain comprises three parts, one of which is", ["Hypothalamus", "Corpus callosum", "Spinal cord", "Cerebellum"], 3, "The hindbrain has the pons, the cerebellum and the medulla.", "AIPMT 2012"],
      ["When a neuron is in resting state i.e., not conducting any impulse, the axonal membrane is", ["Impermeable to both Na<sup>+</sup> and K<sup>+</sup> ions", "Comparatively more permeable to K<sup>+</sup> ions and nearly impermeable to Na<sup>+</sup> ions", "Comparatively more permeable to Na<sup>+</sup> ions and nearly impermeable to K<sup>+</sup> ions", "Equally permeable to both Na<sup>+</sup> and K<sup>+</sup> ions"], 1, "At rest, K<sup>+</sup> can pass much more easily than Na<sup>+</sup>.", "AIPMT 2011"],
      ["The nerve centres which control the body temperature and the urge for eating are contained in", ["Cerebellum", "Thalamus", "Pons", "Hypothalamus"], 3, "The hypothalamus has centres for body temperature, eating and drinking.", "AIPMT 2010"],
      ["Which part of human brain is concerned with the regulation of body temperature?", ["Hypothalamus", "Cerebrum", "Medulla oblongata", "Cerebellum"], 0, "The hypothalamus works like the thermostat of the body.", "AIPMT 2009"],
      ["During the propagation of a nerve impulse, the action potential results from the movement of", ["K<sup>+</sup> ions from extracellular fluid to intracellular fluid", "Na<sup>+</sup> ions from extracellular fluid to intracellular fluid", "Na<sup>+</sup> ions from intracellular fluid to extracellular fluid", "K<sup>+</sup> ions from intracellular fluid to extracellular fluid"], 1, "At the stimulated spot the membrane lets Na<sup>+</sup> rush in. This makes the inside positive.", "AIPMT 2008"],
      ["During the transmission of nerve impulse through a nerve fibre, the potential on the inner side of the plasma membrane has which type of electric change?", ["First positive, then negative and again back to positive", "First positive, then negative and continue to be negative", "First negative, then positive and again back to negative", "First negative, then positive and continue to be positive"], 2, "The inside is negative at rest, turns positive during the impulse, and then goes back to negative.", "AIPMT 2007"],
      ["In the resting state of the neural membrane, diffusion due to concentration gradients, if allowed, would drive", ["Na<sup>+</sup> into the cell", "Na<sup>+</sup> out of the cell", "K<sup>+</sup> into the cell", "K<sup>+</sup> and Na<sup>+</sup> out of the cell"], 0, "There is more Na<sup>+</sup> outside and more K<sup>+</sup> inside, so Na<sup>+</sup> would move in.", "AIPMT 2004"],
      ["What used to be described as Nissl's granules in a nerve cell are now identified as", ["Fat granules", "Ribosomes", "Cell metabolites", "Mitochondria"], 1, "Nissl's granules are rough ER with ribosomes.", "AIPMT 2003"],
      ["The junction between the axon of one neuron and the dendrite of the next is called", ["A joint", "Constant bridge", "Junction point", "A synapse"], 3, "The signal crosses the synapse to reach the next neuron.", "AIPMT 1999"],
    ],
    neet: [
    ],
  },
};
