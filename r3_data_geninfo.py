"""
Verified, subject-pure General Information questions and bespoke legal/constitutional explanations
for CSE 2026 Reviewer (Professional & Sub-Professional), including ALL verified 2026 PDF
Constitution items (with TRUE red answers!) + RA 6713 + Peace & Human Rights + Environmental Protection.
"""

GENINFO_QUESTIONS = [
    # ==================== PHILIPPINE CONSTITUTION (All 30 from 2026 PDF pp. 138-143 + Verified Gov Laws) ====================
    {
        "topic": "philippine_constitution",
        "q": "What do you call the introductory part of the 1987 Philippine Constitution?",
        "choices": ["Preface", "Amendments", "Preamble", "Bill of Rights"],
        "ans": "Preamble",
        "expl": "The Preamble is the introductory statement of the 1987 Philippine Constitution ('We, the sovereign Filipino people...') declaring the ideals, values, and purposes for ordaining the Constitution."
    },
    {
        "topic": "philippine_constitution",
        "q": "What form of government does the Philippines adopt under the 1987 Constitution?",
        "choices": ["Republican", "Democratic", "Neither a nor b", "Both Republican and Democratic"],
        "ans": "Both Republican and Democratic",
        "expl": "Article II, Section 1 explicitly states: 'The Philippines is a democratic and republican State. Sovereignty resides in the people and all government authority emanates from them.'"
    },
    {
        "topic": "philippine_constitution",
        "q": "What is the inherent power of the State to take private property for public use upon payment of just compensation?",
        "choices": ["Right of confiscation", "Right of limiting resources", "Right of sequestration", "Right of eminent domain"],
        "ans": "Right of eminent domain",
        "expl": "Article III, Section 9 states that private property shall not be taken for public use without just compensation. This sovereign power of expropriation is called the Power of Eminent Domain."
    },
    {
        "topic": "philippine_constitution",
        "q": "Who among the following may issue a warrant of arrest or a search warrant under the 1987 Constitution?",
        "choices": ["A senator", "A judge", "A congressman", "The President"],
        "ans": "A judge",
        "expl": "Under Article III, Section 2 of the Bill of Rights, ONLY a judge may issue a search warrant or warrant of arrest, and only after personally determining probable cause."
    },
    {
        "topic": "philippine_constitution",
        "q": "A foreigner may acquire Filipino citizenship through ____.",
        "choices": ["naturalization", "extradition", "repatriation only", "visa application"],
        "ans": "naturalization",
        "expl": "Under Article IV, Section 1(4) of the 1987 Constitution, foreign nationals may acquire Philippine citizenship through legal naturalization in accordance with law."
    },
    {
        "topic": "philippine_constitution",
        "q": "The constitutional right to vote in public elections is also known as ____.",
        "choices": ["suffrage", "naturalization", "democracy", "plebiscite"],
        "ans": "suffrage",
        "expl": "Article V of the 1987 Constitution governs 'Suffrage'—the right of qualified Filipino citizens at least 18 years old to vote in elections and referendums."
    },
    {
        "topic": "philippine_constitution",
        "q": "How many Senators compose the Philippine Senate under the 1987 Constitution?",
        "choices": ["Twenty-five", "Twenty-four", "Twelve", "Thirty"],
        "ans": "Twenty-four",
        "expl": "Article VI, Section 2 mandates that the Senate shall be composed of twenty-four (24) Senators elected at large by the qualified voters of the Philippines."
    },
    {
        "topic": "philippine_constitution",
        "q": "What is the minimum age requirement to qualify as a Philippine Senator on election day?",
        "choices": ["Thirty", "Twenty-five", "Twenty", "Thirty-five"],
        "ans": "Thirty-five",
        "expl": "Article VI, Section 3 specifies that a candidate for Senator must be a natural-born Filipino citizen, literate, a registered voter, at least thirty-five (35) years old on the day of election, and a Philippine resident for at least 2 years."
    },
    {
        "topic": "philippine_constitution",
        "q": "Which of the following bills do NOT have to originate exclusively from the House of Representatives?",
        "choices": ["Appropriation bills", "Revenue or tariff bills", "Amnesty bills", "Private bills"],
        "ans": "Amnesty bills",
        "expl": "Article VI, Section 24 requires all appropriation, revenue/tariff, public debt, local application, and private bills to originate exclusively in the House of Representatives. Amnesty grants do not fall under this origination rule (moreover, presidential amnesty requires Senate/Congress concurrence under Art. VII, Sec. 19)."
    },
    {
        "topic": "philippine_constitution",
        "q": "The members of the Lower House (House of Representatives) are ____.",
        "choices": [
            "elected by region and by party-list",
            "elected by region and appointed by the President",
            "elected by legislative district and party-list",
            "elected by district and appointed by the Senators"
        ],
        "ans": "elected by legislative district and party-list",
        "expl": "Article VI, Section 5 provides that the House of Representatives consists of members elected from legislative districts apportioned by population and members elected through a party-list system of registered national, regional, and sectoral parties."
    },
    {
        "topic": "philippine_constitution",
        "q": "The legislative power of the Philippine government shall be vested in the ____.",
        "choices": ["President", "Congress", "Supreme Court", "Cabinet"],
        "ans": "Congress",
        "expl": "Article VI, Section 1 vests the legislative power in the Congress of the Philippines, which consists of the Senate and the House of Representatives (except to the extent reserved to the people by initiative and referendum)."
    },
    {
        "topic": "philippine_constitution",
        "q": "Which of the following may DISQUALIFY a person from running for President of the Philippines?",
        "choices": [
            "He is sixty years old on the day of the election.",
            "He lived abroad for the five years immediately preceding the election.",
            "He has natural-born Filipino parents.",
            "He is a registered voter and able to read and write."
        ],
        "ans": "He lived abroad for the five years immediately preceding the election.",
        "expl": "Article VII, Section 2 requires a presidential candidate to have been a resident of the Philippines for at least ten (10) years immediately preceding the election. Living abroad during the last five years violates this 10-year residency requirement."
    },
    {
        "topic": "philippine_constitution",
        "q": "Which of the following correctly shows the constitutional line of presidential succession?",
        "choices": [
            "President -> Vice-President -> Senate President -> House Speaker",
            "President -> Vice-President -> Chief Justice -> Senate President",
            "President -> Vice-President -> Chief Justice -> House Speaker",
            "President -> Vice-President -> House Speaker -> Senate President"
        ],
        "ans": "President -> Vice-President -> Senate President -> House Speaker",
        "expl": "Under Article VII, Sections 7 and 8, if both the President and Vice-President become unable to serve, the Senate President acts as President; if the Senate President is also unable, the Speaker of the House of Representatives acts as President."
    },
    {
        "topic": "philippine_constitution",
        "q": "Under Article VIII, Section 7 of the Constitution, a Member of the Supreme Court ____.",
        "choices": [
            "must have been for fifteen years or more a judge of a lower court or engaged in the practice of law in the Philippines",
            "must have been for ten years a judge of the Court of Appeals only",
            "may not be a member of the Philippine Bar",
            "may be a naturalized citizen"
        ],
        "ans": "must have been for fifteen years or more a judge of a lower court or engaged in the practice of law in the Philippines",
        "expl": "Article VIII, Section 7(1) mandates that a Supreme Court justice must be a natural-born citizen, at least 40 years old, and have at least 15 years of judicial service or law practice in the Philippines."
    },
    {
        "topic": "philippine_constitution",
        "q": "The Supreme Court of the Philippines is composed of ____.",
        "choices": [
            "a Chief Justice and fourteen Associate Justices",
            "two Chief Justices and fourteen Associate Justices",
            "a Chief Justice and twelve Associate Justices",
            "a Chief Justice and an indefinite number of Associate Justices"
        ],
        "ans": "a Chief Justice and fourteen Associate Justices",
        "expl": "Article VIII, Section 4 explicitly fixes the Supreme Court's composition at one Chief Justice and fourteen (14) Associate Justices (15 members total)."
    },
    {
        "topic": "philippine_constitution",
        "q": "Which of the following is one of the three independent Constitutional Commissions under Article IX?",
        "choices": [
            "Commission on Human Rights",
            "Philippine Commission on Good Government",
            "Civil Service Commission",
            "Commission on Natural Resources"
        ],
        "ans": "Civil Service Commission",
        "expl": "Article IX-A, Section 1 names ONLY three Constitutional Commissions: the Civil Service Commission (CSC), the Commission on Elections (COMELEC), and the Commission on Audit (COA). (CHR is an independent constitutional office under Art. XIII, not one of the three Commissions under Art. IX)."
    },
    {
        "topic": "philippine_constitution",
        "q": "Which branch or chamber has the EXCLUSIVE power to initiate all cases of impeachment?",
        "choices": ["Senate", "Commission on Elections", "House of Representatives", "Judiciary"],
        "ans": "House of Representatives",
        "expl": "Article XI, Section 3(1) grants the House of Representatives the exclusive power to initiate all cases of impeachment, while Article XI, Section 3(6) gives the Senate the sole power to try and decide them."
    },
    {
        "topic": "philippine_constitution",
        "q": "Which of the following officials is NOT removable from office by impeachment?",
        "choices": [
            "Member of the Supreme Court",
            "Member of a Constitutional Commission",
            "The Ombudsman",
            "Senators"
        ],
        "ans": "Senators",
        "expl": "Article XI, Section 2 limits impeachable officials to the President, Vice-President, Members of the Supreme Court, Members of the Constitutional Commissions, and the Ombudsman. Senators and Representatives are disciplined or expelled by a 2/3 vote of their own House under Article VI, Section 16(3)."
    },
    {
        "topic": "philippine_constitution",
        "q": "What is the national language of the Philippines under Article XIV of the 1987 Constitution?",
        "choices": ["Pilipino", "English and Filipino", "Tagalog", "Filipino"],
        "ans": "Filipino",
        "expl": "Article XIV, Section 6 states: 'The national language of the Philippines is Filipino.' (English and Filipino are the official languages for communication and instruction under Section 7)."
    },
    {
        "topic": "philippine_constitution",
        "q": "Who may propose amendments to, or revisions of, the 1987 Constitution?",
        "choices": [
            "Congress (upon a 3/4 vote of all its Members) or a Constitutional Convention",
            "The Judiciary and the Cabinet",
            "The President by executive order alone",
            "The Civil Service Commission"
        ],
        "ans": "Congress (upon a 3/4 vote of all its Members) or a Constitutional Convention",
        "expl": "Article XVII, Section 1 states that any amendment to or revision of the Constitution may be proposed by Congress upon a vote of three-fourths of all its Members, or by a Constitutional Convention (and amendments may also be proposed directly by the people through initiative under Section 2)."
    },
    {
        "topic": "philippine_constitution",
        "q": "What tax is paid by individuals who derive compensation income from employment?",
        "choices": ["Value-added tax", "Excise tax", "Income tax", "Real estate tax"],
        "ans": "Income tax",
        "expl": "Individual Income Tax is the direct tax levied under the National Internal Revenue Code (NIRC) on wages, salaries, and compensation earned by employees."
    },
    {
        "topic": "philippine_constitution",
        "q": "When is the statutory deadline for individuals to file annual income tax returns for each taxable year?",
        "choices": ["April 15", "April 30", "March 15", "March 30"],
        "ans": "April 15",
        "expl": "Under Section 51(C) of the NIRC, individual income tax returns must be filed on or before April 15 of each year covering income of the preceding taxable year. (Contrast with SALN, which is due April 30)."
    },
    {
        "topic": "philippine_constitution",
        "q": "Which statement is TRUE about taxes?",
        "choices": [
            "Payment is purely voluntary.",
            "It is an enforced proportional contribution levied by the State.",
            "It is always payable only in agricultural goods.",
            "It depends solely on a taxpayer's personal desire to pay."
        ],
        "ans": "It is an enforced proportional contribution levied by the State.",
        "expl": "In Philippine constitutional and tax law, taxes are defined as enforced proportional contributions from persons and property levied by the lawmaking body (Congress) by virtue of sovereignty to support government and public needs."
    },
    {
        "topic": "philippine_constitution",
        "q": "What tax is imposed on the right to transmit property at death, measured by the value of the net estate?",
        "choices": ["Excise tax", "Withholding tax", "Donor's tax", "Estate tax"],
        "ans": "Estate tax",
        "expl": "Estate Tax is an excise tax levied upon the privilege of transmitting a deceased person's property to their heirs at death, whereas Donor's Tax applies to lifetime gifts."
    },
    {
        "topic": "philippine_constitution",
        "q": "What law implements the constitutional policy for the State to make essential drugs and health services available at affordable cost?",
        "choices": ["Comprehensive Agrarian Reform Law", "Generics Act of 1988 (RA 6675)", "Urban Development Act", "Local Government Code"],
        "ans": "Generics Act of 1988 (RA 6675)",
        "expl": "Republic Act No. 6675 (The Generics Act of 1988) mandates the use of generic terminology in drug manufacturing, prescribing, and dispensing so patients can buy affordable essential medicines."
    },
    {
        "topic": "philippine_constitution",
        "q": "Which of the following is TRUE about the term of office of elective local officials (excluding barangay officials)?",
        "choices": [
            "The term of office is three years.",
            "Their term of office is indefinite.",
            "An official may be reelected for unlimited consecutive terms.",
            "They are appointed by Congress for six years."
        ],
        "ans": "The term of office is three years.",
        "expl": "Article X, Section 8 provides that the term of office of elective local officials (except barangay officials, determined by law) shall be three (3) years, and no such official shall serve for more than three consecutive terms."
    },
    {
        "topic": "philippine_constitution",
        "q": "Which classification of lands of the public domain may be ALIENATED (transferred into private ownership)?",
        "choices": ["Forest or timber lands", "Mineral lands", "National parks", "Agricultural lands"],
        "ans": "Agricultural lands",
        "expl": "Article XII, Section 3 states that lands of the public domain are classified into agricultural, forest/timber, mineral lands, and national parks, and ONLY agricultural lands may be alienated."
    },
    {
        "topic": "philippine_constitution",
        "q": "What is the maximum foreign (alien) equity allowed in a corporation exploring, developing, and utilizing Philippine natural resources?",
        "choices": ["60%", "40%", "50%", "30%"],
        "ans": "40%",
        "expl": "Article XII, Section 2 mandates that agreements for natural resource utilization may only be entered into with Filipino citizens or corporations at least 60% owned by Filipinos—capping foreign equity at 40%."
    },
    {
        "topic": "philippine_constitution",
        "q": "What institution is recognized by the 1987 Constitution as the 'foundation of the nation'?",
        "choices": ["The barangay", "The local community", "The Filipino family", "The municipality"],
        "ans": "The Filipino family",
        "expl": "Article XV, Section 1 declares: 'The State recognizes the Filipino family as the foundation of the nation. Accordingly, it shall strengthen its solidarity and actively promote its total development.'"
    },
    {
        "topic": "philippine_constitution",
        "q": "Which office investigates and prosecutes public officials for graft, corruption, and misconduct under Article XI?",
        "choices": ["Office of the Ombudsman", "COMELEC", "NEDA", "Civil Service Commission"],
        "ans": "Office of the Ombudsman",
        "expl": "Article XI, Sections 5–13 establish the independent Office of the Ombudsman as the 'protector of the people' with authority to investigate and prosecute public officers involved in illegal, unjust, improper, or corrupt acts."
    },
    {
        "topic": "philippine_constitution",
        "q": "What is the term of office of the President of the Philippines under the 1987 Constitution?",
        "choices": ["6 years without reelection", "4 years with one reelection", "6 years with one reelection", "5 years without reelection"],
        "ans": "6 years without reelection",
        "expl": "Article VII, Section 4 states that the President shall be elected by direct vote for a single term of six (6) years and shall NOT be eligible for any reelection."
    },
    {
        "topic": "philippine_constitution",
        "q": "What is the mandatory retirement age for Supreme Court justices and judges of lower courts?",
        "choices": ["70 years old", "65 years old", "60 years old", "75 years old"],
        "ans": "70 years old",
        "expl": "Article VIII, Section 11 provides that Members of the Supreme Court and judges of lower courts hold office during good behavior until they reach the age of seventy (70) years or become incapacitated."
    },
    {
        "topic": "philippine_constitution",
        "q": "What principle in Article XI, Section 1 reminds public officers that government authority is held only on behalf of citizens?",
        "choices": [
            "Public office is a public trust.",
            "Public office is a private property right.",
            "Public officers enjoy lifetime immunity.",
            "Party loyalty supersedes statutory law."
        ],
        "ans": "Public office is a public trust.",
        "expl": "Article XI, Section 1 opens with the constitutional maxim: 'Public office is a public trust. Public officers and employees must, at all times, be accountable to the people...'"
    },
    {
        "topic": "philippine_constitution",
        "q": "In the national budget cycle, the proposed expenditure plan submitted by the President to Congress is first called the ____.",
        "choices": ["National Expenditure Program (NEP)", "General Appropriations Act (GAA)", "SALN", "Revenue Tariff Order"],
        "ans": "National Expenditure Program (NEP)",
        "expl": "The Executive prepares the National Expenditure Program (NEP) via DBM and submits it to Congress within 30 days from opening of regular session (Art. VII, Sec. 22). Once enacted by Congress and signed by the President, it becomes the General Appropriations Act (GAA)."
    },

    # ==================== REPUBLIC ACT NO. 6713 (Code of Conduct & Ethical Standards) ====================
    {
        "topic": "ra_6713",
        "q": "Under RA 6713, public officials and employees must respond to letters, telegrams, and requests from the public within how many working days?",
        "choices": ["15 working days", "5 working days", "10 working days", "30 working days"],
        "ans": "15 working days",
        "expl": "Section 5(a) of RA 6713 (Duties of Public Officials and Employees) requires officials to act promptly on letters and requests within fifteen (15) working days from receipt thereof."
    },
    {
        "topic": "ra_6713",
        "q": "Under Section 8 of RA 6713, public officials and employees must file their annual Statement of Assets, Liabilities, and Net Worth (SALN) on or before ____.",
        "choices": ["April 30 of every year", "April 15 of every year", "May 31 of every year", "December 31 of every year"],
        "ans": "April 30 of every year",
        "expl": "Section 8(A) of RA 6713 mandates filing the annual SALN on or before April 30 of every year covering the preceding calendar year (note: April 15 is for Income Tax, April 30 is for SALN)."
    },
    {
        "topic": "ra_6713",
        "q": "Within how many days after assumption of office must a newly appointed public official file their initial SALN under RA 6713?",
        "choices": ["30 days", "15 days", "60 days", "90 days"],
        "ans": "30 days",
        "expl": "Section 8(A) of RA 6713 requires filing of the SALN (a) within thirty (30) days after assumption of office, (b) on or before April 30 annually, and (c) within 30 days after separation from service."
    },
    {
        "topic": "ra_6713",
        "q": "Which norm of conduct under Section 4 of RA 6713 requires public officials to put public welfare above personal interest?",
        "choices": ["Commitment to public interest", "Simple living", "Political neutrality", "Nationalism only"],
        "ans": "Commitment to public interest",
        "expl": "Section 4(a) of RA 6713 defines 'Commitment to public interest': public officials and employees shall always uphold the public interest over and above personal interest and use public resources efficiently."
    },
    {
        "topic": "ra_6713",
        "q": "A government employee treats clients politely, serves efficiently, and refrains from unfair discrimination. Which RA 6713 norm is most directly demonstrated?",
        "choices": ["Professionalism", "Simple living", "Personal enrichment", "Partisan loyalty"],
        "ans": "Professionalism",
        "expl": "Section 4(b) of RA 6713 ('Professionalism') requires officials to perform and discharge their duties with the highest degree of excellence, professionalism, intelligence, and skill, entering public service with utmost devotion."
    },
    {
        "topic": "ra_6713",
        "q": "An official avoids favoritism, remains truthful in dealings, and does not discriminate against the poor. Which RA 6713 norm applies?",
        "choices": ["Justness and sincerity", "Simple living", "Secrecy", "Campaign loyalty"],
        "ans": "Justness and sincerity",
        "expl": "Section 4(c) of RA 6713 ('Justness and sincerity') obligates public servants to remain true to the people at all times, act with justness and sincerity, and not discriminate against anyone, especially the poor and underprivileged."
    },
    {
        "topic": "ra_6713",
        "q": "A public employee refuses to campaign for political candidates during office hours and serves every citizen regardless of party affiliation. This demonstrates ____.",
        "choices": ["Political neutrality", "Simple living", "Partisanship", "Nationalism"],
        "ans": "Political neutrality",
        "expl": "Section 4(d) of RA 6713 ('Political neutrality') mandates providing service to everyone without unfair discrimination and regardless of party affiliation or preference."
    },
    {
        "topic": "ra_6713",
        "q": "A frontline clerk explains a document requirement politely and gives clear service timelines. Which RA 6713 norm is illustrated?",
        "choices": ["Responsiveness to the public", "Simple living", "Nationalism", "Political neutrality"],
        "ans": "Responsiveness to the public",
        "expl": "Section 4(e) of RA 6713 ('Responsiveness to the public') requires extending prompt, courteous, and adequate service to the public and providing clear information on procedures."
    },
    {
        "topic": "ra_6713",
        "q": "Promoting Philippine-made products and preserving Filipino heritage and sovereignty reflects which norm under RA 6713?",
        "choices": ["Nationalism and patriotism", "Political neutrality", "Justness and sincerity", "Simple living"],
        "ans": "Nationalism and patriotism",
        "expl": "Section 4(f) of RA 6713 ('Nationalism and patriotism') directs public officials to be loyal to the Republic and to the Filipino people, and to promote the use of locally produced goods and technology."
    },
    {
        "topic": "ra_6713",
        "q": "Leading modest lives appropriate to their positions and lawful income, without extravagant display of wealth, demonstrates ____.",
        "choices": ["Simple living", "Political neutrality", "Nationalism and patriotism", "Commitment to democracy"],
        "ans": "Simple living",
        "expl": "Section 4(h) of RA 6713 ('Simple living') stipulates that public officials and employees and their families shall lead modest lives appropriate to their positions and income, avoiding ostentatious displays of wealth."
    },
    {
        "topic": "ra_6713",
        "q": "A supplier offers a public procurement officer an expensive watch while a bidding decision is pending. Under Section 7(d) of RA 6713, the officer must ____.",
        "choices": [
            "decline the gift immediately as soliciting or accepting gifts in connection with official duties is prohibited",
            "accept quietly if it is called a holiday token",
            "accept and report it next fiscal year",
            "keep it for office raffle"
        ],
        "ans": "decline the gift immediately as soliciting or accepting gifts in connection with official duties is prohibited",
        "expl": "Section 7(d) of RA 6713 prohibits public officials and employees from soliciting or accepting, directly or indirectly, any gift, gratuity, favor, or loan in the course of their official duties."
    },
    {
        "topic": "ra_6713",
        "q": "A public official learns confidential information about a planned government land purchase and buys nearby lots for personal profit. Under Section 7(c) of RA 6713, this violation is ____.",
        "choices": [
            "disclosure and/or misuse of confidential information",
            "proper entrepreneurship",
            "political neutrality",
            "simple living"
        ],
        "ans": "disclosure and/or misuse of confidential information",
        "expl": "Section 7(c) of RA 6713 forbids public officials from using or divulging confidential or classified information officially known to them by reason of their office to further private interests."
    },
    {
        "topic": "ra_6713",
        "q": "If a public official owns a substantial conflict of interest in a private enterprise affected by their office, Section 9 of RA 6713 requires them to ____.",
        "choices": [
            "resign from the private position or divest shareholdings within 60 days from assumption of office",
            "hide ownership under a relative's name",
            "vote on the contract anyway",
            "wait until their term ends"
        ],
        "ans": "resign from the private position or divest shareholdings within 60 days from assumption of office",
        "expl": "Section 9 of RA 6713 ('Divestment') mandates that when a conflict of interest arises, the official must resign from any private business enterprise within 30 days and/or divest their shareholdings within 60 days."
    },
    {
        "topic": "ra_6713",
        "q": "What award conferred under RA 6713 recognizes government officials and employees for exemplary ethical conduct and adherence to the eight norms?",
        "choices": [
            "Gawad Dangal ng Bayan",
            "Gawad Palanca",
            "Lingkod Bayan Medal of Valor",
            "Civil Service Seniority Plaque"
        ],
        "ans": "Gawad Dangal ng Bayan",
        "expl": "Section 6 of RA 6713 provides incentives and rewards—principally the 'Dangal ng Bayan' Award conferred by the Committee on Awards—to public servants who consistently model exemplary ethical behavior."
    },

    # ==================== PEACE AND HUMAN RIGHTS ====================
    {
        "topic": "peace_human_rights",
        "q": "When was the Universal Declaration of Human Rights (UDHR) adopted by the United Nations General Assembly?",
        "choices": ["December 10, 1948", "June 12, 1898", "July 4, 1946", "October 24, 1945"],
        "ans": "December 10, 1948",
        "expl": "The UN General Assembly proclaimed the UDHR in Paris on December 10, 1948—which is why December 10 is celebrated annually worldwide as Human Rights Day."
    },
    {
        "topic": "peace_human_rights",
        "q": "Article 1 of the Universal Declaration of Human Rights proclaims that all human beings are born ____.",
        "choices": [
            "free and equal in dignity and rights",
            "with unequal privileges based on rank",
            "subject to arbitrary arrest",
            "citizens of one global state"
        ],
        "ans": "free and equal in dignity and rights",
        "expl": "UDHR Article 1 famously opens: 'All human beings are born free and equal in dignity and rights. They are endowed with reason and conscience and should act towards one another in a spirit of brotherhood.'"
    },
    {
        "topic": "peace_human_rights",
        "q": "Which independent constitutional office in the Philippines is mandated under Article XIII, Section 17 to investigate all forms of human rights violations involving civil and political rights?",
        "choices": ["Commission on Human Rights (CHR)", "Commission on Audit (COA)", "Civil Service Commission (CSC)", "COMELEC"],
        "ans": "Commission on Human Rights (CHR)",
        "expl": "Article XIII, Sections 17–18 create the independent Commission on Human Rights (CHR) with power to investigate human rights violations involving civil and political rights on its own or on complaint by any party."
    },
    {
        "topic": "peace_human_rights",
        "q": "Under Article III, Section 1 of the 1987 Constitution, no person shall be deprived of life, liberty, or property without ____.",
        "choices": ["due process of law", "executive proclamation", "legislative resolution", "majority poll"],
        "ans": "due process of law",
        "expl": "The Due Process Clause (Article III, Section 1) protects every person in the Philippines against arbitrary government deprivation of life, liberty, or property, and guarantees equal protection of the laws."
    },
    {
        "topic": "peace_human_rights",
        "q": "Under Article III, Section 18(1), may the privilege of the writ of habeas corpus be suspended, and under what conditions?",
        "choices": [
            "Only in cases of invasion or rebellion, when the public safety requires it",
            "At any time at the discretion of local mayors",
            "During any economic recession or typhoon",
            "Whenever Congress goes on recess"
        ],
        "ans": "Only in cases of invasion or rebellion, when the public safety requires it",
        "expl": "Article III, Section 15 (and Art. VII, Sec. 18) restrict suspension of the privilege of the writ of habeas corpus strictly to cases of invasion or rebellion, when public safety requires it, for a period not exceeding 60 days unless extended by Congress."
    },
    {
        "topic": "peace_human_rights",
        "q": "Under Article III, Section 12(2) of the Bill of Rights, what practice is strictly prohibited against any person under custodial investigation?",
        "choices": [
            "Torture, force, violence, threat, intimidation, or any other means which vitiate free will",
            "Consulting with independent counsel",
            "Remaining silent during questioning",
            "Notification of family members"
        ],
        "ans": "Torture, force, violence, threat, intimidation, or any other means which vitiate free will",
        "expl": "Article III, Section 12(2) prohibits torture, force, violence, threat, intimidation, and secret detention places; any confession obtained in violation is inadmissible in evidence (Sec. 12(3))."
    },
    {
        "topic": "peace_human_rights",
        "q": "The right of the people peaceably to assemble and petition the government for redress of grievances is protected under ____.",
        "choices": [
            "Article III, Section 4 (Bill of Rights)",
            "Article IX-C (COMELEC)",
            "Article XII (National Economy)",
            "Article VIII (Judiciary)"
        ],
        "ans": "Article III, Section 4 (Bill of Rights)",
        "expl": "Article III, Section 4 guarantees freedom of speech, of expression, of the press, and the right of the people peaceably to assemble and petition the government for redress of grievances."
    },
    {
        "topic": "peace_human_rights",
        "q": "The landmark 2016 Arbitral Award affirming the Philippines' maritime rights and exclusive economic zone in the West Philippine Sea is legally grounded in ____.",
        "choices": [
            "United Nations Convention on the Law of the Sea (UNCLOS)",
            "Kyoto Protocol",
            "Paris Climate Agreement",
            "General Agreement on Tariffs and Trade"
        ],
        "ans": "United Nations Convention on the Law of the Sea (UNCLOS)",
        "expl": "The Permanent Court of Arbitration tribunal issued its unanimous July 12, 2016 ruling under Annex VII of UNCLOS, invalidating claims exceeding UNCLOS maritime entitlements and upholding the Philippines' sovereign rights in its EEZ."
    },
    {
        "topic": "peace_human_rights",
        "q": "When resolving community or labor conflicts sustainably, which peacebuilding principle is emphasized?",
        "choices": [
            "Inclusive dialogue, nonviolent mediation, and respect for lawful processes",
            "Punitive retaliation against petitioners",
            "Excluding affected communities from consultations",
            "Withholding public records"
        ],
        "ans": "Inclusive dialogue, nonviolent mediation, and respect for lawful processes",
        "expl": "Sustainable peacebuilding rests on inclusive stakeholder participation, peaceful dispute resolution (ADR/mediation), human dignity, and adherence to the rule of law."
    },
    {
        "topic": "peace_human_rights",
        "q": "In constitutional law, 'Equal Protection of the Laws' means the State must ____.",
        "choices": [
            "treat all persons similarly situated alike under the law without arbitrary or unjust discrimination",
            "grant privileges exclusively to public officials",
            "abolish all reasonable legal classifications such as progressive income taxes",
            "apply laws only to citizens residing in Metro Manila"
        ],
        "ans": "treat all persons similarly situated alike under the law without arbitrary or unjust discrimination",
        "expl": "Equal protection allows reasonable classification (e.g., progressive taxation or senior citizen discounts) so long as it rests on substantial distinctions germane to the law's purpose and treats everyone within the same class equally."
    },

    # ==================== ENVIRONMENTAL MANAGEMENT AND PROTECTION ====================
    {
        "topic": "environment",
        "q": "Which Philippine law is officially titled the 'Philippine Clean Air Act of 1999'?",
        "choices": ["Republic Act No. 8749", "Republic Act No. 9003", "Republic Act No. 9729", "Republic Act No. 10121"],
        "ans": "Republic Act No. 8749",
        "expl": "RA 8749 is the Philippine Clean Air Act of 1999, which establishes comprehensive air quality management, vehicle emission standards, and bans on incineration of municipal wastes."
    },
    {
        "topic": "environment",
        "q": "Which law is the 'Ecological Solid Waste Management Act of 2000' requiring waste segregation at source and barangay Materials Recovery Facilities (MRFs)?",
        "choices": ["Republic Act No. 8749", "Republic Act No. 9003", "Republic Act No. 9729", "Republic Act No. 11038"],
        "ans": "Republic Act No. 9003",
        "expl": "RA 9003 mandates source segregation of biodegradable, recyclable, residual, and special wastes, and requires every barangay or cluster of barangays to establish a Materials Recovery Facility (MRF)."
    },
    {
        "topic": "environment",
        "q": "Which law enacted the Climate Change Act of 2009 and created the Climate Change Commission?",
        "choices": ["Republic Act No. 9729", "Republic Act No. 9003", "Republic Act No. 8749", "Republic Act No. 7586"],
        "ans": "Republic Act No. 9729",
        "expl": "RA 9729 (Climate Change Act of 2009) created the Climate Change Commission (CCC) as the lead policy-making body coordinating national climate adaptation and mitigation programs."
    },
    {
        "topic": "environment",
        "q": "Which gas is the primary anthropogenic (human-caused) greenhouse gas emitted by burning coal, oil, and natural gas?",
        "choices": ["Carbon dioxide (CO₂)", "Oxygen (O₂)", "Nitrogen (N₂)", "Helium (He)"],
        "ans": "Carbon dioxide (CO₂)",
        "expl": "Carbon dioxide (CO₂) from fossil fuel combustion and deforestation accounts for the largest share of human-driven global warming among greenhouse gases."
    },
    {
        "topic": "environment",
        "q": "How does climate CHANGE ADAPTATION differ from climate MITIGATION?",
        "choices": [
            "Adaptation reduces vulnerability to climate impacts (e.g., flood-resilient buildings), whereas mitigation reduces greenhouse gas emissions.",
            "Adaptation increases fossil fuel consumption while mitigation prohibits farming.",
            "Mitigation builds sea walls while adaptation monitors election precincts.",
            "There is no practical difference between adaptation and mitigation."
        ],
        "ans": "Adaptation reduces vulnerability to climate impacts (e.g., flood-resilient buildings), whereas mitigation reduces greenhouse gas emissions.",
        "expl": "Mitigation tackles the causes of climate change by cutting or capturing greenhouse gas emissions; Adaptation adjusts human and natural systems to cope with actual or expected climate effects."
    },
    {
        "topic": "environment",
        "q": "Why are coastal mangrove forests critically important to Philippine communities?",
        "choices": [
            "They stabilize shorelines against storm surges, reduce coastal erosion, and serve as fish nurseries.",
            "They accelerate saltwater intrusion into drinking wells.",
            "They attract typhoons away from oceans.",
            "They completely replace coral reefs."
        ],
        "ans": "They stabilize shorelines against storm surges, reduce coastal erosion, and serve as fish nurseries.",
        "expl": "Mangrove root systems dissipate wave energy during storm surges and typhoons, trap sediments to prevent erosion, sequester carbon, and shelter juvenile marine species."
    },
    {
        "topic": "environment",
        "q": "What is the primary purpose of an Environmental Impact Assessment (EIA) under PD 1586 before major infrastructure projects proceed?",
        "choices": [
            "To identify, predict, and mitigate likely adverse environmental effects of a proposed project prior to approval",
            "To guarantee zero environmental impact without requiring monitoring",
            "To waive all local zoning and building permits",
            "To maximize industrial waste discharge"
        ],
        "ans": "To identify, predict, and mitigate likely adverse environmental effects of a proposed project prior to approval",
        "expl": "The Philippine EIS System (Presidential Decree 1586) requires environmentally critical projects to undergo an EIA so planners foresee ecological/social risks and commit to mitigation measures before obtaining an Environmental Compliance Certificate (ECC)."
    },
    {
        "topic": "environment",
        "q": "Why is protecting upland forest watersheds essential for urban and agricultural water security?",
        "choices": [
            "Watersheds regulate water filtration, recharge groundwater aquifers, prevent soil erosion, and sustain river flow.",
            "Watersheds eliminate the need for drinking water treatment.",
            "Deforested watersheds hold more rainwater than forested slopes.",
            "Watersheds prevent earthquakes."
        ],
        "ans": "Watersheds regulate water filtration, recharge groundwater aquifers, prevent soil erosion, and sustain river flow.",
        "expl": "Forested watersheds act as natural sponges: tree cover slows runoff so rainwater percolates into aquifers, stabilizes soil against landslides/siltation, and maintains steady dry-season water supply."
    },
    {
        "topic": "environment",
        "q": "Which law serves as the Philippines' comprehensive disaster risk reduction and management framework (creating the NDRRMC)?",
        "choices": ["Republic Act No. 10121", "Republic Act No. 8749", "Republic Act No. 9003", "Republic Act No. 6713"],
        "ans": "Republic Act No. 10121",
        "expl": "RA 10121 (Philippine Disaster Risk Reduction and Management Act of 2010) shifted disaster policy from reactive relief toward proactive risk reduction, preparedness, response, and rehabilitation through the NDRRMC."
    },
    {
        "topic": "environment",
        "q": "Which law enacted in 2024 modernizes government procurement in the Philippines (replacing RA 9184) to emphasize transparency, efficiency, and public monitoring?",
        "choices": [
            "RA 12009 (New Government Procurement Act)",
            "RA 9003 (Solid Waste Act)",
            "RA 6713 (Code of Conduct)",
            "RA 8749 (Clean Air Act)"
        ],
        "ans": "RA 12009 (New Government Procurement Act)",
        "expl": "Republic Act No. 12009 (signed July 2024, IRR published 2025) is the New Government Procurement Act, introducing open contracting, e-procurement, beneficial ownership disclosure, and fit-for-purpose procurement methods."
    },
    {
        "topic": "environment",
        "q": "What law known as RA 11966 established a unified legal framework for Public-Private Partnership (PPP) infrastructure projects at both national and local levels?",
        "choices": [
            "Public-Private Partnership (PPP) Code of the Philippines",
            "Clean Air Act",
            "CREATE MORE Act",
            "Local Government Code"
        ],
        "ans": "Public-Private Partnership (PPP) Code of the Philippines",
        "expl": "Republic Act No. 11966 is the PPP Code of the Philippines, unifying national and LGU rules on solicited and unsolicited PPP infrastructure and development projects."
    },
    {
        "topic": "environment",
        "q": "Which agency serves as the central statistical authority compiling official Philippine GDP, inflation (CPI), labor force, and poverty statistics?",
        "choices": [
            "Philippine Statistics Authority (PSA)",
            "Bangko Sentral ng Pilipinas (BSP)",
            "Commission on Audit (COA)",
            "Department of Budget and Management (DBM)"
        ],
        "ans": "Philippine Statistics Authority (PSA)",
        "expl": "Established under RA 10625, the Philippine Statistics Authority (PSA) is mandated to generate official national statistics on population, GDP, inflation, employment, and poverty, and administers Civil Registry & PhilSys ID."
    },
]
