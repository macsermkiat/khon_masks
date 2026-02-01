export interface CharacterInfo {
  id: string;
  nameEn: string;
  nameTh: string;
  character: string;
  color: string;
  faceColor: string;
  role: string;
  story: string;
  traits: string[];
  image: string;
}

export const characters: CharacterInfo[] = [
  {
    id: "phra-ram",
    nameEn: "Phra Ram",
    nameTh: "พระราม",
    character: "PHRA_RAM",
    color: "green",
    faceColor: "Green face — symbolizing divine nature",
    role: "The Hero King",
    story:
      "Avatar of Vishnu and hero of the Ramakien. Exiled from his kingdom, he undertakes a journey of sacrifice and courage to rescue Sida from the demon king Tosakanth. Phra Ram embodies dharma, the moral law that governs the universe.",
    traits: ["Justice", "Compassion", "Leadership"],
    image: "/images/masks/PhraRam1.jpg",
  },
  {
    id: "sida",
    nameEn: "Sida",
    nameTh: "สีดา",
    character: "SIDA",
    color: "gold",
    faceColor: "Golden face — reflecting radiant virtue",
    role: "The Faithful Queen",
    story:
      "Wife of Phra Ram, abducted by Tosakanth and tested through hardship. Despite suffering, she remains graceful, calm, and morally unshaken. Her story is one of quiet resilience and the power of inner dignity.",
    traits: ["Purity", "Loyalty", "Resilience"],
    image: "/images/masks/Sida1.jpg",
  },
  {
    id: "hanuman",
    nameEn: "Hanuman",
    nameTh: "หนุมาน",
    character: "HANUMAN",
    color: "white",
    faceColor: "White face — representing purity of purpose",
    role: "The Warrior Guardian",
    story:
      "The mighty white monkey warrior, fearless and fiercely devoted to Phra Ram. Born with divine powers, he leads armies, crosses oceans, and faces impossible odds. Beneath his playful exterior lies unbreakable loyalty.",
    traits: ["Courage", "Loyalty", "Resourcefulness"],
    image: "/images/masks/Hanuman0.jpg",
  },
  {
    id: "tosakanth",
    nameEn: "Tosakanth",
    nameTh: "ทศกัณฐ์",
    character: "TOSAKANTH",
    color: "green",
    faceColor: "Green multi-tiered mask — layers of power and intellect",
    role: "The Demon King",
    story:
      "The ten-faced, twenty-armed demon king of Lanka. A brilliant scholar and powerful ruler whose downfall comes from unchecked desire. He is the Ramakien's most complex character — learned, devoted to his kingdom, yet tragically flawed.",
    traits: ["Power", "Intellect", "Ambition"],
    image: "/images/masks/Todsakanth1.jpg",
  },
  {
    id: "phra-rak",
    nameEn: "Phra Rak",
    nameTh: "พระลักษมณ์",
    character: "PHRA_RAK",
    color: "gold",
    faceColor: "Warm gold face — the warmth of brotherhood",
    role: "The Devoted Brother",
    story:
      "Younger brother of Phra Ram and his most steadfast companion. He abandons comfort and status to share his brother's exile, fighting at his side through every trial. Phra Rak embodies quiet heroism and selfless devotion.",
    traits: ["Brotherhood", "Devotion", "Selflessness"],
    image: "/images/masks/PhraRak1.jpg",
  },
];

export const craftsmanshipSteps = [
  {
    step: 1,
    title: "Clay Sculpting",
    titleTh: "การปั้นดินเหนียว",
    description:
      "A master artisan sculpts the base form from clay, shaping the unique facial features and expressions of each character according to centuries-old proportional standards.",
  },
  {
    step: 2,
    title: "Papier-Mache Layering",
    titleTh: "การทำกระดาษแปะ",
    description:
      "Layers of khoi paper (traditional Thai bark paper) are carefully applied over the clay mold, building strength and structure. Each layer must dry completely before the next is added.",
  },
  {
    step: 3,
    title: "Lacquer & Foundation",
    titleTh: "การลงรักและพื้น",
    description:
      "The dried shell is coated with natural lacquer for durability and waterproofing. Multiple foundation layers create a smooth, even surface for painting and decoration.",
  },
  {
    step: 4,
    title: "Gold Leaf Application",
    titleTh: "การปิดทองคำเปลว",
    description:
      "Genuine gold leaf is meticulously applied by hand, a process requiring extraordinary patience and precision. The gold creates the luminous quality that defines Khon masks.",
  },
  {
    step: 5,
    title: "Hand Painting & Detail",
    titleTh: "การเขียนลายและตกแต่ง",
    description:
      "Traditional pigments are mixed and applied using fine brushes. Each detail — from eyebrows to lip color — follows precise iconographic rules that identify the character.",
  },
  {
    step: 6,
    title: "Crown & Ornamentation",
    titleTh: "การประดับเครื่องประดับ",
    description:
      "The crown (chada) and ornamental elements are crafted separately and attached. Gemstones, mirror inlays, and decorative elements complete the mask's regal appearance.",
  },
];
