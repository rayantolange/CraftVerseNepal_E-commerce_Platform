// product.js:

const products = [
  {
    name: "Patan DUrbar Square",
    description: "A beautiful painting depicting a serene sunset over the mountains.",
    price: 1500,
    discountPrice: 1200,
    countInStock: 5,
    sku: "ART12345611",
    artist: "John Doe1",
    medium: "Oil on Canvas",
    subject: "Landscape",
    dimensions: {
      length: 24,
      width: 18,
      height: 1.5
    },
    colorPalette: "Warm tones",
    sizes: ["S", "M", "L", "XL"],
    frameFcolors: ["Black", "Gold"],
    category: "Photograph",
    frame: "Framed",
    images: [
      {
        url: "https://res.cloudinary.com/drfztqsnm/image/upload/v1742768374/vkio8jmkv718cqndtaaf.png",
        altText: "A painting of a sunset over the mountains2."
      },
    ],
    isFeatured: true,
    isPublished: true,
    rating: 4.5,
    numReviews: 10,
    tags: ["sunset", "landscape", "nature", "oil painting"],
    user: "65b23fe4a86c1d001b4a9e12",
    metaTitle: "Sunset Bliss - Beautiful Oil Painting",
    metaDescription: "A hand-painted oil on canvas artwork capturing the beauty of a sunset.",
    metaKeywords: "painting, sunset, art, oil painting, landscape",
    weight: 3.5
  },
  {
    name: "Peacock",
    description: "A stunning oil painting capturing the tranquility of snow-capped mountains.",
    price: 2000,
    discountPrice: 1800,
    countInStock: 3,
    sku: "ART12345612",
    artist: "Jane Smith",
    medium: "Oil on Canvas",
    subject: "Landscape",
    dimensions: {
      length: 30,
      width: 24,
      height: 2
    },
    colorPalette: "Cool tones",
    sizes: ["M", "L", "XL"],
    frameFcolors: ["Silver", "Black"],
    category: "Painting",
    frame: "Framed",
    images: [
      {
        url: "https://res.cloudinary.com/drfztqsnm/image/upload/v1742479921/WhatsApp_Image_2025-03-16_at_19.51.08_e1ee5569_xi4n9v.jpg",
        altText: "A painting of snow-capped mountains."
      },
    ],
    isFeatured: true,
    isPublished: true,
    rating: 4.7,
    numReviews: 15,
    tags: ["mountains", "landscape", "nature", "oil painting"],
    user: "65b23fe4a86c1d001b4a9e12",
    metaTitle: "Mountain Serenity - Oil Painting",
    metaDescription: "A breathtaking oil painting of snow-capped mountains.",
    metaKeywords: "painting, mountains, landscape, oil painting",
    weight: 4.0
  },
  {
    name: "Sunset Hills",
    description: "A vibrant acrylic painting of ocean waves crashing against the shore.",
    price: 1200,
    discountPrice: 1000,
    countInStock: 7,
    sku: "ART12345613",
    artist: "Emily Johnson",
    medium: "Acrylic on Canvas",
    subject: "Seascape",
    dimensions: {
      length: 20,
      width: 16,
      height: 1.5
    },
    colorPalette: "Blue tones",
    sizes: ["S", "M", "L"],
    frameFcolors: ["White", "Gold"],
    category: "Painting",
    frame: "Unframed",
    images: [
      {
        url: "https://res.cloudinary.com/drfztqsnm/image/upload/v1742481473/WhatsApp_Image_2025-03-16_at_19.51.11_00a9d360_gzjlxd.jpg",
        altText: "A painting of ocean waves."
      },
    ],
    isFeatured: false,
    isPublished: true,
    rating: 4.3,
    numReviews: 8,
    tags: ["ocean", "seascape", "acrylic", "waves"],
    user: "65b23fe4a86c1d001b4a9e12",
    metaTitle: "Ocean Waves - Acrylic Painting",
    metaDescription: "A vibrant acrylic painting of ocean waves.",
    metaKeywords: "painting, ocean, seascape, acrylic",
    weight: 2.5
  },
  {
    name: "Snowy Mountain",
    description: "A warm and inviting painting of an autumn forest with golden leaves.",
    price: 1800,
    discountPrice: 1600,
    countInStock: 4,
    sku: "ART12345614",
    artist: "Michael Brown",
    medium: "Oil on Canvas",
    subject: "Nature",
    dimensions: {
      length: 24,
      width: 18,
      height: 1.5
    },
    colorPalette: "Warm tones",
    sizes: ["M", "L", "XL"],
    frameFcolors: ["Brown", "Gold"],
    category: "Photograph",
    frame: "Framed",
    images: [
      {
        url: "https://res.cloudinary.com/drfztqsnm/image/upload/v1742755518/zhqbuctn4fjdw252nzvg.png",
        altText: "A painting of an autumn forest."
      },
    ],
    isFeatured: true,
    isPublished: true,
    rating: 4.6,
    numReviews: 12,
    tags: ["autumn", "forest", "nature", "oil painting"],
    user: "65b23fe4a86c1d001b4a9e12",
    metaTitle: "Autumn Forest - Oil Painting",
    metaDescription: "A warm and inviting oil painting of an autumn forest.",
    metaKeywords: "painting, autumn, forest, nature",
    weight: 3.0
  },
  {
    name: "Buddha Chakra",
    description: "A modern abstract painting of a bustling city at night, illuminated by vibrant lights.",
    price: 2500,
    discountPrice: 2200,
    countInStock: 2,
    sku: "ART12345615",
    artist: "Sarah Lee",
    medium: "Acrylic on Canvas",
    subject: "Abstract",
    dimensions: {
      length: 36,
      width: 24,
      height: 2
    },
    colorPalette: "Vibrant tones",
    sizes: ["L", "XL"],
    frameFcolors: ["Black", "Silver"],
    category: "Painting",
    frame: "Framed",
    images: [
      {
        url: "https://res.cloudinary.com/drfztqsnm/image/upload/v1742769262/bh4lqdxrab5ksgp51ktg.png",
        altText: "An abstract painting of city lights."
      },
    ],
    isFeatured: true,
    isPublished: true,
    rating: 4.8,
    numReviews: 20,
    tags: ["city", "abstract", "modern", "acrylic"],
    user: "65b23fe4a86c1d001b4a9e12",
    metaTitle: "City Lights - Abstract Painting",
    metaDescription: "A modern abstract painting of a bustling city at night.",
    metaKeywords: "painting, city, abstract, modern",
    weight: 4.5
  },
  {
    name: "Golden Horizon",
    description: "A breathtaking painting of a golden horizon over a calm sea.",
    price: 1700,
    discountPrice: 1500,
    countInStock: 6,
    sku: "ART12345616",
    artist: "Laura Green",
    medium: "Oil on Canvas",
    subject: "Seascape",
    dimensions: {
      length: 24,
      width: 18,
      height: 1.5
    },
    colorPalette: "Golden tones",
    sizes: ["S", "M", "L"],
    frameFcolors: ["Gold", "Black"],
    category: "Painting",
    frame: "Framed",
    images: [
      {
        url: "https://picsum.photos/seed/golden1/500/500",
        altText: "A painting of a golden horizon."
      },
      {
        url: "https://picsum.photos/seed/golden2/500/500",
        altText: "A close-up of the golden horizon painting."
      }
    ],
    isFeatured: true,
    isPublished: true,
    rating: 4.7,
    numReviews: 14,
    tags: ["horizon", "seascape", "golden", "oil painting"],
    user: "65b23fe4a86c1d001b4a9e12",
    metaTitle: "Golden Horizon - Oil Painting",
    metaDescription: "A stunning oil painting of a golden horizon over the sea.",
    metaKeywords: "painting, horizon, seascape, oil painting",
    weight: 3.2
  },
  {
    name: "Winter Solitude",
    description: "A serene painting of a snow-covered forest in winter.",
    price: 1900,
    discountPrice: 1700,
    countInStock: 4,
    sku: "ART12345617",
    artist: "Robert White",
    medium: "Acrylic on Canvas",
    subject: "Nature",
    dimensions: {
      length: 30,
      width: 24,
      height: 2
    },
    colorPalette: "Cool tones",
    sizes: ["M", "L", "XL"],
    frameFcolors: ["Silver", "White"],
    category: "Painting",
    frame: "Framed",
    images: [
      {
        url: "https://picsum.photos/seed/winter1/500/500",
        altText: "A painting of a snow-covered forest."
      },
      {
        url: "https://picsum.photos/seed/winter2/500/500",
        altText: "A close-up of the winter forest painting."
      }
    ],
    isFeatured: true,
    isPublished: true,
    rating: 4.6,
    numReviews: 11,
    tags: ["winter", "forest", "nature", "acrylic"],
    user: "65b23fe4a86c1d001b4a9e12",
    metaTitle: "Winter Solitude - Acrylic Painting",
    metaDescription: "A serene acrylic painting of a snow-covered forest.",
    metaKeywords: "painting, winter, forest, acrylic",
    weight: 3.8
  },
  {
    name: "Sunflower Fields",
    description: "A vibrant painting of a field of sunflowers under a bright blue sky.",
    price: 1600,
    discountPrice: 1400,
    countInStock: 8,
    sku: "ART12345618",
    artist: "Anna Taylor",
    medium: "Oil on Canvas",
    subject: "Nature",
    dimensions: {
      length: 20,
      width: 16,
      height: 1.5
    },
    colorPalette: "Yellow tones",
    sizes: ["S", "M", "L"],
    frameFcolors: ["Gold", "Brown"],
    category: "Painting",
    frame: "Framed",
    images: [
      {
        url: "https://picsum.photos/seed/sunflower1/500/500",
        altText: "A painting of a sunflower field."
      },
      {
        url: "https://picsum.photos/seed/sunflower2/500/500",
        altText: "A close-up of the sunflower painting."
      }
    ],
    isFeatured: false,
    isPublished: true,
    rating: 4.4,
    numReviews: 9,
    tags: ["sunflowers", "nature", "oil painting", "vibrant"],
    user: "65b23fe4a86c1d001b4a9e12",
    metaTitle: "Sunflower Fields - Oil Painting",
    metaDescription: "A vibrant oil painting of a sunflower field.",
    metaKeywords: "painting, sunflowers, nature, oil painting",
    weight: 2.8
  },
];

module.exports = products;

