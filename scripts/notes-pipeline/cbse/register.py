"""Register one drafted CBSE (Class 12 or 10) /notes chapter: index.ts, the NOTES_CHAPTERS entry, the
subject's routes when new, and its NCERT book position.

Usage (repo root): python scripts/notes-pipeline/cbse/register.py <subject> <slug>
  subject = physics | chemistry | maths (Class 12) | science10 | maths10 (Class 10, 2026-12-15)
            | up-chemistry | up-physics | up-maths | up-biology | up-science10 | up-maths10
            | bihar-physics | bihar-chemistry | bihar-maths (2026-12-19)
            | mp-chemistry | mp-physics | mp-maths (2026-12-22)
            | karnataka-<s> | rajasthan-<s> (s = physics chemistry maths biology) | bihar-biology
            | mp-science10 | mp-maths10 | mp-sst10 (notes wave, 2026-12-22)

Wraps scripts/notes-pipeline/cds-gk/reg-from-data.py + register.py (2026-11-25, CBSE board notes),
so the page list is read from the drafted chapter.ts and cannot drift. Idempotent.
"""
import io, json, os, re, subprocess, sys

SUBJECTS = {
    # key: (DB subject name, display, CONST stem, page-prefix stem, class, route)
    "physics": ("Physics", "CBSE Class 12 Physics", "CB_PH", "cbp", 12, "cbse-12-physics"),
    "chemistry": ("Chemistry", "CBSE Class 12 Chemistry", "CB_CH", "cbc", 12, "cbse-12-chemistry"),
    "maths": ("Mathematics", "CBSE Class 12 Maths", "CB_MA", "cbm", 12, "cbse-12-maths"),
    "biology": ("Biology", "CBSE Class 12 Biology", "CB_BI", "cbb", 12, "cbse-12-biology"),
    "science10": ("Science", "CBSE Class 10 Science", "CT_SC", "cts", 10, "cbse-10-science"),
    "maths10": ("Mathematics", "CBSE Class 10 Maths", "CT_MA", "ctm", 10, "cbse-10-maths"),
    "sst10": ("Social Science", "CBSE Class 10 Social Science", "CT_SS", "ctx", 10, "cbse-10-social-science"),
    # UP Board Class 12 (2026-12-18): UPMSP sets its papers on the NCERT books, so the same
    # chapter numbers; the seventh field is the DB exam name (default "CBSE Class <cls>").
    "up-chemistry": ("Chemistry", "UP Board Class 12 Chemistry", "UP_CH", "upc", 12, "up-board-12-chemistry",
                     "UP Board Class 12"),
    "up-physics": ("Physics", "UP Board Class 12 Physics", "UP_PH", "upp", 12, "up-board-12-physics",
                   "UP Board Class 12"),
    "up-maths": ("Mathematics", "UP Board Class 12 Maths", "UP_MA", "upm", 12, "up-board-12-maths",
                 "UP Board Class 12"),
    "up-biology": ("Biology", "UP Board Class 12 Biology", "UP_BI", "upb", 12, "up-board-12-biology",
                   "UP Board Class 12"),
    # Bihar Board Class 12 (2026-12-19): BSEB sets its papers on the NCERT books.
    "bihar-physics": ("Physics", "Bihar Board Class 12 Physics", "BH_PH", "bhp", 12, "bihar-12-physics",
                      "Bihar Board Class 12"),
    "bihar-chemistry": ("Chemistry", "Bihar Board Class 12 Chemistry", "BH_CH", "bhc", 12, "bihar-12-chemistry",
                        "Bihar Board Class 12"),
    "bihar-maths": ("Mathematics", "Bihar Board Class 12 Maths", "BH_MA", "bhm", 12, "bihar-12-maths",
                    "Bihar Board Class 12"),
    # MP Board Class 12 (2026-12-22): MPBSE sets its papers on the NCERT books.
    "mp-chemistry": ("Chemistry", "MP Board Class 12 Chemistry", "MP_CH", "mpc", 12, "mp-12-chemistry",
                     "MP Board Class 12"),
    "mp-physics": ("Physics", "MP Board Class 12 Physics", "MP_PH", "mpp", 12, "mp-12-physics",
                   "MP Board Class 12"),
    "mp-maths": ("Mathematics", "MP Board Class 12 Maths", "MP_MA", "mpm", 12, "mp-12-maths",
                 "MP Board Class 12"),
    # Notes wave 2026-12-22: Karnataka II PUC, Rajasthan Board Class 12, Bihar Biology and MP Board
    # Class 10. Each board sets its papers on the NCERT books.
    "karnataka-physics": ("Physics", "Karnataka II PUC Physics", "KA_PH", "kap", 12, "karnataka-12-physics",
                          "Karnataka II PUC"),
    "karnataka-chemistry": ("Chemistry", "Karnataka II PUC Chemistry", "KA_CH", "kac", 12, "karnataka-12-chemistry",
                            "Karnataka II PUC"),
    "karnataka-maths": ("Mathematics", "Karnataka II PUC Maths", "KA_MA", "kam", 12, "karnataka-12-maths",
                        "Karnataka II PUC"),
    "karnataka-biology": ("Biology", "Karnataka II PUC Biology", "KA_BI", "kab", 12, "karnataka-12-biology",
                          "Karnataka II PUC"),
    "rajasthan-physics": ("Physics", "Rajasthan Board Class 12 Physics", "RJ_PH", "rjp", 12, "rajasthan-12-physics",
                          "Rajasthan Board Class 12"),
    "rajasthan-chemistry": ("Chemistry", "Rajasthan Board Class 12 Chemistry", "RJ_CH", "rjc", 12,
                            "rajasthan-12-chemistry", "Rajasthan Board Class 12"),
    "rajasthan-maths": ("Mathematics", "Rajasthan Board Class 12 Maths", "RJ_MA", "rjm", 12, "rajasthan-12-maths",
                        "Rajasthan Board Class 12"),
    "rajasthan-biology": ("Biology", "Rajasthan Board Class 12 Biology", "RJ_BI", "rjb", 12, "rajasthan-12-biology",
                          "Rajasthan Board Class 12"),
    "bihar-biology": ("Biology", "Bihar Board Class 12 Biology", "BH_BI", "bhb", 12, "bihar-12-biology",
                      "Bihar Board Class 12"),
    "mp-science10": ("Science", "MP Board Class 10 Science", "MT_SC", "mts", 10, "mp-10-science", "MP Board Class 10"),
    "mp-maths10": ("Mathematics", "MP Board Class 10 Maths", "MT_MA", "mtm", 10, "mp-10-maths", "MP Board Class 10"),
    "mp-sst10": ("Social Science", "MP Board Class 10 Social Science", "MT_SS", "mtx", 10, "mp-10-social-science",
                 "MP Board Class 10"),
    # Notes wave 2 (2026-12-22): Bihar, Karnataka and Rajasthan Class 10, MP Board 12 Biology, UGC NET
    # Paper 1, CTET Paper II and MHT-CET Biology. The seventh field is the DB exam name.
    "bihar-maths10": ("Mathematics", "Bihar Board Class 10 Maths", "BT_MA", "btm", 10, "bihar-10-maths",
        "Bihar Board Class 10"),
    "bihar-science10": ("Science", "Bihar Board Class 10 Science", "BT_SC", "bts", 10, "bihar-10-science",
        "Bihar Board Class 10"),
    "bihar-sst10": ("Social Science", "Bihar Board Class 10 Social Science", "BT_SS", "btx", 10, "bihar-10-social-science",
        "Bihar Board Class 10"),
    "ctet2-english": ("English Language", "CTET Paper II English", "C2_EN", "c2e", 10, "ctet-paper-2-english",
        "CTET Paper II"),
    "ctet2-hindi": ("Hindi Language", "CTET Paper II Hindi", "C2_HI", "c2h", 10, "ctet-paper-2-hindi",
        "CTET Paper II"),
    "ctet2-maths": ("Mathematics", "CTET Paper II Maths", "C2_MA", "c2m", 10, "ctet-paper-2-maths",
        "CTET Paper II"),
    "ctet2-science": ("Science", "CTET Paper II Science", "C2_SC", "c2s", 10, "ctet-paper-2-science",
        "CTET Paper II"),
    "ctet2-sst": ("Social Studies", "CTET Paper II Social Studies", "C2_SS", "c2x", 10, "ctet-paper-2-social-studies",
        "CTET Paper II"),
    "karnataka-maths10": ("Mathematics", "Karnataka SSLC Maths", "KT_MA", "ktm", 10, "karnataka-10-maths",
        "Karnataka SSLC"),
    "karnataka-science10": ("Science", "Karnataka SSLC Science", "KT_SC", "kts", 10, "karnataka-10-science",
        "Karnataka SSLC"),
    "karnataka-sst10": ("Social Science", "Karnataka SSLC Social Science", "KT_SS", "ktx", 10, "karnataka-10-social-science",
        "Karnataka SSLC"),
    "cet-biology": ("Biology", "MHT-CET Biology", "CET_BI", "cetb", 12, "mht-cet-biology",
        "MHT-CET"),
    "mp-biology": ("Biology", "MP Board Class 12 Biology", "MP_BI", "mpb", 12, "mp-12-biology",
        "MP Board Class 12"),
    "rajasthan-maths10": ("Mathematics", "Rajasthan Board Class 10 Maths", "RT_MA", "rtm", 10, "rajasthan-10-maths",
        "Rajasthan Board Class 10"),
    "rajasthan-science10": ("Science", "Rajasthan Board Class 10 Science", "RT_SC", "rts", 10, "rajasthan-10-science",
        "Rajasthan Board Class 10"),
    "rajasthan-sst10": ("Social Science", "Rajasthan Board Class 10 Social Science", "RT_SS", "rtx", 10, "rajasthan-10-social-science",
        "Rajasthan Board Class 10"),
    "ugc-net": ("General Paper", "UGC NET Paper 1", "UGN", "ugn", 10, "ugc-net-paper-1",
        "UGC NET"),
    # UP Board Class 10 (2026-12-18): the NCERT Class X books, as CBSE Class 10.
    "up-science10": ("Science", "UP Board Class 10 Science", "UT_SC", "uts", 10, "up-board-10-science",
                     "UP Board Class 10"),
    "up-maths10": ("Mathematics", "UP Board Class 10 Maths", "UT_MA", "utm", 10, "up-board-10-maths",
                   "UP Board Class 10"),
}

# NCERT Class XII (rationalised) chapter numbers: slug -> (code, chapter no, book chapter title).
CHAPTERS = {
    "physics": {
        "electric-charges-and-fields": ("ef", 1, "Electric Charges and Fields"),
        "electrostatic-potential-and-capacitance": ("ep", 2, "Electrostatic Potential and Capacitance"),
        "current-electricity": ("ce", 3, "Current Electricity"),
        "moving-charges-and-magnetism": ("mc", 4, "Moving Charges and Magnetism"),
        "magnetism-and-matter": ("mm", 5, "Magnetism and Matter"),
        "electromagnetic-induction": ("ei", 6, "Electromagnetic Induction"),
        "alternating-current": ("ac", 7, "Alternating Current"),
        "electromagnetic-waves": ("ew", 8, "Electromagnetic Waves"),
        "ray-optics-and-optical-instruments": ("ro", 9, "Ray Optics and Optical Instruments"),
        "wave-optics": ("wo", 10, "Wave Optics"),
        "dual-nature-of-radiation-and-matter": ("dn", 11, "Dual Nature of Radiation and Matter"),
        "atoms": ("at", 12, "Atoms"),
        "nuclei": ("nu", 13, "Nuclei"),
        "semiconductor-electronics": ("se", 14, "Semiconductor Electronics: Materials, Devices and Simple Circuits"),
    },
    "chemistry": {
        "solutions": ("so", 1, "Solutions"),
        "electrochemistry": ("ec", 2, "Electrochemistry"),
        "chemical-kinetics": ("ck", 3, "Chemical Kinetics"),
        "d-and-f-block-elements": ("df", 4, "The d- and f-Block Elements"),
        "coordination-compounds": ("cc", 5, "Coordination Compounds"),
        "haloalkanes-and-haloarenes": ("ha", 6, "Haloalkanes and Haloarenes"),
        "alcohols-phenols-and-ethers": ("ap", 7, "Alcohols, Phenols and Ethers"),
        "aldehydes-ketones-and-carboxylic-acids": ("ak", 8, "Aldehydes, Ketones and Carboxylic Acids"),
        "amines": ("am", 9, "Amines"),
        "biomolecules": ("bm", 10, "Biomolecules"),
    },
    "maths": {
        "relations-and-functions": ("rf", 1, "Relations and Functions"),
        "inverse-trigonometric-functions": ("it", 2, "Inverse Trigonometric Functions"),
        "matrices": ("mt", 3, "Matrices"),
        "determinants": ("dt", 4, "Determinants"),
        "continuity-and-differentiability": ("cd", 5, "Continuity and Differentiability"),
        "application-of-derivatives": ("ad", 6, "Application of Derivatives"),
        "integrals": ("in", 7, "Integrals"),
        "application-of-integrals": ("ai", 8, "Application of Integrals"),
        "differential-equations": ("de", 9, "Differential Equations"),
        "vector-algebra": ("va", 10, "Vector Algebra"),
        "three-dimensional-geometry": ("tg", 11, "Three Dimensional Geometry"),
        "linear-programming": ("lp", 12, "Linear Programming"),
        "probability": ("pr", 13, "Probability"),
    },
    "biology": {
        "sexual-reproduction-in-flowering-plants": ("sr", 1, "Sexual Reproduction in Flowering Plants"),
        "human-reproduction": ("hr", 2, "Human Reproduction"),
        "reproductive-health": ("rh", 3, "Reproductive Health"),
        "principles-of-inheritance-and-variation": ("pi", 4, "Principles of Inheritance and Variation"),
        "molecular-basis-of-inheritance": ("mb", 5, "Molecular Basis of Inheritance"),
        "evolution": ("ev", 6, "Evolution"),
        "human-health-and-disease": ("hh", 7, "Human Health and Disease"),
        "microbes-in-human-welfare": ("mw", 8, "Microbes in Human Welfare"),
        "biotechnology-principles-and-processes": ("bp", 9, "Biotechnology: Principles and Processes"),
        "biotechnology-and-its-applications": ("ba", 10, "Biotechnology and its Applications"),
        "organisms-and-populations": ("op", 11, "Organisms and Populations"),
        "ecosystem": ("ec", 12, "Ecosystem"),
        "biodiversity-and-conservation": ("bc", 13, "Biodiversity and Conservation"),
    },
    # NCERT Class X (rationalised, 2023) chapter numbers.
    "science10": {
        "chemical-reactions-and-equations": ("cr", 1, "Chemical Reactions and Equations"),
        "acids-bases-and-salts": ("ab", 2, "Acids, Bases and Salts"),
        "metals-and-non-metals": ("mn", 3, "Metals and Non-metals"),
        "carbon-and-its-compounds": ("cc", 4, "Carbon and its Compounds"),
        "life-processes": ("lp", 5, "Life Processes"),
        "control-and-coordination": ("co", 6, "Control and Coordination"),
        "how-do-organisms-reproduce": ("rp", 7, "How do Organisms Reproduce?"),
        "heredity": ("he", 8, "Heredity"),
        "light-reflection-and-refraction": ("lr", 9, "Light: Reflection and Refraction"),
        "the-human-eye-and-the-colourful-world": ("ey", 10, "The Human Eye and the Colourful World"),
        "electricity": ("el", 11, "Electricity"),
        "magnetic-effects-of-electric-current": ("me", 12, "Magnetic Effects of Electric Current"),
        "our-environment": ("oe", 13, "Our Environment"),
    },
    "maths10": {
        "real-numbers": ("rn", 1, "Real Numbers"),
        "polynomials": ("po", 2, "Polynomials"),
        "pair-of-linear-equations-in-two-variables": ("pl", 3, "Pair of Linear Equations in Two Variables"),
        "quadratic-equations": ("qe", 4, "Quadratic Equations"),
        "arithmetic-progressions": ("ap", 5, "Arithmetic Progressions"),
        "triangles": ("tr", 6, "Triangles"),
        "coordinate-geometry": ("cg", 7, "Coordinate Geometry"),
        "introduction-to-trigonometry": ("it", 8, "Introduction to Trigonometry"),
        "some-applications-of-trigonometry": ("at", 9, "Some Applications of Trigonometry"),
        "circles": ("ci", 10, "Circles"),
        "areas-related-to-circles": ("ar", 11, "Areas Related to Circles"),
        "surface-areas-and-volumes": ("sv", 12, "Surface Areas and Volumes"),
        "statistics": ("st", 13, "Statistics"),
        "probability": ("pr", 14, "Probability"),
    },
}

# UP Board Class 12 Chemistry: the rationalised NCERT chapters, plus three the 2023 and 2024 UP
# papers still asked from the pre-2023 book, placed after them (old book numbers do not fit).
CHAPTERS["up-chemistry"] = {
    **CHAPTERS["chemistry"],
    "the-solid-state": ("ss", 11, "The Solid State (pre-2023 NCERT XII 1)"),
    "surface-chemistry": ("sc", 12, "Surface Chemistry (pre-2023 NCERT XII 5)"),
    "the-p-block-elements": ("pb", 13, "The p-Block Elements (pre-2023 NCERT XII 7)"),
}
CHAPTERS["up-physics"] = dict(CHAPTERS["physics"])
CHAPTERS["up-maths"] = dict(CHAPTERS["maths"])
CHAPTERS["up-biology"] = dict(CHAPTERS["biology"])
# Bihar Class 12 Physics: the rationalised chapters, plus Communication Systems, which the 2024 to
# 2026 BSEB papers still ask from the pre-2023 book.
CHAPTERS["bihar-physics"] = {
    **CHAPTERS["physics"],
    "communication-systems": ("cs", 15, "Communication Systems (pre-2023 NCERT XII 15)"),
}
# Bihar Class 12 Chemistry: the rationalised chapters, plus the six chapters the 2023 to 2026 BSEB
# papers still ask from the pre-2023 book (UP's three, numbered the same, and three more).
CHAPTERS["bihar-chemistry"] = {
    **CHAPTERS["up-chemistry"],
    "isolation-of-elements": ("gp", 14, "General Principles and Processes of Isolation of Elements (pre-2023 NCERT XII 6)"),
    "polymers": ("po", 15, "Polymers (pre-2023 NCERT XII 15)"),
    "chemistry-in-everyday-life": ("ce", 16, "Chemistry in Everyday Life (pre-2023 NCERT XII 16)"),
}
# Bihar Class 12 Maths: the rationalised chapters only (the 2023 to 2026 BSEB papers ask nothing
# from a dropped chapter).
CHAPTERS["bihar-maths"] = dict(CHAPTERS["maths"])
# MP Board Class 12 (2026-12-22): the rationalised chapters only. The one pre-2023 row (The Solid
# State, 2023) gets no page.
CHAPTERS["mp-chemistry"] = dict(CHAPTERS["chemistry"])
CHAPTERS["mp-physics"] = dict(CHAPTERS["physics"])
CHAPTERS["mp-maths"] = dict(CHAPTERS["maths"])
# Notes wave 2026-12-22. Karnataka: the rationalised chapters only. Rajasthan: the same, plus
# Surface Chemistry (2020 and 2023 papers, pre-2023 book). Bihar Biology: plus three chapters the
# BSEB papers still ask from the pre-2023 book. Chapters under 5 questions get no page.
for _s in ("physics", "chemistry", "maths", "biology"):
    CHAPTERS[f"karnataka-{_s}"] = dict(CHAPTERS[_s])
    CHAPTERS[f"rajasthan-{_s}"] = dict(CHAPTERS[_s])
CHAPTERS["rajasthan-chemistry"]["surface-chemistry"] = ("sc", 12, "Surface Chemistry (pre-2023 NCERT XII 5)")
CHAPTERS["bihar-biology"] = {
    **CHAPTERS["biology"],
    "strategies-for-enhancement-in-food-production": ("sf", 14, "Strategies for Enhancement in Food Production (pre-2023 NCERT XII 9)"),
    "reproduction-in-organisms": ("ro", 15, "Reproduction in Organisms (pre-2023 NCERT XII 1)"),
    "environmental-issues": ("ei", 16, "Environmental Issues (pre-2023 NCERT XII 16)"),
}
CHAPTERS["mp-science10"] = dict(CHAPTERS["science10"])
CHAPTERS["mp-maths10"] = dict(CHAPTERS["maths10"])
# MP Board Class 10 Social Science: the four NCERT Class X books as one subject, numbered straight
# through in the order History, Geography, Political Science, Economics.
CHAPTERS["mp-sst10"] = {
    "the-rise-of-nationalism-in-europe": ("re", 1, "History 1 The Rise of Nationalism in Europe"),
    "nationalism-in-india": ("ni", 2, "History 2 Nationalism in India"),
    "the-making-of-a-global-world": ("gw", 3, "History 3 The Making of a Global World"),
    "the-age-of-industrialisation": ("ai", 4, "History 4 The Age of Industrialisation"),
    "print-culture-and-the-modern-world": ("pc", 5, "History 5 Print Culture and the Modern World"),
    "resources-and-development": ("rd", 6, "Geography 1 Resources and Development"),
    "forest-and-wildlife-resources": ("fw", 7, "Geography 2 Forest and Wildlife Resources"),
    "water-resources": ("wr", 8, "Geography 3 Water Resources"),
    "agriculture": ("ag", 9, "Geography 4 Agriculture"),
    "minerals-and-energy-resources": ("me", 10, "Geography 5 Minerals and Energy Resources"),
    "manufacturing-industries": ("mi", 11, "Geography 6 Manufacturing Industries"),
    "lifelines-of-national-economy": ("ll", 12, "Geography 7 Lifelines of National Economy"),
    "power-sharing": ("ps", 13, "Political Science 1 Power-sharing"),
    "federalism": ("fe", 14, "Political Science 2 Federalism"),
    "gender-religion-and-caste": ("gr", 15, "Political Science 3 Gender, Religion and Caste"),
    "political-parties": ("pp", 16, "Political Science 4 Political Parties"),
    "outcomes-of-democracy": ("od", 17, "Political Science 5 Outcomes of Democracy"),
    "development": ("dv", 18, "Economics 1 Development"),
    "sectors-of-the-indian-economy": ("si", 19, "Economics 2 Sectors of the Indian Economy"),
    "money-and-credit": ("mc", 20, "Economics 3 Money and Credit"),
    "globalisation-and-the-indian-economy": ("gl", 21, "Economics 4 Globalisation and the Indian Economy"),
}
# CBSE Class 10 Social Science (2026-12-30): the same four books, with Consumer Rights last.
CHAPTERS["sst10"] = {**CHAPTERS["mp-sst10"], "consumer-rights": ("cr", 22, "Economics 5 Consumer Rights")}
CHAPTERS["up-science10"] = dict(CHAPTERS["science10"])
CHAPTERS["up-maths10"] = dict(CHAPTERS["maths10"])

# Notes wave 2 (2026-12-22). A chapter number of None = no book position (Karnataka's own Social
# Science book, UGC NET, CTET; MHT-CET's Class XI chapters get theirs by hand). A book title starting
# with "=" is written as it is (MHT-CET: Balbharati, not NCERT); a fourth field is the class.
CHAPTERS["bihar-maths10"] = {
    "areas-related-to-circles": ("ar", 11, "Areas Related to Circles"),
    "arithmetic-progressions": ("ap", 5, "Arithmetic Progressions"),
    "circles": ("ci", 10, "Circles"),
    "coordinate-geometry": ("cg", 7, "Coordinate Geometry"),
    "introduction-to-trigonometry": ("it", 8, "Introduction to Trigonometry"),
    "pair-of-linear-equations-in-two-variables": ("pl", 3, "Pair of Linear Equations in Two Variables"),
    "polynomials": ("po", 2, "Polynomials"),
    "probability": ("pr", 14, "Probability"),
    "quadratic-equations": ("qe", 4, "Quadratic Equations"),
    "real-numbers": ("rn", 1, "Real Numbers"),
    "some-applications-of-trigonometry": ("at", 9, "Some Applications of Trigonometry"),
    "statistics": ("st", 13, "Statistics"),
    "surface-areas-and-volumes": ("sv", 12, "Surface Areas and Volumes"),
    "triangles": ("tr", 6, "Triangles"),
}
CHAPTERS["bihar-science10"] = {
    "acids-bases-and-salts": ("ab", 2, "Acids, Bases and Salts"),
    "carbon-and-its-compounds": ("cc", 4, "Carbon and its Compounds"),
    "chemical-reactions-and-equations": ("cr", 1, "Chemical Reactions and Equations"),
    "control-and-coordination": ("co", 6, "Control and Coordination"),
    "electricity": ("el", 11, "Electricity"),
    "heredity": ("he", 8, "Heredity"),
    "how-do-organisms-reproduce": ("rp", 7, "How do Organisms Reproduce?"),
    "life-processes": ("lp", 5, "Life Processes"),
    "light-reflection-and-refraction": ("lr", 9, "Light: Reflection and Refraction"),
    "magnetic-effects-of-electric-current": ("me", 12, "Magnetic Effects of Electric Current"),
    "management-of-natural-resources": ("ma", 16, "Management of Natural Resources (pre-2023 NCERT X 16)"),
    "metals-and-non-metals": ("mn", 3, "Metals and Non-metals"),
    "our-environment": ("oe", 13, "Our Environment"),
    "periodic-classification-of-elements": ("pc", 14, "Periodic Classification of Elements (pre-2023 NCERT X 5)"),
    "sources-of-energy": ("se", 15, "Sources of Energy (pre-2023 NCERT X 14)"),
    "the-human-eye-and-the-colourful-world": ("ey", 10, "The Human Eye and the Colourful World"),
}
CHAPTERS["bihar-sst10"] = {
    "agriculture": ("ag", 9, "Geography 4 Agriculture"),
    "development": ("dv", 18, "Economics 1 Development"),
    "disaster-management": ("dm", 22, "Disaster Management (Bihar Board Class 10 textbook)"),
    "federalism": ("fe", 14, "Political Science 2 Federalism"),
    "forest-and-wildlife-resources": ("fw", 7, "Geography 2 Forest and Wildlife Resources"),
    "geography-of-bihar": ("gb", 23, "Geography of Bihar (Bihar Board Class 10 textbook)"),
    "globalisation-and-the-indian-economy": ("gl", 21, "Economics 4 Globalisation and the Indian Economy"),
    "lifelines-of-national-economy": ("ll", 12, "Geography 7 Lifelines of National Economy"),
    "manufacturing-industries": ("mi", 11, "Geography 6 Manufacturing Industries"),
    "minerals-and-energy-resources": ("me", 10, "Geography 5 Minerals and Energy Resources"),
    "money-and-credit": ("mc", 20, "Economics 3 Money and Credit"),
    "nationalism-in-india": ("ni", 2, "History 2 Nationalism in India"),
    "nationalist-movement-in-indo-china": ("nm", 24, "Nationalist Movement in Indo-China (Bihar Board Class 10 textbook)"),
    "our-financial-institutions": ("of", 25, "Our Financial Institutions (Bihar Board Class 10 textbook)"),
    "outcomes-of-democracy": ("od", 17, "Political Science 5 Outcomes of Democracy"),
    "political-parties": ("pp", 16, "Political Science 4 Political Parties"),
    "popular-struggles-and-movements": ("ps", 26, "Popular Struggles and Movements (Bihar Board Class 10 textbook)"),
    "print-culture-and-the-modern-world": ("pc", 5, "History 5 Print Culture and the Modern World"),
    "resources-and-development": ("rd", 6, "Geography 1 Resources and Development"),
    "sectors-of-the-indian-economy": ("si", 19, "Economics 2 Sectors of the Indian Economy"),
    "socialism-and-communism": ("sc", 27, "Socialism and Communism (Bihar Board Class 10 textbook)"),
    "state-and-national-income": ("sn", 28, "State and National Income (Bihar Board Class 10 textbook)"),
    "the-making-of-a-global-world": ("gw", 3, "History 3 The Making of a Global World"),
    "the-rise-of-nationalism-in-europe": ("re", 1, "History 1 The Rise of Nationalism in Europe"),
    "urbanisation-and-urban-life": ("uu", 29, "Urbanisation and Urban Life (Bihar Board Class 10 textbook)"),
    "water-resources": ("wr", 8, "Geography 3 Water Resources"),
}
CHAPTERS["ctet2-english"] = {
    "pedagogy-of-language-development": ("pl", None, ""),
    "reading-comprehension": ("rc", None, ""),
}
CHAPTERS["ctet2-hindi"] = {
    "pedagogy-of-language-development": ("pl", None, ""),
    "reading-comprehension": ("rc", None, ""),
}
CHAPTERS["ctet2-maths"] = {
    "algebra": ("al", None, ""),
    "data-handling": ("dh", None, ""),
    "geometry": ("ge", None, ""),
    "mensuration": ("me", None, ""),
    "number-system": ("ns", None, ""),
    "pedagogy-of-mathematics": ("pm", None, ""),
}
CHAPTERS["ctet2-science"] = {
    "how-things-work": ("ht", None, ""),
    "materials": ("ma", None, ""),
    "moving-things-people-and-ideas": ("mt", None, ""),
    "natural-phenomena": ("np", None, ""),
    "natural-resources": ("nr", None, ""),
    "pedagogy-of-science": ("ps", None, ""),
    "the-world-of-the-living": ("wl", None, ""),
}
CHAPTERS["ctet2-sst"] = {
    "geography": ("ge", None, ""),
    "history": ("hi", None, ""),
    "pedagogy-of-social-studies": ("ps", None, ""),
    "social-and-political-life": ("sp", None, ""),
}
CHAPTERS["karnataka-maths10"] = {
    "areas-related-to-circles": ("ar", 11, "Areas Related to Circles"),
    "arithmetic-progressions": ("ap", 5, "Arithmetic Progressions"),
    "circles": ("ci", 10, "Circles"),
    "coordinate-geometry": ("cg", 7, "Coordinate Geometry"),
    "introduction-to-trigonometry": ("it", 8, "Introduction to Trigonometry"),
    "pair-of-linear-equations-in-two-variables": ("pl", 3, "Pair of Linear Equations in Two Variables"),
    "polynomials": ("po", 2, "Polynomials"),
    "probability": ("pr", 14, "Probability"),
    "quadratic-equations": ("qe", 4, "Quadratic Equations"),
    "real-numbers": ("rn", 1, "Real Numbers"),
    "some-applications-of-trigonometry": ("at", 9, "Some Applications of Trigonometry"),
    "statistics": ("st", 13, "Statistics"),
    "surface-areas-and-volumes": ("sv", 12, "Surface Areas and Volumes"),
    "triangles": ("tr", 6, "Triangles"),
}
CHAPTERS["karnataka-science10"] = {
    "acids-bases-and-salts": ("ab", 2, "Acids, Bases and Salts"),
    "carbon-and-its-compounds": ("cc", 4, "Carbon and its Compounds"),
    "chemical-reactions-and-equations": ("cr", 1, "Chemical Reactions and Equations"),
    "control-and-coordination": ("co", 6, "Control and Coordination"),
    "electricity": ("el", 11, "Electricity"),
    "heredity": ("he", 8, "Heredity"),
    "how-do-organisms-reproduce": ("rp", 7, "How do Organisms Reproduce?"),
    "life-processes": ("lp", 5, "Life Processes"),
    "light-reflection-and-refraction": ("lr", 9, "Light: Reflection and Refraction"),
    "magnetic-effects-of-electric-current": ("me", 12, "Magnetic Effects of Electric Current"),
    "metals-and-non-metals": ("mn", 3, "Metals and Non-metals"),
    "our-environment": ("oe", 13, "Our Environment"),
    "periodic-classification-of-elements": ("pc", 14, "Periodic Classification of Elements (pre-2023 NCERT X 5)"),
    "sources-of-energy": ("se", 15, "Sources of Energy (pre-2023 NCERT X 14)"),
    "the-human-eye-and-the-colourful-world": ("ey", 10, "The Human Eye and the Colourful World"),
}
CHAPTERS["karnataka-sst10"] = {
    "bank-transactions": ("bt", None, ""),
    "challenges-of-india-and-their-remedies": ("ct", None, ""),
    "collective-behaviour-and-protests": ("cb", None, ""),
    "consumer-education-and-protection": ("ce", None, ""),
    "economy-and-government": ("eg", None, ""),
    "entrepreneurship": ("en", None, ""),
    "india-after-independence": ("ai", None, ""),
    "india-geographical-position-and-physical-features": ("gp", None, ""),
    "india-natural-disasters": ("nd", None, ""),
    "india-transport-and-communication": ("tc", None, ""),
    "opposition-to-british-rule-in-karnataka-and-wodiyars-of-mysore": ("ob", None, ""),
    "public-finance-and-budget": ("pf", None, ""),
    "rural-development": ("rd", None, ""),
    "social-and-religious-reform-movements": ("sr", None, ""),
    "social-challenges": ("sc", None, ""),
    "social-stratification": ("ss", None, ""),
    "the-extension-of-the-british-rule": ("eb", None, ""),
    "the-first-war-of-indian-independence-1857": ("fw", None, ""),
    "the-freedom-struggle": ("fs", None, ""),
    "the-impact-of-the-british-rule-in-india": ("ib", None, ""),
    "work-and-economic-life": ("we", None, ""),
    "world-organisations": ("wo", None, ""),
    "world-wars-and-indias-role": ("ww", None, ""),
}
CHAPTERS["cet-biology"] = {
    "biodiversity-conservation-and-environmental-issues": ("bc", 15, "=XII 15 Biodiversity, Conservation and Environmental Issues", 12),
    "biomolecules": ("ba", None, "", 11),
    "biotechnology": ("bi", 12, "=XII 12 Biotechnology", 12),
    "control-and-coordination": ("cc", 9, "=XII 9 Control and Coordination", 12),
    "ecosystems-and-energy-flow": ("ee", 14, "=XII 14 Ecosystems and Energy Flow", 12),
    "enhancement-of-food-production": ("ef", 11, "=XII 11 Enhancement of Food Production", 12),
    "excretion-and-osmoregulation": ("eo", None, "", 11),
    "human-health-and-diseases": ("hh", 10, "=XII 10 Human Health and Diseases", 12),
    "human-nutrition": ("hn", None, "", 11),
    "inheritance-and-variation": ("iv", 3, "=XII 3 Inheritance and Variation", 12),
    "molecular-basis-of-inheritance": ("mb", 4, "=XII 4 Molecular Basis of Inheritance", 12),
    "organisms-and-populations": ("op", 13, "=XII 13 Organisms and Populations", 12),
    "origin-and-evolution-of-life": ("oe", 5, "=XII 5 Origin and Evolution of Life", 12),
    "plant-growth-and-mineral-nutrition": ("pg", 7, "=XII 7 Plant Growth and Mineral Nutrition", 12),
    "plant-water-relation": ("pw", 6, "=XII 6 Plant Water Relation", 12),
    "reproduction-in-lower-and-higher-animals": ("rl", 2, "=XII 2 Reproduction in Lower and Higher Animals", 12),
    "reproduction-in-lower-and-higher-plants": ("re", 1, "=XII 1 Reproduction in Lower and Higher Plants", 12),
    "respiration-and-circulation": ("rc", 8, "=XII 8 Respiration and Circulation", 12),
    "respiration-and-energy-transfer": ("ra", None, "", 11),
}
CHAPTERS["mp-biology"] = {
    "biodiversity-and-conservation": ("bc", 13, "Biodiversity and Conservation"),
    "biotechnology-and-its-applications": ("ba", 10, "Biotechnology and its Applications"),
    "biotechnology-principles-and-processes": ("bp", 9, "Biotechnology: Principles and Processes"),
    "ecosystem": ("ec", 12, "Ecosystem"),
    "evolution": ("ev", 6, "Evolution"),
    "human-health-and-disease": ("hh", 7, "Human Health and Disease"),
    "human-reproduction": ("hr", 2, "Human Reproduction"),
    "microbes-in-human-welfare": ("mw", 8, "Microbes in Human Welfare"),
    "molecular-basis-of-inheritance": ("mb", 5, "Molecular Basis of Inheritance"),
    "organisms-and-populations": ("op", 11, "Organisms and Populations"),
    "principles-of-inheritance-and-variation": ("pi", 4, "Principles of Inheritance and Variation"),
    "reproductive-health": ("rh", 3, "Reproductive Health"),
    "sexual-reproduction-in-flowering-plants": ("sr", 1, "Sexual Reproduction in Flowering Plants"),
}
CHAPTERS["rajasthan-maths10"] = {
    "areas-related-to-circles": ("ar", 11, "Areas Related to Circles"),
    "arithmetic-progressions": ("ap", 5, "Arithmetic Progressions"),
    "circles": ("ci", 10, "Circles"),
    "coordinate-geometry": ("cg", 7, "Coordinate Geometry"),
    "introduction-to-trigonometry": ("it", 8, "Introduction to Trigonometry"),
    "pair-of-linear-equations-in-two-variables": ("pl", 3, "Pair of Linear Equations in Two Variables"),
    "polynomials": ("po", 2, "Polynomials"),
    "probability": ("pr", 14, "Probability"),
    "quadratic-equations": ("qe", 4, "Quadratic Equations"),
    "real-numbers": ("rn", 1, "Real Numbers"),
    "some-applications-of-trigonometry": ("at", 9, "Some Applications of Trigonometry"),
    "statistics": ("st", 13, "Statistics"),
    "surface-areas-and-volumes": ("sv", 12, "Surface Areas and Volumes"),
    "triangles": ("tr", 6, "Triangles"),
}
CHAPTERS["rajasthan-science10"] = {
    "acids-bases-and-salts": ("ab", 2, "Acids, Bases and Salts"),
    "carbon-and-its-compounds": ("cc", 4, "Carbon and its Compounds"),
    "chemical-reactions-and-equations": ("cr", 1, "Chemical Reactions and Equations"),
    "control-and-coordination": ("co", 6, "Control and Coordination"),
    "electricity": ("el", 11, "Electricity"),
    "heredity": ("he", 8, "Heredity"),
    "how-do-organisms-reproduce": ("rp", 7, "How do Organisms Reproduce?"),
    "life-processes": ("lp", 5, "Life Processes"),
    "light-reflection-and-refraction": ("lr", 9, "Light: Reflection and Refraction"),
    "magnetic-effects-of-electric-current": ("me", 12, "Magnetic Effects of Electric Current"),
    "metals-and-non-metals": ("mn", 3, "Metals and Non-metals"),
    "our-environment": ("oe", 13, "Our Environment"),
    "periodic-classification-of-elements": ("pc", 14, "Periodic Classification of Elements (pre-2023 NCERT X 5)"),
    "the-human-eye-and-the-colourful-world": ("ey", 10, "The Human Eye and the Colourful World"),
}
CHAPTERS["rajasthan-sst10"] = {
    "agriculture": ("ag", 9, "Geography 4 Agriculture"),
    "consumer-rights": ("cr", 22, "Consumer Rights (Rajasthan Board Class 10 textbook)"),
    "development": ("dv", 18, "Economics 1 Development"),
    "federalism": ("fe", 14, "Political Science 2 Federalism"),
    "forest-and-wildlife-resources": ("fw", 7, "Geography 2 Forest and Wildlife Resources"),
    "gender-religion-and-caste": ("gr", 15, "Political Science 3 Gender, Religion and Caste"),
    "globalisation-and-the-indian-economy": ("gl", 21, "Economics 4 Globalisation and the Indian Economy"),
    "lifelines-of-national-economy": ("ll", 12, "Geography 7 Lifelines of National Economy"),
    "manufacturing-industries": ("mi", 11, "Geography 6 Manufacturing Industries"),
    "minerals-and-energy-resources": ("me", 10, "Geography 5 Minerals and Energy Resources"),
    "money-and-credit": ("mc", 20, "Economics 3 Money and Credit"),
    "nationalism-in-india": ("ni", 2, "History 2 Nationalism in India"),
    "outcomes-of-democracy": ("od", 17, "Political Science 5 Outcomes of Democracy"),
    "political-parties": ("pp", 16, "Political Science 4 Political Parties"),
    "power-sharing": ("ps", 13, "Political Science 1 Power-sharing"),
    "print-culture-and-the-modern-world": ("pc", 5, "History 5 Print Culture and the Modern World"),
    "resources-and-development": ("rd", 6, "Geography 1 Resources and Development"),
    "sectors-of-the-indian-economy": ("si", 19, "Economics 2 Sectors of the Indian Economy"),
    "the-age-of-industrialisation": ("ai", 4, "History 4 The Age of Industrialisation"),
    "the-making-of-a-global-world": ("gw", 3, "History 3 The Making of a Global World"),
    "the-rise-of-nationalism-in-europe": ("re", 1, "History 1 The Rise of Nationalism in Europe"),
    "water-resources": ("wr", 8, "Geography 3 Water Resources"),
}
CHAPTERS["ugc-net"] = {
    "communication": ("co", None, ""),
    "comprehension": ("ca", None, ""),
    "data-interpretation": ("di", None, ""),
    "higher-education-system": ("he", None, ""),
    "information-and-communication-technology": ("ic", None, ""),
    "logical-reasoning": ("lr", None, ""),
    "mathematical-reasoning-and-aptitude": ("mr", None, ""),
    "people-development-and-environment": ("pd", None, ""),
    "research-aptitude": ("ra", None, ""),
    "teaching-aptitude": ("ta", None, ""),
}

subj, slug = sys.argv[1], sys.argv[2]
db_subject, display, const_stem, pstem, cls, route, *rest = SUBJECTS[subj]
exam = rest[0] if rest else f"CBSE Class {cls}"
code, no, book, *cls_c = CHAPTERS[subj][slug]
roman = {10: "X", 12: "XII"}[cls]
prefix, cprefix, const = f"{pstem}-{code}", f"{pstem}{code}", f"{const_stem}_{code.upper()}"

chapter_ts = io.open(os.path.join("src", "app", "notes", route, slug, "_data", "chapter.ts"), encoding="utf-8").read()
m = re.search(r'chapterName:\s*"([^"]+)"', chapter_ts)
# The chip is visible text: a DB name such as "Light — Reflection and Refraction" keeps its em
# dash in chapterName, but the chip reads "Light: Reflection and Refraction notes" (voice ratchet).
chip = f"{m.group(1).replace(chr(0x2014), ':').replace(' :', ':')} notes"

# Child scripts print JSON that may carry a chapter name with an em dash: force UTF-8 so a
# Windows console code page (cp1252) cannot garble it.
UTF8_ENV = {**os.environ, "PYTHONIOENCODING": "utf-8"}
out = subprocess.run(
    [sys.executable, "scripts/notes-pipeline/cds-gk/reg-from-data.py", route, slug, db_subject, const, prefix,
     cprefix, chip, f"--exam={exam}"], capture_output=True, text=True, encoding="utf-8", env=UTF8_ENV)
if out.returncode:
    sys.exit(out.stderr or out.stdout)
spec = json.loads(out.stdout)
spec["display"] = display
spec["blurb"] = (f"{len(spec['pages'])} pages, one per DB subtopic (kept as they are, in book order).\n"
                 "Order matches `subtopicOrder`.")
spec_path = os.path.join("generated-papers", f"_reg-{prefix}.json")
io.open(spec_path, "w", encoding="utf-8", newline="\n").write(json.dumps(spec, ensure_ascii=False, indent=1))
r = subprocess.run([sys.executable, "scripts/notes-pipeline/cds-gk/register.py", spec_path], capture_output=True, text=True, encoding="utf-8", env=UTF8_ENV)
if r.returncode:
    sys.exit(r.stderr or r.stdout)
print(r.stdout.strip())

# A long board subject leaves no room for "Free PDF" in the chapter title: give it a short one.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import title_subject  # noqa: E402
if title_subject.apply({route}, slug):
    print("title subject", route, slug)

# Book position: one block per CBSE subject route, added after the mh-hsc-12-chemistry block.
p = os.path.join("src", "lib", "notes", "bookOrder.ts")
s = io.open(p, encoding="utf-8").read()
book_text = book[1:] if book.startswith("=") else f"NCERT {roman} {no} {book}"
line = f'    {json.dumps(slug) if "-" in slug else slug}: {{ cls: {cls_c[0] if cls_c else cls}, chapterNo: {no}, book: "{book_text}" }},\n'
block_head = f'  "{route}": {{\n'
if block_head not in s:
    anchor = '  // JEE Mains Chemistry follows the rationalised NCERT books'
    s = s.replace(anchor, (f"  // {exam} {db_subject} (board notes): the rationalised NCERT Class {roman} book.\n"
                           f"  // Add each chapter as it ships.\n" + block_head + "  },\n" + anchor), 1)
start = s.index(block_head) + len(block_head)
# The block's OWN closing line; the body may still be empty, so never search for "\n  },".
end = s.index("  },\n", start)
body = s[start:end]
if no is not None and book_text not in body:
    entries = [l for l in body.splitlines(keepends=True) if l.strip()] + [line]
    entries.sort(key=lambda l: (int(re.search(r"cls: (\d+)", l).group(1)), int(re.search(r"chapterNo: (\d+)", l).group(1))))
    s = s[:start] + "".join(entries) + s[end:]
    io.open(p, "w", encoding="utf-8", newline="").write(s)
    print("book position", route, slug, no)
