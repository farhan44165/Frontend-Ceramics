const imageAssets = import.meta.glob('../assets/IMG *.WEBP', {
  eager: true,
  import: 'default',
});

import shiningMugUrl from '../assets/shining_mug.glb?url';

const catalog = [
  {
    id: 'solstice-azure-pitcher-mx8o2p3z',
    name: 'Solstice Azure Pitcher',
    category: 'Vases & Vessels',
    sku: 'SC-VV-101',
    dimensions: '22 cm H × 14 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'White Porcelain Clay with Glossy Azure Glaze',
    description:
      'Hand-thrown porcelain pitcher dipped in our signature vibrant azure glaze with a raw stoneware base. Features a balanced ergonomic handle and precision pour spout, ideal for serving iced drinks or displaying fresh botanicals.',
    details:
      'High-fired at 1240°C for complete vitrification and a watertight interior seal. Dishwasher and microwave safe; hand washing recommended to preserve glaze luster.',
    images: ['IMG 1.1.WEBP', 'IMG 1.2.WEBP', 'IMG 1.3.WEBP'],
  },
  {
    id: 'cobalt-ink-geometric-amphora-vase-mx8tayxr',
    name: 'Cobalt Ink Geometric Amphora Vase',
    category: 'Vases & Vessels',
    sku: 'SC-VV-102',
    dimensions: '22 cm H × 14 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'Fine Porcelaneous Stoneware with Matte Cobalt & Satin White Glaze',
    description:
      'Inspired by classic Multani kashi brushwork, this sculptural vase pairs hand-carved geometric cobalt ink motifs over a smooth satin porcelain body. Makes a striking centerpiece on console tables or open shelving.',
    details:
      'Reduction-fired at 1250°C with a fully glazed watertight interior. Wipe exterior with a soft damp cloth; avoid abrasive scrubbers on matte detailing.',
    images: ['IMG 2.1.WEBP', 'IMG 2.2.WEBP', 'IMG 2.3.WEBP'],
  },
  {
    id: 'mist-wall-fluted-bud-vase-mx8th06t',
    name: 'Mist Wall Fluted Bud Vase',
    category: 'Vases & Vessels',
    sku: 'SC-VV-103',
    dimensions: '15 cm H × 8.5 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'Buff Stoneware with Soft Mist-Blue Satin Glaze',
    description:
      'Delicate vertically fluted bud vase finished in a calming pale mist-blue glaze that highlights every carved ridge. Designed for single-stem dried lavender, eucalyptus, or minimalist desk styling.',
    details:
      'Kiln-fired at 1220°C with an interior waterproof seal. Hand wash with warm mild soapy water.',
    images: ['IMG 3.1.WEBP', 'IMG 3.2.WEBP', 'IMG 3.3.WEBP'],
  },
  {
    id: 'azure-rim-artisanal-espresso-cup-saucer-mx8u56tt',
    name: 'Azure Rim Artisanal Espresso Cup & Saucer',
    category: 'Mugs & Cups',
    sku: 'SC-MC-104',
    dimensions: '22 cm H × 14 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'Speckled Stoneware with Sky Azure Interior Glaze',
    description:
      'Tactile, wheel-thrown espresso cup featuring a raw speckled clay exterior and a luminous sky-blue glazed interior paired with a matching raised-rim saucer. Holds heat evenly for morning espresso rituals.',
    details:
      'Fired at 1240°C using 100% lead-free, food-safe glazes. Microwave and top-rack dishwasher safe.',
    images: ['IMG 4.1.WEBP', 'IMG 4.2.WEBP', 'IMG 4.3.WEBP'],
  },
  {
    id: 'tidal-wave-handled-pour-over-mug-mx8w8v95',
    name: 'Tidal Wave Handled Pour-Over Mug',
    category: 'Mugs & Cups',
    sku: 'SC-MC-105',
    dimensions: '10 cm H × 9 cm Ø (340 ml)',
    material: 'High-Fire Stoneware',
    glaze: 'White Stoneware with Layered Azure & Slate Dip Glaze',
    description:
      'Everyday ceramic coffee mug dipped in overlapping coastal blue and slate-gray glazes, creating a unique organic wave line on every piece. Comfortable thumb-rest handle built for daily use.',
    details:
      'High-fired at 1230°C; chip-resistant rim. Safe for microwave, dishwasher, and hot beverages up to 100°C.',
    images: ['IMG 5.1.WEBP', 'IMG 5.2.WEBP', 'IMG 5.3.WEBP'],
  },
  {
    id: 'porcelain-cloud-matcha-chawan-cup-mx8wausj',
    name: 'Porcelain Cloud Matcha Chawan Cup',
    category: 'Tea & Coffee',
    sku: 'SC-TC-106',
    dimensions: '22 cm H × 14 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'Iron-Speckled Stoneware with Satin Porcelain Glaze',
    description:
      'Deep, generous serving bowl crafted from speckled stoneware clay and coated in a silky off-white porcelain glaze with a contrasting slate-blue rim. Ideal for ramen, grain bowls, or family-style salads.',
    details:
      'Vitrified at 1240°C for high durability against cutlery marks. Dishwasher and microwave safe.',
    images: ['IMG 6.1.WEBP', 'IMG 6.2.WEBP', 'IMG 6.3.WEBP'],
  },
  {
    id: 'tidal-wave-handled-pour-over-mug-mx8we4ib',
    name: 'Tidal Wave Handled Pour-Over Mug',
    category: 'Mugs & Cups',
    sku: 'SC-MC-106',
    dimensions: '22 cm H × 14 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'Speckled Stoneware with Sky Azure Interior Glaze',
    description:
      'Tactile, wheel-thrown espresso cup featuring a raw speckled clay exterior and a luminous sky-blue glazed interior paired with a matching raised-rim saucer. Holds heat evenly for morning espresso rituals.',
    details:
      'Fired at 1240°C using 100% lead-free, food-safe glazes. Microwave and top-rack dishwasher safe.',
    images: ['IMG 7.1.WEBP', 'IMG 7.2.WEBP', 'IMG 7.3.WEBP'],
  },
  {
    id: 'mist-wall-fluted-bud-vase-mx8whick',
    name: 'Mist Wall Fluted Bud Vase',
    category: 'Vases & Vessels',
    sku: 'SC-VV-103',
    dimensions: '15 cm H × 8.5 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'Buff Stoneware with Soft Mist-Blue Satin Glaze',
    description:
      'Delicate vertically fluted bud vase finished in a calming pale mist-blue glaze that highlights every carved ridge. Designed for single-stem dried lavender, eucalyptus, or minimalist desk styling.',
    details:
      'Kiln-fired at 1220°C with an interior waterproof seal. Hand wash with warm mild soapy water.',
    images: ['IMG 8.1.WEBP', 'IMG 8.2.WEBP', 'IMG 8.3.WEBP'],
  },
  {
    id: 'tidal-wave-handled-pour-mx8wj53w',
    name: 'Tidal Wave Handled Pour',
    category: 'Planters',
    sku: 'SC-PL-100',
    dimensions: '10 cm H × 9 cm Ø (340 ml)',
    material: 'High-Fire Stoneware',
    glaze: 'White Stoneware with Slate Dip Glaze',
    description:
      'Everyday ceramic coffee mug dipped in overlapping coastal blue and slate-gray glazes, creating a unique organic wave line on every piece. Comfortable thumb-rest handle built for daily use.',
    details:
      'High-fired at 1230°C; chip-resistant rim. Safe for microwave, dishwasher, and hot beverages up to 100°C.',
    images: ['IMG 9.1.WEBP', 'IMG 9.2.WEBP'],
  },
  {
    id: 'slate-rim-speckled-ramen-mx8wkoa4',
    name: 'Slate Rim Speckled Ramen',
    category: 'Tea & Coffee',
    sku: 'SC-TC-109',
    dimensions: '22 cm H × 14 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'Warm Satin Clay',
    description:
      'Deep, generous serving bowl crafted from speckled stoneware clay and coated in a silky off-white porcelain glaze with a contrasting slate-blue rim. Ideal for ramen, grain bowls, or family-style salads.',
    details:
      'Vitrified at 1240°C for high durability against cutlery marks. Dishwasher and microwave safe.',
    images: ['IMG 10.1.WEBP', 'IMG 10.2.WEBP', 'IMG 10.3.WEBP'],
  },
  {
    id: 'cobalt-brushstroke-mx8wmlun',
    name: 'Cobalt Brushstroke',
    category: 'Tableware',
    sku: 'SC-TL-100',
    dimensions: '2.5 cm H × 26.5 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'Fine White Stoneware with Hand-Painted Cobalt Underglaze',
    description:
      'Pair of low-profile coupe dinner plates adorned with spontaneous sweeping cobalt-ink brushstrokes beneath a clear glossy glaze. Stacks neatly and elevates both casual meals and formal table settings.',
    details:
      'Fired at 1240°C with scratch-resistant clear glaze. Oven safe up to 220°C, microwave safe, and dishwasher safe.',
    images: ['IMG 11.1.WEBP', 'IMG 11.2.WEBP', 'IMG 11.3.WEBP'],
  },
  {
    id: 'kashi-blue-pierced-incense-tea-light-lantern-mx8wo6mx',
    name: 'Kashi Blue Pierced Incense & Tea Light Lantern',
    category: 'Planters',
    sku: 'SC-PP-100',
    dimensions: '14 cm H × 11 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'White Porcelain Clay with Matte Cobalt & Azure Glaze',
    description:
      'Hand-pierced porcelain luminary inspired by traditional geometric latticework. Casts warm, dappled light patterns across walls when lit with a standard tea light or incense cone.',
    details:
      'Fired at 1250°C for high heat resistance. Allow ceramic body to cool completely before handling or wiping soot with a damp cloth.',
    images: ['IMG 12.1.WEBP', 'IMG 12.2.WEBP', 'IMG 12.3.WEBP'],
  },
  {
    id: 'aegean-drip-glaze-self-draining-mx8wsfyu',
    name: 'Aegean Drip Glaze Self-Draining',
    category: 'Tableware',
    sku: 'SC-TL-103',
    dimensions: '22 cm H × 14 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'Raw Buff Stoneware with Reactive Azure Drip Glaze',
    description:
      'Cylindrical indoor planter finished with a reactive sky-azure glaze that cascades organically down unglazed textured stoneware, complete with a matching drainage saucer. Ideal for pothos, snake plants, or herbs.',
    details:
      'High-fired at 1220°C for frost and moisture resistance. Includes integrated drainage hole and glazed waterproof drip tray.',
    images: ['IMG 13.1.WEBP', 'IMG 13.2.WEBP', 'IMG 13.3.WEBP'],
  },
  {
    id: 'shining-mug-mx7q2duv',
    name: 'Shining Mug',
    category: 'Tea & Coffee',
    sku: 'SC-SM-100',
    dimensions: '22 cm H × 14 cm Ø',
    material: 'High-Fire Stoneware',
    glaze: 'Warm Satin Clay',
    description: 'Created with high quality material including shining clay that makes it more beautiful.',
    details: '',
    images: ['IMG 14.1.WEBP'],
    modelAsset: 'shining_mug.glb',
  },
];

const orderedCatalog = [...catalog.slice(0, 13).reverse(), catalog[13]];

export const FRONTEND_PRODUCTS = orderedCatalog.map((product) => {
  const media = product.images.map((filename, index) => {
    const url = imageAssets[`../assets/${filename}`];
    if (!url) {
      throw new Error(`Missing product image asset: ${filename}`);
    }
    return { id: `img-${index + 1}`, type: 'image', url };
  });
  const images = media.map((item) => item.url);
  const model3dUrl = product.modelAsset === 'shining_mug.glb'
    ? shiningMugUrl
    : '';

  if (model3dUrl) {
    media.push({ id: 'model-0', type: 'glb', url: model3dUrl });
  }

  return {
    ...product,
    media,
    images,
    price: null,
    inStock: true,
    model3dUrl,
    image3dUrl: '',
    model3dType: model3dUrl ? 'glb' : 'none',
  };
});
