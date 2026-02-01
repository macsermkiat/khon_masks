export interface Product {
  id: string;
  slug: string;
  nameEn: string;
  nameTh: string;
  character: string;
  descriptionEn: string;
  descriptionTh: string;
  symbolism: string[];
  targetAudience: string;
  price: number;
  images: string[];
  specifications: {
    height: string;
    width: string;
    materials: string;
    weight: string;
  };
  careInstructions: string;
  stock: number;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: "clp_phra_ram",
    slug: "phra-ram-mask",
    nameEn: "Phra Ram",
    nameTh: "พระราม",
    character: "PHRA_RAM",
    descriptionEn:
      "Phra Ram is the hero of the Ramakien, Thailand's national epic. As the avatar of the god Vishnu, he embodies dharma — the moral law that governs the universe. Exiled from his kingdom, he undertakes a journey of sacrifice and courage to rescue his beloved Sida from the demon king Tosakanth. Phra Ram represents the ideal ruler: just, compassionate, and unshakable in his principles. His green face symbolizes his divine nature and connection to the natural world.",
    descriptionTh:
      "พระรามเป็นตัวเอกของรามเกียรติ์ มหากาพย์ประจำชาติไทย ในฐานะอวตารของพระวิษณุ พระองค์เป็นตัวแทนของธรรมะ — กฎแห่งศีลธรรมที่ครองจักรวาล ถูกเนรเทศจากอาณาจักร พระองค์เดินทางด้วยการเสียสละและความกล้าหาญเพื่อช่วยเหลือนางสีดาจากทศกัณฐ์ พระรามเป็นตัวแทนของผู้ปกครองในอุดมคติ: ยุติธรรม เมตตา และมั่นคงในหลักการ พระพักตร์สีเขียวเป็นสัญลักษณ์ของความเป็นเทพและการเชื่อมโยงกับธรรมชาติ",
    symbolism: [
      "DHARMA, JUSTICE, AND MORAL LEADERSHIP",
      "SACRIFICE AND UNWAVERING PRINCIPLE",
      "DIVINE COMPASSION AND KINGLY STRENGTH",
    ],
    targetAudience:
      "Ideal for leaders, professionals, and collectors who value ethics, balance, and inner strength",
    price: 2800.0,
    images: [
      "/images/masks/PhraRam1.jpg",
      "/images/masks/PhraRam2.jpg",
    ],
    specifications: {
      height: "38 cm",
      width: "28 cm",
      materials: "Papier-mâché, gold leaf, traditional green pigment, lacquer",
      weight: "1.4 kg",
    },
    careInstructions:
      "Display in a cool, dry environment away from direct sunlight. Dust gently with a soft, dry cloth. Avoid moisture and humidity. Handle with clean, dry hands to preserve the gold leaf and painted surfaces. Store in the provided padded case when not on display.",
    stock: 5,
    featured: true,
  },
  {
    id: "clp_sida",
    slug: "sida-mask",
    nameEn: "Sida",
    nameTh: "สีดา",
    character: "SIDA",
    descriptionEn:
      "Sida represents purity, loyalty, and inner strength. In the Ramakien, she is the devoted wife of Phra Ram, abducted by Tosakanth and tested through hardship. Despite suffering, she remains graceful, calm, and morally unshaken. Her story is one of quiet resilience — a reminder that true dignity comes not from power but from the strength of one's character. Sida's golden face reflects her radiant virtue and noble spirit.",
    descriptionTh:
      "สีดาเป็นตัวแทนของความบริสุทธิ์ ความจงรักภักดี และความแข็งแกร่งภายใน ในรามเกียรติ์ นางเป็นภรรยาผู้ซื่อสัตย์ของพระราม ถูกทศกัณฐ์ลักพาตัวและถูกทดสอบผ่านความยากลำบาก แม้จะทุกข์ทรมาน นางยังคงสง่างาม สงบ และมั่นคงในศีลธรรม เรื่องราวของนางเป็นเรื่องของความอดทนอย่างเงียบๆ เตือนใจว่าศักดิ์ศรีที่แท้จริงไม่ได้มาจากอำนาจ แต่มาจากความเข้มแข็งของจิตใจ พระพักตร์สีทองสะท้อนถึงคุณธรรมอันเจิดจ้าและจิตวิญญาณอันสูงส่ง",
    symbolism: [
      "VIRTUE, FAITHFULNESS, AND COMPASSION",
      "FEMININE STRENGTH AND DIGNITY",
      "CALM BEAUTY ROOTED IN RESILIENCE",
    ],
    targetAudience:
      "Perfect for collectors who value elegance, spiritual balance, and stories of quiet strength",
    price: 2500.0,
    images: [
      "/images/masks/Sida1.jpg",
      "/images/masks/Sida2.jpg",
      "/images/masks/Sida3.jpg",
    ],
    specifications: {
      height: "35 cm",
      width: "25 cm",
      materials: "Papier-mâché, gold leaf, traditional paint, gemstone inlays",
      weight: "1.2 kg",
    },
    careInstructions:
      "Display in a cool, dry environment away from direct sunlight. Dust gently with a soft, dry cloth. Avoid moisture and humidity. Handle with clean, dry hands to preserve the gold leaf and painted surfaces. Store in the provided padded case when not on display.",
    stock: 8,
    featured: true,
  },
  {
    id: "clp_hanuman",
    slug: "hanuman-mask",
    nameEn: "Hanuman",
    nameTh: "หนุมาน",
    character: "HANUMAN",
    descriptionEn:
      "Hanuman is the mighty white monkey warrior — fearless, resourceful, and fiercely devoted to Phra Ram. Born with divine powers, he leads armies, crosses oceans, and faces impossible odds with a grin. Yet beneath his playful exterior lies an unbreakable loyalty and a willingness to sacrifice everything for those he serves. Hanuman's white face represents purity of purpose, while his fierce expression captures the warrior spirit that makes him Thailand's most beloved mythical hero.",
    descriptionTh:
      "หนุมานเป็นนักรบวานรสีขาวผู้ทรงพลัง กล้าหาญ มีไหวพริบ และจงรักภักดีต่อพระรามอย่างแรงกล้า เกิดมาพร้อมพลังเทพ นำทัพ ข้ามมหาสมุทร และเผชิญกับสิ่งที่เป็นไปไม่ได้ด้วยรอยยิ้ม แต่ภายใต้ท่าทางร่าเริงคือความจงรักภักดีที่ไม่มีวันแตกหักและความเต็มใจที่จะเสียสละทุกอย่างเพื่อผู้ที่รับใช้ พระพักตร์สีขาวเป็นสัญลักษณ์ของความบริสุทธิ์แห่งจุดมุ่งหมาย ท่าทางดุร้ายจับจิตวิญญาณนักรบที่ทำให้เขาเป็นวีรบุรุษในตำนานที่คนไทยรักมากที่สุด",
    symbolism: [
      "UNWAVERING LOYALTY AND DEVOTION",
      "FEARLESS COURAGE AND WARRIOR SPIRIT",
      "BOUNDLESS ENERGY AND RESOURCEFULNESS",
    ],
    targetAudience:
      "Perfect for those who admire courage, loyalty, and the unstoppable spirit of a true warrior",
    price: 3200.0,
    images: [
      "/images/masks/Hanuman0.jpg",
      "/images/masks/Hanuman1.jpg",
      "/images/masks/Hanuman2.jpg",
      "/images/masks/Hanuman3.jpg",
    ],
    specifications: {
      height: "40 cm",
      width: "30 cm",
      materials:
        "Papier-mâché, white pigment, gold leaf, crystal accents, lacquer",
      weight: "1.6 kg",
    },
    careInstructions:
      "Display in a cool, dry environment away from direct sunlight. Dust gently with a soft, dry cloth. Avoid moisture and humidity. Handle with clean, dry hands to preserve the gold leaf and crystal accents. Store in the provided padded case when not on display.",
    stock: 3,
    featured: true,
  },
  {
    id: "clp_tosakanth",
    slug: "tosakanth-mask",
    nameEn: "Tosakanth",
    nameTh: "ทศกัณฐ์",
    character: "TOSAKANTH",
    descriptionEn:
      "Tosakanth, the ten-faced, twenty-armed demon king of Lanka, is the Ramakien's most complex character. A brilliant scholar and powerful ruler, his downfall comes not from weakness but from unchecked desire. He abducts Sida, setting the epic's central conflict in motion. Yet Tosakanth is no simple villain — he is learned in the arts, devoted to his kingdom, and possesses a tragic grandeur that commands respect even in defeat. His elaborate green mask with its multiple tiers represents the layers of power, intellect, and passion that define him.",
    descriptionTh:
      "ทศกัณฐ์ ราชาอสูรสิบหน้ายี่สิบแขนแห่งลงกา เป็นตัวละครที่ซับซ้อนที่สุดในรามเกียรติ์ เป็นปราชญ์ผู้ปราดเปรื่องและผู้ปกครองที่ทรงอำนาจ การล่มสลายของเขาไม่ได้มาจากความอ่อนแอแต่มาจากความปรารถนาที่ไม่มีขอบเขต การลักพาตัวนางสีดาเป็นจุดเริ่มต้นของความขัดแย้งหลักของมหากาพย์ แต่ทศกัณฐ์ไม่ใช่วายร้ายธรรมดา เขาเชี่ยวชาญศิลปะ ทุ่มเทให้กับอาณาจักร และมีความยิ่งใหญ่อันน่าสลดที่สั่งการความเคารพแม้ในความพ่ายแพ้ หน้ากากสีเขียวอันวิจิตรที่มีหลายชั้นเป็นตัวแทนของชั้นแห่งอำนาจ สติปัญญา และความหลงใหลที่กำหนดตัวตนของเขา",
    symbolism: [
      "POWER, AMBITION, AND INTELLECTUAL BRILLIANCE",
      "THE COMPLEXITY OF DESIRE AND CONSEQUENCE",
      "TRAGIC GRANDEUR AND COMMANDING PRESENCE",
    ],
    targetAudience:
      "For collectors drawn to complexity, power, and the dramatic tension between greatness and downfall",
    price: 3800.0,
    images: [
      "/images/masks/Todsakanth1.jpg",
    ],
    specifications: {
      height: "45 cm",
      width: "35 cm",
      materials:
        "Papier-mâché, gold leaf, green and red pigment, mirror inlays, multi-tier crown",
      weight: "2.1 kg",
    },
    careInstructions:
      "Display in a cool, dry environment away from direct sunlight. Due to the intricate multi-tier construction, handle with extra care using both hands. Dust gently with a soft, dry brush. Avoid moisture and humidity. Store upright in the provided padded case when not on display.",
    stock: 2,
    featured: true,
  },
  {
    id: "clp_phra_rak",
    slug: "phra-rak-mask",
    nameEn: "Phra Rak",
    nameTh: "พระลักษมณ์",
    character: "PHRA_RAK",
    descriptionEn:
      "Phra Rak (Lakshmana) is the younger brother of Phra Ram and his most steadfast companion. Where Phra Ram leads with calm authority, Phra Rak follows with fierce protectiveness and passionate loyalty. He abandons comfort and status to share his brother's exile, fighting at his side through every trial. Phra Rak embodies the quiet heroism of those who choose duty and love over personal ambition. His gold face with warm tones reflects the warmth of brotherhood and the golden thread of loyalty that binds the Ramakien together.",
    descriptionTh:
      "พระลักษมณ์เป็นน้องชายของพระรามและสหายที่มั่นคงที่สุด ในขณะที่พระรามนำด้วยอำนาจอันสงบ พระลักษมณ์ติดตามด้วยความปกป้องอันดุเดือดและความจงรักภักดีอันเร่าร้อน เขาละทิ้งความสะดวกสบายและสถานะเพื่อร่วมถูกเนรเทศกับพี่ชาย สู้รบเคียงข้างผ่านทุกการทดสอบ พระลักษมณ์เป็นตัวแทนของความกล้าหาญอันเงียบสงบของผู้ที่เลือกหน้าที่และความรักเหนือความทะเยอทะยานส่วนตัว พระพักตร์สีทองโทนอุ่นสะท้อนถึงความอบอุ่นของภราดรภาพและสายใยทองแห่งความจงรักภักดีที่ผูกพันรามเกียรติ์เข้าด้วยกัน",
    symbolism: [
      "BROTHERHOOD, LOYALTY, AND SELFLESS DEVOTION",
      "QUIET HEROISM AND FIERCE PROTECTIVENESS",
      "DUTY AND LOVE OVER PERSONAL AMBITION",
    ],
    targetAudience:
      "For those who honor loyalty, brotherhood, and the strength found in standing beside others",
    price: 2600.0,
    images: [
      "/images/masks/PhraRak1.jpg",
      "/images/masks/PhraRak2.jpg",
    ],
    specifications: {
      height: "36 cm",
      width: "26 cm",
      materials:
        "Papier-mâché, gold leaf, warm-tone pigments, traditional lacquer",
      weight: "1.3 kg",
    },
    careInstructions:
      "Display in a cool, dry environment away from direct sunlight. Dust gently with a soft, dry cloth. Avoid moisture and humidity. Handle with clean, dry hands to preserve the gold leaf and painted surfaces. Store in the provided padded case when not on display.",
    stock: 6,
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCharacter(character: string): Product[] {
  const normalized = character.toUpperCase().replace(/-/g, "_");
  return products.filter((p) => p.character === normalized);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getAllProducts(): Product[] {
  return [...products];
}

export function getCharacterSlug(character: string): string {
  return character.toLowerCase().replace(/_/g, "-");
}

export function formatCharacterName(character: string): string {
  return character
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
}
