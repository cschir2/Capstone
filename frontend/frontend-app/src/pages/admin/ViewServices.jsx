import { useState } from "react";

function ViewServices() {
    // Sample data - replace with actual API call
    const [services] = useState([
        { id: 1, name: "Local Moving", category: "Residential Moving", price: 150.00, status: "Active" },
        { id: 2, name: "Long Distance Moving", category: "Long Distance", price: 500.00, status: "Active" },
        { id: 3, name: "Packing Service", category: "Packing Services", price: 75.00, status: "Active" },
        { id: 4, name: "Office Relocation", category: "Commercial Moving", price: 800.00, status: "Inactive" },
    ]);

    const handleEdit = (id) => {
        alert(`Edit service ${id}`);
    };

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this service?")) {
            alert(`Delete service ${id}`);
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-white">Services</h2>
                <div className="text-sm text-gray-400">
                    Total Services: <span className="text-blue-300 font-semibold">{services.length}</span>
                </div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-800/50 border-b border-white/10">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Service Name</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Category</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Price</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {services.map((service) => (
                                <tr key={service.id} className="hover:bg-white/5 transition">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                        {service.name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                        {service.category}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                        ${service.price.toFixed(2)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                            service.status === "Active" 
                                                ? "bg-green-500/20 text-green-300 border border-green-500/30" 
                                                : "bg-gray-500/20 text-gray-300 border border-gray-500/30"
                                        }`}>
                                            {service.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(service.id)}
                                                className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg transition border border-blue-500/30"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(service.id)}
                                                className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition border border-red-500/30"
                                            >
                                                Delete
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

export default ViewServices;
