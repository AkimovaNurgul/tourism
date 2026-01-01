export type Destination = {
  id: string
  name: string
  region: string
  imageUrl: string
  highlight: string
  badge?: 'Lake' | 'Mountains' | 'Culture' | 'Silk Road'
}

export type Experience = {
  id: string
  name: string
  tone: string
  imageUrl: string
  accent?: 'g' | 'b' | 'y'
  duration?: string
}

export const featuredDestinations: Destination[] = [
  {
    id: 'issyk-kul',
    name: 'Issyk-Kul',
    region: 'Ysyk-Köl',
    highlight: 'A high-altitude sea of sapphire.',
    badge: 'Lake',
    imageUrl:
      'https://images.unsplash.com/photo-1567619782577-1f1bdb5c7c57?auto=format&fit=crop&w=2200&q=80',
  },
  {
    id: 'ala-archa',
    name: 'Ala-Archa',
    region: 'Chüy',
    highlight: 'Glacier valleys minutes from the city.',
    badge: 'Mountains',
    imageUrl:
      'https://images.unsplash.com/photo-1520967824495-b529aeba26df?auto=format&fit=crop&w=2200&q=80',
  },
  {
    id: 'song-kul',
    name: 'Song-Köl',
    region: 'Naryn',
    highlight: 'Yurts, horses, and an endless sky.',
    badge: 'Culture',
    imageUrl:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2200&q=80',
  },
  {
    id: 'jeti-oguz',
    name: 'Jeti-Ögüz',
    region: 'Ysyk-Köl',
    highlight: 'Red sandstone cliffs at golden hour.',
    badge: 'Mountains',
    imageUrl:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2200&q=80',
  },
  {
    id: 'arslanbob',
    name: 'Arslanbob',
    region: 'Jalal-Abad',
    highlight: 'Walnut forests and waterfall trails.',
    badge: 'Culture',
    imageUrl:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2200&q=80',
  },
  {
    id: 'tash-rabat',
    name: 'Tash Rabat',
    region: 'Naryn',
    highlight: 'A stone caravanserai on the Silk Road.',
    badge: 'Silk Road',
    imageUrl:
      'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=2200&q=80',
  },
]

export const signatureExperiences: Experience[] = [
  {
    id: 'horse-trekking',
    name: 'Horse Trekking',
    tone: 'Slow travel through alpine meadows.',
    duration: '2–5 days',
    accent: 'g',
    imageUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=80',
  },
  {
    id: 'yurt-nights',
    name: 'Yurt Nights',
    tone: 'Warm felt walls, cold stars outside.',
    duration: '1–3 nights',
    accent: 'y',
    imageUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=80',
  },
  {
    id: 'silk-road',
    name: 'Silk Road Routes',
    tone: 'Caravan stops, high passes, history.',
    duration: '3–7 days',
    accent: 'b',
    imageUrl:
      'https://images.unsplash.com/photo-1520967824495-b529aeba26df?auto=format&fit=crop&w=2200&q=80',
  },
  {
    id: 'canyon-lakes',
    name: 'Canyons & Lakes',
    tone: 'Textures, wind, and mirrored water.',
    duration: '2–4 days',
    accent: 'b',
    imageUrl:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2200&q=80',
  },
]

export const curatedCollections = [
  {
    id: 'weekend',
    title: 'Weekend Escapes',
    subtitle: 'Close to Bishkek, high impact.',
    imageUrl:
      'https://images.unsplash.com/photo-1520967824495-b529aeba26df?auto=format&fit=crop&w=2200&q=80',
  },
  {
    id: 'family',
    title: 'Family-Friendly',
    subtitle: 'Soft trails, warm stays, easy days.',
    imageUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=80',
  },
  {
    id: 'photographers',
    title: 'For Photographers',
    subtitle: 'Golden hour, bold shapes, silence.',
    imageUrl:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2200&q=80',
  },
  {
    id: 'winter',
    title: 'Winter Light',
    subtitle: 'Snow lines, hot tea, deep quiet.',
    imageUrl:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2200&q=80',
  },
] as const

