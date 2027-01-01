// Questions for NCERT Biology Class 11, Chapter 1: The Living World. The notes page uses this file.
// Each question is: [question, [four options], right answer (0 = A, 1 = B, 2 = C, 3 = D), why]
// "questions" are basic level and "neet" are NEET level. They are practice questions, not PYQs.
// The topics called pyq are real exam questions, and the fifth part is the exam and year.

window.NEW_QUESTIONS = window.NEW_QUESTIONS || {};
NEW_QUESTIONS["living-world"] = {
  diversity: { title: "Diversity in the living world",
    questions: [
      ["The number of species known and described is about:", ["17–18 million", "5–50 million", "1.7–1.8 million", "0.7–0.8 million"], 2, "NCERT gives the range 1.7–1.8 million. This refers to biodiversity."],
      ["Biodiversity means:", ["The number of animals in a forest", "The number of cells in an organism", "Only the number of plants on earth", "The number and types of organisms on earth"], 3, "It includes both how many and what kinds."],
      ["Scientific names of plants follow the principles given in:", ["ICBN", "WHO", "ICZN", "IUCN"], 0, "ICBN is the International Code for Botanical Nomenclature."],
      ["Which must be done correctly before an organism can be named?", ["Extinction", "Preservation", "Evolution", "Identification"], 3, "We must know which organism the name is attached to."],
    ],
    neet: [
      ["Assertion (A): Scientific names are needed even though organisms have local names.<br>Reason (R): Local names vary from place to place.", ["Both A and R are true, and R explains A", "Both A and R are true, but R does not explain A", "A is true, R is false", "A is false, R is true"], 0, "A standard name is the same everywhere, so there is no confusion."],
      ["Statement I: ICZN gives the rules for naming animals.<br>Statement II: A scientific name can be shared by two different organisms.", ["Both statements are correct", "Both statements are incorrect", "Only statement I is correct", "Only statement II is correct"], 2, "The codes make sure that a name is not used for any other organism."],
    ],
  },
  naming: { title: "Binomial nomenclature",
    questions: [
      ["Binomial nomenclature was given by:", ["Carolus Linnaeus", "Ernst Mayr", "R.H. Whittaker", "Aristotle"], 0, "Linnaeus gave the two-word naming system."],
      ["In <i>Mangifera indica</i>, the word <i>indica</i> is the:", ["Specific epithet", "Author's name", "Family", "Genus"], 0, "<i>Mangifera</i> is the genus."],
      ["Which name is written correctly?", ["<i>Mangifera indica</i>", "<i>mangifera Indica</i>", "<i>Mangifera Indica</i>", "<i>mangifera indica</i>"], 0, "Capital for the genus, small for the specific epithet."],
      ["When a biological name is handwritten, its two words are:", ["Underlined separately", "Written in capitals", "Underlined together", "Put in brackets"], 0, "Separate underlines show their Latin origin."],
      ["In <i>Mangifera indica</i> Linn., 'Linn.' shows that:", ["The name is not yet accepted", "The plant grows in Linnaeus's country", "Linn. is the family", "Linnaeus first described the species"], 3, "The author's name comes at the end in short form."],
    ],
    neet: [
      ["Statement I: Biological names are Latinised irrespective of their origin.<br>Statement II: The first word of the name is the specific epithet.", ["Both statements are correct", "Both statements are incorrect", "Only statement I is correct", "Only statement II is correct"], 2, "The first word is the genus."],
      ["The potato is <i>Solanum tuberosum</i> and the brinjal is <i>Solanum melongena</i>. They have the same:", ["Species but different genus", "Genus but different species", "Genus and species", "Specific epithet"], 1, "The first word, <i>Solanum</i>, is common."],
    ],
  },
  taxonomy: { title: "Classification, taxonomy and systematics",
    questions: [
      ["The process of grouping organisms into convenient categories based on easily observable characters is:", ["Nomenclature", "Evolution", "Classification", "Identification"], 2, "The categories are called taxa."],
      ["Which is <b>not</b> one of the four processes basic to taxonomy?", ["Nomenclature", "Characterisation", "Classification", "Reproduction"], 3, "The fourth is identification."],
      ["The earliest classifications were based on the:", ["Structure of the cell", "Evolutionary relationships", "Number of chromosomes", "Uses of organisms"], 3, "Humans needed food, clothing and shelter."],
      ["The title of Linnaeus's publication was:", ["<i>Origin of Species</i>", "<i>Historia Animalium</i>", "<i>Genera Plantarum</i>", "<i>Systema Naturae</i>"], 3, "<i>Systema</i> means a systematic arrangement."],
      ["The branch that takes into account evolutionary relationships between organisms is:", ["Nomenclature", "Ecology", "Systematics", "Physiology"], 2, "It is wider than naming and grouping."],
    ],
    neet: [
      ["Assertion (A): 'Dogs', 'mammals' and 'animals' are all taxa.<br>Reason (R): Taxa can be categories at very different levels.", ["Both A and R are true, and R explains A", "Both A and R are true, but R does not explain A", "A is true, R is false", "A is false, R is true"], 0, "A taxon can be of any rank."],
      ["Modern taxonomic studies do <b>not</b> depend on:", ["Local names of the organism", "Ecological information", "Development process", "Structure of the cell"], 0, "Local names change from place to place."],
    ],
  },
  categories: { title: "Taxonomic categories",
    questions: [
      ["The lowest category in the taxonomic hierarchy is:", ["Species", "Genus", "Family", "Kingdom"], 0, "Kingdom is the highest."],
      ["Lion, leopard and tiger belong to the same:", ["None of these", "Genus", "Species", "Specific epithet"], 1, "All three are species of <i>Panthera</i>."],
      ["<i>Solanum</i>, <i>Petunia</i> and <i>Datura</i> are placed in the family:", ["Anacardiaceae", "Poaceae", "Convolvulaceae", "Solanaceae"], 3, "They are three different genera of one family."],
      ["The family of cats and the family of dogs are placed in the order:", ["Mammalia", "Primata", "Carnivora", "Diptera"], 2, "Felidae and Canidae are families of Carnivora."],
      ["The category used for plants in place of phylum is:", ["Class", "Tribe", "Division", "Order"], 2, "Classes with a few similar characters form a division."],
      ["As we go from species to kingdom, the number of common characteristics:", ["Increases", "Decreases", "Stays the same", "Becomes zero at genus"], 1, "Lower taxa share more characters."],
    ],
    neet: [
      ["The correct ascending order is:", ["Class → Order → Family → Genus → Species", "Genus → Species → Order → Family → Class", "Species → Family → Genus → Class → Order", "Species → Genus → Family → Order → Class"], 3, "Ascending goes from the smallest group, species, up to the biggest. Class → Order → Family → Genus → Species is the descending order."],
      ["Convolvulaceae and Solanaceae are placed in the same order mainly because of their:", ["Leaf size", "Root system", "Floral characters", "Habitat"], 2, "The order is Polymoniales."],
      ["Two organisms are in the same order. They must also be in the same:", ["Family", "Species", "Genus", "Class"], 3, "They share every rank above the order, but not always those below."],
    ],
  },
  table: { title: "Man, housefly, mango and wheat",
    questions: [
      ["Housefly belongs to the order:", ["Poales", "Diptera", "Primata", "Carnivora"], 1, "Its family is Muscidae and its class is Insecta."],
      ["Mango belongs to the family:", ["Muscidae", "Anacardiaceae", "Poaceae", "Solanaceae"], 1, "Its order is Sapindales."],
      ["Wheat belongs to the order:", ["Polymoniales", "Sapindales", "Diptera", "Poales"], 3, "Its family is Poaceae."],
      ["Man belongs to the family:", ["Canidae", "Muscidae", "Felidae", "Hominidae"], 3, "His order is Primata."],
    ],
    neet: [
      ["Which match is <b>wrong</b>?", ["Mango: Monocotyledonae", "Housefly: Insecta", "Wheat: Monocotyledonae", "Man: Mammalia"], 0, "Mango is in Dicotyledonae."],
      ["Mango and wheat first become members of the same taxon at the level of:", ["Division", "Class", "Family", "Order"], 0, "Both are Angiospermae, but their classes are different."],
    ],
  },
  pyqneet: { title: "NEET PYQs",
    questions: [
      ["Genus represents ____.", ["a group of closely related species", "a population of plants and animals", "a group of closely related families", "an individual plant or animal"], 0, "A genus has closely related species. A group of related genera is a family.", "NEET 2026 re-exam"],
      ["Arrange the following taxonomic categories in ascending order.<br>(a) Genus<br>(b) Class<br>(c) Order<br>(d) Phylum<br>(e) Family<br>(f) Kingdom<br>(g) Species", ["(g), (c), (d), (b), (e), (a), (f)", "(a), (c), (d), (g), (f), (b), (e)", "(g), (a), (e), (c), (b), (d), (f)", "(f), (c), (b), (g), (d), (e), (a)"], 2, "Going up: species, genus, family, order, class, phylum, kingdom.", "NEET 2026 re-exam"],
      ["Which one of the following statements is not true about the universal rules of binomial nomenclature?", ["Both the words in a biological name, when handwritten, are separately underlined or printed in italics", "The first word in the biological name represents the specific epithet, while the second component denotes the genus", "The specific epithet in the biological name starts with a small letter", "Biological names are generally in Latin"], 1, "It is the other way round: the genus comes first, then the specific epithet.", "NEET 2026 (cancelled)"],
      ["House fly belongs to ____ family.", ["Cyprinidae", "Hominidae", "Muscidae", "Calliphoridae"], 2, "The housefly is <i>Musca domestica</i>, and its family is Muscidae.", "NEET 2023 Manipur"],
      ["Which one of the following belongs to the family Muscidae?", ["Fire fly", "House fly", "Grasshopper", "Cockroach"], 1, "The housefly belongs to Muscidae, in the order Diptera.", "NEET 2021"],
      ["Which of the following is against the rules of ICBN?", ["Generic and specific names should be written starting with small letters", "Hand written scientific names should be underlined", "Scientific names are in Latin and should be italicised", "Every species should have a generic name and a specific epithet"], 0, "The genus starts with a capital letter. Only the specific epithet starts with a small letter.", "NEET 2019 Odisha"],
      ["Select the correctly written scientific name of Mango which was first described by Carolus Linnaeus", ["<i>Mangifera indica</i>", "Mangifera indica Car. Linn", "<i>Mangifera indica</i> Linn", "Mangifera Indica"], 2, "The author's name comes at the end in a short form: Linn. stands for Linnaeus.", "NEET 2019"],
      ["Study the four statements (A-D) given below and select the two correct ones out of them.<br>A. Definition of biological species was given by Ernst Mayr.<br>B. Photoperiod does not affect reproduction in plants.<br>C. Binomial nomenclature system was given by R.H. Whittaker.<br>D. In unicellular organisms, reproduction is synonymous with growth.<br>The two correct statements are", ["A and D", "B and C", "C and D", "A and B"], 0, "Linnaeus gave binomial nomenclature, and photoperiod does affect reproduction in plants.", "NEET 2016 phase 2"],
      ["Nomenclature is governed by certain universal rules. Which one of the following is contrary to the rules of nomenclature?", ["The names are written in Latin and are italicised", "When written by hand the names are to be underlined", "Biological names can be written in any language", "The first word in a biological name represents the genus name and the second is a specific epithet"], 2, "Scientific names are in Latin, so that they are the same everywhere.", "NEET 2016"],
      ["The common characteristics between tomato and potato will be maximum at the level of their", ["Family", "Order", "Division", "Genus"], 3, "Tomato (<i>Solanum lycopersicum</i>) and potato (<i>Solanum tuberosum</i>) are in the same genus. The lower the rank, the more features are shared.", "NEET 2013 Karnataka"],
      ["Which one of the following organisms is scientifically correctly named, correctly printed according to the international rules of nomenclature, and correctly described?", ["<i>Musca domestica</i> - the common house lizard, a reptile", "<i>Felis tigris</i> - the Indian tiger, well protected in Gir forests", "E.coli - full name Entamoeba coli, a commonly occurring bacterium in human intestine", "<i>Plasmodium falciparum</i> - a protozoan pathogen causing the most serious type of malaria"], 3, "The housefly is <i>Musca domestica</i>, the tiger is <i>Panthera tigris</i>, and <i>E. coli</i> is <i>Escherichia coli</i>.", "AIPMT 2012"],
      ["Which one of the following animals is correctly matched with its particular taxonomic category?", ["Cuttlefish - mollusca, class", "Humans - primata, family", "Tiger - tigris, species", "Housefly - Musca, order"], 2, "The tiger is <i>Panthera tigris</i>, so <i>tigris</i> is its species name. Mollusca is a phylum, Primata is an order and <i>Musca</i> is a genus.", "AIPMT 2011"],
      ["ICBN stands for", ["International Congress of Biological Names", "International Code of Botanical Nomenclature", "Indian Congress of Biological Names", "Indian Code of Botanical Nomenclature"], 1, "ICBN gives the rules for naming plants.", "AIPMT 2007"],
      ["Which of the following is less general in characters as compared to genus?", ["Division", "Species", "Family", "Class"], 1, "Going down the ranks, the members share more features. Species is below genus, so it is the least general.", "AIPMT 2001"],
      ["Gorilla, chimpanzee, monkeys and humans belong to the same", ["Genus", "Family", "Order", "Species"], 2, "They are all in the order Primata.", "AIPMT 1993"],
      ["Linnaeus is credited with", ["Discovery of microscope", "Binomial nomenclature", "Discovery of blood circulation", "Theory of biogenesis"], 1, "He gave every living thing a name of two words.", "AIPMT 1993"],
      ["Sequence of taxonomic categories is", ["Division–class–order–family–tribe–genus–species", "Class–phylum–tribe–order–family–genus–species", "Phylum–order–class–tribe–family–genus–species", "Division–class–family–tribe–order–genus–species"], 0, "Division, class, order, family, genus, species. A tribe is a small step between family and genus.", "AIPMT 1992"],
      ["A group of plants or animals with similar traits of any rank is", ["Species", "Taxon", "Order", "Genus"], 1, "A taxon is a group at any rank. Species, genus and order are each one kind of taxon.", "AIPMT 1992"],
      ["A taxon is", ["A group of related families", "A type of living organisms", "A taxonomic group of any ranking", "A group of related species"], 2, "A species, a genus and a family are all taxa.", "AIPMT 1992"],
      ["Basic unit or smallest taxon of taxonomy / classification is", ["Variety", "Family", "Kingdom", "Species"], 3, "Species is the lowest rank in the list of taxonomic categories.", "AIPMT 1990"],
      ["Linnaeus evolved a system of nomenclature called", ["Vernacular", "Binomial", "Polynomial", "Mononomial"], 1, "Binomial means two names: the genus and the specific epithet.", "AIPMT 1990"],
    ],
    neet: [
    ],
  },
};
