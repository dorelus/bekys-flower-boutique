import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌸 Seeding Beky's Flower Bootique database...\n");

  // ============================================================================
  // Categories
  // ============================================================================
  console.log("Creating categories...");
  const categories = await Promise.all([
    prisma.flowerCategory.upsert({
      where: { slug: "classic" },
      update: {},
      create: { name: "Classic", slug: "classic" },
    }),
    prisma.flowerCategory.upsert({
      where: { slug: "garden" },
      update: {},
      create: { name: "Garden", slug: "garden" },
    }),
    prisma.flowerCategory.upsert({
      where: { slug: "exotic" },
      update: {},
      create: { name: "Exotic", slug: "exotic" },
    }),
    prisma.flowerCategory.upsert({
      where: { slug: "seasonal" },
      update: {},
      create: { name: "Seasonal", slug: "seasonal" },
    }),
  ]);

  const [classic, garden, exotic, seasonal] = categories;
  console.log(`  ✓ Created ${categories.length} categories\n`);

  // ============================================================================
  // Colors
  // ============================================================================
  console.log("Creating colors...");
  const colorsData = [
    { name: "Red", hex: "#DC2626" },
    { name: "Pink", hex: "#EC4899" },
    { name: "White", hex: "#FFFFFF" },
    { name: "Yellow", hex: "#EAB308" },
    { name: "Purple", hex: "#9333EA" },
    { name: "Orange", hex: "#F97316" },
    { name: "Peach", hex: "#FDBA74" },
    { name: "Lavender", hex: "#C4B5FD" },
  ];

  const colors: Record<string, { id: string; name: string; hex: string }> = {};
  for (const colorData of colorsData) {
    const color = await prisma.color.upsert({
      where: { name: colorData.name },
      update: {},
      create: colorData,
    });
    colors[colorData.name] = color;
  }
  console.log(`  ✓ Created ${Object.keys(colors).length} colors\n`);

  // ============================================================================
  // Flowers
  // ============================================================================
  console.log("Creating flowers...");

  const flowersData = [
    {
      name: "Roses",
      description:
        "Classic and timeless, roses symbolize love and beauty. Available in multiple stunning colors.",
      basePrice: 4.5,
      category: classic,
      colors: ["Red", "Pink", "White", "Yellow", "Peach"],
    },
    {
      name: "Tulips",
      description:
        "Elegant spring blooms that bring cheer and warmth to any arrangement.",
      basePrice: 3.5,
      category: garden,
      colors: ["Red", "Pink", "Yellow", "Purple", "Orange"],
    },
    {
      name: "Lilies",
      description:
        "Majestic and fragrant, lilies add sophistication to any bouquet.",
      basePrice: 5.0,
      category: classic,
      colors: ["White", "Pink", "Orange", "Yellow"],
    },
    {
      name: "Sunflowers",
      description:
        "Bright and cheerful, sunflowers bring sunshine to any room.",
      basePrice: 4.0,
      category: garden,
      colors: ["Yellow", "Orange"],
    },
    {
      name: "Daisies",
      description:
        "Simple and charming, daisies represent innocence and purity.",
      basePrice: 2.5,
      category: garden,
      colors: ["White", "Yellow", "Pink"],
    },
    {
      name: "Peonies",
      description:
        "Lush and romantic, peonies are beloved for their full blooms and sweet fragrance.",
      basePrice: 6.5,
      category: seasonal,
      colors: ["Pink", "White", "Peach"],
    },
    {
      name: "Orchids",
      description:
        "Exotic and elegant, orchids make a sophisticated statement.",
      basePrice: 7.0,
      category: exotic,
      colors: ["White", "Purple", "Pink", "Lavender"],
    },
  ];

  const flowers: Record<
    string,
    { id: string; name: string; basePrice: { toString(): string } }
  > = {};

  for (const flowerData of flowersData) {
    // Create the flower
    const flower = await prisma.flower.upsert({
      where: {
        id: `flower-${flowerData.name.toLowerCase().replace(/\s+/g, "-")}`,
      },
      update: {
        description: flowerData.description,
        basePrice: flowerData.basePrice,
        categoryId: flowerData.category.id,
      },
      create: {
        id: `flower-${flowerData.name.toLowerCase().replace(/\s+/g, "-")}`,
        name: flowerData.name,
        description: flowerData.description,
        basePrice: flowerData.basePrice,
        categoryId: flowerData.category.id,
      },
    });
    flowers[flowerData.name] = flower;

    // Link colors to flower
    for (const colorName of flowerData.colors) {
      const color = colors[colorName];
      if (color) {
        await prisma.flowerColor.upsert({
          where: {
            flowerId_colorId: {
              flowerId: flower.id,
              colorId: color.id,
            },
          },
          update: {},
          create: {
            flowerId: flower.id,
            colorId: color.id,
          },
        });
      }
    }
  }
  console.log(`  ✓ Created ${Object.keys(flowers).length} flowers with color associations\n`);

  // ============================================================================
  // Bouquet Presets
  // ============================================================================
  console.log("Creating bouquet presets...");

  // Classic Romance: 12 red roses
  const classicRomance = await prisma.bouquetPreset.upsert({
    where: { id: "preset-classic-romance" },
    update: {},
    create: {
      id: "preset-classic-romance",
      name: "Classic Romance",
      description:
        "A timeless arrangement of 12 beautiful red roses, perfect for expressing love.",
      price: 54.0,
    },
  });

  await prisma.bouquetPresetItem.upsert({
    where: { id: "preset-item-classic-romance-roses" },
    update: {},
    create: {
      id: "preset-item-classic-romance-roses",
      bouquetId: classicRomance.id,
      flowerId: flowers["Roses"].id,
      quantity: 12,
    },
  });

  // Spring Garden: 6 tulips + 4 daisies + 3 sunflowers
  const springGarden = await prisma.bouquetPreset.upsert({
    where: { id: "preset-spring-garden" },
    update: {},
    create: {
      id: "preset-spring-garden",
      name: "Spring Garden",
      description:
        "A cheerful mix of tulips, daisies, and sunflowers that captures the essence of spring.",
      price: 42.5,
    },
  });

  await Promise.all([
    prisma.bouquetPresetItem.upsert({
      where: { id: "preset-item-spring-garden-tulips" },
      update: {},
      create: {
        id: "preset-item-spring-garden-tulips",
        bouquetId: springGarden.id,
        flowerId: flowers["Tulips"].id,
        quantity: 6,
      },
    }),
    prisma.bouquetPresetItem.upsert({
      where: { id: "preset-item-spring-garden-daisies" },
      update: {},
      create: {
        id: "preset-item-spring-garden-daisies",
        bouquetId: springGarden.id,
        flowerId: flowers["Daisies"].id,
        quantity: 4,
      },
    }),
    prisma.bouquetPresetItem.upsert({
      where: { id: "preset-item-spring-garden-sunflowers" },
      update: {},
      create: {
        id: "preset-item-spring-garden-sunflowers",
        bouquetId: springGarden.id,
        flowerId: flowers["Sunflowers"].id,
        quantity: 3,
      },
    }),
  ]);

  // Elegant Orchid: 8 orchids + 4 lilies
  const elegantOrchid = await prisma.bouquetPreset.upsert({
    where: { id: "preset-elegant-orchid" },
    update: {},
    create: {
      id: "preset-elegant-orchid",
      name: "Elegant Orchid",
      description:
        "A sophisticated arrangement featuring exotic orchids and classic lilies.",
      price: 76.0,
    },
  });

  await Promise.all([
    prisma.bouquetPresetItem.upsert({
      where: { id: "preset-item-elegant-orchid-orchids" },
      update: {},
      create: {
        id: "preset-item-elegant-orchid-orchids",
        bouquetId: elegantOrchid.id,
        flowerId: flowers["Orchids"].id,
        quantity: 8,
      },
    }),
    prisma.bouquetPresetItem.upsert({
      where: { id: "preset-item-elegant-orchid-lilies" },
      update: {},
      create: {
        id: "preset-item-elegant-orchid-lilies",
        bouquetId: elegantOrchid.id,
        flowerId: flowers["Lilies"].id,
        quantity: 4,
      },
    }),
  ]);

  console.log("  ✓ Created 3 bouquet presets\n");

  // ============================================================================
  // Delivery Slots (next 7 days)
  // ============================================================================
  console.log("Creating delivery slots...");

  const timeSlots = [
    { startTime: "09:00", endTime: "12:00" },
    { startTime: "12:00", endTime: "15:00" },
    { startTime: "15:00", endTime: "18:00" },
  ];

  let slotsCreated = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let dayOffset = 1; dayOffset <= 7; dayOffset++) {
    const date = new Date(today);
    date.setDate(date.getDate() + dayOffset);

    for (const slot of timeSlots) {
      const slotId = `slot-${date.toISOString().split("T")[0]}-${slot.startTime.replace(":", "")}`;

      await prisma.deliverySlot.upsert({
        where: { id: slotId },
        update: {},
        create: {
          id: slotId,
          date: date,
          startTime: slot.startTime,
          endTime: slot.endTime,
          maxOrders: 10,
        },
      });
      slotsCreated++;
    }
  }

  console.log(`  ✓ Created ${slotsCreated} delivery slots for the next 7 days\n`);

  console.log("🌺 Seeding complete!\n");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
