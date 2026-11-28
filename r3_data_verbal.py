"""
Verified, subject-pure Verbal Ability questions and bespoke explanations
for CSE 2026 Reviewer (Professional & Sub-Professional), sourced from
Civil_Service_Exam_Reviewer_for_2026_compressed.pdf and verified CSE drills.
"""

# Topic key: 'word_meaning', 'sentence_completion', 'error_recognition',
#            'sentence_structure', 'paragraph_org', 'reading_comp'

VERBAL_QUESTIONS = [
    # ==================== WORD MEANING (Synonyms & Antonyms from 2026 PDF + CSE) ====================
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: We should never be **apathetic** towards other people for we have a social responsibility to fulfill.",
        "choices": ["indifferent", "concerned", "generous", "worried"],
        "ans": "indifferent",
        "expl": "'Apathetic' means showing or feeling no interest, enthusiasm, or concern. Its closest synonym is 'indifferent' (unconcerned), whereas 'concerned', 'generous', and 'worried' express active care."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: A good leader should be **cognizant** of the numerous issues that affect his constituents.",
        "choices": ["aware", "uninformed", "confused", "idealistic"],
        "ans": "aware",
        "expl": "'Cognizant' means having knowledge or being fully conscious of something. Therefore, 'aware' is its exact synonym."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: Always be careful not to issue any **disparaging** remarks against other people.",
        "choices": ["praising", "confusing", "damaging", "encouraging"],
        "ans": "damaging",
        "expl": "'Disparaging' means expressing the opinion that someone or something is of little worth (derogatory or belittling). In this context, 'damaging' best matches the harmful effect on another's reputation."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: Flowers are **ephemeral**; they bloom yet wither in a week or so later.",
        "choices": ["shrivel", "long-lasting", "beautiful", "short-lived"],
        "ans": "short-lived",
        "expl": "'Ephemeral' means lasting for only a very brief time. The context clue 'wither in a week or so later' confirms it means 'short-lived'."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: A **fastidious** person will never find true happiness.",
        "choices": ["simple", "choosy", "greedy", "contented"],
        "ans": "choosy",
        "expl": "'Fastidious' describes someone who is very attentive to accuracy and detail and is overly hard to please, which means 'choosy'."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: The Ortigas Center is filled with **gargantuan** buildings, some having up to 50 floors.",
        "choices": ["crowded", "old and weak", "first-class", "gigantic"],
        "ans": "gigantic",
        "expl": "'Gargantuan' means enormous or colossal in size. The clue 'up to 50 floors' confirms that 'gigantic' is the correct synonym."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: Nobody likes **haughty** Monty who kept bragging about his riches.",
        "choices": ["arrogant", "foolish", "respectable", "dependable"],
        "ans": "arrogant",
        "expl": "'Haughty' means arrogantly superior and disdainful. Bragging about wealth illustrates 'arrogant' behavior."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: The corrupt policeman was discharged from service due to his **ignominious** act of accepting bribes.",
        "choices": ["honorable", "disrespectable", "unwanted", "remarkable"],
        "ans": "disrespectable",
        "expl": "'Ignominious' means deserving or causing public disgrace or shame. Accepting bribes is shameful and 'disrespectable'."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: The **impudent** child was scolded for answering back to older people.",
        "choices": ["respectful", "honorable", "clever", "rude"],
        "ans": "rude",
        "expl": "'Impudent' means not showing due respect for another person; insolent or 'rude', shown by talking back to elders."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: Spores are **infinitesimal** reproductive units of fungi and lower plants.",
        "choices": ["invisible", "interesting", "microscopic", "large"],
        "ans": "microscopic",
        "expl": "'Infinitesimal' means extremely or immeasurably small. Among the choices, 'microscopic' describes objects so tiny they require a microscope to see."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: Never trust an **insidious** person because you'll never know what goes on in his mind.",
        "choices": ["honest", "treacherous", "loyal", "trustworthy"],
        "ans": "treacherous",
        "expl": "'Insidious' means proceeding in a gradual, subtle way but with harmful intent—deceitful and 'treacherous'."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: Jessa is an **irascible** girl who frequently has tantrums.",
        "choices": ["impatient", "cheerful", "hot-tempered", "jolly"],
        "ans": "hot-tempered",
        "expl": "'Irascible' means having or showing a tendency to be easily angered. Frequently throwing tantrums indicates being 'hot-tempered'."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: Surgeons should be **meticulous**, especially when performing operations.",
        "choices": ["careful", "careless", "strict", "lenient"],
        "ans": "careful",
        "expl": "'Meticulous' means showing extreme care and precision regarding small details, so 'careful' is the closest synonym."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: Christ teaches us not to be obsessed with **mundane** things.",
        "choices": ["temporary", "worldly", "insignificant", "important"],
        "ans": "worldly",
        "expl": "'Mundane' refers to earthly, ordinary, or secular matters rather than spiritual or heavenly ones, so its synonym here is 'worldly'."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word closest in meaning to the bold word: Rochelle has difficulty seeing things from afar because she is **myopic**.",
        "choices": ["farsighted", "nearsighted", "cross-eyed", "astigmatic"],
        "ans": "nearsighted",
        "expl": "'Myopic' (from myopia) means unable to see distant objects clearly, which is medically known as 'nearsighted'."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word OPPOSITE in meaning to the bold word: Hanna **accompanied** her sister to the drugstore.",
        "choices": ["followed", "let go on one's own", "left behind", "stopped"],
        "ans": "left behind",
        "expl": "To 'accompany' means to go somewhere with someone as a companion. Its direct opposite is to leave someone alone or 'left behind'."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word OPPOSITE in meaning to the bold word: Beside the wide **boulevard** are gigantic buildings.",
        "choices": ["alley", "street", "avenue", "road"],
        "ans": "alley",
        "expl": "A 'boulevard' is a very broad, major thoroughfare. Its opposite among city pathways is an 'alley', which is a narrow passageway between buildings."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word OPPOSITE in meaning to the bold word: He often got into trouble because he was **brusque**.",
        "choices": ["blunt", "rude", "refined", "curt"],
        "ans": "refined",
        "expl": "'Brusque' means abrupt, blunt, or offhand in speech and manner. 'Refined' (polite, cultured, and courteous) is its opposite, while blunt, rude, and curt are synonyms."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word OPPOSITE in meaning to the bold word: The reporter's **candid** remarks caught the candidate off-guard.",
        "choices": ["secret", "frank", "well-thought", "deceitful"],
        "ans": "deceitful",
        "expl": "'Candid' means truthful, straightforward, and frank. Its antonym is 'deceitful' (dishonest or misleading)."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word OPPOSITE in meaning to the bold word: Avanti Tutors are all **zealous** educators who nourish eager minds.",
        "choices": ["vigorous", "earnest", "indifferent", "enthusiastic"],
        "ans": "indifferent",
        "expl": "'Zealous' means full of passionate energy and enthusiasm. Its opposite is 'indifferent' (lacking interest or passion)."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word OPPOSITE in meaning to the bold word: Don't let **trivial** things upset you.",
        "choices": ["important", "trifling", "ordinary", "inconsequential"],
        "ans": "important",
        "expl": "'Trivial' means of little value or significance. Its direct antonym is 'important' (while trifling, ordinary, and inconsequential are synonyms)."
    },
    {
        "topic": "word_meaning",
        "q": "The arbiter was commended for maintaining an **IMPARTIAL** disposition. The word IMPARTIAL means:",
        "choices": ["Unbiased and fair", "Strict and punitive", "Indifferent and cold", "Hesitant"],
        "ans": "Unbiased and fair",
        "expl": "'Impartial' comes from 'im-' (not) + 'partial' (favoring one side), meaning treating all sides equally—'unbiased and fair'."
    },
    {
        "topic": "word_meaning",
        "q": "The report was edited to remove all **SUPERFLUOUS** information. The word SUPERFLUOUS means:",
        "choices": ["Unnecessary and excessive", "Essential", "Confidential", "Highly technical"],
        "ans": "Unnecessary and excessive",
        "expl": "'Superfluous' means more than what is needed or required; therefore, it means 'unnecessary and excessive' (redundant)."
    },
    {
        "topic": "word_meaning",
        "q": "Choose the word OPPOSITE in meaning to **SCARCE**.",
        "choices": ["Rare", "Limited", "Abundant", "Insufficient"],
        "ans": "Abundant",
        "expl": "'Scarce' means in short supply or hard to find. Its opposite is 'Abundant', meaning existing or available in large quantities."
    },

    # ==================== SENTENCE COMPLETION (Correct Usage from 2026 PDF + Grammar) ====================
    {
        "topic": "sentence_completion",
        "q": "Lily _____ remarkable poems even at her young age.",
        "choices": ["rites", "rights", "writes", "write"],
        "ans": "writes",
        "expl": "'Writes' is the singular present-tense verb meaning to compose text, matching the singular subject 'Lily'. ('Rites' are ceremonies, 'rights' are entitlements, and 'write' is plural)."
    },
    {
        "topic": "sentence_completion",
        "q": "Being too _____ will undoubtedly make other people dislike you.",
        "choices": ["vane", "vain", "vein", "vanity"],
        "ans": "vain",
        "expl": "'Vain' is the adjective meaning excessively proud of one's appearance or achievements. ('Vane' is a weathercock blade, 'vein' is a blood vessel, and 'vanity' is a noun rather than an adjective after 'Being too')."
    },
    {
        "topic": "sentence_completion",
        "q": "Due to bad weather, the airline company decided _____ postpone the flight.",
        "choices": ["two", "to", "too", "then"],
        "ans": "to",
        "expl": "The infinitive verb 'to postpone' requires the preposition/infinitive marker 'to'. ('Two' is the number 2, and 'too' means also or excessively)."
    },
    {
        "topic": "sentence_completion",
        "q": "Reckless driving was the reason for _____ accident.",
        "choices": ["their", "they're", "there", "there are"],
        "ans": "their",
        "expl": "'Their' is the possessive determiner showing ownership of the accident. ('They're' is a contraction for 'they are', and 'there' indicates a place)."
    },
    {
        "topic": "sentence_completion",
        "q": "May I _____ your reference manual for a moment?",
        "choices": ["borrow", "lend", "loan", "credit"],
        "ans": "borrow",
        "expl": "Use 'borrow' when taking/receiving something temporarily with the intent to return it ('May I borrow from you?'). Use 'lend' when giving something temporarily ('Will you lend it to me?')."
    },
    {
        "topic": "sentence_completion",
        "q": "_____ the three girls, the eldest is the most diligent.",
        "choices": ["Between", "Among", "In", "By"],
        "ans": "Among",
        "expl": "Use 'Among' when referring to three or more distinct items or people ('the three girls'). Use 'Between' when referring to only two."
    },
    {
        "topic": "sentence_completion",
        "q": "Exposure to heavy air pollution will _____ your asthma.",
        "choices": ["cure", "deteriorate", "aggravate", "annoy"],
        "ans": "aggravate",
        "expl": "'Aggravate' means to make a problem, injury, or medical condition worse. (Note: 'deteriorate' is normally intransitive—something deteriorates on its own—whereas pollution 'aggravates' asthma)."
    },
    {
        "topic": "sentence_completion",
        "q": "His _____ to Mount Apo was carefully documented.",
        "choices": ["assent", "ascent", "descent", "decrease"],
        "ans": "ascent",
        "expl": "'Ascent' is a noun meaning an upward climb or rise (climbing Mount Apo). 'Assent' means agreement or approval."
    },
    {
        "topic": "sentence_completion",
        "q": "The children _____ the ill effects of the disaster with remarkable resilience.",
        "choices": ["have borne", "have born", "has borne", "had born"],
        "ans": "have borne",
        "expl": "The past participle of 'bear' (meaning to endure or carry a burden) is 'borne' (whereas 'born' refers to birth). Because 'children' is plural, it takes the plural auxiliary 'have': 'have borne'."
    },
    {
        "topic": "sentence_completion",
        "q": "The teachers distributed different _____ outlines for the students to follow.",
        "choices": ["coarse", "corps", "course", "corpse"],
        "ans": "course",
        "expl": "'Course' refers to a series of lessons or subject curriculum ('course outlines'). ('Coarse' means rough in texture, 'corps' is a military unit, and 'corpse' is a dead body)."
    },
    {
        "topic": "sentence_completion",
        "q": "The residents were forced to _____ their homes because of the rising floodwaters.",
        "choices": ["desert", "dessert", "deserve", "reserve"],
        "ans": "desert",
        "expl": "As a verb, 'desert' means to abandon a place or person. ('Dessert' with two s's is the sweet dish served after a meal)."
    },
    {
        "topic": "sentence_completion",
        "q": "My sister _____ to Zamboanga seven years ago.",
        "choices": ["migrated", "migrating", "immigrated", "immigrating"],
        "ans": "migrated",
        "expl": "Movement within regions of the same country is 'migrated' (past tense needed for 'seven years ago'). 'Immigrated' specifically refers to moving permanently into a foreign country."
    },
    {
        "topic": "sentence_completion",
        "q": "We used _____ sauce for the spaghetti last Sunday.",
        "choices": ["less", "few", "a number of", "many"],
        "ans": "less",
        "expl": "'Sauce' is an uncountable (mass) noun, so it takes the quantifier 'less'. ('Few', 'a number of', and 'many' are only used with countable plural nouns)."
    },
    {
        "topic": "sentence_completion",
        "q": "If we work together, we could finish this _____ of work in a short time.",
        "choices": ["piece", "peace", "please", "peas"],
        "ans": "piece",
        "expl": "'Piece' means a portion or unit of a whole ('a piece of work'). 'Peace' refers to harmony or freedom from conflict."
    },
    {
        "topic": "sentence_completion",
        "q": "When we _____ the flag, we should all stand upright in respect.",
        "choices": ["rice", "rise", "risen", "raise"],
        "ans": "raise",
        "expl": "'Raise' is a transitive verb requiring a direct object (we raise 'the flag'). 'Rise' is intransitive and takes no direct object (the sun rises)."
    },
    {
        "topic": "sentence_completion",
        "q": "The engineering crew worked _____ the night to repair the damaged bridge.",
        "choices": ["threw", "through", "trough", "true"],
        "ans": "through",
        "expl": "'Through' is the preposition indicating duration from start to finish ('worked through the night'). ('Threw' is the past tense of throw)."
    },
    {
        "topic": "sentence_completion",
        "q": "_____ the leader of your project group?",
        "choices": ["Who's", "Whose", "Which", "Whom's"],
        "ans": "Who's",
        "expl": "'Who's' is the contraction of 'Who is' ('Who is the leader...'). 'Whose' is a possessive pronoun used before a noun (e.g., 'Whose bag is this?')."
    },
    {
        "topic": "sentence_completion",
        "q": "The village elder told many interesting _____ about ancient heroes.",
        "choices": ["tale", "tail", "tails", "tales"],
        "ans": "tales",
        "expl": "'Tales' is the plural noun meaning stories, required after the plural quantifier 'many'. ('Tails' are animal appendages)."
    },
    {
        "topic": "sentence_completion",
        "q": "Between you and _____, the new civil service compensation plan is more equitable.",
        "choices": ["me", "I", "myself", "mine"],
        "ans": "me",
        "expl": "'Between' is a preposition, so every pronoun acting as its object must be in the objective case: 'between you and me' (never 'between you and I')."
    },
    {
        "topic": "sentence_completion",
        "q": "One of the applicants _____ successfully passed the qualifying examination.",
        "choices": ["has", "have", "are", "were"],
        "ans": "has",
        "expl": "The true subject of the sentence is the singular pronoun 'One' (not 'applicants' inside the prepositional phrase). Therefore, it takes the singular verb 'has'."
    },
    {
        "topic": "sentence_completion",
        "q": "The committee postponed the meeting because several key members were _____.",
        "choices": ["absent", "present", "punctual", "prepared"],
        "ans": "absent",
        "expl": "Context logic: a meeting gets postponed when attendees fail to show up, meaning key members were 'absent' (not present)."
    },
    {
        "topic": "sentence_completion",
        "q": "The new streamlined procedure is intended to _____ delays in processing applications.",
        "choices": ["aggravate", "reduce", "conceal", "ignore"],
        "ans": "reduce",
        "expl": "A 'streamlined procedure' improves efficiency, which serves to 'reduce' (decrease) processing delays rather than aggravate or worsen them."
    },

    # ==================== ERROR RECOGNITION (Identifying Errors from 2026 PDF & CSE) ====================
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: No one (A) were (B) happy about (C) the Mindanao crisis. (D) No error (E)",
        "choices": ["No one", "were", "happy about", "the Mindanao crisis", "No error"],
        "ans": "were",
        "expl": "Subject-Verb Agreement: 'No one' is a singular indefinite pronoun, so it requires the singular past-tense verb 'was' instead of the plural verb 'were'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: The Cabinet (A) regularly (B) meet (C) once a week. (D) No error (E)",
        "choices": ["The Cabinet", "regularly", "meet", "once a week", "No error"],
        "ans": "meet",
        "expl": "Collective Noun Agreement: When acting as a single official body ('once a week'), the collective noun 'The Cabinet' takes the singular verb 'meets' rather than 'meet'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: Both the Senators (A) and the Congressmen (B) legislates (C) national laws. (D) No error (E)",
        "choices": ["Both the Senators", "and the Congressmen", "legislates", "national laws", "No error"],
        "ans": "legislates",
        "expl": "Compound Subject Rule: Subjects joined by 'both... and' are always plural and require the plural base verb 'legislate' without the '-s' ending."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: The Philippine government (A) have (B) three branches of power: executive, legislative, and (C) judicial. (D) No error (E)",
        "choices": ["The Philippine government", "have", "judicial", "three branches of power", "No error"],
        "ans": "have",
        "expl": "Subject-Verb Agreement: 'The Philippine government' is a singular noun phrase, so it must take the singular verb 'has' instead of 'have'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: Some historians (A) contests (B) the exact origin (C) of the Filipino flag. (D) No error (E)",
        "choices": ["Some historians", "contests", "the exact origin", "of the Filipino flag", "No error"],
        "ans": "contests",
        "expl": "Subject-Verb Agreement: 'Some historians' is plural, so it must use the plural verb 'contest' rather than the singular verb 'contests'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: Either Prof. Agoncillo or (A) Dr. Zaide (B) affirm (C) the history of our flag. (D) No error (E)",
        "choices": ["Either Prof. Agoncillo or", "Dr. Zaide", "affirm", "the history of our flag", "No error"],
        "ans": "affirm",
        "expl": "Either/Or Proximity Rule: When singular subjects are joined by 'either... or', the verb must agree with the nearer subject ('Dr. Zaide'), requiring the singular verb 'affirms'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: The breaking news (A) are written (B) immediately to meet (C) the morning deadline. (D) No error (E)",
        "choices": ["The breaking news", "are written", "immediately to meet", "the morning deadline", "No error"],
        "ans": "are written",
        "expl": "Non-Count Noun Rule: 'News' ends in '-s' but is grammatically singular (uncountable). It requires the singular verb 'is written', not 'are written'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: Attempts (A) is made (B) to locate and restore (C) the original historical flag. (D) No error (E)",
        "choices": ["Attempts", "is made", "to locate and restore", "the original historical flag", "No error"],
        "ans": "is made",
        "expl": "Subject-Verb Agreement: The plural subject 'Attempts' requires the plural auxiliary verb 'are made' instead of 'is made'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: If everybody (A) know how to read, (B) then books will never (C) cease to be useful. (D) No error (E)",
        "choices": ["If everybody", "know how to read", "then books will never", "cease to be useful", "No error"],
        "ans": "know how to read",
        "expl": "Indefinite Pronoun Rule: 'Everybody' is always grammatically singular and requires the singular verb 'knows' ('If everybody knows how to read...')."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: Great literary works (A) enriches (B) the vocabulary (C) of their readers. (D) No error (E)",
        "choices": ["Great literary works", "enriches", "the vocabulary", "of their readers", "No error"],
        "ans": "enriches",
        "expl": "Subject-Verb Agreement: The plural subject 'Great literary works' requires the plural verb 'enrich' instead of 'enriches'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: One hundred fifty pesos (A) are (B) the average selling price (C) of one textbook. (D) No error (E)",
        "choices": ["One hundred fifty pesos", "are", "the average selling price", "of one textbook", "No error"],
        "ans": "are",
        "expl": "Measurement & Money Rule: A fixed sum of money considered as a single total unit ('One hundred fifty pesos') takes the singular verb 'is', not 'are'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: One of the machines (A) in the printing press (B) weren't functioning (C) properly yesterday. (D) No error (E)",
        "choices": ["One of the machines", "in the printing press", "weren't functioning", "properly yesterday", "No error"],
        "ans": "weren't functioning",
        "expl": "Prepositional Phrase Rule: The core subject is singular 'One' (not 'machines'). Thus it requires the singular verb 'wasn't functioning'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: A number of books (A) is regularly donated (B) to public schools (C) every semester. (D) No error (E)",
        "choices": ["A number of books", "is regularly donated", "to public schools", "every semester", "No error"],
        "ans": "is regularly donated",
        "expl": "'A number of' vs 'The number of': The expression 'A number of' means 'several/many' and takes a plural verb ('are regularly donated'), whereas 'The number of' takes a singular verb."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: The number of readers (A) continually (B) rise (C) each year. (D) No error (E)",
        "choices": ["The number of readers", "continually", "rise", "each year", "No error"],
        "ans": "rise",
        "expl": "'The number of' Rule: Unlike 'a number of', 'The number of + plural noun' refers to a single numerical total and takes the singular verb 'rises'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: Pol Medina (A) has drew (B) the famous comics (C) for many decades. (D) No error (E)",
        "choices": ["Pol Medina", "has drew", "the famous comics", "for many decades", "No error"],
        "ans": "has drew",
        "expl": "Verb Participle Rule: After the auxiliary 'has' (present perfect tense), you must use the past participle 'drawn' ('has drawn'), not the simple past 'drew'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: Neither the supervisor (A) nor her assistants (B) thinks (C) the memo is ready. (D) No error (E)",
        "choices": ["Neither the supervisor", "nor her assistants", "thinks", "the memo is ready", "No error"],
        "ans": "thinks",
        "expl": "Neither/Nor Proximity Rule: The verb agrees with the closer subject 'her assistants' (plural), so it should be 'think' rather than 'thinks'."
    },
    {
        "topic": "error_recognition",
        "q": "Identify the error in the sentence: Each computer (A) come with (B) a standard warranty (C) and user manual. (D) No error (E)",
        "choices": ["Each computer", "come with", "a standard warranty", "and user manual", "No error"],
        "ans": "come with",
        "expl": "Distributive Determiner Rule: 'Each' is always singular, so 'Each computer' requires the singular verb 'comes with'."
    },

    # ==================== SENTENCE STRUCTURE ====================
    {
        "topic": "sentence_structure",
        "q": "Choose the grammatically correct sentence:",
        "choices": [
            "Neither the supervisor nor the clerks were informed about the schedule.",
            "Neither the supervisor nor the clerks was informed about the schedule.",
            "Neither the supervisor or the clerks were informed about the schedule.",
            "Neither the supervisor nor the clerks is informed about the schedule."
        ],
        "ans": "Neither the supervisor nor the clerks were informed about the schedule.",
        "expl": "'Neither' must pair with 'nor' (not 'or'), and under the proximity rule the verb agrees with the nearer subject 'clerks' (plural), requiring the plural verb 'were'."
    },
    {
        "topic": "sentence_structure",
        "q": "Which sentence demonstrates correct parallel structure?",
        "choices": [
            "The clerk is responsible for sorting files, encoding data, and answering calls.",
            "The clerk is responsible for sorting files, to encode data, and answering calls.",
            "The clerk is responsible for sorting files, data encoding, and to answer calls.",
            "The clerk is responsible to sort files, encoding data, and answer calls."
        ],
        "ans": "The clerk is responsible for sorting files, encoding data, and answering calls.",
        "expl": "Parallelism requires items in a series to share the same grammatical form: three gerund phrases ('sorting files', 'encoding data', and 'answering calls')."
    },
    {
        "topic": "sentence_structure",
        "q": "Which sentence avoids a dangling modifier?",
        "choices": [
            "After reviewing the budget report, the director approved the allocation.",
            "After reviewing the budget report, the allocation was approved.",
            "Reviewing the budget report, the signatures were quickly added.",
            "After reviewing the budget report, a new policy went into effect."
        ],
        "ans": "After reviewing the budget report, the director approved the allocation.",
        "expl": "The opening participial phrase 'After reviewing the budget report' must be followed immediately by the doer of the reviewing action—'the director'—not 'the allocation', 'signatures', or 'policy'."
    },
    {
        "topic": "sentence_structure",
        "q": "Choose the clearest and most concise formal sentence:",
        "choices": [
            "The committee submitted its final report before the Friday deadline.",
            "The committee, in a timely manner, submitted its final end report prior to Friday's deadline.",
            "It was submitted by the committee their final report before Friday.",
            "The final report was submitted by the committee prior to the deadline of Friday."
        ],
        "ans": "The committee submitted its final report before the Friday deadline.",
        "expl": "Formal written English prefers active voice ('The committee submitted...') and avoids redundancies like 'final end' or wordy passive phrasing."
    },
    {
        "topic": "sentence_structure",
        "q": "Which sentence uses the correct pronoun-antecedent agreement?",
        "choices": [
            "Every employee must submit his or her daily time record before Friday.",
            "Every employee must submit their daily time record before Friday.",
            "Each of the departments submitted their own budget proposals separately.",
            "Anyone who arrives late must sign their name in the logbook."
        ],
        "ans": "Every employee must submit his or her daily time record before Friday.",
        "expl": "In formal Civil Service grammar, 'Every employee', 'Each', and 'Anyone' are singular antecedents and pair strictly with singular pronouns ('his or her' / 'its') rather than plural 'their'."
    },
    {
        "topic": "sentence_structure",
        "q": "Identify the sentence that correctly punctuates an intervening non-essential phrase:",
        "choices": [
            "The regional director, along with two auditors, visits the field office monthly.",
            "The regional director along with two auditors visit the field office monthly.",
            "The regional director, along with two auditors visit the field office monthly.",
            "The regional director along with two auditors, visits the field office monthly."
        ],
        "ans": "The regional director, along with two auditors, visits the field office monthly.",
        "expl": "Parenthetical phrases introduced by 'along with' must be set off by a pair of commas and do not change the number of the singular subject ('The regional director'), which takes the singular verb 'visits'."
    },
    {
        "topic": "sentence_structure",
        "q": "Which sentence avoids a comma splice?",
        "choices": [
            "The audit ended on Tuesday; however, the formal report will be released next week.",
            "The audit ended on Tuesday, however, the formal report will be released next week.",
            "The audit ended on Tuesday, the formal report will be released next week.",
            "The audit ended on Tuesday however the formal report will be released next week."
        ],
        "ans": "The audit ended on Tuesday; however, the formal report will be released next week.",
        "expl": "Joining two independent clauses with a conjunctive adverb like 'however' requires a semicolon (or period) before 'however' and a comma after it—using only commas creates a comma splice."
    },
    {
        "topic": "sentence_structure",
        "q": "Choose the sentence with proper modifier placement:",
        "choices": [
            "The agency approved only the urgent requests during the first quarter.",
            "The agency only approved the urgent requests during the first quarter.",
            "During the first quarter, only the agency approved the urgent requests.",
            "The agency approved the urgent only requests during the first quarter."
        ],
        "ans": "The agency approved only the urgent requests during the first quarter.",
        "expl": "The limiting adverb 'only' should be placed immediately before the word or phrase it modifies ('the urgent requests') so the meaning is unambiguous."
    },
    {
        "topic": "sentence_structure",
        "q": "Which sentence uses the subjunctive mood correctly for a formal requirement?",
        "choices": [
            "The circular mandates that every division head submit a quarterly inventory.",
            "The circular mandates that every division head submits a quarterly inventory.",
            "The circular mandates that every division head submitted a quarterly inventory.",
            "The circular mandates that every division head will submits a quarterly inventory."
        ],
        "ans": "The circular mandates that every division head submit a quarterly inventory.",
        "expl": "Verbs of requirement or command ('mandates that', 'recommends that', 'insists that') take the subjunctive base verb ('submit') regardless of whether the subject ('every division head') is singular."
    },
    {
        "topic": "sentence_structure",
        "q": "Choose the sentence with correct comparative construction:",
        "choices": [
            "This year's budget allocation is larger than last year's allocation.",
            "This year's budget allocation is more larger than last year's.",
            "This year's budget allocation is larger than last year.",
            "This year's budget allocation is the largest of the two years."
        ],
        "ans": "This year's budget allocation is larger than last year's allocation.",
        "expl": "Comparisons must match equivalent things ('budget allocation' compared to 'last year's allocation', not 'last year' itself) and must avoid double comparatives ('more larger') or superlatives for two items."
    },

    # ==================== PARAGRAPH ORGANIZATION (All 10 items from 2026 PDF pp. 72-75 + CSE) ====================
    {
        "topic": "paragraph_org",
        "q": "Read the sentences carefully and answer the question below:\nA. The first procedure is that the bill passes through three readings on separate days.\nB. Otherwise, the bill will go back to the House from where it originated, and it will be deliberated upon again.\nC. If the President approves the bill, then it shall be deemed a law.\nD. A bill, before becoming a law, undergoes several procedures.\nE. On the third reading, the votes of the lawmakers shall be recorded and if the bill is approved, it goes to the President for approval or veto.\n\n1. What should be the FIRST sentence?",
        "choices": ["A", "B", "C", "D", "E"],
        "ans": "D",
        "expl": "Sentence D introduces the broad topic ('A bill, before becoming a law, undergoes several procedures'), acting as the general topic sentence before sentence A begins detailing 'The first procedure...'."
    },
    {
        "topic": "paragraph_org",
        "q": "Read the sentences carefully:\nA. The first procedure is that the bill passes through three readings on separate days.\nB. Otherwise, the bill will go back to the House from where it originated, and it will be deliberated upon again.\nC. If the President approves the bill, then it shall be deemed a law.\nD. A bill, before becoming a law, undergoes several procedures.\nE. On the third reading, the votes of the lawmakers shall be recorded and if the bill is approved, it goes to the President for approval or veto.\n\nWhat should be the FOURTH sentence?",
        "choices": ["A", "B", "C", "D", "E"],
        "ans": "C",
        "expl": "Following the chronological sequence: (1) D introduces the process -> (2) A explains the three readings -> (3) E explains the vote on the third reading and transmittal to the President -> (4) C states the outcome if the President approves the bill."
    },
    {
        "topic": "paragraph_org",
        "q": "Given sentences A–E about how a bill becomes a law (Order: D-A-E-C-B), if sentence F is added: 'It should be noted, however, that the President must communicate his veto within thirty days from receipt of the bill; otherwise, the bill is considered to have been approved by him.'\n\nWhat would the NEW order of the sentences be?",
        "choices": ["B-C-D-E-A-F", "D-B-A-F-C-E", "D-A-E-C-B-F", "A-B-C-D-E-F", "C-B-D-A-E-F"],
        "ans": "D-A-E-C-B-F",
        "expl": "D introduces the legislative process, A describes the three readings, E sends the approved bill to the President, C gives presidential approval, B explains what happens if vetoed ('Otherwise...'), and F adds the 30-day constitutional deadline on the veto."
    },
    {
        "topic": "paragraph_org",
        "q": "Read the sentences carefully:\nA. Learning to listen is one way of keeping friends.\nB. Although listening can really be very tiring on the listener, it may, on the other hand, be comforting to the speaker.\nC. So learn how to listen, and gain more friends.\nD. We also show that we care about what goes on in their lives.\nE. By listening, we show our friends that they are important to us.\n\nWhat should be the THIRD sentence?",
        "choices": ["A", "B", "C", "D", "E"],
        "ans": "D",
        "expl": "Look at the pronoun and transition clues: (1) A introduces listening to keep friends -> (2) E explains 'By listening, we show our friends...' -> (3) D adds 'We also show that we care...' -> (4) B contrasts with 'Although listening...' -> (5) C concludes with 'So learn how to listen...'."
    },
    {
        "topic": "paragraph_org",
        "q": "Using the same paragraph on listening and friendship:\nA. Learning to listen is one way of keeping friends.\nB. Although listening can really be very tiring on the listener, it may, on the other hand, be comforting to the speaker.\nC. So learn how to listen, and gain more friends.\nD. We also show that we care about what goes on in their lives.\nE. By listening, we show our friends that they are important to us.\n\nWhat should be the FOURTH sentence?",
        "choices": ["A", "B", "C", "D", "E"],
        "ans": "B",
        "expl": "After establishing the benefits of listening in A, E, and D, sentence B introduces a realistic concession ('Although listening can really be very tiring...') right before the concluding call to action in C."
    },
    {
        "topic": "paragraph_org",
        "q": "Read the sentences carefully:\nA. Hence, it can be said that the President really has a lot of duties and responsibilities.\nB. He has control over department secretaries and can overrule their decisions.\nC. Furthermore, the President exercises veto power over bills passed by the Congress.\nD. Lastly, he is the Chief Executive, executing the laws and rules of the country.\nE. The President in a presidential system is the Head of the State and the Head of Government.\n\nWhat should be the SECOND sentence?",
        "choices": ["A", "B", "C", "D", "E"],
        "ans": "B",
        "expl": "Sentence E introduces the President's role as Head of State and Government. Sentence B follows immediately to detail his first major executive power ('He has control over department secretaries...'), before C ('Furthermore...') and D ('Lastly...')."
    },
    {
        "topic": "paragraph_org",
        "q": "Using the same paragraph on the President's powers:\nA. Hence, it can be said that the President really has a lot of duties and responsibilities.\nB. He has control over department secretaries and can overrule their decisions.\nC. Furthermore, the President exercises veto power over bills passed by the Congress.\nD. Lastly, he is the Chief Executive, executing the laws and rules of the country.\nE. The President in a presidential system is the Head of the State and the Head of Government.\n\nWhat should be the LAST sentence?",
        "choices": ["A", "B", "C", "D", "E"],
        "ans": "A",
        "expl": "Sentence A begins with the concluding transition 'Hence, it can be said...', summarizing the preceding list of executive duties (B, C, D) as the closing sentence."
    },
    {
        "topic": "paragraph_org",
        "q": "Read the sentences carefully:\nA. Not only that, paying taxes also means the government will no longer need to acquire loans to fill the budget deficit.\nB. Every citizen should lend a hand in pursuing economic progress.\nC. One way to do it is to pay one's taxes correctly.\nD. Paying correct taxes results in increased revenues that the government uses for infrastructure and other projects.\nE. So be a good citizen and pay your taxes correctly.\n\nWhat should be the SECOND sentence?",
        "choices": ["A", "B", "C", "D", "E"],
        "ans": "C",
        "expl": "Sentence B states the broad theme ('pursuing economic progress'). Sentence C immediately answers how to achieve it ('One way to do it is to pay one's taxes correctly'), making C the second sentence."
    },
    {
        "topic": "paragraph_org",
        "q": "Using the same paragraph on paying taxes:\nA. Not only that, paying taxes also means the government will no longer need to acquire loans to fill the budget deficit.\nB. Every citizen should lend a hand in pursuing economic progress.\nC. One way to do it is to pay one's taxes correctly.\nD. Paying correct taxes results in increased revenues that the government uses for infrastructure and other projects.\nE. So be a good citizen and pay your taxes correctly.\n\nWhat should be the FOURTH sentence?",
        "choices": ["A", "B", "C", "D", "E"],
        "ans": "A",
        "expl": "After B -> C -> D ('Paying correct taxes results in increased revenues...'), sentence A adds a secondary benefit using 'Not only that...', making A the fourth sentence right before the closing call E."
    },
    {
        "topic": "paragraph_org",
        "q": "Based on the paragraph explaining how every citizen's payment of taxes increases government revenues and reduces budget deficits for economic progress, what is the most appropriate TITLE?",
        "choices": [
            "Economic Progress",
            "A Citizen's Duty",
            "Taxing the Economy",
            "Taxes and Economic Progress",
            "Lend a Hand for Progress"
        ],
        "ans": "Taxes and Economic Progress",
        "expl": "A strong title must capture both core concepts discussed throughout the paragraph: paying 'Taxes' (sentences A, C, D, E) and achieving 'Economic Progress' (sentence B)."
    },

    # ==================== READING COMPREHENSION (From 2026 PDF pp. 84-91) ====================
    {
        "topic": "reading_comp",
        "q": "Passage: \"Virtue, then, is the mean between two vices – the vice arising from excess and the one proceeding from defect. Virtue finds and chooses that which is the mean in both emotion and action.\" — Aristotle\n\nWhat is the 'golden mean' identified by Aristotle?",
        "choices": ["Virtue", "Vice", "Emotion", "Action"],
        "ans": "Virtue",
        "expl": "The first sentence directly defines the subject: 'Virtue, then, is the mean between two vices', explicitly identifying Virtue as the golden mean."
    },
    {
        "topic": "reading_comp",
        "q": "Passage: \"All animals wage perpetual war; every species is born to devour another. Not one, not even sheep or doves, that does not swallow a prodigious number of invisible creatures. Males make war for the females, like Menelaus and Paris. Air, earth, water, are fields of carnage. God having given reason to men, this reason might teach them not to emulate the brutes, particularly when nature has provided them neither with arms to kill their fellows nor with a desire for their blood. Can there be anything more horrible in all nature?\" — Voltaire\n\nWhich reason does the passage give for why there is war?",
        "choices": [
            "Desire for what others have.",
            "To exact revenge for a wrongdoing.",
            "To fight over women.",
            "To prove that one's race is better than another."
        ],
        "ans": "To fight over women.",
        "expl": "Voltaire explicitly writes: 'Males make war for the females, like Menelaus and Paris', directly giving fighting over women as the stated reason."
    },
    {
        "topic": "reading_comp",
        "q": "Passage (Voltaire on War): \"Air, earth, water, are fields of carnage... Can there be anything more horrible in all nature?\"\n\nWhat is the author's stand on war?",
        "choices": [
            "It is horrible.",
            "It is important.",
            "It is a means to control population.",
            "It is a natural product of man's reason."
        ],
        "ans": "It is horrible.",
        "expl": "Voltaire ends the selection with the rhetorical question 'Can there be anything more horrible in all nature?', clearly expressing that war is horrible."
    },
    {
        "topic": "reading_comp",
        "q": "Passage (Voltaire on War): \"All animals wage perpetual war... Air, earth, water, are fields of carnage...\"\n\nWhat is the best title for the selection?",
        "choices": [
            "War",
            "The Products of War",
            "The Need for War",
            "The Elements of War"
        ],
        "ans": "War",
        "expl": "The passage discusses the universal nature and horror of 'War' directly across every sentence without focusing strictly on its products, need, or technical elements."
    },
    {
        "topic": "reading_comp",
        "q": "Passage (Voltaire): What does the statement \"All animals wage perpetual war...\" mean in context?",
        "choices": [
            "All war never ends.",
            "There is always some kind of war occurring somewhere.",
            "Only animals and not humans engage in war.",
            "All animals make war all the time without stopping."
        ],
        "ans": "There is always some kind of war occurring somewhere.",
        "expl": "Voltaire illustrates 'perpetual war' across species and environments ('Air, earth, water') to show that conflict among living things is constantly occurring in nature."
    },
    {
        "topic": "reading_comp",
        "q": "Passage (Henry Wadsworth Longfellow, 'A Psalm of Life'):\n\"Tell me not in mournful numbers, / Life is but an empty dream! — / For the soul is dead that slumbers, / And things are not what they seem. / Life is real! Life is earnest! / And the grave is not its goal;\"\n\nWhat is the poet's view on life?",
        "choices": [
            "Life is empty.",
            "Life is lonely.",
            "Life is an empty dream.",
            "Life is not an empty dream."
        ],
        "ans": "Life is not an empty dream.",
        "expl": "Longfellow opens by rejecting the mournful claim ('Tell me not... Life is but an empty dream!') and immediately affirms 'Life is real! Life is earnest!'."
    },
    {
        "topic": "reading_comp",
        "q": "Passage ('A Psalm of Life'): \"Life is real! Life is earnest! / And the grave is not its goal;\"\n\nWhat is the antecedent of the pronoun 'its' in the line \"And the grave is not its goal\"?",
        "choices": ["dream", "life", "real", "earnest"],
        "ans": "life",
        "expl": "Grammar & Context: 'Its' refers back to the noun 'Life' in the preceding line ('Life is real! Life is earnest!'), meaning the grave is not life's goal."
    },
    {
        "topic": "reading_comp",
        "q": "Passage ('A Psalm of Life'): \"Not enjoyment, and not sorrow, / Is our destined end or way; / But to act that each tomorrow / Find us farther than today.\"\n\nAccording to the author, what should be our goal in life?",
        "choices": [
            "To enjoy each moment",
            "To act and continually improve our life day by day",
            "To beat sorrow",
            "To die happily"
        ],
        "ans": "To act and continually improve our life day by day",
        "expl": "Longfellow states our purpose is neither mere enjoyment nor sorrow, 'But to act that each tomorrow / Find us farther than today'—meaning purposeful action and daily progress."
    },
    {
        "topic": "reading_comp",
        "q": "Poem ('Dreams' by Langston Hughes):\n\"Hold fast to dreams / For if dreams die / Life is a broken-winged bird / That cannot fly.\"\n\nWhat figure of speech did the author use in comparing life without dreams to a broken-winged bird?",
        "choices": ["Simile", "Hyperbole", "Metaphor", "Irony"],
        "ans": "Metaphor",
        "expl": "Saying 'Life IS a broken-winged bird' makes a direct comparison between two unlike things without using 'like' or 'as', which is the definition of a metaphor."
    },
    {
        "topic": "reading_comp",
        "q": "Passage (Norman Vincent Peale on Criticism): \"Only two things in life are certain, death and taxes. But there is one other unpleasant certainty: criticism. No one escapes it entirely... You can defend yourself against unkind critics by learning to control your emotional reactions... But in the last analysis, your best defense is your own day-to-day conduct. It is keeping your moral standards high.\"\n\nAccording to the author, what is a person's BEST defense against criticism?",
        "choices": [
            "A person's ability to counter-criticize",
            "One's ability to turn a deaf ear",
            "One's day-to-day conduct",
            "One's controlled anger"
        ],
        "ans": "One's day-to-day conduct",
        "expl": "The text explicitly states: 'But in the last analysis, your best defense is your own day-to-day conduct. It is keeping your moral standards high.'"
    },
    {
        "topic": "reading_comp",
        "q": "Passage (Peale on Criticism): \"As Disraeli once remarked, 'It is much easier to be critical than correct' – so there will always be plenty of critics in the world.\"\n\nWhy is it easier to be critical than correct?",
        "choices": [
            "Because it is easier to find a flaw in someone else.",
            "Because it is easier to control another person's opinion.",
            "Because most critics are never mistaken.",
            "Because people prefer praising others."
        ],
        "ans": "Because it is easier to find a flaw in someone else.",
        "expl": "Disraeli's statement contrasts pointing out faults ('being critical') with actually achieving accuracy or doing something right ('being correct'), because fault-finding requires less effort."
    },
    {
        "topic": "reading_comp",
        "q": "Passage (Biology of Hair Growth): \"Hair goes on growing after a person dies because the cells of the body go on working until they have exhausted their fuel supply. The hair grows upwards from the bottom of the follicle by multiplication of the soft cells... The soft cells at the base of the follicle need nourishment brought by the bloodstream.\"\n\nWhy can hair and nails appear to keep growing briefly after death?",
        "choices": [
            "The dead body continuously creates fresh blood circulation.",
            "Existing cells continue working until their stored fuel supply is exhausted.",
            "Skin tightens permanently so cells multiply endlessly.",
            "Hair and nails do not use biological cells."
        ],
        "ans": "Existing cells continue working until their stored fuel supply is exhausted.",
        "expl": "The first sentence directly explains this phenomenon: 'the cells of the body go on working until they have exhausted their fuel supply.'"
    },
    {
        "topic": "reading_comp",
        "q": "Passage (Biology of Hair Growth): Based on the passage, what happens to the soft cells at the base of the follicle if no nourishment reaches them?",
        "choices": [
            "They would stop multiplying.",
            "They would produce white hair immediately.",
            "They would grow downward instead of upward.",
            "They would accelerate cell division."
        ],
        "ans": "They would stop multiplying.",
        "expl": "The passage notes that soft cells multiply to grow hair and 'need the nourishment brought to them... by the bloodstream'; without nourishment, cellular multiplication stops."
    },
    {
        "topic": "reading_comp",
        "q": "Passage (Epicureanism): \"For the Epicurean, the universe was chaotic and anarchic, composed of atoms and the void... The aim of life therefore was pleasure, the pursuit of which brought about happiness, the final end... Above all, the aim was absence of pain and achievement of peace of mind, obtained personally by self-control and the limitation of desires as far as possible to those that were strictly necessary.\"\n\nWhich of the following is NOT a belief of the Epicureans?",
        "choices": [
            "There should be no limit to man's desires.",
            "Man should exercise restraint and self-control.",
            "Happiness is the ultimate goal of life.",
            "Knowledge comes from sense perception and observation."
        ],
        "ans": "There should be no limit to man's desires.",
        "expl": "The passage explicitly contradicts that choice: Epicurean peace of mind is achieved by 'self-control, the mastery and limitation of desires... to strictly necessary'."
    },
]
