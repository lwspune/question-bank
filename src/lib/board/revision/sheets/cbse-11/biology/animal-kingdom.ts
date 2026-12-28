import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 4 Animal Kingdom. Basis of classification, the
 * phyla, the vertebrate classes and their examples checked against the NCERT
 * text (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Animal Kingdom",
  chapterSlug: "animal-kingdom",
  source: "NCERT Biology (CBSE Class 11), Chapter 4",
  keyPoints: [
    {
      term: "Levels of organisation",
      text: "**Cellular:** loose cell aggregates (sponges). **Tissue:** coelenterates, ctenophores. **Organ:** platyhelminthes. **Organ system:** aschelminthes onwards. Digestive system: **incomplete** (one opening, Platyhelminthes) or complete. Circulation: **open** (cells bathed in blood) or **closed** (through vessels).",
    },
    {
      term: "Symmetry",
      text: "**Asymmetrical:** most sponges. **Radial** (any plane through the central axis gives two identical halves): coelenterates, ctenophores, echinoderms. **Bilateral** (only one plane): annelids, arthropods and others. Echinoderm **larvae are bilateral**, adults radial.",
    },
    {
      term: "Germ layers",
      text: "**Diploblastic:** ectoderm and endoderm with undifferentiated **mesoglea** between them (coelenterates). **Triploblastic:** a third layer, **mesoderm**, between them (platyhelminthes to chordates).",
    },
    {
      term: "Coelom",
      text: "A body cavity **lined by mesoderm**. **Coelomates:** annelids, molluscs, arthropods, echinoderms, hemichordates, chordates. **Pseudocoelomates:** mesoderm in scattered pouches (aschelminthes). **Acoelomates:** no cavity (platyhelminthes).",
    },
    {
      term: "Segmentation and notochord",
      text: "**Metameric segmentation (metamerism):** body divided externally and internally into segments with serial repetition of organs (earthworm). **Notochord:** a mesodermally derived **rod-like structure on the dorsal side** in the embryo. With it, chordates; without it, non-chordates (porifera to echinoderms).",
    },
    {
      term: "Porifera",
      text: "Sponges: marine, mostly asymmetrical, **cellular level**. **Canal system:** water enters by **ostia**, passes the **spongocoel**, leaves by the **osculum**. **Choanocytes** (collar cells) line it; digestion intracellular. Skeleton of **spicules or spongin**. **Hermaphrodite**; internal fertilisation, indirect development. *Sycon*, *Spongilla*, *Euspongia*.",
    },
    {
      term: "Coelenterata and Ctenophora",
      text: "**Cnidaria:** radial, diploblastic, tissue level; **cnidoblasts** with **nematocysts** for anchorage, defence and prey capture; one opening (mouth on **hypostome**). Forms **polyp** (sessile: *Hydra*, *Adamsia*) and **medusa**; both alternate in **metagenesis** (*Obelia*). *Physalia*, *Meandrina*. **Ctenophores** (comb jellies): **eight rows of comb plates**, **bioluminescence**; *Pleurobrachia*, *Ctenoplana*.",
    },
    {
      term: "Platyhelminthes and Aschelminthes",
      text: "**Flatworms:** dorso-ventrally flat, bilateral, triploblastic, **acoelomate**, organ level; **hooks and suckers** in parasites; **flame cells** for osmoregulation and excretion; *Planaria* regenerates. *Taenia*, *Fasciola*. **Roundworms:** circular in section, **pseudocoelomate**, complete gut with muscular pharynx; dioecious, **females longer**. *Ascaris*, *Wuchereria*, *Ancylostoma*.",
    },
    {
      term: "Annelida",
      text: "Triploblastic, **metamerically segmented**, coelomate (Latin *annulus*: little ring). Longitudinal and circular muscles; *Nereis* has **parapodia** for swimming. **Closed** circulation; **nephridia** for osmoregulation and excretion. *Nereis* is dioecious; **earthworm and leech are monoecious**. *Pheretima*, *Hirudinaria*.",
    },
    {
      term: "Arthropoda",
      text: "The **largest phylum**: over **two-thirds** of named species. **Chitinous exoskeleton**; head, thorax, abdomen; **jointed appendages**. Respiration by gills, book gills, book lungs or **tracheal system**; **open** circulation; excretion by **Malpighian tubules**. *Apis*, *Bombyx*, *Laccifer*; vectors *Anopheles*, *Culex*, *Aedes*; living fossil ***Limulus***.",
    },
    {
      term: "Mollusca and Echinodermata",
      text: "**Molluscs** (second largest): unsegmented, **calcareous shell**, head, **muscular foot**, visceral hump under a **mantle**; feather-like gills in the mantle cavity; rasping **radula**. *Pila*, *Pinctada*, *Sepia*, *Loligo*, *Octopus*. **Echinoderms:** calcareous ossicles (spiny bodied), all marine; **water vascular system** for locomotion, food and respiration. *Asterias*, *Echinus*, *Antedon*.",
    },
    {
      term: "Hemichordata and Chordata",
      text: "**Hemichordates:** worm-like, marine; proboscis, collar, trunk; a **stomochord** like a notochord; now a separate non-chordate phylum (*Balanoglossus*). **Chordates:** **notochord, dorsal hollow nerve cord, paired pharyngeal gill slits**, post-anal tail, closed circulation. **Urochordata** (*Ascidia*), **Cephalochordata** (*Branchiostoma*), **Vertebrata**.",
    },
    {
      term: "Fishes and cyclostomes",
      text: "**Cyclostomata** (Agnatha): jawless sucking mouth, ectoparasites on fishes (*Petromyzon*). **Chondrichthyes:** cartilaginous, **placoid scales**, gill slits **without operculum**, no air bladder; claspers in males (*Scoliodon*, *Pristis*, *Trygon*, *Torpedo*). **Osteichthyes:** bony, four pairs of gills **with operculum**, **air bladder** (*Exocoetus*, *Hippocampus*, *Labeo*, *Catla*).",
    },
    {
      term: "Tetrapods",
      text: "**Amphibia:** moist skin, **cloaca**, three-chambered heart, external fertilisation (*Rana*, *Bufo*, *Ichthyophis*). **Reptilia:** dry cornified skin, scales; heart three-chambered, **four in crocodiles**. **Aves:** feathers, beak, **pneumatic** bones, air sacs, oil gland only. **Mammalia:** **mammary glands, hair, pinnae**, four-chambered heart; viviparous except oviparous ***Ornithorhynchus***.",
    },
  ],
  formulas: [],
  derivations: [],
  diagrams: [
    {
      title: "Germinal layers: diploblastic and triploblastic (Figure 4.2)",
      labels: ["ectoderm", "endoderm", "mesoglea (diploblastic)", "mesoderm (triploblastic)"],
    },
    {
      title: "Coelomate, pseudocoelomate, acoelomate in section (Figure 4.3)",
      labels: ["ectoderm, mesoderm, endoderm", "coelom lined by mesoderm", "pseudocoelom", "gut, no cavity (acoelomate)"],
    },
    {
      title: "Chordate characteristics (Figure 4.16)",
      labels: ["notochord", "dorsal hollow nerve cord", "pharyngeal gill slits", "post-anal tail"],
    },
    {
      title: "Radial and bilateral symmetry (Figure 4.1)",
      labels: ["plane through the central axis", "two identical halves", "one plane only (bilateral)"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Coelom types wrongly matched",
      body: "**Acoelomate:** platyhelminthes. **Pseudocoelomate:** aschelminthes. **Coelomate:** annelids onwards. The coelom is lined by **mesoderm**; a pseudocoelom is not.",
    },
    {
      title: "Chordate and non-chordate features reversed",
      body: "**Chordates:** notochord; nerve cord **dorsal, hollow, single**; gill slits; heart **ventral**; post-anal tail. **Non-chordates:** nerve cord **ventral, solid, double**; heart dorsal.",
    },
    {
      title: "All chordates called vertebrates",
      body: "**All vertebrates are chordates, but not all chordates are vertebrates**: in vertebrates the notochord is replaced by a vertebral column in the adult.",
    },
    {
      title: "Operculum and air bladder in sharks",
      body: "Cartilaginous fishes have **no operculum** and **no air bladder**, so they swim constantly. Bony fishes have both.",
    },
    {
      title: "Earthworm called dioecious",
      body: "*Nereis* is **dioecious**; **earthworm and leech are monoecious**. Sponges, ctenophores and flatworms are also hermaphrodite.",
    },
  ],
};

export default sheet;
