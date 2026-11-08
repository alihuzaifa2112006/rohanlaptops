// Shop facts come from the Rohaan Laptops YouTube channel (checked 8 Nov 2026).
export const shop = {
  name: 'Rohaan Laptops',
  // The only number that matches on both the logo and the channel description.
  phoneDisplay: '0345 3252461',
  phoneTel: '+923453252461',
  whatsapp: '923453252461',
  addressLine1: 'Shop G-60, Ground Floor',
  addressLine2: 'Regal Trade Square, Main Regal Chowk, Saddar, Karachi',
  hours: '1 PM to 8 PM',
  closedDay: 'Closed on Sunday',
  openHour: 13,
  closeHour: 20,
  mapUrl: 'https://maps.app.goo.gl/NRksvQjme9reNYCc8',
  mapEmbed: 'https://www.google.com/maps?q=Regal+Chowk,+Saddar,+Karachi&z=16&output=embed',
  youtubeUrl: 'https://www.youtube.com/@rohanlaptops',
  subscribers: 6510,
  videoCount: 671,
}

export const whatsappLink = (message: string) =>
  `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(message)}`

export type Use = 'business' | 'gaming' | 'graphics' | 'student'

export const useLabels: Record<Use, string> = {
  business: 'Business',
  gaming: 'Gaming',
  graphics: 'Graphics & Workstation',
  student: 'Student & Freelance',
}

export const brands = ['Dell', 'HP', 'Lenovo', 'Asus', 'MSI', 'Apple']

export type Laptop = {
  id: string
  brand: string
  model: string
  gen: number
  cpu: string
  ram: string
  storage: string
  gpu: string
  screen: string
  price: number
  oldPrice?: number
  uses: Use[]
  games?: string
  isNew?: boolean
  soldOut?: boolean
}

// SAMPLE DATA for the pitch. Models, specs, prices and stock status are placeholders, not the shop's real stock.
export const laptops: Laptop[] = [
  { id: 'e7440', brand: 'Dell', model: 'Latitude E7440', gen: 4, cpu: 'Core i5 4th Gen', ram: '8 GB DDR3', storage: '256 GB SSD', gpu: 'Intel HD', screen: '14" HD', price: 24000, oldPrice: 27000, uses: ['student', 'business'] },
  { id: '840g3', brand: 'HP', model: 'EliteBook 840 G3', gen: 6, cpu: 'Core i5 6th Gen', ram: '8 GB DDR4', storage: '256 GB SSD', gpu: 'Intel HD 520', screen: '14" FHD', price: 31000, oldPrice: 34000, uses: ['student', 'business'] },
  { id: 'e7470', brand: 'Dell', model: 'Latitude E7470', gen: 6, cpu: 'Core i7 6th Gen', ram: '16 GB DDR4', storage: '256 GB SSD', gpu: 'Intel HD 520', screen: '14" FHD', price: 36000, uses: ['business', 'student'] },
  { id: 't470', brand: 'Lenovo', model: 'ThinkPad T470', gen: 7, cpu: 'Core i5 7th Gen', ram: '8 GB DDR4', storage: '256 GB SSD', gpu: 'Intel HD 620', screen: '14" FHD', price: 38000, oldPrice: 42000, uses: ['business', 'student'] },
  { id: 'mba17', brand: 'Apple', model: 'MacBook Air 2017', gen: 7, cpu: 'Core i5 7th Gen', ram: '8 GB', storage: '128 GB SSD', gpu: 'Intel HD 6000', screen: '13.3"', price: 62000, uses: ['student', 'graphics'], soldOut: true },
  { id: '7490', brand: 'Dell', model: 'Latitude 7490', gen: 8, cpu: 'Core i5 8th Gen', ram: '8 GB DDR4', storage: '256 GB SSD', gpu: 'Intel UHD 620', screen: '14" FHD', price: 45000, oldPrice: 49000, uses: ['business', 'student'], isNew: true },
  { id: 'g3', brand: 'Dell', model: 'G3 3579', gen: 8, cpu: 'Core i5 8th Gen H', ram: '8 GB DDR4', storage: '256 GB SSD', gpu: 'GTX 1050 4 GB', screen: '15.6" FHD', price: 58000, oldPrice: 63000, uses: ['gaming'], games: 'GTA V, PUBG, Valorant', isNew: true },
  { id: 'zbook', brand: 'HP', model: 'ZBook 15 G5', gen: 8, cpu: 'Core i7 8th Gen H', ram: '16 GB DDR4', storage: '512 GB SSD', gpu: 'Quadro P1000 4 GB', screen: '15.6" FHD', price: 85000, uses: ['graphics'] },
  { id: 'g5', brand: 'Dell', model: 'G5 5590', gen: 9, cpu: 'Core i7 9th Gen H', ram: '16 GB DDR4', storage: '512 GB SSD', gpu: 'GTX 1650 4 GB', screen: '15.6" FHD', price: 92000, oldPrice: 99000, uses: ['gaming', 'graphics'], games: 'GTA V, Fortnite, Call of Duty' },
  { id: 'tuf505', brand: 'Asus', model: 'TUF FX505', gen: 9, cpu: 'Core i5 9th Gen H', ram: '8 GB DDR4', storage: '512 GB SSD', gpu: 'GTX 1650 4 GB', screen: '15.6" FHD 120 Hz', price: 79000, uses: ['gaming'], games: 'GTA V, Valorant, PUBG', isNew: true },
  { id: 'gf63', brand: 'MSI', model: 'GF63 Thin', gen: 10, cpu: 'Core i5 10th Gen H', ram: '16 GB DDR4', storage: '512 GB SSD', gpu: 'GTX 1650 4 GB', screen: '15.6" FHD', price: 98000, oldPrice: 105000, uses: ['gaming', 'graphics'], games: 'GTA V, Fortnite, Valorant' },
  { id: 'l5', brand: 'Lenovo', model: 'Legion 5', gen: 10, cpu: 'Ryzen 5 4600H', ram: '16 GB DDR4', storage: '512 GB SSD', gpu: 'GTX 1650 Ti 4 GB', screen: '15.6" FHD 120 Hz', price: 112000, uses: ['gaming', 'graphics'], games: 'GTA V, Call of Duty, Fortnite', isNew: true },
  { id: '840g8', brand: 'HP', model: 'EliteBook 840 G8', gen: 11, cpu: 'Core i5 11th Gen', ram: '16 GB DDR4', storage: '512 GB SSD', gpu: 'Iris Xe', screen: '14" FHD', price: 95000, oldPrice: 101000, uses: ['business', 'student'], isNew: true },
  { id: '5510', brand: 'Dell', model: 'Inspiron 15 5510', gen: 11, cpu: 'Core i7 11th Gen', ram: '16 GB DDR4', storage: '512 GB SSD', gpu: 'Iris Xe', screen: '15.6" FHD', price: 108000, uses: ['business', 'graphics'], soldOut: true },
  { id: '5430', brand: 'Dell', model: 'Latitude 5430', gen: 12, cpu: 'Core i5 12th Gen', ram: '16 GB DDR4', storage: '512 GB SSD', gpu: 'Iris Xe', screen: '14" FHD', price: 125000, uses: ['business', 'student'], isNew: true },
  { id: 't14', brand: 'Lenovo', model: 'ThinkPad T14 Gen 3', gen: 12, cpu: 'Core i7 12th Gen', ram: '16 GB DDR5', storage: '512 GB SSD', gpu: 'Iris Xe', screen: '14" WUXGA', price: 158000, oldPrice: 168000, uses: ['business', 'graphics'], isNew: true },
  { id: 'f15', brand: 'Asus', model: 'TUF F15 FX507', gen: 12, cpu: 'Core i7 12th Gen H', ram: '16 GB DDR4', storage: '1 TB SSD', gpu: 'RTX 3060 6 GB', screen: '15.6" FHD 144 Hz', price: 215000, uses: ['gaming', 'graphics'], games: 'GTA V, Cyberpunk, Call of Duty', isNew: true },
  { id: 'prec', brand: 'Dell', model: 'Precision 5570', gen: 12, cpu: 'Core i7 12th Gen H', ram: '32 GB DDR5', storage: '1 TB SSD', gpu: 'RTX A2000 8 GB', screen: '15.6" FHD+', price: 245000, oldPrice: 259000, uses: ['graphics'] },
]

export const genRanges = [
  { id: 'all', label: 'All generations', test: () => true },
  { id: 'budget', label: '4th to 7th Gen', test: (g: number) => g <= 7 },
  { id: 'mid', label: '8th to 10th Gen', test: (g: number) => g >= 8 && g <= 10 },
  { id: 'latest', label: '11th and 12th Gen', test: (g: number) => g >= 11 },
]

export const budgets = [
  { id: 'b1', label: 'Up to Rs 40,000', hint: 'Study and everyday work', min: 0, max: 40000 },
  { id: 'b2', label: 'Rs 40,000 to 70,000', hint: 'Office and light gaming', min: 40000, max: 70000 },
  { id: 'b3', label: 'Rs 70,000 to 120,000', hint: 'Gaming and editing', min: 70000, max: 120000 },
  { id: 'b4', label: 'Above Rs 120,000', hint: 'Latest and heavy duty', min: 120000, max: Infinity },
]

export const useOptions: { id: Use; hint: string }[] = [
  { id: 'student', hint: 'Classes, assignments, Fiverr' },
  { id: 'business', hint: 'Excel, email, meetings' },
  { id: 'gaming', hint: 'GTA V, PUBG, Valorant' },
  { id: 'graphics', hint: 'Photoshop, Premiere, AutoCAD' },
]

// Real videos from the channel. Thumbnails are stored in public/videos.
export const videos = [
  { id: 'g_9c0ff3ets', title: 'Play GTA 5 on a laptop for just Rs 35,000', duration: '12:01' },
  { id: 'CgHG4Q0PPw0', title: 'Laptops on installment: 100+ models on sale', duration: '11:41' },
  { id: 'jbK3cZJjNk0', title: '8th Gen laptops starting at Rs 30,000', duration: '11:57' },
  { id: 'kfCY4J-3yNQ', title: 'High-power gaming and graphics laptops', duration: '13:27' },
  { id: 'q2DEot1p_WY', title: 'Latest laptops up to Core i7 12th Gen', duration: '12:23' },
  { id: 'BPPhlYabxbY', title: 'Buy a laptop with cash or installments', duration: '12:12' },
  { id: '217IXJ6p0F4', title: 'Core i7 8th and 9th Gen with 4 GB graphics', duration: '10:50' },
  { id: 'LQJFYbpnTf8', title: 'Advanced 2026 laptop models just arrived', duration: '10:52' },
]

export const formatPrice = (n: number) => `Rs ${n.toLocaleString('en-US')}`

export const discount = (l: Laptop) => (l.oldPrice ? Math.round((1 - l.price / l.oldPrice) * 100) : 0)

// SAMPLE instalment formula for the pitch: flat 2% a month on the amount left after advance.
export const monthlyInstalment = (price: number, advancePercent: number, months: number) => {
  const financed = price * (1 - advancePercent / 100)
  return Math.round((financed * (1 + 0.02 * months)) / months / 10) * 10
}
