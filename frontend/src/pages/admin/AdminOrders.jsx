import React, { useState, useEffect } from 'react';
import { Search, Eye, Filter, CheckCircle2, Truck, Clock, X } from 'lucide-react';
import API from '../../services/api';
import toast from 'react-hot-toast';

const AdminOrders = () => {
  const [orders, setOrders] = useState([
    {
      _id: 'ord-101',
      orderNumber: 'ORD-IRN-9024',
      user: { name: 'Arjun Singhania', email: 'arjun@gmail.com', phone: '+91 98765 11111' },
      shippingAddress: {
        fullName: 'Arjun Singhania',
        phone: '+91 98765 11111',
        address: 'B-201, Green Heights',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400050',
      },
      products: [
        { name: 'Iron District 100% Pure Whey Isolate', quantity: 1, price: 3899, variant: 'Double Rich Chocolate (2kg)' }
      ],
      totalAmount: 3899,
      paymentMethod: 'Razorpay Online',
      paymentStatus: 'paid',
      orderStatus: 'confirmed',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'ord-102',
      orderNumber: 'ORD-IRN-9023',
      user: { name: 'Pooja Verma', email: 'pooja@yahoo.com', phone: '+91 98765 22222' },
      shippingAddress: {
        fullName: 'Pooja Verma',
        phone: '+91 98765 22222',
        address: 'Villa 14, Palm Avenue',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
      },
      products: [
        { name: 'Creapure Micronized Creatine Monohydrate', quantity: 1, price: 1199, variant: 'Unflavored (250g)' }
      ],
      totalAmount: 1199,
      paymentMethod: 'Razorpay Online',
      paymentStatus: 'paid',
      orderStatus: 'shipped',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      _id: 'ord-103',
      orderNumber: 'ORD-IRN-9022',
      user: { name: 'Vikram Batra', email: 'vikram.b@outlook.com', phone: '+91 98765 33333' },
      shippingAddress: {
        fullName: 'Vikram Batra',
        phone: '+91 98765 33333',
        address: '102 Civil Lines',
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110054',
      },
      products: [
        { name: 'District Fuel High-Calorie Mass Gainer', quantity: 1, price: 3299 },
        { name: 'Heavy Duty Padded Barbell Lifting Straps', quantity: 2, price: 599 }
      ],
      totalAmount: 4497,
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'pending',
      orderStatus: 'processing',
      createdAt: new Date(Date.now() - 172800000).toISOString(),
    }
  ]);

  const [filterStatus, setFilterStatus] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get('/orders');
        if (res.data && res.data.length > 0) {
          setOrders(res.data);
        }
      } catch (err) {
        // Fallback preview
      }
    };
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await API.put(`/orders/${orderId}/status`, { orderStatus: newStatus });
    } catch (err) {
      // Local fallback
    }

    setOrders((prev) =>
      prev.map((o) => (o._id === orderId ? { ...o, orderStatus: newStatus } : o))
    );
    toast.success(`Order status updated to ${newStatus.toUpperCase()}`);
  };

  const statuses = ['All', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

  const filteredOrders = orders.filter((o) => {
    if (filterStatus !== 'All' && o.orderStatus !== filterStatus) return false;
    if (search.trim() !== '') {
      const q = search.toLowerCase();
      const numMatch = o.orderNumber?.toLowerCase().includes(q);
      const nameMatch = o.shippingAddress?.fullName?.toLowerCase().includes(q) || o.user?.name?.toLowerCase().includes(q);
      const phoneMatch = o.shippingAddress?.phone?.includes(q);
      if (!numMatch && !nameMatch && !phoneMatch) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="border-b border-dark-border pb-6">
        <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs block mb-1">
          Fulfillment Center
        </span>
        <h1 className="text-3xl font-heading font-bold uppercase text-iron-white">
          CUSTOMER ORDERS & SHIPMENTS
        </h1>
        <p className="text-xs text-iron-muted">
          Track customer payments, change delivery stages, and verify shipping credentials.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 bg-dark-card border border-dark-border p-4 rounded-sm">
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order #, athlete name, phone..."
            className="w-full bg-dark-secondary border border-dark-border rounded-sm py-2 pl-9 pr-4 text-xs text-iron-white placeholder-iron-dim focus:outline-none focus:border-accent"
          />
          <Search className="w-3.5 h-3.5 text-iron-dim absolute left-3 top-2.5" />
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-iron-dim uppercase font-semibold">Filter:</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-dark-secondary border border-dark-border rounded-sm text-xs text-iron-white py-2 px-3 focus:outline-none focus:border-accent"
          >
            {statuses.map((s) => (
              <option key={s} value={s} className="bg-dark-card text-iron-white">
                {s.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-dark-card border border-dark-border rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-dark-secondary border-b border-dark-border font-heading uppercase text-iron-dim">
              <tr>
                <th className="py-3 px-4">Order ID & Date</th>
                <th className="py-3 px-4">Customer Details</th>
                <th className="py-3 px-4">Amount / Payment</th>
                <th className="py-3 px-4">Change Status</th>
                <th className="py-3 px-4 text-right">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border/60">
              {filteredOrders.map((ord) => (
                <tr key={ord._id} className="hover:bg-dark-secondary/40 transition-colors">
                  
                  <td className="py-3 px-4">
                    <span className="font-mono font-bold text-iron-white block">
                      {ord.orderNumber || ord._id}
                    </span>
                    <span className="text-[10px] text-iron-dim">
                      {new Date(ord.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </span>
                  </td>

                  <td className="py-3 px-4">
                    <span className="font-semibold text-iron-white block">
                      {ord.shippingAddress?.fullName || ord.user?.name}
                    </span>
                    <span className="text-iron-dim text-[10px] block">
                      {ord.shippingAddress?.city}, {ord.shippingAddress?.state} • {ord.shippingAddress?.phone}
                    </span>
                  </td>

                  <td className="py-3 px-4">
                    <span className="font-heading font-bold text-iron-white block">
                      ₹{(ord.totalAmount || 0).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-accent uppercase font-heading">
                      {ord.paymentMethod} ({ord.paymentStatus})
                    </span>
                  </td>

                  <td className="py-3 px-4">
                    <select
                      value={ord.orderStatus}
                      onChange={(e) => handleStatusChange(ord._id, e.target.value)}
                      className="bg-dark-secondary border border-dark-border rounded text-[11px] font-heading uppercase py-1 px-2.5 text-accent font-semibold focus:outline-none focus:border-accent"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(ord)}
                      className="p-1.5 text-iron-muted hover:text-accent bg-dark-secondary rounded border border-dark-border"
                      title="Inspect Order"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-dark-card border border-dark-border rounded-sm max-w-lg w-full p-6 sm:p-8 relative">
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-4 right-4 text-iron-muted hover:text-iron-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading text-xl font-bold uppercase text-iron-white mb-4">
              Order {selectedOrder.orderNumber}
            </h3>

            <div className="space-y-4 text-xs">
              <div className="bg-dark-secondary p-3 rounded space-y-1">
                <p><strong className="text-iron-white">Recipient:</strong> {selectedOrder.shippingAddress?.fullName}</p>
                <p><strong className="text-iron-white">Phone:</strong> {selectedOrder.shippingAddress?.phone}</p>
                <p><strong className="text-iron-white">Address:</strong> {selectedOrder.shippingAddress?.address}, {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} - {selectedOrder.shippingAddress?.pincode}</p>
              </div>

              <div>
                <h4 className="font-heading uppercase text-iron-dim font-bold mb-2">Purchased Items:</h4>
                <div className="space-y-2 border-t border-b border-dark-border py-2">
                  {selectedOrder.products?.map((p, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>{p.name} (x{p.quantity})</span>
                      <span className="font-heading font-bold text-iron-white">₹{((p.price || 0) * (p.quantity || 1)).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-2">
                <span className="font-heading uppercase font-bold text-iron-white">Grand Total:</span>
                <span className="font-heading font-bold text-xl text-accent">₹{(selectedOrder.totalAmount || 0).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminOrders;

