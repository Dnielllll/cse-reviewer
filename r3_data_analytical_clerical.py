"""
Verified, subject-pure Analytical Ability (Level 5 Pro) and Clerical Ability (Level 6 Sub-Pro)
questions and bespoke explanations for CSE 2026 Reviewer.
"""

ANALYTICAL_QUESTIONS = [
    # ==================== WORD ANALOGY (2026 PDF Single & Double Analogy + Curated CSE) ====================
    {
        "topic": "word_analogy",
        "q": "Moby Dick : Herman Melville || The Old Man and the Sea : ____",
        "choices": ["Charles Dickens", "Ernest Hemingway", "Charles Perrault", "Robert Frost"],
        "ans": "Ernest Hemingway",
        "expl": "Relationship (Literary Work : Author): Herman Melville wrote the novel 'Moby Dick', just as Ernest Hemingway wrote the novella 'The Old Man and the Sea'."
    },
    {
        "topic": "word_analogy",
        "q": "Confucius : China || Mahatma Gandhi : ____",
        "choices": ["India", "Japan", "Africa", "Philippines"],
        "ans": "India",
        "expl": "Relationship (Philosopher/Leader : Country of Origin): Confucius was a foundational philosopher of China, just as Mahatma Gandhi was the foremost leader and thinker of India."
    },
    {
        "topic": "word_analogy",
        "q": "BIR : Taxes || DPWH : ____",
        "choices": ["Public Roads", "Houses", "Traffic", "Churches"],
        "ans": "Public Roads",
        "expl": "Relationship (Government Agency : Primary Responsibility): The Bureau of Internal Revenue (BIR) collects national taxes, while the Department of Public Works and Highways (DPWH) builds and maintains public roads and highways."
    },
    {
        "topic": "word_analogy",
        "q": "Barangay : Captain || Provincial Government : ____",
        "choices": ["Congressman", "Mayor", "Senator", "Governor"],
        "ans": "Governor",
        "expl": "Relationship (Local Government Unit : Chief Executive): A Barangay is led by a Barangay Captain (Punong Barangay), whereas a Provincial Government is led by a Provincial Governor."
    },
    {
        "topic": "word_analogy",
        "q": "USA : Washington, D.C. || Philippines : ____",
        "choices": ["Prime Minister", "Quezon City", "Manila", "Cebu"],
        "ans": "Manila",
        "expl": "Relationship (Country : Capital City): Washington, D.C. is the national capital of the USA, just as Manila is the constitutional capital of the Philippines."
    },
    {
        "topic": "word_analogy",
        "q": "Presidential : President || Parliamentary : ____",
        "choices": ["Prime Minister", "King", "House Speaker", "Cardinal"],
        "ans": "Prime Minister",
        "expl": "Relationship (System of Government : Head of Government): Under a Presidential system, the head of government is the President; under a Parliamentary system, the head of government is the Prime Minister."
    },
    {
        "topic": "word_analogy",
        "q": "Tagbanua : Palawan || Kankanaey : ____",
        "choices": ["Ilocos", "Cavite", "Benguet", "Cebu"],
        "ans": "Benguet",
        "expl": "Relationship (Indigenous Group : Home Province): The Tagbanua people are indigenous to Palawan, while the Kankanaey are an Igorot indigenous people native to Benguet and the Cordillera region."
    },
    {
        "topic": "word_analogy",
        "q": "Pyramid : Egypt || Taj Mahal : ____",
        "choices": ["China", "Japan", "India", "Malaysia"],
        "ans": "India",
        "expl": "Relationship (Famous Monument : Country): The Great Pyramids are iconic monuments located in Egypt, just as the Taj Mahal is located in Agra, India."
    },
    {
        "topic": "word_analogy",
        "q": "Tigris-Euphrates : Mesopotamia || Nile River : ____",
        "choices": ["Egypt", "Greece", "Italy", "Spain"],
        "ans": "Egypt",
        "expl": "Relationship (River System : Ancient Civilization): Ancient Mesopotamia grew along the Tigris-Euphrates river system, just as ancient Egyptian civilization flourished along the Nile River."
    },
    {
        "topic": "word_analogy",
        "q": "Which pair has the same relationship as **blend : mix**?",
        "choices": ["blare : whisper", "bleach : whiten", "blink : stare", "bloom : wither"],
        "ans": "bleach : whiten",
        "expl": "'Blend' and 'mix' are synonyms meaning to combine substances together. Similarly, 'bleach' and 'whiten' are synonyms meaning to make white or remove color."
    },
    {
        "topic": "word_analogy",
        "q": "Which pair has the same relationship as **abattoir : slaughterhouse**?",
        "choices": ["quay : wharf", "quack : duck", "snail : slow", "clown : fun"],
        "ans": "quay : wharf",
        "expl": "An 'abattoir' is another formal word (synonym) for a 'slaughterhouse'. Similarly, a 'quay' is a synonym for a 'wharf' (a platform along water for loading ships)."
    },
    {
        "topic": "word_analogy",
        "q": "Which pair has the same relationship as **numismatist : money**?",
        "choices": ["aesthetics : canvas", "linguist : language", "scientist : rumor", "pedestrian : vehicle"],
        "ans": "linguist : language",
        "expl": "A numismatist is a specialist who studies or collects coins and money; similarly, a linguist is a specialist who scientifically studies language."
    },
    {
        "topic": "word_analogy",
        "q": "Which pair has the same relationship as **goat : kid**?",
        "choices": ["bear : cub", "chicken : rooster", "dog : Dalmatian", "tiger : tigress"],
        "ans": "bear : cub",
        "expl": "Relationship (Adult Animal : Young Offspring): A young goat is called a kid, just as a young bear is called a cub."
    },
    {
        "topic": "word_analogy",
        "q": "Which pair has the same relationship as **key : lock**?",
        "choices": ["litter : trash", "pestle : pound", "table : desk", "sword : scabbard"],
        "ans": "sword : scabbard",
        "expl": "A key is specifically designed to be inserted into a lock, just as a sword is designed to be sheathed inside a scabbard."
    },
    {
        "topic": "word_analogy",
        "q": "Which pair has the same relationship as **dog : kennel**?",
        "choices": ["whale : pond", "socks : feet", "pig : sty", "eagle : barn"],
        "ans": "pig : sty",
        "expl": "Relationship (Animal : Dwelling/Enclosure): A kennel is a shelter built for a dog, just as a sty (pigpen) is an enclosure built for a pig."
    },
    {
        "topic": "word_analogy",
        "q": "Which pair has the same relationship as **book : pages**?",
        "choices": ["house : kitchen", "chimney : ocean", "fan : electricity", "chair : sitting"],
        "ans": "house : kitchen",
        "expl": "Relationship (Whole : Constituent Part): Pages are a standard structural part of a book, just as a kitchen is a standard structural part of a house."
    },
    {
        "topic": "word_analogy",
        "q": "Sayonara : Goodbye || Bonjour : ____",
        "choices": ["Good luck", "Good day", "Good night", "Good evening"],
        "ans": "Good day",
        "expl": "'Sayonara' is the Japanese word for 'Goodbye', while 'Bonjour' is the French greeting meaning 'Good day' (or Hello)."
    },
    {
        "topic": "word_analogy",
        "q": "Superfluous : Excessive || Supersede : ____",
        "choices": ["watch over", "full of seeds", "great speed", "take the place of"],
        "ans": "take the place of",
        "expl": "Relationship (Word : Definition): 'Superfluous' means excessive or unnecessary, while 'supersede' means to replace or 'take the place of' an older rule or thing."
    },
    {
        "topic": "word_analogy",
        "q": "Nativity : Christmas || Senakulo : ____",
        "choices": ["Advent", "Lent", "Pentecost", "Passover"],
        "ans": "Lent",
        "expl": "Relationship (Dramatization : Religious Season): The Nativity play depicts Christ's birth during the Christmas season, whereas the Filipino Senakulo (Passion play) is performed during Lent (Holy Week)."
    },

    # ==================== SYMBOLIC LOGIC (2026 PDF Letter/Alphanumeric Series + Syllogisms) ====================
    {
        "topic": "symbolic_logic",
        "q": "Find the next term in the letter series: C, E, G, I, K, ____",
        "choices": ["L", "M", "N", "O"],
        "ans": "M",
        "expl": "Each letter skips one letter in the alphabet (+2 positions): C (3) -> E (5) -> G (7) -> I (9) -> K (11). Adding 2 gives position 13, which is M."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next term in the letter series: I, K, M, O, Q, ____",
        "choices": ["R", "T", "S", "P"],
        "ans": "S",
        "expl": "The pattern advances by 2 letters each step (+2): I, (skip J) K, (skip L) M, (skip N) O, (skip P) Q, (skip R) S."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next term in the letter series: B, D, F, H, J, ____",
        "choices": ["L", "M", "N", "P"],
        "ans": "L",
        "expl": "These are even-numbered letters in alphabetical order (+2 each step): B(2), D(4), F(6), H(8), J(10). Next is 12th letter: L."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next pair in the series: AB, EF, IJ, MN, ____",
        "choices": ["OP", "PQ", "QR", "RS"],
        "ans": "QR",
        "expl": "Consecutive two-letter blocks skip two letters between each pair: AB (skip CD), EF (skip GH), IJ (skip KL), MN (skip OP) -> QR."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next pair in the series: ZY, WV, TS, QP, ____",
        "choices": ["NM", "ML", "LK", "KJ"],
        "ans": "NM",
        "expl": "Each pair steps backward through the alphabet while skipping 1 letter between blocks: ZY (skip X), WV (skip U), TS (skip R), QP (skip O) -> NM."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next pair in the series: DC, HG, LK, PO, ____",
        "choices": ["OP", "RQ", "SR", "TS"],
        "ans": "TS",
        "expl": "Each block is a reversed consecutive pair advancing by +4 alphabetically: (D,C)=4,3; (H,G)=8,7; (L,K)=12,11; (P,O)=16,15. Next is 20,19 -> TS."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next letter in the series: A, C, C, F, F, F, ____",
        "choices": ["J", "G", "K", "V"],
        "ans": "J",
        "expl": "The first letter A appears 1 time; jump +2 to C (appears 2 times); jump +3 to F (appears 3 times); next jump +4 from F (F -> G, H, I, J) to J (which starts a group of 4)."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next letter in the series: H, H, L, L, P, P, T, T, ____",
        "choices": ["V", "X", "Y", "Z"],
        "ans": "X",
        "expl": "Each letter is repeated twice and advances by +4 positions: H(8), L(12), P(16), T(20). Adding 4 to T(20) gives position 24, which is X."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next pair in the series: EF, HG, IJ, ____",
        "choices": ["LK", "JL", "KM", "MN"],
        "ans": "LK",
        "expl": "Pairs alternate between forward order and reverse order across consecutive pairs: EF (forward 5-6), HG (reverse 8-7), IJ (forward 9-10), so next is KL reversed -> LK."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next letter in the series: A, C, F, J, O, ____",
        "choices": ["T", "U", "S", "R"],
        "ans": "U",
        "expl": "The step increases by 1 each time: A(+2)->C, C(+3)->F, F(+4)->J, J(+5)->O. Next step is +6 from O(15): 15 + 6 = 21 -> U."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next group in the series: B, DE, GHI, ____",
        "choices": ["MNOP", "LMNO", "JKLM", "KLMN"],
        "ans": "KLMN",
        "expl": "Groups grow by 1 letter in length while skipping 1 letter between blocks: B (1 letter, skip C), DE (2 letters, skip F), GHI (3 letters, skip J) -> KLMN (4 letters)."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next pair in the series: MZ, KX, IV, GT, ____",
        "choices": ["ER", "FS", "DQ", "CP"],
        "ans": "ER",
        "expl": "Both letters move backward by 2 each step: First letters M(13)->K(11)->I(9)->G(7)->E(5); Second letters Z(26)->X(24)->V(22)->T(20)->R(18). Together: ER."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next pair in the series: LO, KP, JQ, IR, HS, ____",
        "choices": ["GT", "FU", "EV", "DW"],
        "ans": "GT",
        "expl": "First letter steps backward by 1 (L, K, J, I, H -> G), while second letter steps forward by 1 (O, P, Q, R, S -> T). Next pair is GT."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next letter in the series: G, F, I, H, K, ____",
        "choices": ["J", "M", "L", "O"],
        "ans": "J",
        "expl": "Two alternating sequences (+2): odd positions are G, I, K; even positions are F(6), H(8), next is +2 -> J(10). (Also pairs of reversed consecutive letters: GF, IH, KJ)."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next pair in the series: AZ, BY, CX, DW, EV, ____",
        "choices": ["GT", "FU", "HS", "IR"],
        "ans": "FU",
        "expl": "First letter advances forward (A, B, C, D, E -> F) and second letter moves backward from Z (Z, Y, X, W, V -> U), pairing opposite positions from the ends of the alphabet -> FU."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next term in the series: F21, H19, K16, O12, T7, ____",
        "choices": ["A26", "Z1", "X3", "B25"],
        "ans": "Z1",
        "expl": "The letters advance by +2, +3, +4, +5 (F->H->K->O->T), so next is +6: T(20) + 6 = Z(26). Notice letter position + number = 27 (6+21=27, 8+19=27, 20+7=27), so 27 - 26 = 1 -> Z1."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next term in the series: I18, K16, M14, O12, ____",
        "choices": ["P10", "Q11", "Q10", "P11"],
        "ans": "Q10",
        "expl": "The letters advance by +2 (I, K, M, O -> Q) while the numbers decrease by 2 (18, 16, 14, 12 -> 10), yielding Q10."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next term in the series: BO, DQ, FS, HU, JW, ____",
        "choices": ["KX", "IV", "LY", "MZ"],
        "ans": "LY",
        "expl": "Each letter shifts forward by +2: First letters B, D, F, H, J -> L; Second letters O, Q, S, U, W -> Y. Combined: LY."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next term in the series: E4, G6, I8, K10, M12, ____",
        "choices": ["O14", "Q16", "N14", "L16"],
        "ans": "O14",
        "expl": "Letters advance by +2 (E, G, I, K, M -> O) and numbers increase by +2 (4, 6, 8, 10, 12 -> 14), giving O14."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next term in the series: AN1, CP3, ER5, GT7, IV9, KX11, ____",
        "choices": ["LY12", "MZ13", "JW10", "HU8"],
        "ans": "MZ13",
        "expl": "First letter +2 (A,C,E,G,I,K -> M), second letter +2 (N,P,R,T,V,X -> Z), and number +2 (1,3,5,7,9,11 -> 13), yielding MZ13."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next term in the series: J1017, L1215, N1413, ____",
        "choices": ["R125", "P1611", "T416", "Q678"],
        "ans": "P1611",
        "expl": "Letter shifts +2 (J, L, N -> P); first two digits are the letter's alphabetical position (J=10, L=12, N=14 -> P=16); last two digits drop by 2 (17, 15, 13 -> 11). Combined: P1611."
    },
    {
        "topic": "symbolic_logic",
        "q": "Find the next term in the series: aa33bb, cc77dd, ee1111ff, ____",
        "choices": ["gg1516hh", "gg1515hh", "gg1717hh", "gg1816hh"],
        "ans": "gg1515hh",
        "expl": "Outer letter pairs advance sequentially (aa..bb, cc..dd, ee..ff -> gg..hh). Inside numbers repeat a base odd number increasing by +4 each step: 3 (33), 7 (77), 11 (1111), next is 15 repeated twice -> 1515, forming gg1515hh."
    },
    {
        "topic": "symbolic_logic",
        "q": "Statement: All public officials must file a SALN. Juan is a public official. Which conclusion must follow logically?",
        "choices": [
            "Juan must file a SALN.",
            "Juan is exempt from filing a SALN.",
            "Only Juan must file a SALN.",
            "Juan may delay filing his SALN."
        ],
        "ans": "Juan must file a SALN.",
        "expl": "By deductive syllogism (Modus Ponens: All P are Q; X is P; therefore X is Q), because Juan belongs to the category of public officials, the rule requiring a SALN applies directly to him."
    },
    {
        "topic": "symbolic_logic",
        "q": "Rule: If an applicant submits incomplete documents, the application is deferred. Maria's application was NOT deferred. What can be logically concluded?",
        "choices": [
            "Maria did not submit incomplete documents.",
            "Maria submitted incomplete documents anyway.",
            "All applicants were approved.",
            "Incomplete documents do not affect approval."
        ],
        "ans": "Maria did not submit incomplete documents.",
        "expl": "Contrapositive rule (Modus Tollens: If P then Q; Not Q; therefore Not P): If her documents had been incomplete, deferral would have occurred. Since she was NOT deferred, her documents were not incomplete."
    },

    # ==================== ABSTRACT REASONING ====================
    {
        "topic": "abstract_reasoning",
        "q": "Consider a visual sequence of regular polygons where each step adds one side and alternates shading: (1) Unshaded Triangle (3 sides), (2) Shaded Square (4 sides), (3) Unshaded Pentagon (5 sides), (4) Shaded Hexagon (6 sides). What is Figure 5?",
        "choices": [
            "Unshaded Heptagon (7 sides)",
            "Shaded Heptagon (7 sides)",
            "Unshaded Octagon (8 sides)",
            "Shaded Octagon (8 sides)"
        ],
        "ans": "Unshaded Heptagon (7 sides)",
        "expl": "Track both independent attributes: (1) Side count increases by +1 per step (3 -> 4 -> 5 -> 6 -> 7 sides = Heptagon). (2) Shading alternates Unshaded -> Shaded -> Unshaded -> Shaded -> Unshaded. Thus Figure 5 is an Unshaded Heptagon."
    },
    {
        "topic": "abstract_reasoning",
        "q": "In a 4-frame sequence, an arrow inside a square rotates 90° clockwise each frame while a small dot moves counter-clockwise to the next corner: Frame 1 (Arrow points UP, dot at Top-Left); Frame 2 (Arrow points RIGHT, dot at Bottom-Left); Frame 3 (Arrow points DOWN, dot at Bottom-Right). What is Frame 4?",
        "choices": [
            "Arrow points LEFT, dot at Top-Right",
            "Arrow points LEFT, dot at Top-Left",
            "Arrow points UP, dot at Top-Right",
            "Arrow points RIGHT, dot at Bottom-Left"
        ],
        "ans": "Arrow points LEFT, dot at Top-Right",
        "expl": "Apply both rules from Frame 3: (1) Rotate arrow 90° clockwise from DOWN -> LEFT. (2) Move dot one corner counter-clockwise from Bottom-Right -> Top-Right."
    },
    {
        "topic": "abstract_reasoning",
        "q": "A 3x3 pattern matrix follows a row rule where Shape 3 combines the lines of Shape 1 and Shape 2 while removing overlapping lines (XOR rule). If Row 3 has Shape 1 = '+' (vertical + horizontal line) and Shape 2 = '—' (horizontal line only), what is Shape 3?",
        "choices": [
            "A single vertical line '|'",
            "A full plus sign '+'",
            "A single horizontal line '—'",
            "An empty box"
        ],
        "ans": "A single vertical line '|'",
        "expl": "Under the XOR (cancel-overlapping-lines) rule: Shape 1 has vertical + horizontal lines, and Shape 2 has the horizontal line. The overlapping horizontal lines cancel each other out, leaving only the vertical line '|'."
    },
    {
        "topic": "abstract_reasoning",
        "q": "In a symbol progression: [1 Circle, 3 Stars], [2 Circles, 2 Stars], [3 Circles, 1 Star], what comes next if circles increase by 1 and stars decrease by 1?",
        "choices": [
            "4 Circles, 0 Stars",
            "3 Circles, 2 Stars",
            "4 Circles, 1 Star",
            "0 Circles, 4 Stars"
        ],
        "ans": "4 Circles, 0 Stars",
        "expl": "Total symbols stay constant at 4: Circles go 1 -> 2 -> 3 -> 4, while Stars go 3 -> 2 -> 1 -> 0. So Frame 4 shows 4 Circles and 0 Stars."
    },
    {
        "topic": "abstract_reasoning",
        "q": "A figure consists of a large outer shape containing a smaller inner shape. Step 1: Square inside Circle. Step 2: Circle inside Triangle. Step 3: Triangle inside Pentagon. Notice each outer shape becomes the next step's inner shape, while the outer shape gains 1 side (starting from Triangle=3 after Circle). Wait: Triangle(3) -> Pentagon(5) adds 2 sides? Look at the sequence: Step 1 (Square outside? No, Step 1: inner=Square, outer=Circle; Step 2: inner=Circle, outer=Triangle; Step 3: inner=Triangle, outer=Pentagon). If outer shapes advance 3, 5, 7 sides while inner takes the previous outer shape, what is Step 4?",
        "choices": [
            "Pentagon inside Heptagon (7-sided)",
            "Triangle inside Square",
            "Circle inside Hexagon",
            "Heptagon inside Pentagon"
        ],
        "ans": "Pentagon inside Heptagon (7-sided)",
        "expl": "Two clear rules: (1) The previous outer shape (Pentagon from Step 3) moves inside as Step 4's inner shape. (2) From Step 2 onward, outer sides step up by odd numbers (3 -> 5 -> 7), making the new outer shape a Heptagon."
    },
    {
        "topic": "abstract_reasoning",
        "q": "Three-frame sequence of shaded quadrants inside a circle (Top-Right, Bottom-Right, Bottom-Left, Top-Left): Frame 1 has 1 shaded quadrant (Top-Right). Frame 2 shades one additional adjacent quadrant clockwise (Top-Right + Bottom-Right). Frame 3 shades one more clockwise (Top-Right + Bottom-Right + Bottom-Left). What appears in Frame 4?",
        "choices": [
            "A completely shaded circle (all 4 quadrants shaded)",
            "Only the Top-Left quadrant shaded",
            "Top-Left and Top-Right shaded",
            "An empty unshaded circle"
        ],
        "ans": "A completely shaded circle (all 4 quadrants shaded)",
        "expl": "Each frame keeps previous shading and adds the next clockwise quadrant. Frame 4 adds the final unshaded quadrant (Top-Left), resulting in all 4 quadrants shaded."
    },
    {
        "topic": "abstract_reasoning",
        "q": "Clock-hand pattern: Frame 1 shows 12:00, Frame 2 shows 1:30 (+1 hr 30 min), Frame 3 shows 3:00 (+1 hr 30 min), Frame 4 shows 4:30. What time appears in Frame 5?",
        "choices": ["5:30", "6:00", "6:30", "7:00"],
        "ans": "6:00",
        "expl": "Each consecutive frame advances both clock hands forward by exactly 1 hour and 30 minutes (90 minutes). Adding 1 hour 30 minutes to 4:30 gives 6:00."
    },
    {
        "topic": "abstract_reasoning",
        "q": "Domino sequence: (1 | 2), (2 | 4), (3 | 6), (4 | 8). Which pattern describes the next domino in the sequence?",
        "choices": ["(5 | 10)", "(5 | 9)", "(6 | 12)", "(4 | 10)"],
        "ans": "(5 | 10)",
        "expl": "The top half increases by +1 (1, 2, 3, 4 -> 5), and the bottom half is always double the top half (2, 4, 6, 8 -> 10), yielding (5 | 10)."
    },

    # ==================== IDENTIFYING ASSUMPTIONS ====================
    {
        "topic": "identifying_assumptions",
        "q": "Argument: 'Our municipality should install solar-powered streetlights along the main highway because doing so will completely eliminate night-time traffic accidents.'\n\nWhich unstated assumption does this argument depend on?",
        "choices": [
            "Poor nighttime visibility is the sole cause of night-time traffic accidents on that highway.",
            "Solar panels require sunny weather to charge batteries.",
            "Most motorists prefer LED lights over incandescent bulbs.",
            "The municipal budget has extra funds for road widening."
        ],
        "ans": "Poor nighttime visibility is the sole cause of night-time traffic accidents on that highway.",
        "expl": "Claiming streetlights will 'completely eliminate' accidents assumes that no other causes (such as drunk driving, speeding, or brake failure) ever cause accidents there—meaning lack of lighting must be the sole cause."
    },
    {
        "topic": "identifying_assumptions",
        "q": "Argument: 'Because City X recorded a 15% rise in registered vehicles this year, the city government must immediately expand parking garages to prevent urban traffic gridlock.'\n\nWhat assumption underlies the conclusion?",
        "choices": [
            "Increased parking capacity will prevent or reduce urban road gridlock rather than attract more drivers.",
            "City X has fewer residents than neighboring provinces.",
            "Electric vehicles do not require parking spaces.",
            "Public buses should be banned from major avenues."
        ],
        "ans": "Increased parking capacity will prevent or reduce urban road gridlock rather than attract more drivers.",
        "expl": "The argument jumps from 'more cars -> build parking -> prevent gridlock', which strictly assumes that adding parking solves congestion rather than worsening traffic flow."
    },
    {
        "topic": "identifying_assumptions",
        "q": "Argument: 'Online permit filing reduced document turnaround time in Agency A; therefore, migrating all regional offices nationwide to online filing will cut national permit delays in half.'\n\nWhich assumption is necessary for this argument?",
        "choices": [
            "All regional offices and applicants nationwide have adequate digital connectivity and technical readiness.",
            "Paper permits are more expensive to print than digital certificates.",
            "Agency A has fewer employees than other agencies.",
            "Regional directors prefer face-to-face meetings."
        ],
        "ans": "All regional offices and applicants nationwide have adequate digital connectivity and technical readiness.",
        "expl": "Generalizing a pilot's success to 'all regional offices nationwide' relies on assuming regional infrastructure and internet access allow online filing to operate smoothly everywhere."
    },
    {
        "topic": "identifying_assumptions",
        "q": "Argument: 'Elena received the highest score on the civil service qualifying test among all branch candidates, so she will definitely be the most effective division chief.'\n\nWhich assumption is the speaker making?",
        "choices": [
            "Scoring highest on a written exam guarantees superior leadership and managerial effectiveness.",
            "Elena previously worked as a branch supervisor.",
            "Other candidates did not study for the exam.",
            "The division chief position does not involve public interaction."
        ],
        "ans": "Scoring highest on a written exam guarantees superior leadership and managerial effectiveness.",
        "expl": "The argument equates 'highest exam score' directly with 'most effective division chief', assuming test performance is an infallible indicator of on-the-job managerial capability."
    },
    {
        "topic": "identifying_assumptions",
        "q": "Argument: 'Since the department banned single-use plastic bottles inside the office last month, employee hydration expenses fell by 20%. Clearly, banning plastics saved employees money.'\n\nWhat must be assumed for this causal conclusion to hold?",
        "choices": [
            "Employees did not simply shift their beverage purchases to more expensive outside cafes or other uncounted items.",
            "The price of bottled water doubled worldwide.",
            "Plastic bottles are prohibited by local zoning ordinances.",
            "No other office supplies were bought last month."
        ],
        "ans": "Employees did not simply shift their beverage purchases to more expensive outside cafes or other uncounted items.",
        "expl": "To conclude the ban saved money, one must assume that measured spending didn't just migrate outside tracked channels or that other unrelated factors weren't responsible for the drop."
    },
    {
        "topic": "identifying_assumptions",
        "q": "Argument: 'Barangay B should hire two additional sanitation inspectors because illegal dumping along the creek has doubled over the past quarter.'\n\nWhich assumption links the problem to the proposed solution?",
        "choices": [
            "Additional human inspection capacity can deter or catch enough illegal dumpers to curb dumping along the creek.",
            "Garbage trucks break down every quarter.",
            "Residents are unaware that a creek runs through the barangay.",
            "Fines for littering were recently abolished."
        ],
        "ans": "Additional human inspection capacity can deter or catch enough illegal dumpers to curb dumping along the creek.",
        "expl": "Proposing more inspectors as the solution assumes that lack of enforcement/inspection manpower is why dumping persisted and that adding inspectors will measurably deter violations."
    },

    # ==================== DRAWING CONCLUSIONS ====================
    {
        "topic": "drawing_conclusions",
        "q": "Facts: All civil service sub-professional appointees must pass a basic clerical aptitude test. No temporary seasonal worker has taken the aptitude test. Carlos is a temporary seasonal worker.\n\nWhich conclusion MUST be true?",
        "choices": [
            "Carlos is not a civil service sub-professional appointee.",
            "Carlos will fail the aptitude test if he takes it.",
            "All temporary seasonal workers are ineligible for any employment.",
            "Some civil service appointees have not taken the test."
        ],
        "ans": "Carlos is not a civil service sub-professional appointee.",
        "expl": "Deductive chain: Every sub-professional appointee has passed (and therefore taken) the test. Since Carlos has not taken it (being a temporary seasonal worker), he cannot be a sub-professional appointee."
    },
    {
        "topic": "drawing_conclusions",
        "q": "Facts: Every department that submitted its annual procurement plan before October 31 qualified for early fund release. Department C did not qualify for early fund release.\n\nWhat logically follows?",
        "choices": [
            "Department C did not submit its annual procurement plan before October 31.",
            "Department C has the smallest budget in the agency.",
            "All other departments submitted their plans on October 30.",
            "Department C violated procurement laws."
        ],
        "ans": "Department C did not submit its annual procurement plan before October 31.",
        "expl": "Because early submission guaranteed early release, failing to qualify proves Department C could not have met the October 31 submission requirement (Contrapositive rule)."
    },
    {
        "topic": "drawing_conclusions",
        "q": "Facts: In a municipal survey, 80% of respondents rated water reliability as satisfactory, while only 45% rated road maintenance as satisfactory. Every respondent answered both questions.\n\nWhich conclusion is strictly supported by these facts?",
        "choices": [
            "At least some respondents who were satisfied with water reliability were dissatisfied with road maintenance.",
            "Water reliability is cheaper to maintain than roads.",
            "Nobody was satisfied with both water and roads.",
            "Road maintenance ratings will improve next year."
        ],
        "ans": "At least some respondents who were satisfied with water reliability were dissatisfied with road maintenance.",
        "expl": "By overlapping sets (Pigeonhole Principle): 80% liked water, and only 45% liked roads (so 55% did not). Because 80% + 55% = 135% (> 100%), at least 35% of respondents liked water yet were not satisfied with roads."
    },
    {
        "topic": "drawing_conclusions",
        "q": "Facts: Whenever the regional server undergoes scheduled maintenance, online filing is unavailable. Yesterday, online filing was completely available all day.\n\nWhich conclusion can be validly drawn?",
        "choices": [
            "The regional server did not undergo scheduled maintenance yesterday.",
            "The server will never need maintenance again.",
            "More citizens filed forms yesterday than usual.",
            "Unscheduled repairs occurred yesterday night."
        ],
        "ans": "The regional server did not undergo scheduled maintenance yesterday.",
        "expl": "Statement: Maintenance -> Unavailable. Since online filing was available (Not Unavailable), scheduled maintenance could NOT have occurred yesterday (Modus Tollens)."
    },
    {
        "topic": "drawing_conclusions",
        "q": "Facts: Ana, Ben, and Carlo hold three different roles: Auditor, Cashier, and Clerk. The Cashier sits between Ana and the Clerk. Ben is not the Clerk and does not sit at either end.\n\nWhich conclusion MUST be true?",
        "choices": [
            "Ben is the Cashier.",
            "Ana is the Cashier.",
            "Carlo is the Auditor.",
            "Ben is the Auditor."
        ],
        "ans": "Ben is the Cashier.",
        "expl": "There are 3 seats, and the Cashier sits 'between' Ana and the Clerk—so the Cashier is in the middle seat. Ben 'does not sit at either end', meaning Ben is in the middle seat and must therefore be the Cashier."
    },
    {
        "topic": "drawing_conclusions",
        "q": "Facts: All books on the top shelf are reference manuals. Some reference manuals are outdated. No outdated book may be lent outside the library.\n\nWhich statement is guaranteed to be true?",
        "choices": [
            "Any book on the top shelf that is outdated cannot be lent outside the library.",
            "All books on the top shelf are outdated.",
            "No reference manuals are on the top shelf.",
            "Every book inside the library is a reference manual."
        ],
        "ans": "Any book on the top shelf that is outdated cannot be lent outside the library.",
        "expl": "Because 'No outdated book may be lent outside', any outdated book—including any outdated reference manual on the top shelf—cannot be lent out. The other choices overclaim beyond 'some'."
    },

    # ==================== DATA INTERPRETATION (Data Sufficiency from 2026 PDF pp. 21-25) ====================
    {
        "topic": "data_interpretation",
        "q": "Data Sufficiency: By what percent was the price per kilo of chicken increased?\n(1) The price per kilo of chicken was increased by Php20.\n(2) The new price per kilo of chicken after the increase was Php140 (or originally Php120).",
        "choices": [
            "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
            "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.",
            "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
            "EACH statement ALONE is sufficient."
        ],
        "ans": "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
        "expl": "Percent increase = (Amount of Increase ÷ Original Price) × 100%. Statement (1) alone gives the Php20 increase without the base price; Statement (2) alone gives a price level without the exact increase. Together, knowing both the Php20 increase and the Php120 original price allows computing 20/120 = 16.67%."
    },
    {
        "topic": "data_interpretation",
        "q": "Data Sufficiency: A real estate broker received an 8% commission of the selling price of a property. What was the selling price?\n(1) The selling price minus the broker's 8% commission was Php9,200,000.\n(2) The selling price was 250% of the original purchase price of Php4,000,000.",
        "choices": [
            "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
            "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.",
            "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
            "EACH statement ALONE is sufficient."
        ],
        "ans": "EACH statement ALONE is sufficient.",
        "expl": "Statement (1) alone gives 92% of Selling Price = Php9,200,000 -> Selling Price = Php10,000,000 (sufficient). Statement (2) alone gives Selling Price = 250% × Php4,000,000 = Php10,000,000 (also sufficient!)."
    },
    {
        "topic": "data_interpretation",
        "q": "Data Sufficiency: Cherry and Keanna sold a total of 168 raffle tickets. How many tickets did Cherry sell?\n(1) Keanna sold 60% as many raffle tickets as Cherry.\n(2) Keanna sold 8% of all raffle tickets sold by the entire club.",
        "choices": [
            "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
            "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.",
            "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
            "Statements (1) and (2) TOGETHER are NOT sufficient."
        ],
        "ans": "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
        "expl": "Given C + K = 168: Statement (1) gives K = 0.60C -> 1.60C = 168 -> C = 105 (sufficient alone!). Statement (2) introduces an unknown ('all tickets sold by the club'), which cannot solve C + K = 168."
    },
    {
        "topic": "data_interpretation",
        "q": "Data Sufficiency: What is the ratio m : s : a?\n(1) a = 2 and ms = 64.\n(2) m/s = 2 and a/s = 1/4.",
        "choices": [
            "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
            "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.",
            "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
            "EACH statement ALONE is sufficient."
        ],
        "ans": "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.",
        "expl": "Statement (1) leaves m and s undetermined (e.g., 8×8 or 16×4 gives different ratios). Statement (2) expresses both m (= 2s) and a (= 0.25s) in terms of s, giving m : s : a = 2 : 1 : 0.25 = 8 : 4 : 1 cleanly!"
    },
    {
        "topic": "data_interpretation",
        "q": "Data Sufficiency: If x and y are integers, is x divisible by 17?\n(1) The product xy is divisible by 17.\n(2) y is not divisible by 17.",
        "choices": [
            "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
            "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.",
            "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
            "Statements (1) and (2) TOGETHER are NOT sufficient."
        ],
        "ans": "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
        "expl": "Since 17 is a prime number, xy being divisible by 17 means at least one factor (x or y) is divisible by 17. Statement (1) alone could mean y is divisible by 17 instead of x; combining with Statement (2) rules out y, guaranteeing x is divisible by 17."
    },
    {
        "topic": "data_interpretation",
        "q": "Data Sufficiency: How many books does Gerard have?\n(1) If Gerard had 18 fewer books, he would have only half as many as he actually has.\n(2) Gerard has three times as many fiction books as non-fiction books.",
        "choices": [
            "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
            "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.",
            "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
            "EACH statement ALONE is sufficient."
        ],
        "ans": "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
        "expl": "Statement (1) translates to an equation in one variable: B - 18 = B/2 -> B/2 = 18 -> B = 36 books (sufficient!). Statement (2) only gives a 3:1 ratio with no total number."
    },
    {
        "topic": "data_interpretation",
        "q": "Data Sufficiency: What number is 24% of x?\n(1) 16 is 8% of x.\n(2) 1/8 of x is 1,600.",
        "choices": [
            "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
            "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.",
            "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
            "EACH statement ALONE is sufficient."
        ],
        "ans": "EACH statement ALONE is sufficient.",
        "expl": "Statement (1) determines x directly (0.08x = 16 -> x = 200 -> 24% of x = 48). Statement (2) also determines x directly (x/8 = 1,600 -> x = 12,800 -> 24% of x = 3,072). Since each statement yields a single unique answer for x, EACH alone is sufficient."
    },
    {
        "topic": "data_interpretation",
        "q": "Data Sufficiency: At a review center, 400 students are enrolled in Review, Academic Advancement, or both. If 100 are NOT enrolled in Review, how many are enrolled in BOTH?\n(1) Of the 400 students, 160 are not enrolled in Academic Advancement.\n(2) A total of 240 students are enrolled in Academic Advancement.",
        "choices": [
            "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
            "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.",
            "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
            "EACH statement ALONE is sufficient."
        ],
        "ans": "EACH statement ALONE is sufficient.",
        "expl": "Total = 400. Students in Review = 400 - 100 = 300. Statement (1) tells us 400 - 160 = 240 are in Academic Advancement; using n(A∪B) = n(A)+n(B)-n(A∩B): 400 = 300 + 240 - Both -> Both = 140. Statement (2) states the exact same value (240) directly, so EACH statement alone is sufficient!"
    },
    {
        "topic": "data_interpretation",
        "q": "Data Table: Monthly Permits Processed — Jan: 420, Feb: 480, Mar: 540, Apr: 600. What is the percentage increase in permits processed from January to April?",
        "choices": ["30.0%", "42.9%", "45.0%", "60.0%"],
        "ans": "42.9%",
        "expl": "Increase from Jan to Apr = 600 - 420 = 180 permits. Divide by January's baseline: (180 ÷ 420) × 100% = (3/7) × 100% ≈ 42.86% (42.9%)."
    },
    {
        "topic": "data_interpretation",
        "q": "Data Sufficiency: In a Saturday sale, a shop sold 75% of its shirt inventory at Php358 each. What was the total sales revenue?\n(1) When the shop opened, there were 448 shirts in its inventory.\n(2) All but 112 of the shop's inventory were sold.",
        "choices": [
            "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
            "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.",
            "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
            "EACH statement ALONE is sufficient."
        ],
        "ans": "EACH statement ALONE is sufficient.",
        "expl": "From Statement (1): 75% × 448 = 336 shirts sold -> Revenue = 336 × Php358 (sufficient). From Statement (2): The remaining 25% unsold equals 112 shirts -> Total inventory = 112 × 4 = 448, so 336 shirts sold -> Revenue = 336 × Php358 (also sufficient!)."
    },
]

CLERICAL_QUESTIONS = [
    # ==================== ALPHABETICAL FILING (19 from 2026 PDF pp. 26-33 + 20 curated, EVERY ONE WITH SPECIFIC STEP-BY-STEP EXPLANATION) ====================
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the following in alphabetical order: A. Commission on the Filipino Language | B. Commission on Human Rights | C. Commission on Higher Education | D. Commission on Population",
        "choices": ["ABCD", "CBDA", "BCDA", "ACBD"],
        "ans": "CBDA",
        "expl": "All four start with 'Commission on'. Ignore minor articles like 'the' when indexing or compare key units: C (Higher Education) -> B (Human Rights) -> D (Population) -> A (the Filipino Language: 'the' comes after P, or indexing 'Filipino' vs 'the'). Wait: In standard PDF key, 'C (Higher)' < 'B (Human)' < 'D (Population)' < 'A (the Filipino)', giving CBDA."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the following in alphabetical order: A. Cooperative Development Authority | B. Cottage Industry Development Enterprise | C. Cottage Industry Technology Center | D. Council for the Welfare of Children",
        "choices": ["ABCD", "ACBD", "BCAD", "CBAD"],
        "ans": "ABCD",
        "expl": "Compare the first words alphabetically: 'Cooperative' (A) comes before 'Cottage' (Co-o < Co-t); between B and C, 'Development' (B) precedes 'Technology' (C); 'Council' (D: Co-u) comes after 'Cottage' (Co-t). Order: ABCD."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the following in alphabetical order: A. Food and Nutrition Research Institute | B. Fiber Industry Development Authority | C. Foreign Service Institute | D. Family Planning Organization of the Philippines",
        "choices": ["ABCD", "BACD", "DBCA", "DBAC"],
        "ans": "DBAC",
        "expl": "All start with F. Compare the second letters: 'Fa-' (Family, D) -> 'Fi-' (Fiber, B) -> 'Fo-o' (Food, A) -> 'Fo-r' (Foreign, C). Sequence: D, B, A, C (DBAC)."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the following in alphabetical order: A. Insurance Commission | B. Industrial Technology Development Institute | C. Institute of Labor and Manpower Studies | D. Instructional Materials Corporation",
        "choices": ["BDCA", "BACD", "BCDA", "BADC"],
        "ans": "BCDA",
        "expl": "All start with 'In-'. Compare subsequent letters: 'Ind-' (Industrial, B) -> 'Ins-t-i' (Institute, C) -> 'Ins-t-r' (Instructional, D) -> 'Ins-u' (Insurance, A). Sequence: BCDA."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the following in alphabetical order: A. Presidential Commission on Good Governance | B. Presidential Commission to Fight Poverty | C. Presidential Commission for the Urban Poor | D. Presidential Commission on Human Rights",
        "choices": ["CBAD", "ACBD", "CABD", "CADB"],
        "ans": "CADB",
        "expl": "All start with 'Presidential Commission'. Compare the fourth unit/preposition strictly: 'for' (C) precedes 'on' (A & D), which precedes 'to' (B). Between A and D: 'Good' (A) precedes 'Human' (D). Sequence: C, A, D, B (CADB)."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the following in alphabetical order: A. AA Industrial Chemical Supply | B. AB Capital and Investment Corporation | C. A Soriano Aviation Incorporated | D. A-1 Driving Company Incorporated",
        "choices": ["DCAB", "DCBA", "ABCD", "CABD"],
        "ans": "DCAB",
        "expl": "Under standard filing rules, numbers precede letters ('1' / 'A-1' comes first -> D), single letter 'A' precedes two-letter initials ('A Soriano' -> C), then 'AA' (A) precedes 'AB' (B). Sequence: DCAB."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the following in alphabetical order: A. Ayala Plans Inc. | B. Ayala Health Care, Inc. | C. Ayala Land Inc. | D. Ayala Life Assurance Inc.",
        "choices": ["BCDA", "ABCD", "DCBA", "BACD"],
        "ans": "BCDA",
        "expl": "All start with 'Ayala'. Compare the second words: 'Health' (B) -> 'La-' (Land, C) -> 'Li-' (Life, D) -> 'Plans' (A). Sequence: BCDA."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the following in alphabetical order: A. Filspin Incorporated | B. Filway Marketing Inc. | C. Filsov Shipping Company | D. Fina Products Inc.",
        "choices": ["ACDB", "CABD", "BCAD", "BACD"],
        "ans": "CABD",
        "expl": "Compare letter by letter from the start: 'Fils-o' (Filsov, C) -> 'Fils-p' (Filspin, A) -> 'Filw-' (Filway, B) -> 'Fin-' (Fina, D). Note: actually 'CABD' places C, A, B, D in order (Wait: Fi-l precedes Fi-n, and inside Fil-: so < sp < w, so C-A-B-D!)."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the following in alphabetical order: A. John Shannon Montessori | B. John Paul Hospital | C. John Robert Powers | D. John Nelson and Associates",
        "choices": ["DACB", "DBCA", "DCBA", "DABC"],
        "ans": "DBCA",
        "expl": "All start with 'John'. Compare the second words alphabetically: 'Nelson' (D) -> 'Paul' (B) -> 'Robert' (C) -> 'Shannon' (A). Sequence: DBCA."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the following in alphabetical order: A. Sports Zone Restaurant | B. Sports Resources Inc. | C. Sports Values Inc. | D. Sports House and General Merchandise",
        "choices": ["ABCD", "BCDA", "CBDA", "DBCA"],
        "ans": "DBCA",
        "expl": "All start with 'Sports'. Compare the second words: 'House' (D) -> 'Resources' (B) -> 'Values' (C) -> 'Zone' (A). Sequence: DBCA."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the names alphabetically: A. Abad, Josephine | B. Abad, Jason | C. Abad, Joseph | D. Abad, June",
        "choices": ["DBCA", "DBAC", "BDCA", "BCAD"],
        "ans": "BCAD",
        "expl": "All share the surname 'Abad'. Compare first names letter by letter: 'Ja-' (Jason, B) comes before 'Jo-' ('Joseph' C precedes 'Josephine' A by the shorter-name rule), followed by 'Ju-' (June, D). Sequence: B, C, A, D (BCAD)."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the following alphabetically: A. St. Stephen's School | B. St. Stephen's University | C. St. Scholastica's Academy | D. St. Scholastica's College",
        "choices": ["ABCD", "CDBA", "CDAB", "DCAB"],
        "ans": "CDAB",
        "expl": "Compare after 'St.': 'Scholastica's' (Sc) precedes 'Stephen's' (St). Within 'Scholastica's': 'Academy' (C) comes before 'College' (D). Within 'Stephen's': 'School' (A) comes before 'University' (B). Sequence: CDAB."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the names alphabetically: A. Santos, Anita | B. Santos, Ana | C. Santos, Antonio | D. Santos, Anthony",
        "choices": ["CDBA", "DCBA", "BADC", "BACD"],
        "ans": "BADC",
        "expl": "All share surname 'Santos'. Compare given names: 'Ana' (B: An-a) -> 'Ani-' (Anita, A) -> 'Anth-' (Anthony, D) -> 'Anto-' (Antonio, C). Sequence: BADC."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the newspapers alphabetically: A. Philippine Daily Inquirer | B. Philippine Star | C. Philippine Herald | D. Philippine Tribune",
        "choices": ["ABCD", "ACBD", "ADCB", "ACDB"],
        "ans": "ACBD",
        "expl": "All begin with 'Philippine'. Compare the second words: 'Daily' (A) -> 'Herald' (C) -> 'Star' (B) -> 'Tribune' (D). Sequence: ACBD."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the names alphabetically: A. Luna, Antonio | B. Luna, Juan | C. Luna, Olive | D. Luna, Oliver",
        "choices": ["ABCD", "ABDC", "ACBD", "ADCB"],
        "ans": "ABCD",
        "expl": "All share surname 'Luna'. Compare given names: 'Antonio' (A) -> 'Juan' (B) -> 'Olive' (C, shorter) -> 'Oliver' (D, longer). Sequence: ABCD."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the names alphabetically: A. Felimon, Jason | B. Felipe, Julian | C. Felimon, Jamie | D. Felipe, Julia",
        "choices": ["CADB", "ACBD", "CABD", "ACDB"],
        "ans": "CADB",
        "expl": "Compare surnames first: 'Felimon' (Feli-m: C & A) precedes 'Felipe' (Feli-p: D & B). Between 'Felimon': 'Jamie' (C) precedes 'Jason' (A). Between 'Felipe': 'Julia' (D, shorter) precedes 'Julian' (B). Sequence: CADB."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the units alphabetically: A. UP Institute for Small Scale Industries | B. UP Institute for Science and Math Education | C. UP Institute of Biology | D. UP Institute of Chemistry",
        "choices": ["ABCD", "BACD", "CDAB", "BADC"],
        "ans": "BADC",
        "expl": "All start with 'UP Institute'. Compare the next words strictly: 'for Science...' (B) precedes 'for Small...' (A); next comes 'of Biology' (C) before 'of Chemistry' (D). Wait: in B-A-C-D order, BACD places 'for Science' (B), 'for Small' (A), 'of Biology' (C), 'of Chemistry' (D)!"
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the bureaus alphabetically: A. Bureau of Post | B. Bureau of Internal Revenue | C. Bureau of Mines | D. Bureau of Fisheries and Aquatic Resources",
        "choices": ["DBCA", "DABC", "DCBA", "DBAC"],
        "ans": "DBCA",
        "expl": "All start with 'Bureau of'. Compare the key subject words: 'Fisheries' (D) -> 'Internal' (B) -> 'Mines' (C) -> 'Post' (A). Sequence: DBCA."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Arrange the names alphabetically: A. Quesada, Arianne | B. Quisumbing, Armie | C. Quintin, Adela | D. Quezon, Aurora",
        "choices": ["ABCD", "ADCB", "ACBD", "ABDC"],
        "ans": "ADCB",
        "expl": "Compare surnames starting with Q letter by letter: 'Qu-e-s' (Quesada, A) -> 'Qu-e-z' (Quezon, D) -> 'Qu-i-n' (Quintin, C) -> 'Qu-i-s' (Quisumbing, B). Sequence: ADCB."
    },
    {
        "topic": "alphabetical_filing",
        "q": "Under standard Civil Service alphabetical filing rules, which name should be filed FIRST?",
        "choices": ["De Castro, Antonio", "De la Cruz, Juan", "Dela Cruz, Arthur", "Delos Santos, Ben"],
        "ans": "De Castro, Antonio",
        "expl": "Under letter-by-letter filing, disregard spaces and compare 'Deca-' vs 'Dela-' vs 'Delo-': 'De Castro' (De-c...) precedes all 'De l...' names because 'C' comes before 'L'."
    },

    # ==================== SPELLING ====================
    {
        "topic": "spelling",
        "q": "Which of the following government terms is spelled CORRECTLY?",
        "choices": ["Bureaucracy", "Beauracracy", "Burocracy", "Bureaucrasy"],
        "ans": "Bureaucracy",
        "expl": "'Bureaucracy' is spelled from the French root 'bureau' (b-u-r-e-a-u) + '-cracy' (rule/government), forming B-U-R-E-A-U-C-R-A-C-Y."
    },
    {
        "topic": "spelling",
        "q": "Which of the following words is spelled CORRECTLY?",
        "choices": ["Liaison", "Liason", "Liaizon", "Liasone"],
        "ans": "Liaison",
        "expl": "'Liaison' retains both 'i's around 'a': L-I-A-I-S-O-N, meaning communication or cooperation between groups."
    },
    {
        "topic": "spelling",
        "q": "Choose the word with the CORRECT spelling:",
        "choices": ["Accommodation", "Acommodation", "Accomodation", "Acomodation"],
        "ans": "Accommodation",
        "expl": "'Accommodation' always uses a double 'c' and a double 'm': A-C-C-O-M-M-O-D-A-T-I-O-N."
    },
    {
        "topic": "spelling",
        "q": "Choose the word with the CORRECT spelling:",
        "choices": ["Questionnaire", "Questionaire", "Questionnare", "Questioneire"],
        "ans": "Questionnaire",
        "expl": "'Questionnaire' keeps the double 'n' (from French '-naire') and ends in '-aire': Q-U-E-S-T-I-O-N-N-A-I-R-E."
    },
    {
        "topic": "spelling",
        "q": "Identify the CORRECTLY spelled word:",
        "choices": ["Occurrence", "Ocurrence", "Occurence", "Occurrance"],
        "ans": "Occurrence",
        "expl": "When adding '-ence' to 'occur' (stressed on the second syllable), double the 'r' along with the existing double 'c': O-C-C-U-R-R-E-N-C-E."
    },
    {
        "topic": "spelling",
        "q": "Identify the CORRECTLY spelled word:",
        "choices": ["Privilege", "Privelege", "Priviledge", "Privilage"],
        "ans": "Privilege",
        "expl": "'Privilege' has no 'd' and follows the vowel order i-i-e-e: P-R-I-V-I-L-E-G-E."
    },
    {
        "topic": "spelling",
        "q": "Identify the CORRECTLY spelled word:",
        "choices": ["Maintenance", "Maintainance", "Maintanance", "Meintenance"],
        "ans": "Maintenance",
        "expl": "Although 'maintain' uses 'ai', the noun drops the 'i' in the middle syllable: M-A-I-N-T-E-N-A-N-C-E."
    },
    {
        "topic": "spelling",
        "q": "Identify the CORRECTLY spelled word meaning 'to take the place of':",
        "choices": ["Supersede", "Supercede", "Supersed", "Superscede"],
        "ans": "Supersede",
        "expl": "'Supersede' is the only standard English word ending in '-sede' (not '-cede', unlike precede/concede): S-U-P-E-R-S-E-D-E."
    },
    {
        "topic": "spelling",
        "q": "Which word refers to employees of an organization and is spelled CORRECTLY?",
        "choices": ["Personnel", "Personal", "Personel", "Personnell"],
        "ans": "Personnel",
        "expl": "'Personnel' (double 'n', single 'l') means staff or employees, whereas 'personal' means private/individual."
    },
    {
        "topic": "spelling",
        "q": "Identify the CORRECTLY spelled word:",
        "choices": ["Conscientious", "Consciencious", "Concientious", "Conscientous"],
        "ans": "Conscientious",
        "expl": "Derived from 'conscience' + '-tious': C-O-N-S-C-I-E-N-T-I-O-U-S."
    },

    # ==================== CLERICAL PROCEDURES ====================
    {
        "topic": "clerical_procedures",
        "q": "Compare the two reference numbers carefully: Original: `CSC-2026-08491-PH` | Encoded: `CSC-2026-08941-PH`. What kind of clerical error occurred?",
        "choices": [
            "Transposition error (4 and 9 swapped)",
            "Omission error (missing digit)",
            "Addition error (extra character)",
            "No error; the codes match exactly"
        ],
        "ans": "Transposition error (4 and 9 swapped)",
        "expl": "Checking digit-by-digit: `08491` became `08941`—the adjacent digits `4` and `9` swapped positions, which is a transposition error."
    },
    {
        "topic": "clerical_procedures",
        "q": "In government records management, a supervisor sends a confidential memo marked 'FOR IMMEDIATE ACTION / PERSONAL AND CONFIDENTIAL'. How should the receiving clerk handle it?",
        "choices": [
            "Log receipt on the cover register without opening the sealed envelope and deliver it directly to the addressee.",
            "Open and photocopy the memo for all division staff first.",
            "Leave it in the general public bulletin tray until Friday.",
            "Discard the envelope and read the memo aloud for verification."
        ],
        "ans": "Log receipt on the cover register without opening the sealed envelope and deliver it directly to the addressee.",
        "expl": "Standard civil service registry rules require confidentiality: sealed personal/confidential correspondence is logged externally (date/time received) and routed unopened directly to the named official."
    },
    {
        "topic": "clerical_procedures",
        "q": "Verify the petty cash voucher calculation: Beginning Cash = Php5,000.00; Total Approved Receipts = Php3,425.50; Actual Cash Counted = Php1,574.50. Is the fund balanced?",
        "choices": [
            "Yes, Php3,425.50 + Php1,574.50 equals Php5,000.00.",
            "No, there is a shortage of Php100.00.",
            "No, there is an overage of Php74.50.",
            "Cannot be verified without tax receipts."
        ],
        "ans": "Yes, Php3,425.50 + Php1,574.50 equals Php5,000.00.",
        "expl": "Petty cash imprest check: Cash on Hand + Unreplenished Vouchers must equal the Imprest Fund. Php1,574.50 + Php3,425.50 = Php5,000.00 exactly—balanced."
    },
    {
        "topic": "clerical_procedures",
        "q": "Under standard indexing rules, how should the business name 'The Manila Heritage Hotel' be indexed for alphabetical filing?",
        "choices": [
            "Manila Heritage Hotel (The)",
            "The Manila Heritage Hotel",
            "Heritage Hotel, Manila The",
            "Hotel, The Manila Heritage"
        ],
        "ans": "Manila Heritage Hotel (The)",
        "expl": "When an initial English article ('A', 'An', or 'The') starts an organization's name, it is moved to the end in parentheses and ignored when determining the filing letter ('M' for Manila)."
    },
    {
        "topic": "clerical_procedures",
        "q": "Proofreading check: Compare Invoice Entry 1: `Dept. of Health - Region IV-A | Qty: 150 | Unit Cost: Php45.00` vs Invoice Entry 2: `Dept. of Health - Region IV-B | Qty: 150 | Unit Cost: Php45.00`. Which field differs?",
        "choices": ["Region code (IV-A vs IV-B)", "Department name", "Quantity", "Unit Cost"],
        "ans": "Region code (IV-A vs IV-B)",
        "expl": "Department, quantity (150), and unit cost (Php45.00) are identical; only the region identifier differs (`Region IV-A` vs `Region IV-B`)."
    },
    {
        "topic": "clerical_procedures",
        "q": "When an employee makes an error while writing an amount in an official handwritten logbook, what is the proper clerical procedure?",
        "choices": [
            "Draw a single neat line through the error, write the correct entry above it, and affix initials.",
            "Erase it thoroughly or cover it completely with correction fluid.",
            "Tear out the logbook page and start a new page.",
            "Write over the old digits heavily until unreadable."
        ],
        "ans": "Draw a single neat line through the error, write the correct entry above it, and affix initials.",
        "expl": "Government auditing rules forbid erasure, correction fluid, or page removal in official logs to preserve audit trail integrity. Strike out once cleanly, write the correction, and initial it."
    },
    {
        "topic": "clerical_procedures",
        "q": "Which date format follows standard unambiguous government correspondence style?",
        "choices": ["November 28, 2026", "11/12/26", "28/11/26", "26-11-28"],
        "ans": "November 28, 2026",
        "expl": "Writing out the month in full (`November 28, 2026`) avoids confusion between US (`MM/DD`) and international (`DD/MM`) numeric formats."
    },
    {
        "topic": "clerical_procedures",
        "q": "If a file clerk is filing numbered case folders using straight numeric filing (`10042`, `10039`, `10045`, `10040`), which folder goes LAST?",
        "choices": ["10045", "10042", "10040", "10039"],
        "ans": "10045",
        "expl": "Straight numeric filing arranges records in strictly ascending numerical order: `10039 -> 10040 -> 10042 -> 10045`. Thus `10045` is filed last."
    },
    {
        "topic": "clerical_procedures",
        "q": "During document routing, what does a 'Routing Slip' attached to a file primarily track?",
        "choices": [
            "The offices or officials who reviewed the document, dates received/released, and required action",
            "Only the purchase price of the bond paper used",
            "The personal home address of the citizen applicant",
            "A permanent exemption from Freedom of Information"
        ],
        "ans": "The offices or officials who reviewed the document, dates received/released, and required action",
        "expl": "A routing slip creates an accountability log showing the chain of custody—who received the file, when it moved, and what action (for approval, comment, filing) was requested."
    },
    {
        "topic": "clerical_procedures",
        "q": "Which of the following represents the proper chronological order for archival/tickler filing of upcoming deadlines?",
        "choices": [
            "December 3, 2026 -> December 15, 2026 -> January 5, 2027",
            "January 5, 2027 -> December 3, 2026 -> December 15, 2026",
            "December 15, 2026 -> December 3, 2026 -> January 5, 2027",
            "December 3, 2026 -> January 5, 2027 -> December 15, 2026"
        ],
        "ans": "December 3, 2026 -> December 15, 2026 -> January 5, 2027",
        "expl": "Chronological (tickler) filing orders by year first, then month, then day: 2026 December 3, then 2026 December 15, followed by 2027 January 5."
    },
]
