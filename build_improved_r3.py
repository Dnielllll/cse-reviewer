"""
Script to generate high-yield, understandable explanations for all Reviewer 3 questions,
properly reassign topics/subjects for Level 5 (Professional) and Level 6 (Sub-Professional),
and produce an updated seedData.json.
"""
import json
import re

print("Loading existing seedData.json...")
with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

editions = data['editions']
levels = data['levels']
subjects = data['subjects']
topics = data['topics']
configs = data['configs']
questions = data['questions']
choices = data['choices']

# -------------------------------------------------------------
# 1. ANALOGY EXPLANATION MAP
# Comprehensive, clear, understandable explanations for each analogy item
# -------------------------------------------------------------
ANALOGY_EXPLANATIONS = {
    "PSA : Statistics || COMELEC :": (
        "The Philippine Statistics Authority (PSA) is the government agency mandated to generate official national statistics, "
        "while the Commission on Elections (COMELEC) is mandated to administer and enforce all laws relating to elections. "
        "(Relationship: Government agency to its primary official mandate)."
    ),
    "DPWH : Roads || DA :": (
        "The Department of Public Works and Highways (DPWH) oversees the planning and construction of public roads, "
        "while the Department of Agriculture (DA) oversees agricultural development and food security. "
        "(Relationship: Executive department to its mandated sector)."
    ),
    "Rice : Food || Tariff :": (
        "Rice is classified as a food staple, just as a tariff is classified as a customs duty or tax levied on imported goods. "
        "(Relationship: Item to its classification/category)."
    ),
    "Flood : Water || Drought :": (
        "A flood is caused by an excessive accumulation of water, whereas a drought is defined by an acute scarcity of water. "
        "(Relationship: Natural condition to its defining factor)."
    ),
    "Audit : Accountability || Census :": (
        "A financial audit is conducted to ensure fiscal accountability, while a national census is conducted to count and record the demographic population. "
        "(Relationship: Assessment process to its subject of measurement)."
    ),
    "Vaccine : Immunity || Budget :": (
        "A vaccine provides biological immunity against disease, while a government budget provides financial allocation to fund public services. "
        "(Relationship: Tool or instrument to what it provides)."
    ),
    "Inflation : Prices || Unemployment :": (
        "Inflation measures the general upward movement in prices, while unemployment measures the lack of available jobs. "
        "(Relationship: Economic indicator to the variable it tracks)."
    ),
    "Citizen : Government || Voter :": (
        "A citizen participates in governance, while a voter participates directly in an election. "
        "(Relationship: Political actor to the political process they participate in)."
    ),
    "Senator : Senate || Mayor :": (
        "A Senator serves as an elected lawmaker in the Senate, while a Mayor serves as the chief executive of a City. "
        "(Relationship: Elected official to their legislative body or jurisdiction)."
    ),
    "Province : Governor || Municipality :": (
        "A Governor is the chief executive of a Province, while a Mayor is the chief executive of a Municipality. "
        "(Relationship: Local government unit to its head of executive government)."
    ),
    "School : Principal || Hospital :": (
        "A Principal is the administrative head of a school, while a Medical Director is the administrative head of a hospital. "
        "(Relationship: Institution to its chief administrator)."
    ),
    "Law : Court || Ordinance :": (
        "A national law is adjudicated and interpreted by the court system, while a local ordinance is enacted and enforced by a local government unit. "
        "(Relationship: Legal enactment to its governing institution)."
    ),
    "Constitution : Rights || Budget :": (
        "The Constitution formally articulates and protects citizens' rights, while an official budget formally allocates public financial resources. "
        "(Relationship: Foundational legal document to what it guarantees or allocates)."
    ),
    "Transparency : Openness || Accountability :": (
        "Transparency is the principle of openness in government actions, while accountability is the principle of answerability for official decisions. "
        "(Relationship: Public administration core value to its defining synonym)."
    ),
    "Resilience : Recovery || Mitigation :": (
        "Resilience enables swift recovery from disasters, while mitigation focuses on the proactive reduction of hazards and vulnerabilities. "
        "(Relationship: Disaster risk pillar to its primary objective)."
    ),
    "Archive : Records || Library :": (
        "An archive is an institution dedicated to preserving public records, while a library is an institution dedicated to preserving books. "
        "(Relationship: Storage institution to its specific collection)."
    ),
    "Oath : Promise || Veto :": (
        "Taking an oath is making a formal promise, while exercising a veto is taking formal executive action to reject a legislative measure. "
        "(Relationship: Official action to its fundamental meaning)."
    ),
    "Ballot : Vote || Census form :": (
        "A ballot is the instrument used to collect votes, while a census form is the instrument used to collect demographic data. "
        "(Relationship: Collection instrument to the information gathered)."
    ),
    "Embargo : Trade || Evacuation order :": (
        "An economic embargo is issued to restrict trade, while an emergency evacuation order is issued to protect civilian safety. "
        "(Relationship: Official restriction or order to its protective purpose)."
    ),
    "Coast guard : Maritime || Fire bureau :": (
        "The Philippine Coast Guard is responsible for maritime safety and enforcement, while the Bureau of Fire Protection (BFP) is responsible for fire prevention and suppression. "
        "(Relationship: Uniformed service to its operational jurisdiction)."
    ),
    "GDP : Economy || CPI :": (
        "Gross Domestic Product (GDP) is the macroeconomic indicator of overall economic output, while the Consumer Price Index (CPI) tracks changes in consumer prices and inflation. "
        "(Relationship: Economic index to the variable it measures)."
    ),
    "Export : Outbound || Import :": (
        "An export represents outbound trade shipped out of a country, whereas an import represents inbound trade brought into a country. "
        "(Relationship: Trade flow to directional orientation)."
    ),
    "Complaint : Feedback || Audit finding :": (
        "A citizen's complaint serves as frontline feedback, while an audit finding serves as an official supervisory observation. "
        "(Relationship: Input mechanism to its technical classification)."
    ),
    "Subpoena : Attendance || Warrant :": (
        "A subpoena is a legal writ commanding witness attendance or deposition, while a search warrant is a court order authorizing a physical search of premises. "
        "(Relationship: Legal writ to authorized action)."
    ),
    "Mediator : Dispute || Auditor :": (
        "A mediator examines and resolves a dispute, while an auditor examines and verifies financial records. "
        "(Relationship: Professional to the subject matter they examine)."
    ),
    "Digital ID : Identity || GIS :": (
        "A digital ID system verifies personal identity, while a Geographic Information System (GIS) maps geographic location and spatial data. "
        "(Relationship: Technological system to what it identifies/maps)."
    ),
    "Cybersecurity : Data || Flood control :": (
        "Cybersecurity measures protect electronic data from unauthorized intrusion, while flood control measures protect communities by managing water flow. "
        "(Relationship: Protective engineering domain to what it manages)."
    ),
    "Curriculum : Learning || Budget proposal :": (
        "An academic curriculum is a structured plan for learning, while a budget proposal is a structured spending plan for financial expenditures. "
        "(Relationship: Institutional framework to its operational plan)."
    ),
    "NGO : Advocacy || Agency :": (
        "A non-governmental organization (NGO) primarily focuses on public advocacy, while a government agency primarily focuses on delivering public service. "
        "(Relationship: Organization type to its primary function)."
    ),
    "Crisis : Response || Opportunity :": (
        "A crisis immediately demands an effective response, while an opportunity demands decisive action to capitalize on favorable conditions. "
        "(Relationship: External circumstance to required human action)."
    ),
    "Ethics : Conduct || Law :": (
        "Ethics establishes moral principles that govern personal conduct, while the law establishes formal rules that govern social behavior. "
        "(Relationship: Guiding framework to its enforced expression)."
    ),
    "Quota : Limit || Tariff :": (
        "An import quota is a quantitative limit on goods, while a tariff is a customs tax levied on imports. "
        "(Relationship: Trade barrier mechanism to its classification)."
    ),
    "Election : Mandate || Audit :": (
        "An election gives elected leaders a democratic mandate, while an audit produces an objective finding regarding financial stewardship. "
        "(Relationship: Official process to its resulting determination)."
    ),
    "Headline : News || Indicator :": (
        "A headline summarizes key news, while an economic indicator summarizes critical statistical data. "
        "(Relationship: Summary signal to underlying information)."
    ),
    "Archive : Preserve || Dispose :": (
        "To archive public documents is to preserve them permanently, while to dispose of outdated documents is to discard them in accordance with records management rules. "
        "(Relationship: Document management action to its synonymous objective)."
    ),
    "Pilot project : Test || Full rollout :": (
        "A pilot project is conducted to test feasibility on a limited scale, while a full rollout is executed to scale implementation across the entire organization. "
        "(Relationship: Implementation stage to intended scale)."
    ),
    "Benchmark : Standard || Target :": (
        "A benchmark serves as an established standard for comparison, while a target represents a specific goal to be reached. "
        "(Relationship: Performance metric to its synonym)."
    ),
    "Procurement : Purchase || Disbursement :": (
        "Procurement refers to the acquisition and purchase of goods and services, while disbursement refers to the actual release and payment of funds. "
        "(Relationship: Financial process step to its operational meaning)."
    ),
    "Forecast : Future || Census :": (
        "A statistical forecast estimates future trends, while a national census counts and documents the existing population. "
        "(Relationship: Research method to what it examines)."
    ),
    "Appeal : Challenge || Petition :": (
        "An appeal is a formal legal procedure to challenge an unfavorable decision, while a petition is a formal legal instrument to request an order or remedy. "
        "(Relationship: Legal procedural action to its primary purpose)."
    ),
    "Which pair has the same relationship as **verify : confirm**?": (
        "'Verify' and 'confirm' are exact synonyms meaning to establish truth or accuracy. "
        "Similarly, 'record' and 'document' are exact synonyms meaning to set down in writing for official evidence. "
        "(Relationship: Synonyms)."
    ),
    "Which pair has the same relationship as **scarce : abundant**?": (
        "'Scarce' and 'abundant' are direct antonyms representing shortage versus plenty. "
        "Similarly, 'weak' and 'strong' are direct antonyms representing lack of force versus great power. "
        "(Relationship: Antonyms)."
    ),
    "Which pair has the same relationship as **mitigate : lessen**?": (
        "'Mitigate' and 'lessen' are synonyms meaning to make something less severe or harsh. "
        "Similarly, 'aggravate' and 'worsen' are synonyms meaning to intensify or make more severe. "
        "(Relationship: Synonymous pair in degree/intensity)."
    ),
    "Which pair has the same relationship as **audit : accounts**?": (
        "An audit examines and evaluates financial accounts. "
        "Similarly, a survey examines and evaluates respondents through structured questions. "
        "(Relationship: Investigative action to its primary subject)."
    ),
    "Which pair has the same relationship as **teacher : classroom**?": (
        "A teacher works primarily inside a classroom. "
        "Similarly, a doctor works primarily inside a clinic or hospital. "
        "(Relationship: Professional to their standard workplace)."
    ),
    "Which pair has the same relationship as **ballot : voter**?": (
        "A ballot is the official document utilized by a voter to exercise their franchise. "
        "Similarly, a passport is the official document utilized by an international traveler. "
        "(Relationship: Document/instrument to its authorized user)."
    ),
    "Which pair has the same relationship as **flood : drainage**?": (
        "A flood is controlled and mitigated by an engineered drainage system. "
        "Similarly, a fire is controlled and suppressed by a fire extinguisher. "
        "(Relationship: Destructive hazard to its direct countermeasure tool)."
    ),
    "Which pair has the same relationship as **GDP : output**?": (
        "Gross Domestic Product (GDP) is the standard macroeconomic indicator of national production output. "
        "Similarly, the Consumer Price Index (CPI) is the standard macroeconomic indicator of consumer prices. "
        "(Relationship: Economic index to the metric it measures)."
    ),
    "Which pair has the same relationship as **subpoena : witness**?": (
        "A subpoena is a legal instrument issued to summon a witness to testify. "
        "Similarly, a search warrant is a legal instrument issued to authorize a physical search. "
        "(Relationship: Legal writ to its statutory purpose)."
    ),
    "Which pair has the same relationship as **tariff : import**?": (
        "A tariff is a specialized tax levied on imported goods entering the country. "
        "Similarly, income tax is a tax levied directly on personal or corporate income. "
        "(Relationship: Tax type to its taxed base)."
    ),
    "Which pair has the same relationship as **north : south**?": (
        "North and south are diametrically opposite polar directions. "
        "Similarly, east and west are diametrically opposite lateral directions. "
        "(Relationship: Opposites / cardinal directions)."
    ),
    "Which pair has the same relationship as **ethics : conduct**?": (
        "Ethics establishes principles that govern moral conduct. "
        "Similarly, the law establishes enforceable standards that govern public compliance. "
        "(Relationship: Guiding normative standard to applied behavior)."
    ),
    "Which pair has the same relationship as **transparent : opaque**?": (
        "'Transparent' (allowing light to pass clearly) is the direct antonym of 'opaque' (blocking light). "
        "Similarly, 'visible' (perceptible to the eye) is the direct antonym of 'hidden' (concealed from sight). "
        "(Relationship: Antonyms)."
    ),
    "Which pair has the same relationship as **expand : enlarge**?": (
        "'Expand' and 'enlarge' are exact synonyms meaning to increase in size or volume. "
        "Similarly, 'reduce' and 'lessen' are exact synonyms meaning to diminish in size or quantity. "
        "(Relationship: Synonyms)."
    ),
    "Which pair has the same relationship as **commend : praise**?": (
        "'Commend' and 'praise' are exact synonyms meaning to express formal approval. "
        "Similarly, 'criticize' and 'censure' are exact synonyms meaning to express formal disapproval. "
        "(Relationship: Synonyms)."
    ),
    "Which pair has the same relationship as **plant : seed**?": (
        "A seed is an integral component that originates a plant; similarly, a roof is an essential structural component of a house. "
        "(Relationship: Part-to-whole / structural relationship)."
    ),
    "Which pair has the same relationship as **director : agency**?": (
        "A Director is the executive head of a government agency. "
        "Similarly, a Principal is the executive head of an academic school. "
        "(Relationship: Chief administrative leader to their organization)."
    ),
    "Which pair has the same relationship as **data : analysis**?": (
        "Data is examined through systematic analysis to yield insights. "
        "Similarly, evidence is examined through reasoning to arrive at a conclusion. "
        "(Relationship: Factual foundation to analytical outcome)."
    ),
    "Which pair has the same relationship as **policy : goal**?": (
        "A government policy is designed to achieve a specific public goal. "
        "Similarly, an infrastructure project is designed to deliver a specific tangible output. "
        "(Relationship: Planned initiative to intended result)."
    ),
    "Which pair has the same relationship as **poverty : deprivation**?": (
        "Poverty inevitably causes material deprivation. "
        "Similarly, monetary inflation directly impacts the cost of consumer prices. "
        "(Relationship: Socio-economic condition to its manifestation)."
    ),
    "Which pair has the same relationship as **justice : fairness**?": (
        "'Justice' and 'fairness' are synonymous conceptual ideals representing impartial equity. "
        "Similarly, 'integrity' and 'honesty' are synonymous ideals representing moral uprightness. "
        "(Relationship: Conceptual synonyms)."
    ),
    "Which pair has the same relationship as **quarantine : isolation**?": (
        "A medical quarantine is enforced to achieve physical isolation and stop contagion. "
        "Similarly, an emergency evacuation is enforced to achieve safety from imminent disaster. "
        "(Relationship: Protective emergency protocol to its intended objective)."
    ),
    "Which pair has the same relationship as **import : entry**?": (
        "Importation involves the physical entry of foreign goods into customs territory. "
        "Similarly, exportation involves the physical shipment of domestic goods abroad. "
        "(Relationship: Commercial trade action to physical movement)."
    ),
    "Which pair has the same relationship as **archive : preserve**?": (
        "'Archive' and 'preserve' both denote maintaining records safely over time. "
        "Similarly, 'delete' and 'remove' both denote taking away or erasing records. "
        "(Relationship: Synonymous action verbs)."
    ),
    "Which pair has the same relationship as **agenda : topics**?": (
        "A meeting agenda is an organized document listing the topics to be discussed. "
        "Similarly, official minutes are an organized document recording the proceedings that took place. "
        "(Relationship: Formal document to its recorded content)."
    ),
    "Which pair has the same relationship as **parliament : lawmakers**?": (
        "A parliament or legislative assembly is composed of lawmakers. "
        "Similarly, a court or judicial tribunal is composed of judges. "
        "(Relationship: Government body to its constituent officers)."
    ),
    "Which pair has the same relationship as **rice : staple**?": (
        "Rice is classified as an essential dietary staple. "
        "Similarly, clean water is classified as an indispensable human necessity. "
        "(Relationship: Item to its defining life-sustaining category)."
    ),
    "Which pair has the same relationship as **signal : alert**?": (
        "A signal serves as an alert to prepare people. "
        "Similarly, a warning serves to highlight danger to protect lives. "
        "(Relationship: Communication cue to its cautionary message)."
    ),
    "Which pair has the same relationship as **review : assess**?": (
        "'Review' and 'assess' are synonyms meaning to examine carefully and make an evaluation. "
        "Similarly, 'monitor' and 'observe' are synonyms meaning to watch and keep track of developments. "
        "(Relationship: Synonyms)."
    ),
    "Which pair has the same relationship as **budget : allocation**?": (
        "A public budget is a structured allocation of financial resources. "
        "Similarly, an inventory is a structured stock of physical goods or equipment. "
        "(Relationship: Resource planning document to its managed holdings)."
    ),
    "Which pair has the same relationship as **coast : shoreline**?": (
        "A coast is topographically bounded by its shoreline. "
        "Similarly, a river is topographically bounded by its channel. "
        "(Relationship: Geographic feature to its defining physical boundary)."
    ),
    "Which pair has the same relationship as **legislator : bill**?": (
        "A legislator is an official who drafts and sponsors a legislative bill. "
        "Similarly, an executive official is one who formulates and implements administrative policy. "
        "(Relationship: Public official to the governing instrument they produce)."
    ),
    "Which pair has the same relationship as **public trust : accountability**?": (
        "The constitutional mandate that public office is a public trust requires strict accountability. "
        "Similarly, holding public office is fundamentally defined by providing honest public service. "
        "(Relationship: Core constitutional principle to its institutional obligation)."
    ),
    "Which pair has the same relationship as **digitalization : automation**?": (
        "Digitalization enables organizational automation of repetitive workflows. "
        "Similarly, digitization refers to the foundational conversion of physical records into digital files. "
        "(Relationship: Modernization concept to its technological mechanism)."
    ),
    "Which pair has the same relationship as **scarce : limited**?": (
        "'Scarce' and 'limited' are synonyms meaning existing in small or insufficient quantities. "
        "Similarly, 'plentiful' and 'abundant' are synonyms meaning existing in great abundance. "
        "(Relationship: Synonyms)."
    ),
    "Which pair has the same relationship as **question : answer**?": (
        "A question poses an inquiry that is resolved by an answer. "
        "Similarly, a problem poses a challenge that is resolved by a solution. "
        "(Relationship: Inquiry/challenge to its resolving response)."
    ),
    "Which pair has the same relationship as **paragraph : sentences**?": (
        "A paragraph is structurally composed of individual sentences. "
        "Similarly, an official report is structurally composed of distinct sections. "
        "(Relationship: Whole to its constituent component parts)."
    ),
    "Which pair has the same relationship as **first : last**?": (
        "'First' and 'last' represent the two opposite chronological ends of a sequence. "
        "Similarly, 'beginning' and 'end' represent the start and completion of an event. "
        "(Relationship: Antonyms / sequential extremities)."
    ),
    "Which pair has the same relationship as **CREATE MORE : investment**?": (
        "The CREATE MORE Act is national legislation specifically passed to stimulate capital investment. "
        "Similarly, Executive Order 94 was enacted to prioritize and accelerate infrastructure development. "
        "(Relationship: National policy measure to its targeted economic objective)."
    ),
    "Which pair has the same relationship as **public fund : accountability**?": (
        "The management of public funds demands strict financial accountability. "
        "Similarly, the custody of public records demands full administrative transparency. "
        "(Relationship: Public asset to its governing constitutional requirement)."
    ),
    "PEDIATRICIAN : CHILDREN ::": (
        "A pediatrician is a medical doctor specializing in the medical care of children. "
        "Similarly, a geriatrician is a medical doctor specializing in the medical care of the elderly. "
        "(Relationship: Medical specialist to their specific patient demographic)."
    ),
    "OASIS : DESERT ::": (
        "An oasis is a fertile area with vegetation and water surrounded by an arid desert. "
        "Similarly, an island is a tract of land completely surrounded by water in an ocean. "
        "(Relationship: Isolated contrasting geographic feature surrounded by an expanse)."
    ),
    "EPILOGUE : NOVEL ::": (
        "An epilogue is a concluding section added at the end of a novel. "
        "Similarly, a postscript (P.S.) is an additional thought added at the end of a written letter. "
        "(Relationship: Concluding supplementary text to the literary/written work)."
    ),
}

print(f"Mapped {len(ANALOGY_EXPLANATIONS)} analogy explanations.")
