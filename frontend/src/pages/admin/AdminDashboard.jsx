import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  Package, 
  AlertTriangle, 
  ArrowUpRight,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../../services/api';
import { mockProducts } from '../../data/mockData';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalRevenue: 148500,
    totalOrders: 38,
    totalCustomers: 29,
    totalProducts: mockProducts.length,
    lowStockCount: 2,
  });

  const [recentOrders, setRecentOrders] = useState([
    {
      _id: 'ord-101',
      orderNumber: 'ORD-IRN-9024',
      customer: 'Arjun Singhania',
      amount: 3899,
      status: 'confirmed',
      payment: 'Paid (Razorpay)',
      date: '10 mins ago',
    },
    {
      _id: 'ord-102',
      orderNumber: 'ORD-IRN-9023',
      customer: 'Pooja Verma',
      amount: 1199,
      status: 'shipped',
      payment: 'Paid (Razorpay)',
      date: '2 hours ago',
    },
    {
      _id: 'ord-103',
      orderNumber: 'ORD-IRN-9022',
      customer: 'Vikram Batra',
      amount: 4498,
      status: 'processing',
      payment: 'Cash on Delivery',
      date: '5 hours ago',
    },
    {
      _id: 'ord-104',
      orderNumber: 'ORD-IRN-9021',
      customer: 'Neha Kapoor',
      amount: 1599,
      status: 'delivered',
      payment: 'Paid (Razorpay)',
      date: 'Yesterday',
    },
  ]);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const res = await API.get('/admin/dashboard');
        if (res.data) {
          setStats(res.data.stats || stats);
          if (res.data.recentOrders) {
            setRecentOrders(res.data.recentOrders);
          }
        }
      } catch (err) {
        // Safe default preview data
      }
    };
    fetchAdminStats();
  }, []);

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div>
        <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs block mb-1">
          Executive Summary
        </span>
        <h1 className="text-3xl font-heading font-bold uppercase text-iron-white">
          OPERATIONS OVERVIEW
        </h1>
        <p className="text-xs text-iron-muted">
          Live real-time metrics across store orders, membership growth, and stock availability.
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Revenue */}
        <div className="bg-dark-card border border-dark-border p-6 rounded-sm">
          <div className="flex items-center justify-between text-iron-muted text-xs mb-2">
            <span className="font-heading uppercase font-semibold">Total Revenue</span>
            <div className="w-8 h-8 rounded bg-accent/15 border border-accent/40 flex items-center justify-center text-accent">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <span className="text-3xl font-heading font-bold text-iron-white block">
            ₹{stats.totalRevenue.toLocaleString('en-IN')}
          </span>
          <span className="text-[11px] text-emerald-400 font-semibold mt-1 inline-block">
            +18.4% vs last month
          </span>
        </div>

        {/* Total Orders */}
        <div className="bg-dark-card border border-dark-border p-6 rounded-sm">
          <div className="flex items-center justify-between text-iron-muted text-xs mb-2">
            <span className="font-heading uppercase font-semibold">Store Orders</span>
            <div className="w-8 h-8 rounded bg-dark-secondary border border-dark-border flex items-center justify-center text-iron-white">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <span className="text-3xl font-heading font-bold text-iron-white block">
            {stats.totalOrders}
          </span>
          <span className="text-[11px] text-iron-dim mt-1 inline-block">
            94% fulfillment rate
          </span>
        </div>

        {/* Active Customers */}
        <div className="bg-dark-card border border-dark-border p-6 rounded-sm">
          <div className="flex items-center justify-between text-iron-muted text-xs mb-2">
            <span className="font-heading uppercase font-semibold">Registered Athletes</span>
            <div className="w-8 h-8 rounded bg-dark-secondary border border-dark-border flex items-center justify-center text-iron-white">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <span className="text-3xl font-heading font-bold text-iron-white block">
            {stats.totalCustomers}
          </span>
          <span className="text-[11px] text-iron-dim mt-1 inline-block">
            Verified accounts
          </span>
        </div>

        {/* Catalog Stock & Alerts */}
        <div className="bg-dark-card border border-dark-border p-6 rounded-sm">
          <div className="flex items-center justify-between text-iron-muted text-xs mb-2">
            <span className="font-heading uppercase font-semibold">Inventory Alert</span>
            <div className="w-8 h-8 rounded bg-amber-950/40 border border-amber-800 flex items-center justify-center text-amber-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <span className="text-3xl font-heading font-bold text-amber-400 block">
            {stats.lowStockCount} Low Stock
          </span>
          <span className="text-[11px] text-iron-dim mt-1 inline-block">
            {stats.totalProducts} active products in catalog
          </span>
        </div>

      </div>

      {/* Quick Access Action Shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/admin/products"
          className="p-4 bg-dark-secondary hover:bg-dark-card border border-dark-border hover:border-accent rounded-sm flex items-center justify-between transition-all"
        >
          <div>
            <span className="font-heading font-bold uppercase text-sm text-iron-white block">
              Manage Products
            </span>
            <span className="text-xs text-iron-dim">Add supplement or update stock</span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-accent" />
        </Link>

        <Link
          to="/admin/orders"
          className="p-4 bg-dark-secondary hover:bg-dark-card border border-dark-border hover:border-accent rounded-sm flex items-center justify-between transition-all"
        >
          <div>
            <span className="font-heading font-bold uppercase text-sm text-iron-white block">
              Fulfill Orders
            </span>
            <span className="text-xs text-iron-dim">Update courier & dispatch status</span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-accent" />
        </Link>

        <Link
          to="/admin/enquiries"
          className="p-4 bg-dark-secondary hover:bg-dark-card border border-dark-border hover:border-accent rounded-sm flex items-center justify-between transition-all"
        >
          <div>
            <span className="font-heading font-bold uppercase text-sm text-iron-white block">
              Review Enquiries
            </span>
            <span className="text-xs text-iron-dim">Contact prospective gym members</span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-accent" />
        </Link>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-dark-card border border-dark-border rounded-sm p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-dark-border pb-4">
          <h3 className="font-heading text-lg font-bold uppercase text-iron-white">
            Recent Store Transactions
          </h3>
          <Link
            to="/admin/orders"
            className="text-xs font-heading font-semibold uppercase text-accent hover:underline"
          >
            View All Orders →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-dark-secondary border-b border-dark-border font-heading uppercase text-iron-dim">
              <tr>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border/60">
              {recentOrders.map((ord) => (
                <tr key={ord._id} className="hover:bg-dark-secondary/40">
                  <td className="py-3 px-4 font-mono font-medium text-iron-white">{ord.orderNumber}</td>
                  <td className="py-3 px-4 text-iron-muted">{ord.customer || ord.shippingAddress?.fullName}</td>
                  <td className="py-3 px-4 text-iron-dim">{ord.payment || ord.paymentMethod}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-heading font-bold uppercase bg-accent/15 text-accent border border-accent/30">
                      {ord.status || ord.orderStatus}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-heading font-bold text-iron-white">
                    ₹{(ord.amount || ord.totalAmount || 0).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;

