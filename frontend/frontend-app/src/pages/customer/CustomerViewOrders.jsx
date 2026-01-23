import { useEffect, useState } from "react";
import api from "../../api/api";

function CustomerViewOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        let isMounted = true;
        const fetchOrders = async () => {
            setLoading(true);
            setError("");
            try {
                // Calls your API using the shared Axios client
                // Configure base URL via VITE_API_BASE_URL and token in localStorage
                const res = await api.get("/orders/mine");
                if (!isMounted) return;
                setOrders(res.data || []);
            } catch (err) {
                if (!isMounted) return;
                const message = err?.response?.data?.message || "Failed to load orders";
                setError(message);
            } finally {
                if (isMounted) setLoading(false);
            }
        };
        fetchOrders();
        return () => {
            isMounted = false;
        };
    }, []);

    const handleCancelOrder = (id) => {
        if (confirm("Are you sure you want to cancel this order?")) {
            alert(`Order ${id} cancellation requested`);
        }
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-white mb-6">My Orders</h2>

            {loading && (
                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20 mb-4">
                    <p className="text-gray-300">Loading orders...</p>
                </div>
            )}

            {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-200 rounded-2xl p-4 mb-4">
                    {error}
                </div>
            )}

            {!selectedOrder ? (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order.id} className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-white/20 hover:border-green-500/30 transition">
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-2">
                                        <h3 className="text-xl font-bold text-white">{order.orderNumber}</h3>
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                            order.status === "Pending" 
                                                ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30" 
                                                : order.status === "Scheduled"
                                                ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                                                : order.status === "In Progress"
                                                ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                                                : "bg-green-500/20 text-green-300 border border-green-500/30"
                                        }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    
                                    <div className="grid grid-cols-3 gap-4 text-sm">
                                        <div>
                                            <span className="text-gray-400">Service:</span>
                                            <p className="text-white font-medium">{order.service}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-400">Moving Date:</span>
                                            <p className="text-white font-medium">{order.movingDate}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-400">Amount:</span>
                                            <p className="text-white font-medium">${order.amount.toFixed(2)}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="flex gap-2 ml-6">
                                    <button
                                        onClick={() => setSelectedOrder(order)}
                                        className="px-4 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 rounded-lg transition border border-green-500/30"
                                    >
                                        View Details
                                    </button>
                                    {(order.status === "Pending" || order.status === "Scheduled") && (
                                        <button
                                            onClick={() => handleCancelOrder(order.id)}
                                            className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition border border-red-500/30"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {orders.length === 0 && (
                        <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl p-12 border border-white/20 text-center">
                            <svg className="w-16 h-16 text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                            </svg>
                            <h3 className="text-xl font-semibold text-gray-400 mb-2">No orders yet</h3>
                            <p className="text-gray-500">Your orders will appear here once you request a service.</p>
                        </div>
                    )}
                </div>
            ) : (
                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
                    <button
                        onClick={() => setSelectedOrder(null)}
                        className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Orders
                    </button>
                    
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-2xl font-bold text-white">{selectedOrder.orderNumber}</h3>
                            <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                                selectedOrder.status === "Pending" 
                                    ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30" 
                                    : selectedOrder.status === "Scheduled"
                                    ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                                    : selectedOrder.status === "In Progress"
                                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                                    : "bg-green-500/20 text-green-300 border border-green-500/30"
                            }`}>
                                {selectedOrder.status}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
                            <div>
                                <h4 className="text-sm text-gray-400 mb-1">Service Type</h4>
                                <p className="text-lg text-white font-medium">{selectedOrder.service}</p>
                            </div>
                            <div>
                                <h4 className="text-sm text-gray-400 mb-1">Moving Date</h4>
                                <p className="text-lg text-white font-medium">{selectedOrder.movingDate}</p>
                            </div>
                            <div>
                                <h4 className="text-sm text-gray-400 mb-1">Total Amount</h4>
                                <p className="text-lg text-white font-medium">${selectedOrder.amount.toFixed(2)}</p>
                            </div>
                            <div>
                                <h4 className="text-sm text-gray-400 mb-1">Payment Status</h4>
                                <p className="text-lg text-white font-medium">Paid</p>
                            </div>
                        </div>

                        <div className="border-t border-white/10 pt-6">
                            <h4 className="text-sm text-gray-400 mb-2">Order Timeline</h4>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                    <span className="text-white">Order Placed</span>
                                    <span className="text-gray-400 text-sm ml-auto">Jan 15, 2026</span>
                                </div>
                                {selectedOrder.status !== "Pending" && (
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                        <span className="text-white">Confirmed</span>
                                        <span className="text-gray-400 text-sm ml-auto">Jan 16, 2026</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {(selectedOrder.status === "Pending" || selectedOrder.status === "Scheduled") && (
                            <div className="border-t border-white/10 pt-6">
                                <button
                                    onClick={() => handleCancelOrder(selectedOrder.id)}
                                    className="px-6 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-xl transition border border-red-500/30"
                                >
                                    Cancel Order
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default CustomerViewOrders;
