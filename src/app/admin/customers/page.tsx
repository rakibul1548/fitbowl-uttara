'use client';

import React, { useEffect, useState } from 'react';
import { Users, Search, Phone, MapPin, Calendar, ShoppingBag } from 'lucide-react';
import { Customer } from '@/types/database';
import { getCustomers } from '@/lib/supabase/service';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await getCustomers();
        setCustomers(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.delivery_address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E4EAE1] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#303631]">
            Customer Directory
          </h1>
          <p className="text-xs text-[#6B726C] mt-1">
            View customer contact records, order frequency, and delivery locations in Uttara.
          </p>
        </div>
        <div className="text-xs font-bold bg-[#F1F5EF] text-[#287A48] px-4 py-2 rounded-full w-fit">
          {customers.length} Registered Customers
        </div>
      </div>

      {/* Search Input */}
      <div className="bg-white p-6 rounded-3xl border border-[#E4EAE1] shadow-xs">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#6B726C] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, phone or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E4EAE1] text-xs focus:outline-none focus:border-[#287A48] bg-[#FFF9EF]/20"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4EAE1] shadow-xs">
        {loading ? (
          <div className="py-16 text-center text-xs text-[#6B726C]">Loading customers...</div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-[#6B726C] space-y-2">
            <Users className="w-8 h-8 text-[#287A48]/50 mx-auto" />
            <p className="text-sm font-bold text-[#303631]">No customers found</p>
            <p className="text-xs">Customers are automatically registered upon their first completed checkout.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F1F5EF] text-[#303631] font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 rounded-l-xl">Customer Name</th>
                  <th className="py-3.5 px-4">Phone Number</th>
                  <th className="py-3.5 px-4">Delivery Address</th>
                  <th className="py-3.5 px-4">Total Orders</th>
                  <th className="py-3.5 px-4 rounded-r-xl">Joined Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4EAE1]">
                {filtered.map((cust) => (
                  <tr key={cust.id} className="hover:bg-[#FFF9EF]/30 transition-colors">
                    <td className="py-4 px-4 font-bold text-[#303631]">
                      {cust.name}
                    </td>
                    <td className="py-4 px-4 text-[#287A48] font-bold">
                      {cust.phone}
                    </td>
                    <td className="py-4 px-4 text-[#6B726C] max-w-xs truncate">
                      {cust.delivery_address}
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#F1F5EF] text-[#287A48] font-bold">
                        {cust.total_orders} {cust.total_orders === 1 ? 'order' : 'orders'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-[#6B726C]">
                      {new Date(cust.created_at).toLocaleDateString([], {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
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
