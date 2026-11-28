'use client';

import React, { useEffect, useRef, useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  Phone, 
  MapPin, 
  Eye, 
  X, 
  MessageCircle,
  AlertCircle,
  Trash2
} from 'lucide-react';
import { Order, OrderStatus } from '@/types/database';
import { getOrders, updateOrderStatus, deleteOrder } from '@/lib/supabase/service';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const inFlightUpdatesRef = useRef(0);
  const lastMutationAtRef = useRef(0);

  const loadOrders = async () => {
    if (inFlightUpdatesRef.current > 0) return;
    const startedAt = Date.now();
    try {
      const data = await getOrders();
      if (inFlightUpdatesRef.current === 0 && lastMutationAtRef.current <= startedAt) {
        setOrders(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusUpdate = async (orderId: string, newStatus: OrderStatus) => {
    const previousOrders = orders;
    inFlightUpdatesRef.current += 1;
    lastMutationAtRef.current = Date.now();

    // Update UI immediately for instant responsiveness
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: newStatus, updated_at: new Date().toISOString() } : o
      )
    );
    setSelectedOrder((prev) => (prev && prev.id === orderId ? { ...prev, status: newStatus } : prev));

    try {
      const ok = await updateOrderStatus(orderId, newStatus);
      if (!ok) {
        setOrders(previousOrders);
      }
    } finally {
      inFlightUpdatesRef.current = Math.max(0, inFlightUpdatesRef.current - 1);
      lastMutationAtRef.current = Date.now();
    }
  };

  const handleDeleteOrder = async (order: Order) => {
    if (!confirm(`Delete order #${order.order_number} (${order.customer_name})?`)) return;
    inFlightUpdatesRef.current += 1;
    lastMutationAtRef.current = Date.now();
    if (selectedOrder?.id === order.id) {
      setSelectedOrder(null);
    }
    setOrders((prev) => prev.filter((o) => o.id !== order.id));
    try {
      await deleteOrder(order.id);
    } finally {
      inFlightUpdatesRef.current = Math.max(0, inFlightUpdatesRef.current - 1);
      lastMutationAtRef.current = Date.now();
    }
  };

  const statuses = ['All', 'Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    const matchesSearch =
      order.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer_phone.includes(searchTerm) ||
      order.delivery_address.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E4EAE1] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#303631]">
            Order Management
          </h1>
          <p className="text-xs text-[#6B726C] mt-1">
            Track customer orders, manage statuses, and coordinate deliveries across Uttara.
          </p>
        </div>
        <span className="text-xs font-bold bg-[#F1F5EF] text-[#287A48] px-4 py-2 rounded-full w-fit">
          Total Orders: {orders.length}
        </span>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-6 rounded-3xl border border-[#E4EAE1] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
          
          {/* Search box */}
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-[#6B726C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by order #, phone, customer name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E4EAE1] text-xs focus:outline-none focus:border-[#287A48] bg-[#FFF9EF]/20"
            />
          </div>

          {/* Quick status tabs */}
          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {statuses.map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#287A48] text-white shadow-xs'
                    : 'bg-[#F1F5EF] text-[#6B726C] hover:text-[#303631]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Orders List Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs">
        {loading ? (
          <div className="py-16 text-center text-xs text-[#6B726C]">Loading orders...</div>
        ) : filteredOrders.length === 0 ? (
          <div className="py-16 text-center text-[#6B726C] space-y-2">
            <ShoppingBag className="w-8 h-8 text-[#287A48]/50 mx-auto" />
            <p className="text-sm font-bold text-[#303631]">No orders found matching filters</p>
            <p className="text-xs">Try resetting your search query or status filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F1F5EF] text-[#303631] font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 rounded-l-xl">Order #</th>
                  <th className="py-3.5 px-4">Date &amp; Time</th>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Sector / Area</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 rounded-r-xl text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4EAE1]">
                {filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#FFF9EF]/30 transition-colors">
                    <td className="py-4 px-4 font-mono font-bold text-[#287A48]">
                      #{ord.order_number}
                    </td>
                    <td className="py-4 px-4 text-[#6B726C]">
                      {new Date(ord.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}, {' '}
                      {new Date(ord.created_at).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-bold text-[#303631]">{ord.customer_name}</p>
                      <p className="text-[#6B726C] text-[11px]">{ord.customer_phone}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-semibold text-[#303631]">{ord.delivery_area}</p>
                      <p className="text-[#6B726C] text-[11px] truncate max-w-xs">{ord.delivery_address}</p>
                    </td>
                    <td className="py-4 px-4 font-bold text-[#303631]">
                      ৳{ord.total_amount}
                    </td>
                    <td className="py-4 px-4">
                      <select
                        value={ord.status}
                        onChange={(e) => handleStatusUpdate(ord.id, e.target.value as OrderStatus)}
                        className={`text-xs px-2.5 py-1 rounded-full font-bold border transition-colors ${
                          ord.status === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : ord.status === 'Pending'
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : ord.status === 'Preparing'
                            ? 'bg-blue-50 text-blue-800 border-blue-300'
                            : ord.status === 'Out for Delivery'
                            ? 'bg-purple-50 text-purple-800 border-purple-300'
                            : ord.status === 'Cancelled'
                            ? 'bg-red-50 text-red-800 border-red-300'
                            : 'bg-green-50 text-green-800 border-green-300'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedOrder(ord)}
                          className="p-2 bg-[#F1F5EF] hover:bg-[#287A48] hover:text-white rounded-xl text-[#287A48] transition-colors cursor-pointer"
                          title="View Full Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteOrder(ord)}
                          className="p-2 bg-red-50 hover:bg-red-600 hover:text-white rounded-xl text-red-600 transition-colors cursor-pointer"
                          title="Delete Order"
                          aria-label={`Delete order #${ord.order_number}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-[#E4EAE1] shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#E4EAE1]">
              <div>
                <span className="text-[10px] font-bold text-[#6B726C] uppercase tracking-wide">Order Details</span>
                <h3 className="font-heading font-black text-2xl text-[#303631]">
                  #{selectedOrder.order_number}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 text-[#6B726C] hover:text-[#303631] hover:bg-[#F1F5EF] rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Customer & Delivery */}
            <div className="p-4 rounded-2xl bg-[#FFF9EF] border border-[#E4EAE1] space-y-3 text-xs">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-sm text-[#303631]">{selectedOrder.customer_name}</p>
                  <p className="text-[#287A48] font-bold flex items-center gap-1 mt-0.5">
                    <Phone className="w-3.5 h-3.5" /> {selectedOrder.customer_phone}
                  </p>
                </div>
                <a
                  href={`https://wa.me/${selectedOrder.customer_phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-[#25D366] text-white rounded-full font-bold flex items-center gap-1 text-[11px]"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>

              <div className="pt-2 border-t border-[#E4EAE1]/70">
                <p className="font-bold text-[#303631]">Delivery Area: {selectedOrder.delivery_area}</p>
                <p className="text-[#6B726C] mt-0.5">{selectedOrder.delivery_address}</p>
                {selectedOrder.notes && (
                  <p className="mt-2 text-[11px] text-[#EAA639] bg-amber-50 p-2 rounded-lg border border-amber-200">
                    <strong>Note:</strong> {selectedOrder.notes}
                  </p>
                )}
              </div>
            </div>

            {/* Ordered Items List */}
            <div className="space-y-3">
              <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-[#303631]">
                Ordered Products
              </h4>
              <div className="divide-y divide-[#E4EAE1] border border-[#E4EAE1] rounded-2xl p-4">
                {selectedOrder.items && selectedOrder.items.length > 0 ? (
                  selectedOrder.items.map((it, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-[#303631]">
                          {it.quantity}x {it.product_name}
                        </span>
                        {it.add_ons && it.add_ons.length > 0 && (
                          <p className="text-[10px] text-[#287A48]">
                            + {it.add_ons.map((a: any) => `${a.name} (৳${a.price})`).join(', ')}
                          </p>
                        )}
                      </div>
                      <span className="font-bold text-[#287A48]">৳{it.total_price}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-[#6B726C] py-2">Item details logged with order total.</p>
                )}

                <div className="pt-3 flex justify-between font-black text-sm text-[#303631]">
                  <span>Total Due (Cash on Delivery)</span>
                  <span className="text-[#287A48] text-base">৳{selectedOrder.total_amount}</span>
                </div>
              </div>
            </div>

            {/* Status Change Selector */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-[#303631] uppercase tracking-wide">
                Update Order Status
              </label>
              <select
                value={selectedOrder.status}
                onChange={(e) => handleStatusUpdate(selectedOrder.id, e.target.value as OrderStatus)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E4EAE1] bg-white text-xs font-bold focus:outline-none focus:border-[#287A48]"
              >
                <option value="Pending">Pending (New Order)</option>
                <option value="Confirmed">Confirmed (Accepted)</option>
                <option value="Preparing">Preparing (In Kitchen)</option>
                <option value="Out for Delivery">Out for Delivery (Rider Dispatched)</option>
                <option value="Delivered">Delivered (Completed)</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => handleDeleteOrder(selectedOrder)}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-red-50 text-red-600 hover:bg-red-600 hover:text-white font-bold text-xs transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Order</span>
              </button>
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-6 py-2 rounded-full bg-[#F1F5EF] text-[#303631] font-bold text-xs hover:bg-[#E4EAE1] cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
