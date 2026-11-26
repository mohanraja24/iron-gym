import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Layers, Check } from 'lucide-react';
import { mockCategories } from '../../data/mockData';
import toast from 'react-hot-toast';

const AdminCategories = () => {
  const [categories, setCategories] = useState(
    mockCategories.filter((c) => c !== 'All Products').map((name, idx) => ({
      _id: `cat-${idx + 1}`,
      name,
      slug: name.toLowerCase().replace(/\s+/g, '-'),
      itemCount: Math.floor(Math.random() * 8) + 2,
    }))
  );

  const [newCatName, setNewCatName] = useState('');

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    const newCat = {
      _id: `cat-${Date.now()}`,
      name: newCatName.trim(),
      slug: newCatName.trim().toLowerCase().replace(/\s+/g, '-'),
      itemCount: 0,
    };

    setCategories([...categories, newCat]);
    setNewCatName('');
    toast.success(`Category "${newCat.name}" created!`);
  };

  const handleDeleteCategory = (id) => {
    setCategories(categories.filter((c) => c._id !== id));
    toast.success('Category removed.');
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="border-b border-dark-border pb-6">
        <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs block mb-1">
          Catalog Architecture
        </span>
        <h1 className="text-3xl font-heading font-bold uppercase text-iron-white">
          PRODUCT CATEGORIES
        </h1>
        <p className="text-xs text-iron-muted">
          Organize store supplements, equipment types, and nutritional lines.
        </p>
      </div>

      {/* Add Category Form */}
      <div className="bg-dark-card border border-dark-border p-6 rounded-sm">
        <h3 className="font-heading text-base font-bold uppercase text-iron-white mb-3">
          Create New Category
        </h3>
        <form onSubmit={handleAddCategory} className="flex gap-3">
          <input
            type="text"
            required
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="e.g. Intra-Workout Amino Acids"
            className="flex-1 bg-dark-secondary border border-dark-border rounded-sm px-4 py-2 text-xs text-iron-white focus:outline-none focus:border-accent"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-accent hover:bg-accent-hover text-white text-xs font-heading font-bold uppercase tracking-wider rounded-sm transition-all flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </form>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div
            key={cat._id}
            className="bg-dark-card border border-dark-border p-4 rounded-sm flex items-center justify-between hover:border-iron-muted transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-dark-secondary rounded flex items-center justify-center text-accent">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-sm text-iron-white uppercase">
                  {cat.name}
                </h4>
                <span className="text-[10px] text-iron-dim">
                  {cat.slug} • {cat.itemCount} Products
                </span>
              </div>
            </div>

            <button
              onClick={() => handleDeleteCategory(cat._id)}
              className="p-1.5 text-iron-dim hover:text-red-400 transition-colors"
              title="Delete Category"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};

export default AdminCategories;

