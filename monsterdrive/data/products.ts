export type Category = 'small' | 'medium' | 'large' | 'custom'

export interface Product {
  slug: string
  category: Category
  name: { th: string; en: string }
  tagline: { th: string; en: string }
  specs: {
    voltage: string
    current: string
    pwmFreq: string
    interface: string[]
    dimensions: string
    weight: string
    protection: string[]
    efficiency: string
    operatingTemp: string
  }
  price: number
  image: string
  modelPath?: string
  inStock: boolean
  featured?: boolean
}

export const products: Product[] = [
  {
    slug: 'md-s100',
    category: 'small',
    name: { en: 'MD-S100', th: 'MD-S100' },
    tagline: {
      en: 'Ultra-compact single-channel driver for micro robotics',
      th: 'ไดรเวอร์ช่องเดียวขนาดจิ๋ว สำหรับหุ่นยนต์ขนาดเล็ก',
    },
    specs: {
      voltage: '6–24V',
      current: '10A continuous / 20A peak',
      pwmFreq: '20kHz',
      interface: ['PWM', 'UART'],
      dimensions: '40×30×10 mm',
      weight: '18g',
      protection: ['Overcurrent', 'Overvoltage', 'Thermal', 'Reverse polarity'],
      efficiency: '≥ 95%',
      operatingTemp: '-20°C to 70°C',
    },
    price: 2490,
    image: '/images/products/md-s100.svg',
    inStock: true,
    featured: true,
  },
  {
    slug: 'md-s200',
    category: 'small',
    name: { en: 'MD-S200', th: 'MD-S200' },
    tagline: {
      en: 'Dual-channel compact driver with encoder feedback',
      th: 'ไดรเวอร์สองช่องขนาดกะทัดรัด พร้อมรับสัญญาณ Encoder',
    },
    specs: {
      voltage: '8–36V',
      current: '20A continuous / 40A peak',
      pwmFreq: '20kHz',
      interface: ['PWM', 'UART', 'I2C'],
      dimensions: '55×40×12 mm',
      weight: '32g',
      protection: ['Overcurrent', 'Overvoltage', 'Thermal', 'Short-circuit'],
      efficiency: '≥ 96%',
      operatingTemp: '-20°C to 75°C',
    },
    price: 3990,
    image: '/images/products/md-s200.svg',
    inStock: true,
    featured: true,
  },
  {
    slug: 'md-m300',
    category: 'medium',
    name: { en: 'MD-M300', th: 'MD-M300' },
    tagline: {
      en: 'CAN bus enabled mid-range driver for AGV and robotics',
      th: 'ไดรเวอร์ระดับกลาง รองรับ CAN bus สำหรับ AGV และหุ่นยนต์',
    },
    specs: {
      voltage: '12–48V',
      current: '30A continuous / 60A peak',
      pwmFreq: '16kHz',
      interface: ['CAN bus', 'PWM', 'UART', 'SPI'],
      dimensions: '80×60×18 mm',
      weight: '95g',
      protection: ['Overcurrent', 'Overvoltage', 'Undervoltage', 'Thermal', 'Short-circuit'],
      efficiency: '≥ 97%',
      operatingTemp: '-25°C to 80°C',
    },
    price: 7800,
    image: '/images/products/md-m300.svg',
    inStock: true,
    featured: true,
  },
  {
    slug: 'md-m500',
    category: 'medium',
    name: { en: 'MD-M500', th: 'MD-M500' },
    tagline: {
      en: 'High-efficiency BLDC driver with FOC algorithm',
      th: 'ไดรเวอร์ BLDC ประสิทธิภาพสูง พร้อมอัลกอริทึม FOC',
    },
    specs: {
      voltage: '24–48V',
      current: '50A continuous / 100A peak',
      pwmFreq: '20kHz',
      interface: ['CAN bus', 'UART', 'Encoder', 'Hall sensor'],
      dimensions: '100×75×20 mm',
      weight: '140g',
      protection: ['Overcurrent', 'Overvoltage', 'Undervoltage', 'Thermal', 'Phase-loss'],
      efficiency: '≥ 98%',
      operatingTemp: '-25°C to 85°C',
    },
    price: 12500,
    image: '/images/products/md-m500.svg',
    inStock: true,
  },
  {
    slug: 'md-l1000',
    category: 'large',
    name: { en: 'MD-L1000', th: 'MD-L1000' },
    tagline: {
      en: 'Industrial-grade driver with active liquid cooling',
      th: 'ไดรเวอร์ระดับอุตสาหกรรม พร้อมระบบระบายความร้อนด้วยของเหลว',
    },
    specs: {
      voltage: '24–72V',
      current: '100A continuous / 200A peak',
      pwmFreq: '16kHz',
      interface: ['CAN bus', 'EtherCAT', 'Modbus RTU', 'Encoder'],
      dimensions: '160×120×45 mm',
      weight: '520g',
      protection: ['Overcurrent', 'Overvoltage', 'Undervoltage', 'Thermal', 'Ground-fault', 'EMC filter'],
      efficiency: '≥ 98.5%',
      operatingTemp: '-30°C to 85°C',
    },
    price: 35000,
    image: '/images/products/md-l1000.svg',
    inStock: true,
  },
  {
    slug: 'md-l2000',
    category: 'large',
    name: { en: 'MD-L2000', th: 'MD-L2000' },
    tagline: {
      en: 'Ultra-high power regenerative drive for industrial automation',
      th: 'ไดรเวอร์กำลังสูงพิเศษแบบ Regenerative สำหรับระบบอัตโนมัติ',
    },
    specs: {
      voltage: '48–96V',
      current: '200A continuous / 400A peak',
      pwmFreq: '12kHz',
      interface: ['EtherCAT', 'PROFIBUS', 'CAN bus', 'Encoder', 'Resolver'],
      dimensions: '220×160×60 mm',
      weight: '980g',
      protection: ['Overcurrent', 'Overvoltage', 'Undervoltage', 'Thermal', 'Ground-fault', 'Regen brake', 'EMC filter'],
      efficiency: '≥ 99%',
      operatingTemp: '-30°C to 90°C',
    },
    price: 75000,
    image: '/images/products/md-l2000.svg',
    inStock: false,
  },
  {
    slug: 'cx-pro',
    category: 'custom',
    name: { en: 'CX-PRO', th: 'CX-PRO' },
    tagline: {
      en: 'Custom driver engineered to your exact specifications',
      th: 'ไดรเวอร์คัสตอมออกแบบตามสเปคของคุณ',
    },
    specs: {
      voltage: 'On request',
      current: 'On request',
      pwmFreq: 'On request',
      interface: ['Any combination'],
      dimensions: 'Custom PCB layout',
      weight: 'TBD',
      protection: ['Full custom protection suite'],
      efficiency: '≥ 97%',
      operatingTemp: 'Per spec',
    },
    price: 0,
    image: '/images/products/cx-pro.svg',
    inStock: true,
  },
  {
    slug: 'cx-enterprise',
    category: 'custom',
    name: { en: 'CX-ENTERPRISE', th: 'CX-ENTERPRISE' },
    tagline: {
      en: 'Full-stack custom solution with firmware and certification support',
      th: 'โซลูชันคัสตอมครบวงจร พร้อม firmware และการรับรองมาตรฐาน',
    },
    specs: {
      voltage: 'Up to 1000V DC',
      current: 'Up to 1000A',
      pwmFreq: 'Configurable',
      interface: ['Full industrial protocol suite', 'Cloud IoT'],
      dimensions: 'Full rack mount available',
      weight: 'TBD',
      protection: ['Full IEC 61800 compliant'],
      efficiency: 'Target ≥ 99%',
      operatingTemp: 'Per IEC spec',
    },
    price: 0,
    image: '/images/products/cx-enterprise.svg',
    inStock: true,
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}
