"use client";
export const dynamic = 'force-dynamic';

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

interface OrderItem {
  id?: string;
  name?: string;
  title?: string; // أحياناً مبعوتة كـ title
  size?: string;
  price?: number;
  quantity?: number;
  image?: string;
}

interface Order {
  id: number;
  created_at: string;
  customer_name: string;
  phone: string;
  address: string;
  city: string;
  total_price: number;
  items: unknown; // حوّلناها لـ unknown بدل any لحل إيرور الـ TypeScript
  status: string;
}

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filterStatus, setFilterStatus] = useState<string>("All");

  const handleRefresh = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setOrders(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const { data, error } = await supabase
          .from("orders")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Error fetching orders:", error.message);
        } else {
          setOrders(data || []);
        }
      } catch (err) {
        console.error("Unexpected error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);

 const handleStatusChange = async (orderId: number, newStatus: string) => {
    // تحديث الحالة في سوبابيز
    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId);

    if (error) {
      console.error("Error updating status:", error.message);
      alert("حدث خطأ أثناء تحديث حالة الطلب في قاعدة البيانات");
    } else {
      // لو التعديل تم بنجاح في السيرفر، نغيره في الفرونت إند فوراً
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
    }
  };

  const totalSales = orders
    .filter(o => o.status !== "Cancelled")
    .reduce((sum, order) => sum + Number(order.total_price), 0);
  
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;

  const filteredOrders = orders.filter((order) => {
    if (filterStatus === "All") return true;
    return order.status === filterStatus;
  });

  // دالة ذكية ومكتوبة بـ Type Safety كامل لتحويل البيانات
  const parseItems = (itemsData: unknown): OrderItem[] => {
    if (!itemsData) return [];
    if (Array.isArray(itemsData)) return itemsData as OrderItem[];
    if (typeof itemsData === "string") {
      try {
        const parsed = JSON.parse(itemsData);
        if (Array.isArray(parsed)) return parsed as OrderItem[];
      } catch (e) {
        return [];
      }
    }
    return [];
  };

  if (loading) {
    return (
      <div className="w-full py-20 text-center text-xs tracking-widest uppercase text-neutral-400 animate-pulse">
        Loading Dashboard Data...
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-white p-4 md:p-8 text-xs font-sans animate-fadeIn">
      {/* الهيدر */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-neutral-100 pb-6 mb-8 gap-4">
        <div>
          <h1 className="text-sm font-bold tracking-[3px] uppercase text-black mb-1">
            Overview Dashboard
          </h1>
          <p className="text-neutral-400 tracking-wide">Manage your store orders and statistics</p>
        </div>
        <button 
          onClick={handleRefresh}
          className="border border-black bg-black text-white px-4 py-2 font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
        >
          Refresh Data
        </button>
      </div>

      {/* كروت الإحصائيات */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="border border-neutral-200 p-6 bg-neutral-50/50">
          <span className="block text-neutral-400 font-bold uppercase tracking-wider mb-2">Total Revenue</span>
          <span className="text-lg font-bold text-black">E£ {totalSales.toLocaleString()}.00</span>
        </div>
        <div className="border border-neutral-200 p-6 bg-neutral-50/50">
          <span className="block text-neutral-400 font-bold uppercase tracking-wider mb-2">Total Orders</span>
          <span className="text-lg font-bold text-black">{orders.length}</span>
        </div>
        <div className="border border-neutral-200 p-6 bg-neutral-50/50">
          <span className="block text-neutral-400 font-bold uppercase tracking-wider mb-2">Pending Orders</span>
          <span className="text-lg font-bold text-neutral-500">{pendingOrders}</span>
        </div>
      </div>

      {/* أزرار الفلترة */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {["All", "Pending", "Shipped", "Delivered", "Cancelled"].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 border font-bold uppercase tracking-wider transition-all ${
              filterStatus === status
                ? "bg-black border-black text-white"
                : "border-neutral-200 text-neutral-500 hover:border-black hover:text-black"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* الجدول الرئيسي */}
      <div className="w-full border border-neutral-200 overflow-x-auto">
        <table className="w-full border-collapse text-left min-w-[800px]">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-700 font-bold uppercase tracking-wider">
              <th className="p-4 w-16">ID</th>
              <th className="p-4">Customer Details</th>
              <th className="p-4">Items Ordered</th>
              <th className="p-4">Total Price</th>
              <th className="p-4 w-32">Status</th>
              <th className="p-4 text-right w-40">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-400 tracking-wide uppercase">
                  No orders found in this category.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => {
                const parsedItems = parseItems(order.items);
                return (
                  <tr key={order.id} className="hover:bg-neutral-50/30 transition-colors">
                    <td className="p-4 font-bold text-black">#{order.id}</td>
                    
                    <td className="p-4">
                      <div className="font-bold text-neutral-900 mb-1">{order.customer_name}</div>
                      <div className="text-neutral-500 mb-1">📞 {order.phone}</div>
                      <div className="text-neutral-400 font-light leading-relaxed max-w-[200px]">
                        📍 {order.address}, {order.city}
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <div className="flex flex-col gap-2">
                        {parsedItems.length > 0 ? (
                          parsedItems.map((item, idx) => (
                            <div key={idx} className="text-neutral-600">
                              • {item.name || item.title || "T-Shirt"} 
                              <span className="font-bold text-black mx-1">({item.size || "M"})</span> 
                              <span className="text-neutral-400">×{item.quantity || 1}</span>
                            </div>
                          ))
                        ) : (
                          <div className="text-neutral-400 italic">تم تسجيل الطلب (بدون تفاصيل إضافية للقطع)</div>
                        )}
                      </div>
                    </td>
                    
                    <td className="p-4 font-bold text-black">E£ {order.total_price}.00</td>
                    
                    <td className="p-4">
                      <span className={`inline-block px-2 py-1 font-bold uppercase tracking-wider text-[10px] border ${
                        order.status === 'Pending' ? 'border-neutral-400 bg-neutral-50 text-neutral-600' :
                        order.status === 'Shipped' ? 'border-blue-200 bg-blue-50/50 text-blue-600' :
                        order.status === 'Delivered' ? 'border-black bg-black text-white' :
                        'border-red-200 bg-red-50 text-red-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    
                    <td className="p-4 text-right">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className="border border-neutral-200 p-2 outline-none bg-white font-bold tracking-wide uppercase focus:border-black text-neutral-700 cursor-pointer"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}