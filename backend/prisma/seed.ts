import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const sampleBooks = Array.from({ length: 30 }).map((_, index) => {
  const tags = ["curated", "sample", index % 2 === 0 ? "popular" : "classic"];
  const year = 1990 + (index % 30);
  return {
    title: `Sample Book ${index + 1}`,
    author: `Author ${index + 1}`,
    isbn: `9780000000${index.toString().padStart(3, "0")}`,
    category: index % 2 === 0 ? "Fiction" : "Non-Fiction",
    language: "English",
    publisher: "Aurora Press",
    publishYear: year,
    pages: 220 + (index % 120),
    format: index % 3 === 0 ? "hardcover" : index % 3 === 1 ? "paperback" : "ebook",
    tags,
    tagsText: tags.join(",").toLowerCase(),
    description: "A beautifully crafted sample book for the catalog.",
    coverImage: "https://images.unsplash.com/flagged/photo-1551122102-9d5a08a98b1c?auto=format&fit=crop&w=400&q=80",
    status: "available",
    rating: (index % 5) + 1,
    notes: "Seed data",
  };
});

const sampleBorrowers = Array.from({ length: 10 }).map((_, index) => ({
  name: `Borrower ${index + 1}`,
  email: `borrower${index + 1}@example.com`,
  phone: `+1-555-000${index}`,
  notes: "Seeded borrower",
}));

const run = async () => {
  await prisma.lendingRecord.deleteMany();
  await prisma.book.deleteMany();
  await prisma.borrower.deleteMany();

  const borrowers = await prisma.borrower.createMany({ data: sampleBorrowers });
  const books = await prisma.book.createMany({ data: sampleBooks });

  console.log(`Seeded ${borrowers.count} borrowers and ${books.count} books.`);
};

run()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
