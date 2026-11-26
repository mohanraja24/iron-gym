import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, X, Check, AlertCircle } from 'lucide-react';
import { mockProducts, mockCategories } from '../../data/mockData';
import API from '../../services/api';
import toast from 'react-hot-toast';

const AdminProducts = () => {
  const [products, setProducts] = useState(mockProducts);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: 'Whey Protein',
    price: '',
    discountPrice: '',
    stock: '',
    description: '',
    image: '',
  });

  useEffect(() => {
    const fetchAdminProducts = async () => {
      try {
        setLoading(true);
        const res = await API.get('/products');
        if (res.data && res.data.products && res.data.products.length > 0) {
          setProducts(res.data.products);
        }
      } catch (err) {
        // Fallback to initial mock products
      } finally {
        setLoading(false);
      }
    };
    fetchAdminProducts();
  }, []);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      brand: 'Iron District',
      category: 'Whey Protein',
      price: '',
      discountPrice: '',
      stock: 50,
      description: '',
      image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80',
    });
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      discountPrice: product.discountPrice || '',
      stock: product.stock,
      description: product.description || '',
      image: product.images?.[0] || '',
    });
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this supplement/product?')) return;

    try {
      await API.delete(`/products/${id}`);
    } catch (e) {
      // Ignore network error for local preview
    }

    setProducts((prev) => prev.filter((p) => p._id !== id));
    toast.success('Product deleted from inventory.');
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();

    const payload = {
      name: formData.name,
      brand: formData.brand,
      category: formData.category,
      price: Number(formData.price),
      discountPrice: formData.discountPrice ? Number(formData.discountPrice) : undefined,
      stock: Number(formData.stock),
      description: formData.description,
      images: [formData.image],
    };

    if (editingProduct) {
      try {
        await API.put(`/products/${editingProduct._id}`, payload);
      } catch (e) {
        // Local preview fallback
      }
      setProducts((prev) =>
        prev.map((p) => (p._id === editingProduct._id ? { ...p, ...payload } : p))
      );
      toast.success('Product updated successfully!');
    } else {
      const newProduct = {
        _id: `prod_${Date.now()}`,
        ...payload,
        rating: 5.0,
        numReviews: 1,
      };
      try {
        await API.post('/products', payload);
      } catch (e) {
        // Local preview fallback
      }
      setProducts((prev) => [newProduct, ...prev]);
      toast.success('New product published to store!');
    }

    setModalOpen(false);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.brand.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-dark-border pb-6">
        <div>
          <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs block mb-1">
            Store Inventory
          </span>
          <h1 className="text-3xl font-heading font-bold uppercase text-iron-white">
            PRODUCTS & SUPPLEMENTS
          </h1>
          <p className="text-xs text-iron-muted">
            Manage supplements, pricing, inventory counts, and product variants.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-accent hover:bg-accent-hover text-white text-xs font-heading font-bold uppercase tracking-wider rounded-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex items-center space-x-4 bg-dark-card border border-dark-border p-3 rounded-sm">
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by supplement name, category, or brand..."
            className="w-full bg-dark-secondary border border-dark-border rounded-sm py-2 pl-9 pr-4 text-xs text-iron-white placeholder-iron-dim focus:outline-none focus:border-accent"
          />
          <Search className="w-3.5 h-3.5 text-iron-dim absolute left-3 top-2.5" />
        </div>
        <span className="text-xs text-iron-muted font-heading font-semibold uppercase">
          Total: {filteredProducts.length} Items
        </span>
      </div>

      {/* Products Table */}
      <div className="bg-dark-card border border-dark-border rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-dark-secondary border-b border-dark-border font-heading uppercase text-iron-dim">
              <tr>
                <th className="py-3 px-4">Item</th>
                <th className="py-3 px-4">Brand / Category</th>
                <th className="py-3 px-4">Price / Discount</th>
                <th className="py-3 px-4">Stock Level</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border/60">
              {filteredProducts.map((p) => (
                <tr key={p._id} className="hover:bg-dark-secondary/40 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={p.images?.[0] || 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=100&q=80'}
                        alt={p.name}
                        className="w-10 h-10 object-cover rounded bg-dark-secondary border border-dark-border"
                      />
                      <span className="font-semibold text-iron-white max-w-xs truncate block">
                        {p.name}
                      </span>
                    </div>
                  </td>

                  <td className="py-3 px-4">
                    <span className="text-iron-white block font-medium">{p.brand}</span>
                    <span className="text-iron-dim text-[10px] uppercase">{p.category}</span>
                  </td>

                  <td className="py-3 px-4">
                    <span className="font-heading font-bold text-iron-white block">
                      ₹{(p.discountPrice || p.price).toLocaleString('en-IN')}
                    </span>
                    {p.discountPrice && (
                      <span className="text-iron-dim line-through text-[10px]">
                        ₹{p.price.toLocaleString('en-IN')}
                      </span>
                    )}
                  </td>

                  <td className="py-3 px-4">
                    {p.stock <= 5 ? (
                      <span className="inline-flex items-center space-x-1 text-red-400 bg-red-950/40 border border-red-800 px-2 py-0.5 rounded text-[10px] font-heading uppercase font-bold">
                        <AlertCircle className="w-3 h-3" />
                        <span>Low: {p.stock} units</span>
                      </span>
                    ) : (
                      <span className="text-emerald-400 font-semibold font-heading uppercase">
                        {p.stock} in stock
                      </span>
                    )}
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => openEditModal(p)}
                        className="p-1.5 text-iron-muted hover:text-accent bg-dark-secondary rounded border border-dark-border"
                        title="Edit Item"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="p-1.5 text-iron-muted hover:text-red-400 bg-dark-secondary rounded border border-dark-border"
                        title="Delete Item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-dark-card border border-dark-border rounded-sm max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-iron-muted hover:text-iron-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading text-2xl font-bold uppercase text-iron-white mb-6">
              {editingProduct ? 'Edit Supplement' : 'Add New Supplement'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Pure Whey Isolate 2kg"
                  className="w-full bg-dark-secondary border border-dark-border rounded-sm px-3.5 py-2 text-xs text-iron-white focus:outline-none focus:border-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Brand Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full bg-dark-secondary border border-dark-border rounded-sm px-3.5 py-2 text-xs text-iron-white focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-dark-secondary border border-dark-border rounded-sm px-3.5 py-2 text-xs text-iron-white focus:outline-none focus:border-accent"
                  >
                    {mockCategories.filter((c) => c !== 'All Products').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Regular MRP (₹) *</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full bg-dark-secondary border border-dark-border rounded-sm px-3 py-2 text-xs text-iron-white focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Selling / Discount (₹)</label>
                  <input
                    type="number"
                    value={formData.discountPrice}
                    onChange={(e) => setFormData({ ...formData, discountPrice: e.target.value })}
                    className="w-full bg-dark-secondary border border-dark-border rounded-sm px-3 py-2 text-xs text-iron-white focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Units in Stock *</label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full bg-dark-secondary border border-dark-border rounded-sm px-3 py-2 text-xs text-iron-white focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Image URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-dark-secondary border border-dark-border rounded-sm px-3.5 py-2 text-xs text-iron-white focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Description</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-dark-secondary border border-dark-border rounded-sm px-3.5 py-2 text-xs text-iron-white focus:outline-none focus:border-accent"
                ></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-dark-border">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-dark-border text-xs font-heading uppercase text-iron-muted hover:text-iron-white rounded-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-accent hover:bg-accent-hover text-white text-xs font-heading font-bold uppercase tracking-wider rounded-sm"
                >
                  Save Supplement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminProducts;

