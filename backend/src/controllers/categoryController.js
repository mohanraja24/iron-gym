import Category from '../models/Category.js';
import { getDbStatus } from '../config/db.js';

let inMemoryCategories = [
  { _id: 'cat-1', name: 'Whey Protein', slug: 'whey-protein', isActive: true },
  { _id: 'cat-2', name: 'Creatine', slug: 'creatine', isActive: true },
  { _id: 'cat-3', name: 'Pre-workout', slug: 'pre-workout', isActive: true },
  { _id: 'cat-4', name: 'Mass Gainer', slug: 'mass-gainer', isActive: true },
  { _id: 'cat-5', name: 'Protein Bars', slug: 'protein-bars', isActive: true },
  { _id: 'cat-6', name: 'Vitamins and Supplements', slug: 'vitamins-and-supplements', isActive: true },
  { _id: 'cat-7', name: 'Gym Accessories', slug: 'gym-accessories', isActive: true },
  { _id: 'cat-8', name: 'Shakers and Bottles', slug: 'shakers-and-bottles', isActive: true },
];

export const getCategories = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const categories = await Category.find({ isActive: true });
      res.json(categories);
    } else {
      res.json(inMemoryCategories);
    }
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (getDbStatus()) {
      const category = await Category.create({ name, description });
      res.status(201).json(category);
    } else {
      const newCat = {
        _id: `cat-${Date.now()}`,
        name,
        slug: name.toLowerCase().replace(/\s+/g, '-'),
        description,
        isActive: true,
      };
      inMemoryCategories.push(newCat);
      res.status(201).json(newCat);
    }
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getDbStatus()) {
      const category = await Category.findByIdAndUpdate(id, req.body, { new: true });
      res.json(category);
    } else {
      const index = inMemoryCategories.findIndex((c) => c._id === id);
      if (index === -1) return res.status(404).json({ message: 'Category not found' });
      inMemoryCategories[index] = { ...inMemoryCategories[index], ...req.body };
      res.json(inMemoryCategories[index]);
    }
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getDbStatus()) {
      await Category.findByIdAndDelete(id);
      res.json({ success: true, message: 'Category deleted' });
    } else {
      inMemoryCategories = inMemoryCategories.filter((c) => c._id !== id);
      res.json({ success: true, message: 'Category deleted' });
    }
  } catch (error) {
    next(error);
  }
};

