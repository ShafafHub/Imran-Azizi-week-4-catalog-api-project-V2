import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10)
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: adminPassword,
      name: 'Admin User',
      role: 'admin'
    }
  })

  // Create staff user
  const staffPassword = await bcrypt.hash('staff123', 10)
  await prisma.user.upsert({
    where: { email: 'staff@example.com' },
    update: {},
    create: {
      email: 'staff@example.com',
      password: staffPassword,
      name: 'Staff User',
      role: 'staff'
    }
  })

  // Create categories
  const electronics = await prisma.category.upsert({
    where: { name: 'Electronics' },
    update: {},
    create: { name: 'Electronics' }
  })

  const books = await prisma.category.upsert({
    where: { name: 'Books' },
    update: {},
    create: { name: 'Books' }
  })

  const clothing = await prisma.category.upsert({
    where: { name: 'Clothing' },
    update: {},
    create: { name: 'Clothing' }
  })

  // Create products
  await prisma.product.createMany({
    data: [
      {
        name: 'Laptop',
        price: 999.99,
        description: 'High-performance laptop',
        categoryId: electronics.id
      },
      {
        name: 'Smartphone',
        price: 699.99,
        description: 'Latest smartphone model',
        categoryId: electronics.id
      },
      {
        name: 'Node.js Design Patterns',
        price: 39.99,
        description: 'Learn Node.js design patterns',
        categoryId: books.id
      },
      {
        name: 'T-Shirt',
        price: 19.99,
        description: 'Cotton t-shirt',
        categoryId: clothing.id
      }
    ],
    skipDuplicates: true
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })