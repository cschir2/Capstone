import { useState } from "react";

function ViewOrders() {
    // Sample data - replace with actual API call
    const [orders] = useState([
        { id: 1, orderNumber: "ORD-2026-001", customerName: "Sarah Wilson", service: "Local Moving", movingDate: "2026-02-15", status: "Scheduled", amount: 1200.00 },
        { id: 2, orderNumber: "ORD-2026-002", customerName: "David Brown", service: "Long Distance", movingDate: "2026-02-10", status: "In Progress", amount: 850.00 },
        { id: 3, orderNumber: "ORD-2026-003", customerName: "Emily Davis", service: "Commercial Moving", movingDate: "2026-03-01", status: "Pending", amount: 2100.00 },
        { id: 4, orderNumber: "ORD-2026-004", customerName: "Chris Martin", service: "Packing Service", movingDate: "2026-01-25", status: "Completed", amount: 450.00 },
    ]);

    const [filterStatus, setFilterStatus] = useState("All");

    const filteredOrders = filterStatus === "All" 
        ? orders 
        : orders.filter(order => order.status === filterStatus);

    const handleViewDetails = (id) => {
        alert(`View order details for ${id}`);
    };

    const handleUpdateStatus = (id) => {
        alert(`Update status for order ${id}`);
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-white">Orders</h2>
                
                <div className="flex items-center gap-4">
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="px-4 py-2 bg-slate-800/50 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-blue-400 outline-none"
                    >
                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                    
                    <div className="text-sm text-gray-400">
                        Showing: <span className="text-blue-300 font-semibold">{filteredOrders.length}</span> orders
                    </div>
                </div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-800/50 border-b border-white/10">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Order #</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Customer</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Service</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Moving Date</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-white/5 transition">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-300">
                                        {order.orderNumber}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                                        {order.customerName}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                        {order.service}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                        {order.movingDate}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                        ${order.amount.toFixed(2)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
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
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleViewDetails(order.id)}
                                                className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg transition border border-blue-500/30"
                                            >
                                                View
                                            </button>
                                            <button
                                                onClick={() => handleUpdateStatus(order.id)}
                                                className="px-3 py-1 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-lg transition border border-purple-500/30"
                                            >
                                                Update
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default ViewOrders;
