import prisma from '../utils/prisma.js'

export const getAllCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: {
        products: true
      }
    })
    res.json(categories)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params
    const category = await prisma.category.findUnique({
      where: { id: parseInt(id) },
      include: { products: true }
    })

    if (!category) {
      return res.status(404).json({ error: 'Category not found' })
    }

    res.json(category)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const createCategory = async (req, res) => {
  try {
    const { name } = req.body

    const category = await prisma.category.create({
      data: { name }
    })

    res.status(201).json(category)
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Category name already exists' })
    }
    res.status(500).json({ error: error.message })
  }
}

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params
    const { name } = req.body

    const category = await prisma.category.update({
      where: { id: parseInt(id) },
      data: { name }
    })

    res.json(category)
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Category not found' })
    }
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Category name already exists' })
    }
    res.status(500).json({ error: error.message })
  }
}

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params

    const category = await prisma.category.findUnique({
      where: { id: parseInt(id) },
      include: { products: true }
    })

    if (category?.products.length > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete category with existing products' 
      })
    }

    await prisma.category.delete({
      where: { id: parseInt(id) }
    })

    res.status(204).send()
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Category not found' })
    }
    res.status(500).json({ error: error.message })
  }
}