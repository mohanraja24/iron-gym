import React, { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Package, Truck, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import API from '../services/api';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!order);

  useEffect(() => {
    if (!order && orderId) {
      const fetchOrder = async () => {
        try {
          const res = await API.get(`/orders/${orderId}`);
          setOrder(res.data);
        } catch (err) {
          // Fallback minimal display
          setOrder({
            orderNumber: orderId,
            createdAt: new Date().toISOString(),
            orderStatus: 'confirmed',
            paymentStatus: 'paid',
            paymentMethod: 'Online Payment',
            totalAmount: 3899,
            products: [],
          });
        } finally {
          setLoading(false);
        }
      };
      fetchOrder();
    }
  }, [orderId, order]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const orderNum = order?.orderNumber || orderId || 'ORD-IRN-9021';

  return (
    <div className="bg-dark-bg text-iron-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Success Banner */}
        <div className="bg-dark-card border border-dark-border rounded-sm p-8 sm:p-10 text-center mb-8 relative overflow-hidden">
          <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs font-heading font-bold uppercase tracking-widest text-accent block mb-1">
            Order Confirmed & Logged
          </span>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-iron-white mb-2">
            THANK YOU FOR YOUR PURCHASE
          </h1>
          <p className="text-sm text-iron-muted max-w-lg mx-auto mb-6">
            Your high-performance order has been received by our dispatch team. An order invoice has been generated.
          </p>

          <div className="inline-flex items-center space-x-3 bg-dark-secondary border border-dark-border px-5 py-2.5 rounded-sm">
            <span className="text-xs text-iron-dim uppercase font-semibold">Order Reference:</span>
            <span className="text-sm font-heading font-bold text-accent tracking-wider">{orderNum}</span>
          </div>
        </div>

        {/* Order Lifecycle Progress Tracker */}
        <div className="bg-dark-card border border-dark-border rounded-sm p-6 sm:p-8 mb-8">
          <h3 className="font-heading text-lg font-bold uppercase text-iron-white mb-6">
            Dispatch & Delivery Status
          </h3>

          <div className="grid grid-cols-4 gap-2 text-center relative">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-xs font-bold mb-2">
                ✓
              </div>
              <span className="text-[11px] font-heading font-bold uppercase text-iron-white">Confirmed</span>
              <span className="text-[10px] text-iron-dim">Order Placed</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent text-accent flex items-center justify-center text-xs font-bold mb-2">
                2
              </div>
              <span className="text-[11px] font-heading font-bold uppercase text-iron-white">Processing</span>
              <span className="text-[10px] text-iron-dim">Warehouse Pack</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-dark-secondary border border-dark-border text-iron-dim flex items-center justify-center text-xs font-bold mb-2">
                3
              </div>
              <span className="text-[11px] font-heading font-bold uppercase text-iron-dim">Shipped</span>
              <span className="text-[10px] text-iron-dim">Courier Dispatched</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-dark-secondary border border-dark-border text-iron-dim flex items-center justify-center text-xs font-bold mb-2">
                4
              </div>
              <span className="text-[11px] font-heading font-bold uppercase text-iron-dim">Delivered</span>
              <span className="text-[10px] text-iron-dim">Destination</span>
            </div>
          </div>
        </div>

        {/* Order Details Breakdown */}
        <div className="bg-dark-card border border-dark-border rounded-sm p-6 sm:p-8 space-y-6">
          <h3 className="font-heading text-lg font-bold uppercase text-iron-white border-b border-dark-border pb-3">
            Order Summary & Receipt
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div>
              <p className="text-iron-dim uppercase font-semibold mb-1">Payment Method</p>
              <p className="font-bold text-iron-white uppercase">{order?.paymentMethod || 'Razorpay Online'}</p>
              <span className="inline-block mt-1 bg-emerald-950/60 text-emerald-400 border border-emerald-800 text-[10px] px-2 py-0.5 rounded font-heading font-semibold uppercase">
                {order?.paymentStatus || 'Verified / Paid'}
              </span>
            </div>

            <div>
              <p className="text-iron-dim uppercase font-semibold mb-1">Shipping Destination</p>
              <p className="font-bold text-iron-white">{order?.shippingAddress?.fullName || 'Valued Member'}</p>
              <p className="text-iron-muted">{order?.shippingAddress?.address || 'Delivery Address Provided'}</p>
              <p className="text-iron-muted">
                {order?.shippingAddress?.city} {order?.shippingAddress?.state} {order?.shippingAddress?.pincode}
              </p>
            </div>
          </div>

          {/* Purchased Items List */}
          {order?.products && order.products.length > 0 && (
            <div className="border-t border-dark-border pt-4">
              <h4 className="text-xs font-heading font-bold uppercase text-iron-dim mb-3">Items Purchased</h4>
              <div className="space-y-3">
                {order.products.map((p, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs py-1.5 border-b border-dark-border/40">
                    <div>
                      <span className="font-semibold text-iron-white block">{p.name || 'Athletic Supplement'}</span>
                      <span className="text-iron-dim">Qty: {p.quantity} {p.variant ? `(${p.variant})` : ''}</span>
                    </div>
                    <span className="font-heading font-bold text-iron-white">
                      ₹{((p.price || 0) * (p.quantity || 1)).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Total Breakdown */}
          <div className="border-t border-dark-border pt-4 flex justify-between items-baseline">
            <span className="font-heading font-bold text-base uppercase text-iron-white">Total Amount</span>
            <span className="text-3xl font-heading font-bold text-accent">
              ₹{(order?.totalAmount || 0).toLocaleString('en-IN')}
            </span>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <Link
              to="/account/orders"
              className="w-full sm:w-auto text-center px-6 py-3 bg-dark-secondary hover:bg-accent/15 hover:text-accent hover:border-accent text-iron-white border border-dark-border text-xs font-heading font-bold uppercase tracking-wider rounded-sm transition-colors"
            >
              View in My Orders
            </Link>
            <Link
              to="/shop"
              className="w-full sm:w-auto text-center px-6 py-3 bg-accent hover:bg-accent-hover text-white text-xs font-heading font-bold uppercase tracking-wider rounded-sm transition-all"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderConfirmationPage;

