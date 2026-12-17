export interface RepairService {
  slug: string;
  icon: string;
  name: string;
  cardDesc: string;
  title: string;
  description: string;
  intro: string;
  fixes: string[];
  signs: string[];
  photo: string;
  photoAlt: string;
  photoCaption: string;
}

export const repairServices: RepairService[] = [
  {
    slug: 'roofing-repair',
    photo: '/images/work/roofing-repair',
    photoAlt: 'Shingles cut back and new underlayment going down during a roof repair',
    photoCaption: 'A Bloom Exteriors roof repair in progress.',
    icon: '\u{1F3E0}',
    name: 'Roofing Repair',
    cardDesc: 'Leak, storm and wear repairs that keep water out and your roof doing its job.',
    title: 'Roofing Repair in Plano & the DFW Metro | Bloom Exteriors',
    description: 'Roof leak, shingle, flashing and storm damage repair for homes in Plano, Frisco, Allen, McKinney and the DFW metro. Free, no-obligation estimates from Bloom Exteriors.',
    intro: 'We repair roofs on homes across Plano, Frisco, Allen, McKinney and the DFW metro, from a single leak to damage left behind by a storm.',
    fixes: [
      'Leaks around chimneys, vents and skylights',
      'Missing, cracked or lifted shingles',
      'Damaged or worn flashing',
      'Cracked pipe boots and vent seals',
      'Wind and hail damage',
    ],
    signs: [
      'Water stains on a ceiling or in the attic',
      'Shingles in the yard after a windy day',
      'Damp spots or daylight showing in the attic',
      'Shingles that look curled, cracked or out of place',
    ],
  },
  {
    slug: 'roof-replacement',
    photo: '/images/work/roof-replacement',
    photoAlt: 'Gray architectural shingle roof seen from the ridge',
    photoCaption: 'A shingle roof from one of our roof inspections.',
    icon: '\u{1F3D7}\u{FE0F}',
    name: 'Roof Replacement',
    cardDesc: 'Full roof replacement when patching no longer makes sense, from tear-off to cleanup.',
    title: 'Roof Replacement in Plano & the DFW Metro | Bloom Exteriors',
    description: 'Full roof replacement for homes in Plano, Frisco, Allen, McKinney and the DFW metro, from tear-off to final cleanup. Free, no-obligation estimates from Bloom Exteriors.',
    intro: 'We replace roofs on homes across Plano, Frisco, Allen, McKinney and the DFW metro when a roof is past the point where repairs make sense.',
    fixes: [
      'Tearing off the old shingles down to the roof deck',
      'Replacing any rotted or damaged decking we find',
      'New underlayment, flashing and vents',
      'New shingles installed across the whole roof',
      'Cleaning up nails and debris when the job is done',
    ],
    signs: [
      'Leaks in more than one spot, or the same leak coming back',
      'Shingles curling, cracking or missing across much of the roof',
      'Storm or hail damage too widespread to patch',
      'A roof deck that looks or feels like it sags',
    ],
  },
  {
    slug: 'siding-repair',
    photo: '/images/work/siding-repair',
    photoAlt: 'Painted vertical siding and white brick on a single-story home',
    photoCaption: 'Siding and brick on a home Bloom Exteriors painted.',
    icon: '\u{1F9F1}',
    name: 'Siding Repair',
    cardDesc: 'Repairs for cracked, loose, rotted or storm-damaged siding.',
    title: 'Siding Repair in Plano & the DFW Metro | Bloom Exteriors',
    description: 'Repair of cracked, loose, rotted and storm-damaged siding for homes in Plano, Frisco, Allen, McKinney and the DFW metro. Free, no-obligation estimates from Bloom Exteriors.',
    intro: 'We repair siding on homes across Plano, Frisco, Allen, McKinney and the DFW metro, so a damaged section doesn\u2019t let water into your walls.',
    fixes: [
      'Cracked, warped or loose siding boards and panels',
      'Rot and water damage around windows and doors',
      'Holes and dents from storms and hail',
      'Gaps and failed caulking at trim and corners',
      'Replacing damaged sections to match the rest of the house',
    ],
    signs: [
      'Boards that feel soft or look swollen',
      'Paint peeling in one spot again and again',
      'Gaps, cracks or pieces that have come loose',
      'Dents or holes after a hail storm',
    ],
  },
  {
    slug: 'fascia-repair',
    photo: '/images/work/fascia-repair',
    photoAlt: 'Painted fascia corner and rafter tails under a shingle roof',
    photoCaption: 'Fascia and rafter tails on a Bloom Exteriors fascia repair.',
    icon: '\u{1F528}',
    name: 'Fascia Repair',
    cardDesc: 'Rotted fascia and soffit repaired and sealed so water and pests stay out.',
    title: 'Fascia & Soffit Repair in Plano & the DFW Metro | Bloom Exteriors',
    description: 'Repair of rotted fascia boards, damaged soffit and openings where pests get in, for homes in Plano, Frisco, Allen, McKinney and the DFW metro. Free estimates from Bloom Exteriors.',
    intro: 'Fascia is the board along the edge of your roof. When it rots or pulls loose, water and animals can get into the roof and attic. We repair fascia and soffit on homes across Plano, Frisco, Allen, McKinney and the DFW metro.',
    fixes: [
      'Rotted or soft fascia boards',
      'Damaged soffit and soffit vents',
      'Gaps where birds, squirrels or insects get in',
      'Priming and painting new boards to match',
    ],
    signs: [
      'Peeling paint or dark stains along the roof edge',
      'Boards that look soft, cracked or pulled away',
      'Holes or gaps under the roof edge',
      'Sounds of animals in the attic',
    ],
  },
  {
    slug: 'exterior-painting',
    photo: '/images/work/exterior-painting',
    photoAlt: 'White painted brick, chimney and siding on a single-story home',
    photoCaption: 'A home exterior Bloom Exteriors painted.',
    icon: '\u{1F3A8}',
    name: 'Exterior Painting',
    cardDesc: 'Exterior painting for siding, trim, fascia and doors, with the prep done right.',
    title: 'Exterior Painting in Plano & the DFW Metro | Bloom Exteriors',
    description: 'Exterior painting for siding, trim, fascia, soffit and doors, with proper prep, for homes in Plano, Frisco, Allen, McKinney and the DFW metro. Free estimates from Bloom Exteriors.',
    intro: 'We paint home exteriors across Plano, Frisco, Allen, McKinney and the DFW metro, and we fix damaged wood before we paint over it.',
    fixes: [
      'Siding, trim, fascia and soffit',
      'Front doors and garage doors',
      'Scraping, sanding, caulking and priming before paint',
      'Repairing damaged wood before it gets painted',
    ],
    signs: [
      'Paint that is peeling, cracking or bubbling',
      'Bare wood showing through',
      'Faded or chalky paint that rubs off on your hand',
    ],
  },
];
