"""
Verified, subject-pure Numerical Ability questions and step-by-step calculations
for CSE 2026 Reviewer (Professional & Sub-Professional), sourced directly from
Civil_Service_Exam_Reviewer_for_2026_compressed.pdf (Math pp. 4-20, Number Series pp. 144-149)
and verified CSE math drills.
"""

NUMERICAL_QUESTIONS = [
    # ==================== BASIC OPERATIONS ====================
    {
        "topic": "basic_operations",
        "q": "If 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 = 55, then 11 + 12 + 13 + 14 + 15 + 16 + 17 + 18 + 19 + 20 = ?",
        "choices": ["65", "155", "125", "550"],
        "ans": "155",
        "expl": "Notice each of the 10 numbers from 11 to 20 is exactly 10 higher than the corresponding number from 1 to 10 (11 = 1 + 10, 12 = 2 + 10, ..., 20 = 10 + 10). Therefore, Sum = 55 + (10 × 10) = 55 + 100 = 155."
    },
    {
        "topic": "basic_operations",
        "q": "Find the product: 800 × 125.",
        "choices": ["925", "1,000", "10,000", "100,000"],
        "ans": "100,000",
        "expl": "Shortcut computation: 8 × 125 = 1,000. Since 800 = 8 × 100, multiply 1,000 × 100 = 100,000."
    },
    {
        "topic": "basic_operations",
        "q": "Find the quotient: 8,000 ÷ 125.",
        "choices": ["48", "64", "80", "88"],
        "ans": "64",
        "expl": "Since 1,000 ÷ 125 = 8, dividing 8,000 by 125 gives 8 × (1,000 ÷ 125) = 8 × 8 = 64."
    },
    {
        "topic": "basic_operations",
        "q": "Find the sum: 299 + 943 + 398 + 101.",
        "choices": ["1,531", "1,641", "1,741", "1,841"],
        "ans": "1,741",
        "expl": "Group compatible numbers to add quickly: (299 + 101) + (943 + 398) = 400 + 1,341 = 1,741."
    },
    {
        "topic": "basic_operations",
        "q": "If 1 + 2 + 3 + ... + 10 = 55, what is 101 + 102 + 103 + 104 + 105 + 106 + 107 + 108 + 109 + 110?",
        "choices": ["1,055", "1,065", "1,075", "5,500"],
        "ans": "1,055",
        "expl": "Each of the 10 terms is 100 greater than 1 through 10. Adding 100 ten times gives 1,000. Total sum = 1,000 + 55 = 1,055."
    },
    {
        "topic": "basic_operations",
        "q": "What is the remainder when 192,888 is divided by 8?",
        "choices": ["0", "4", "8", "24"],
        "ans": "0",
        "expl": "Divisibility rule for 8: A number is divisible by 8 if its last three digits form a number divisible by 8. Here the last three digits are 888, and 888 ÷ 8 = 111 exactly, leaving a remainder of 0."
    },
    {
        "topic": "basic_operations",
        "q": "Rounding 299,943 to the nearest thousands gives:",
        "choices": ["299,940", "299,000", "299,900", "300,000"],
        "ans": "300,000",
        "expl": "Look at the thousands digit (9) and the hundreds digit to its right (9). Because 9 >= 5, round up the thousands place: 299,000 + 1,000 = 300,000."
    },
    {
        "topic": "basic_operations",
        "q": "If 23 + 28 + 37 + x + 53 = 168 and 23 + 28 + 40 + y + 50 = 120, find the value of x - y.",
        "choices": ["36", "48", "56", "64"],
        "ans": "48",
        "expl": "Notice that in both sums, the known addends total 141: (23 + 28 + 37 + 53 = 141) and (23 + 28 + 40 + 50 = 141). Thus x = 168 - 141 = 27, and y = 120 - 141 = -21. Therefore, x - y = 27 - (-21) = 48."
    },
    {
        "topic": "basic_operations",
        "q": "How is the decimal 398.101 properly read in words?",
        "choices": [
            "three hundred ninety-eight, one hundred one",
            "three hundred ninety-eight and one hundred one",
            "three hundred ninety-eight and one hundred one hundredths",
            "three hundred ninety-eight and one hundred one thousandths"
        ],
        "ans": "three hundred ninety-eight and one hundred one thousandths",
        "expl": "The decimal point is read as 'and'. The digits after the decimal point (101) occupy three decimal places (tenths, hundredths, thousandths), so .101 is read as 'one hundred one thousandths'."
    },
    {
        "topic": "basic_operations",
        "q": "A number is divisible by 8 if its last three digits are divisible by 8. Which of the following numbers is divisible by 8?",
        "choices": ["9,208", "6,236", "88,254", "8,886"],
        "ans": "9,208",
        "expl": "Check the last three digits of each choice: 208 ÷ 8 = 26 (exact!). By contrast, 236 ÷ 8 = 29.5, 254 ÷ 8 = 31.75, and 886 ÷ 8 = 110.75."
    },
    {
        "topic": "basic_operations",
        "q": "Which of the following mathematical statements is always true?",
        "choices": [
            "If a number is divisible by 5, then it is divisible by 10.",
            "If a number is divisible by 10, then it is divisible by 5.",
            "If a number is divisible by 3, then it is divisible by 6.",
            "If a number is divisible by 4, then it is divisible by 8."
        ],
        "ans": "If a number is divisible by 10, then it is divisible by 5.",
        "expl": "Because 5 is a factor of 10 (10 = 2 × 5), any multiple of 10 (ending in 0) is automatically divisible by 5. Counterexamples show the others are false (e.g., 15 is divisible by 5 but not 10)."
    },
    {
        "topic": "basic_operations",
        "q": "Simplify: 33 1/3% of 48 + 12 1/2% of 96 - 44 4/9% of 27.",
        "choices": ["12", "16", "24", "48"],
        "ans": "16",
        "expl": "Convert percentages to fractions: 33 1/3% = 1/3, 12 1/2% = 1/8, and 44 4/9% = 4/9. Compute each term: (1/3 × 48) + (1/8 × 96) - (4/9 × 27) = 16 + 12 - 12 = 16."
    },
    {
        "topic": "basic_operations",
        "q": "Reduce the fraction 231/1001 to its lowest terms.",
        "choices": ["7/11", "3/31", "3/13", "7/13"],
        "ans": "3/13",
        "expl": "Factor the numerator and denominator: 231 = 3 × 77, and 1001 = 13 × 77. Cancel the greatest common factor 77 to get 3/13."
    },
    {
        "topic": "basic_operations",
        "q": "What is 25% of 228?",
        "choices": ["52", "57", "54", "912"],
        "ans": "57",
        "expl": "25% equals 1/4. Dividing 228 by 4 gives 228 ÷ 4 = 57."
    },
    {
        "topic": "basic_operations",
        "q": "228 is 25% of what number?",
        "choices": ["52", "57", "54", "912"],
        "ans": "912",
        "expl": "Since 25% = 1/4, the equation is 0.25 × N = 228. Multiply both sides by 4: N = 228 × 4 = 912."
    },
    {
        "topic": "basic_operations",
        "q": "168 is what percent of 672?",
        "choices": ["25%", "50%", "400%", "80%"],
        "ans": "25%",
        "expl": "Percentage = (Part ÷ Whole) × 100% = (168 ÷ 672) × 100%. Since 168 × 4 = 672, 168/672 reduces to 1/4 = 25%."
    },
    {
        "topic": "basic_operations",
        "q": "Evaluate: (123 × 0.1) + (123 × 0.01) + (123 × 0.001).",
        "choices": ["13.653", "135.53", "1,356.3", "13,563"],
        "ans": "13.653",
        "expl": "Factor out 123: 123 × (0.1 + 0.01 + 0.001) = 123 × 0.111 = 12.3 + 1.23 + 0.123 = 13.653."
    },
    {
        "topic": "basic_operations",
        "q": "Find 3 1/4 of 16.",
        "choices": ["7", "16", "39", "52"],
        "ans": "52",
        "expl": "Convert 3 1/4 to an improper fraction (13/4) or compute 3 × 16 + (1/4 × 16) = 48 + 4 = 52."
    },
    {
        "topic": "basic_operations",
        "q": "Evaluate: 1 + 1/2 + 1/4 + 1/8 = ?",
        "choices": ["1 3/16", "1 3/8", "1 5/8", "1 7/8"],
        "ans": "1 7/8",
        "expl": "Use common denominator 8 for the fractions: 1/2 = 4/8, 1/4 = 2/8, and 1/8 = 1/8. Adding gives 1 + (4 + 2 + 1)/8 = 1 7/8."
    },
    {
        "topic": "basic_operations",
        "q": "Find the value of x in the equation: 3x + 7 = 28.",
        "choices": ["7", "-7", "11", "4"],
        "ans": "7",
        "expl": "Subtract 7 from both sides: 3x = 28 - 7 = 21. Then divide by 3: x = 21 ÷ 3 = 7."
    },
    {
        "topic": "basic_operations",
        "q": "If 8x + 12 = 24, what is the value of 24x + 36?",
        "choices": ["4", "6", "8", "72"],
        "ans": "72",
        "expl": "Factor out 3 from 24x + 36: 24x + 36 = 3 × (8x + 12). Substituting 8x + 12 = 24 gives 3 × 24 = 72."
    },
    {
        "topic": "basic_operations",
        "q": "What is 25% of ₱1,600?",
        "choices": ["₱400", "₱350", "₱450", "₱500"],
        "ans": "₱400",
        "expl": "25% is equivalent to 1/4 (or 0.25). Compute 0.25 × 1,600 = 1,600 ÷ 4 = ₱400."
    },

    # ==================== NUMBER SEQUENCE (From 2026 PDF Inductive Reasoning & CSE) ====================
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 3, 6, 9, 12, 15, ____",
        "choices": ["2", "18", "22", "20"],
        "ans": "18",
        "expl": "Each consecutive term increases by adding 3 (+3): 3, 6, 9, 12, 15. Therefore, 15 + 3 = 18."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 10, 17, 26, 37, ____",
        "choices": ["48", "49", "50", "51"],
        "ans": "50",
        "expl": "Look at the differences between terms: 17 - 10 = +7, 26 - 17 = +9, 37 - 26 = +11. The difference increases by 2 each step, so the next difference is +13: 37 + 13 = 50."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 37, 50, 65, 82, ____",
        "choices": ["98", "99", "100", "101"],
        "ans": "101",
        "expl": "The differences between consecutive terms are +13, +15, +17 (consecutive odd numbers). The next difference is +19: 82 + 19 = 101."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 3, 9, 5, 25, 8, 64, 12, 144, ____",
        "choices": ["15", "17", "20", "16"],
        "ans": "17",
        "expl": "Each odd-positioned number is followed by its square: (3, 9), (5, 25), (8, 64), (12, 144). The base numbers increase by +2, +3, +4 (3 -> 5 -> 8 -> 12). Next increment is +5: 12 + 5 = 17."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 1, 2, 5, 6, 11, 12, 19, 20, ____",
        "choices": ["25", "27", "29", "31"],
        "ans": "29",
        "expl": "Look at alternating operations: +1 (1->2), +3 (2->5), +1 (5->6), +5 (6->11), +1 (11->12), +7 (12->19), +1 (19->20). The next jump adds the next odd number (+9): 20 + 9 = 29."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 4, 9, 5, 11, 6, 13, 7, 15, ____",
        "choices": ["19", "9", "8", "17"],
        "ans": "8",
        "expl": "Two alternating sequences are interleaved: odd positions are 4, 5, 6, 7, ____ (+1 each step); even positions are 9, 11, 13, 15 (+2 each step). The next term belongs to the first series: 7 + 1 = 8."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 6, 12, 36, 72, 216, ____",
        "choices": ["250", "300", "400", "432"],
        "ans": "432",
        "expl": "The pattern alternates multiplying by 2 and multiplying by 3: 6 × 2 = 12, 12 × 3 = 36, 36 × 2 = 72, 72 × 3 = 216. Next operation is × 2: 216 × 2 = 432."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 1, 2, 6, 12, 36, ____",
        "choices": ["50", "52", "70", "72"],
        "ans": "72",
        "expl": "The multiplier alternates between × 2 and × 3: 1 × 2 = 2, 2 × 3 = 6, 6 × 2 = 12, 12 × 3 = 36. Next step is 36 × 2 = 72."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 6, 12, 7, 11, 8, 10, ____",
        "choices": ["13", "7", "10", "9"],
        "ans": "9",
        "expl": "Two interleaved sequences: odd positions increase by 1 (6, 7, 8, ____ -> 9), while even positions decrease by 1 (12, 11, 10). The 7th term is 8 + 1 = 9."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 3, 8, 48, 55, 440, ____",
        "choices": ["448", "449", "450", "451"],
        "ans": "449",
        "expl": "Operations alternate between addition and multiplication with consecutive integers starting at 5: 3 + 5 = 8, 8 × 6 = 48, 48 + 7 = 55, 55 × 8 = 440. Next operation is +9: 440 + 9 = 449."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 16, 12, 17, 11, 18, ____",
        "choices": ["7", "9", "10", "12"],
        "ans": "10",
        "expl": "Two alternating sequences: odd positions go up by 1 (16, 17, 18), while even positions go down by 1 (12, 11, ____ -> 10). The next term is 10."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 29, 58, 29, 145, 29, ____",
        "choices": ["231", "232", "233", "234"],
        "ans": "232",
        "expl": "Every second term multiplies 29 by an increasing factor that goes up by 3 (2, 5, 8): 29 × 2 = 58, 29 × 5 = 145, so next is 29 × 8 = 232."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 396, 384, 370, 354, 336, ____",
        "choices": ["318", "314", "316", "312"],
        "ans": "316",
        "expl": "The differences decrease by 2 more each step: -12 (396->384), -14 (384->370), -16 (370->354), -18 (354->336). Next step subtracts 20: 336 - 20 = 316."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 1516, 1819, 2122, ____",
        "choices": ["1716", "1115", "2324", "2425"],
        "ans": "2425",
        "expl": "Each 4-digit group is formed by pairing consecutive two-digit integers increasing by 3: (15,16), (18,19), (21,22). Adding 3 to 21 gives 24 and 25, forming 2425."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the series: 1121, 2242, 3483, ____",
        "choices": ["4964", "6766", "4844", "4994"],
        "ans": "4964",
        "expl": "Break each 4-digit term into outer digits and inner digits: outer digits match the sequence position (1..1, 2..2, 3..3, next 4..4), while middle digits double each step (12 -> 24 -> 48 -> 96). Combining gives 4964."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the sequence: 4, 9, 19, 39, 79, ____",
        "choices": ["159", "149", "169", "139"],
        "ans": "159",
        "expl": "Each term is computed by doubling the previous term and adding 1: (4×2)+1=9, (9×2)+1=19, (19×2)+1=39, (39×2)+1=79. Next term: (79 × 2) + 1 = 158 + 1 = 159."
    },
    {
        "topic": "number_sequence",
        "q": "Find the next number in the sequence: 2, 5, 10, 17, 26, ____",
        "choices": ["37", "35", "36", "38"],
        "ans": "37",
        "expl": "The differences increase by 2 each time: +3 (2->5), +5 (5->10), +7 (10->17), +9 (17->26). Next difference is +11: 26 + 11 = 37 (also equal to n² + 1 -> 6² + 1 = 37)."
    },

    # ==================== WORD PROBLEMS (From 2026 PDF pp. 10-20 + CSE) ====================
    {
        "topic": "word_problems",
        "q": "The difference between 8 times a number and 17 is 231. Find the number.",
        "choices": ["31", "37", "48", "1,984"],
        "ans": "31",
        "expl": "Set up the equation: 8x - 17 = 231. Add 17 to both sides: 8x = 248. Divide by 8: x = 248 ÷ 8 = 31."
    },
    {
        "topic": "word_problems",
        "q": "Four times the perimeter of a parking lot is 16 less than 2,000 meters. What is the perimeter of the lot?",
        "choices": ["496 m", "504 m", "992 m", "1,008 m"],
        "ans": "496 m",
        "expl": "Equation: 4P = 2,000 - 16 = 1,984 meters. Divide by 4: P = 1,984 ÷ 4 = 496 m."
    },
    {
        "topic": "word_problems",
        "q": "The lengths of the sides of a triangle are three consecutive integers. If the perimeter is 96 cm, find the length of the longest side.",
        "choices": ["28 cm", "32 cm", "33 cm", "36 cm"],
        "ans": "33 cm",
        "expl": "Let the sides be x, x+1, and x+2. Sum = 3x + 3 = 96 -> 3x = 93 -> x = 31 cm. The three sides are 31, 32, and 33 cm, so the longest side is 33 cm."
    },
    {
        "topic": "word_problems",
        "q": "The length of a rectangle is 8 meters more than twice its width. If the perimeter is 112 meters, find its area.",
        "choices": ["160 m²", "240 m²", "280 m²", "640 m²"],
        "ans": "640 m²",
        "expl": "Let width = w, so length = 2w + 8. Perimeter = 2(w + 2w + 8) = 112 -> 3w + 8 = 56 -> 3w = 48 -> w = 16 m. Length = 2(16) + 8 = 40 m. Area = 40 × 16 = 640 m²."
    },
    {
        "topic": "word_problems",
        "q": "Paula is twice as old as Queenie. Seven years ago, the sum of their ages was 16. How old is Queenie now?",
        "choices": ["8", "10", "16", "20"],
        "ans": "10",
        "expl": "Let Queenie's current age = q, so Paula's age = 2q. Seven years ago, their ages were (q - 7) and (2q - 7). Their sum was (q - 7) + (2q - 7) = 16 -> 3q - 14 = 16 -> 3q = 30 -> q = 10 years old."
    },
    {
        "topic": "word_problems",
        "q": "Of the 300 grocery shoppers surveyed, 96 did not have a regular day of the week on which they shop. What percentage of the shoppers did not have a regular day?",
        "choices": ["32%", "48%", "64%", "96%"],
        "ans": "32%",
        "expl": "Percentage = (96 ÷ 300) × 100% = 96 ÷ 3 = 32%."
    },
    {
        "topic": "word_problems",
        "q": "A water container has 100 mL of water in it and is 20% full. How many mL of water can this container hold when completely full?",
        "choices": ["200 mL", "400 mL", "500 mL", "800 mL"],
        "ans": "500 mL",
        "expl": "Since 20% = 1/5 of total capacity equals 100 mL, total full capacity = 100 mL ÷ 0.20 = 100 × 5 = 500 mL."
    },
    {
        "topic": "word_problems",
        "q": "How many containers, each occupying an area of 2 1/8 square meters, can be stored in a 952-square-meter warehouse?",
        "choices": ["358", "448", "530", "630"],
        "ans": "448",
        "expl": "Convert 2 1/8 to an improper fraction: 17/8. Divide total area by container area: 952 ÷ (17/8) = (952 ÷ 17) × 8 = 56 × 8 = 448 containers."
    },
    {
        "topic": "word_problems",
        "q": "The starting monthly salary of a secretary is Php15,000. Next year, it will be raised to Php18,000. What is the rate of increase?",
        "choices": ["3%", "20%", "25%", "30%"],
        "ans": "20%",
        "expl": "Increase amount = Php18,000 - Php15,000 = Php3,000. Rate of increase = (Increase ÷ Original Salary) × 100% = (3,000 ÷ 15,000) × 100% = (1/5) × 100% = 20%."
    },
    {
        "topic": "word_problems",
        "q": "Last month, a store manager decreased all prices by 10%. This month, he increased prices by 10%. What is the current price of pants that originally cost Php750?",
        "choices": ["Php742.50", "Php750.00", "Php675.00", "Php825.00"],
        "ans": "Php742.50",
        "expl": "After 10% decrease: 750 × 0.90 = Php675.00. After 10% increase on the new price: 675 × 1.10 = 675 + 67.50 = Php742.50."
    },
    {
        "topic": "word_problems",
        "q": "When the original price of an item is increased by a certain rate, the price is Php3,100. When decreased by the same rate, the price is Php1,900. What is the original price?",
        "choices": ["Php1,200", "Php2,200", "Php2,500", "Php2,800"],
        "ans": "Php2,500",
        "expl": "Because the markup and markdown apply the exact same amount above and below the original price, the original price is the midpoint (average): (3,100 + 1,900) ÷ 2 = 5,000 ÷ 2 = Php2,500."
    },
    {
        "topic": "word_problems",
        "q": "How much must one invest in corporate bonds paying 9.6% annual interest in order to earn Php12,000 per year?",
        "choices": ["Php11,520", "Php23,040", "Php125,000", "Php250,000"],
        "ans": "Php125,000",
        "expl": "Principal = Interest ÷ Rate = 12,000 ÷ 0.096 = 12,000,000 ÷ 96 = Php125,000."
    },
    {
        "topic": "word_problems",
        "q": "How much must be cut from the edge of a piece of glass 16 1/8 cm wide for it to fit into an opening 14 3/4 cm wide?",
        "choices": ["2 3/8 cm", "1 7/8 cm", "1 3/8 cm", "2 5/8 cm"],
        "ans": "1 3/8 cm",
        "expl": "Subtract the opening width from the glass width: 16 1/8 - 14 6/8. Borrow 1 (= 8/8) from 16: 15 9/8 - 14 6/8 = 1 3/8 cm."
    },
    {
        "topic": "word_problems",
        "q": "How many liters remain in a 1,000-liter storage tank if 8.2% of the liquid evaporates?",
        "choices": ["918", "991.8", "999.18", "998"],
        "ans": "918",
        "expl": "Evaporated amount = 8.2% of 1,000 = 0.082 × 1,000 = 82 liters. Remaining = 1,000 - 82 = 918 liters."
    },
    {
        "topic": "word_problems",
        "q": "If 560 out of 700 examinees passed the Career Service Sub-Professional exam, what percentage passed?",
        "choices": ["65%", "72%", "80%", "85%"],
        "ans": "80%",
        "expl": "Pass rate = (560 ÷ 700) × 100% = (56 ÷ 70) × 100% = (4/5) × 100% = 80%."
    },
    {
        "topic": "word_problems",
        "q": "Mr. Cruz borrows Php750,000 from a bank and is charged Php90,000 annual interest. What rate of interest was charged?",
        "choices": ["8%", "9%", "10%", "12%"],
        "ans": "12%",
        "expl": "Interest rate = (Interest ÷ Principal) × 100% = (90,000 ÷ 750,000) × 100% = (9 ÷ 75) × 100% = (3 ÷ 25) × 100% = 12%."
    },
    {
        "topic": "word_problems",
        "q": "How many meters of fencing are needed to enclose an 84-meter by 48-meter rectangular garden?",
        "choices": ["132 m", "244 m", "264 m", "4,032 m"],
        "ans": "264 m",
        "expl": "Fencing wraps around the perimeter: P = 2 × (Length + Width) = 2 × (84 + 48) = 2 × 132 = 264 m."
    },
    {
        "topic": "word_problems",
        "q": "One side of a triangle is 3 cm longer than the shortest side, and the other side is 4 cm longer than the shortest side. How long is the shortest side if the perimeter is 67 cm?",
        "choices": ["20 cm", "23 cm", "24 cm", "27 cm"],
        "ans": "20 cm",
        "expl": "Let shortest side = s. Perimeter = s + (s + 3) + (s + 4) = 67 -> 3s + 7 = 67 -> 3s = 60 -> s = 20 cm."
    },
    {
        "topic": "word_problems",
        "q": "The length of a rectangle is 2 cm less than twice its width. What is its width in cm if its perimeter is 50 cm?",
        "choices": ["8", "9", "16", "25"],
        "ans": "9",
        "expl": "Let width = w, length = 2w - 2. Perimeter = 2(w + 2w - 2) = 50 -> 3w - 2 = 25 -> 3w = 27 -> w = 9 cm."
    },
    {
        "topic": "word_problems",
        "q": "If a clerk inspects 45 folders in 30 minutes, how many folders can the clerk inspect in 2 hours at the same constant rate?",
        "choices": ["150 folders", "180 folders", "200 folders", "240 folders"],
        "ans": "180 folders",
        "expl": "30 minutes = 0.5 hours, so the hourly rate is 45 × 2 = 90 folders per hour. In 2 hours: 90 × 2 = 180 folders."
    },
    {
        "topic": "word_problems",
        "q": "If 6 clerks process 240 document folders in 4 hours, how many document folders can 8 clerks process in 5 hours at the same rate?",
        "choices": ["400 folders", "360 folders", "320 folders", "450 folders"],
        "ans": "400 folders",
        "expl": "One clerk's rate per hour = 240 ÷ (6 clerks × 4 hours) = 240 ÷ 24 = 10 folders/clerk-hour. For 8 clerks working 5 hours: 8 × 5 × 10 = 400 folders."
    },
    {
        "topic": "word_problems",
        "q": "A father is currently 3 times as old as his son. In 12 years, he will be twice as old as his son. How old is the son now?",
        "choices": ["12 years old", "10 years old", "15 years old", "8 years old"],
        "ans": "12 years old",
        "expl": "Let son's current age = x, father's current age = 3x. In 12 years: 3x + 12 = 2(x + 12) -> 3x + 12 = 2x + 24 -> x = 12 years old."
    },
    {
        "topic": "word_problems",
        "q": "An office computer tagged at ₱25,000 is purchased with a 12% government discount. What is the final price?",
        "choices": ["₱22,000", "₱21,500", "₱22,500", "₱23,000"],
        "ans": "₱22,000",
        "expl": "Discount amount = 12% of ₱25,000 = 0.12 × 25,000 = ₱3,000. Final price = ₱25,000 - ₱3,000 = ₱22,000."
    },
    {
        "topic": "word_problems",
        "q": "The ratio of male to female applicants is 3:5. If there are 320 applicants in total, how many are female?",
        "choices": ["200 female applicants", "120 female applicants", "180 female applicants", "160 female applicants"],
        "ans": "200 female applicants",
        "expl": "Total ratio parts = 3 + 5 = 8 parts. Each part represents 320 ÷ 8 = 40 applicants. Female applicants (5 parts) = 5 × 40 = 200."
    },
]
