'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { 
  TrendingUp, 
  ShoppingBag, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  UtensilsCrossed, 
  Users, 
  Phone, 
  MapPin, 
  Sparkles,
  Trash2
} from 'lucide-react';
import { Order, OrderStatus } from '@/types/database';
import { getOrders, updateOrderStatus, deleteOrder, getProducts } from '@/lib/supabase/service';

export default function AdminOverviewPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [productsCount, setProductsCount] = useState(4);
  const [loading, setLoading] = useState(true);
  const inFlightUpdatesRef = useRef(0);
  const lastMutationAtRef = useRef(0);

  const loadData = async (includeProducts = false) => {
    if (inFlightUpdatesRef.current > 0) return;
    const startedAt = Date.now();
    try {
      if (includeProducts) {
        const [ordList, prodList] = await Promise.all([getOrders(), getProducts()]);
        if (inFlightUpdatesRef.current === 0 && lastMutationAtRef.current <= startedAt) {
          setOrders(ordList);
        }
        setProductsCount(prodList.length);
      } else {
        const ordList = await getOrders();
        if (inFlightUpdatesRef.current === 0 && lastMutationAtRef.current <= startedAt) {
          setOrders(ordList);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(true);
    // Refresh every 10 seconds to catch new incoming customer orders automatically
    const interval = setInterval(() => loadData(false), 10000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    const previousOrders = orders;
    inFlightUpdatesRef.current += 1;
    lastMutationAtRef.current = Date.now();

    // Update UI immediately without waiting for network roundtrip
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status, updated_at: new Date().toISOString() } : o
      )
    );

    try {
      const ok = await updateOrderStatus(orderId, status);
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
    setOrders((prev) => prev.filter((o) => o.id !== order.id));
    try {
      await deleteOrder(order.id);
    } finally {
      inFlightUpdatesRef.current = Math.max(0, inFlightUpdatesRef.current - 1);
      lastMutationAtRef.current = Date.now();
    }
  };

  const totalRevenue = orders.reduce((sum, o) => (o.status !== 'Cancelled' ? sum + Number(o.total_amount) : sum), 0);
  const pendingOrders = orders.filter((o) => o.status === 'Pending' || o.status === 'Confirmed' || o.status === 'Preparing');
  const deliveredOrders = orders.filter((o) => o.status === 'Delivered');

  return (
    <div className="space-y-8">
      
      {/* Top Welcome Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-[#E4EAE1] shadow-xs">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-[#287A48] uppercase tracking-wider mb-1">
            <span className="w-2 h-2 rounded-full bg-[#A3CF45] animate-pulse" />
            <span>Store Operations Live</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#303631]">
            Operations Overview
          </h1>
          <p className="text-xs text-[#6B726C] mt-0.5">
            Real-time orders, revenue, and delivery statuses for FITBOWL – UTTARA.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/orders"
            className="px-5 py-2.5 rounded-full bg-[#287A48] hover:bg-[#21663c] text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Manage Orders</span>
          </Link>
          <Link
            href="/admin/products"
            className="px-5 py-2.5 rounded-full bg-[#F1F5EF] hover:bg-[#E4EAE1] text-[#287A48] text-xs font-bold transition-all"
          >
            Edit Menu
          </Link>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Revenue */}
        <div className="bg-white rounded-3xl p-6 border border-[#E4EAE1] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6B726C] uppercase tracking-wide block">
              Total Revenue
            </span>
            <span className="font-heading font-black text-2xl sm:text-3xl text-[#287A48] block mt-1">
              ৳{totalRevenue.toLocaleString()}
            </span>
            <span className="text-[11px] text-[#6B726C] mt-1 block">From verified orders</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#F1F5EF] flex items-center justify-center text-[#287A48]">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Total Orders */}
        <div className="bg-white rounded-3xl p-6 border border-[#E4EAE1] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6B726C] uppercase tracking-wide block">
              Total Orders
            </span>
            <span className="font-heading font-black text-2xl sm:text-3xl text-[#303631] block mt-1">
              {orders.length}
            </span>
            <span className="text-[11px] text-[#6B726C] mt-1 block">Placed online</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#F1F5EF] flex items-center justify-center text-[#287A48]">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Pending Orders */}
        <div className="bg-white rounded-3xl p-6 border border-[#E4EAE1] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6B726C] uppercase tracking-wide block">
              Active / In Kitchen
            </span>
            <span className="font-heading font-black text-2xl sm:text-3xl text-[#EAA639] block mt-1">
              {pendingOrders.length}
            </span>
            <span className="text-[11px] text-[#EAA639] font-bold mt-1 block">Awaiting delivery</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-[#EAA639]">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Card 4: Delivered */}
        <div className="bg-white rounded-3xl p-6 border border-[#E4EAE1] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6B726C] uppercase tracking-wide block">
              Completed
            </span>
            <span className="font-heading font-black text-2xl sm:text-3xl text-[#287A48] block mt-1">
              {deliveredOrders.length}
            </span>
            <span className="text-[11px] text-[#287A48] font-bold mt-1 block">Successfully delivered</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#F1F5EF] flex items-center justify-center text-[#287A48]">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading font-bold text-lg text-[#303631]">
              Recent Orders
            </h2>
            <p className="text-xs text-[#6B726C]">Orders appear here immediately upon checkout</p>
          </div>
          <Link
            href="/admin/orders"
            className="text-xs font-bold text-[#287A48] hover:underline flex items-center gap-1"
          >
            <span>View All ({orders.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-[#6B726C]">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="py-12 text-center text-[#6B726C] space-y-2">
            <ShoppingBag className="w-8 h-8 text-[#287A48]/50 mx-auto" />
            <p className="text-sm font-bold text-[#303631]">No orders placed yet</p>
            <p className="text-xs">Place an order from the website to see it update here in real time!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F1F5EF] text-[#303631] font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Order #</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Sector / Address</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 rounded-r-xl text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4EAE1]">
                {orders.slice(0, 6).map((order) => (
                  <tr key={order.id} className="hover:bg-[#FFF9EF]/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#287A48]">
                      #{order.order_number}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-[#303631]">{order.customer_name}</p>
                      <p className="text-[#6B726C] text-[11px]">{order.customer_phone}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#303631]">{order.delivery_area}</p>
                      <p className="text-[#6B726C] text-[11px] truncate max-w-xs">{order.delivery_address}</p>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#303631]">
                      ৳{order.total_amount}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.status === 'Pending'
                            ? 'bg-amber-100 text-amber-800'
                            : order.status === 'Preparing'
                            ? 'bg-blue-100 text-blue-800'
                            : order.status === 'Out for Delivery'
                            ? 'bg-purple-100 text-purple-800'
                            : order.status === 'Cancelled'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                          className="text-xs bg-white border border-[#E4EAE1] rounded-lg px-2 py-1 font-semibold text-[#303631] focus:outline-none focus:border-[#287A48]"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Preparing">Preparing</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <button
                          onClick={() => handleDeleteOrder(order)}
                          className="p-1.5 bg-red-50 hover:bg-red-600 hover:text-white rounded-lg text-red-600 transition-colors cursor-pointer"
                          title="Delete Order"
                          aria-label={`Delete order #${order.order_number}`}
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
        )}
      </div>

    </div>
  );
}
