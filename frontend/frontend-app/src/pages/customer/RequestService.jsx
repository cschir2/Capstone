import { useState } from "react";

function RequestService() {
    const [formData, setFormData] = useState({
        serviceType: "local",
        pickupAddress: "",
        deliveryAddress: "",
        movingDate: "",
        roomCount: "",
        specialInstructions: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Service request:", formData);
        alert("Service request submitted successfully!");
        // Reset form
        setFormData({
            serviceType: "local",
            pickupAddress: "",
            deliveryAddress: "",
            movingDate: "",
            roomCount: "",
            specialInstructions: "",
        });
    };

    return (
        <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-white mb-6">Request Moving Service</h2>
            
            <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">
                            Service Type
                        </label>
                        <select
                            name="serviceType"
                            value={formData.serviceType}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm"
                        >
                            <option value="local">Local Moving</option>
                            <option value="long-distance">Long Distance Moving</option>
                            <option value="commercial">Commercial Moving</option>
                            <option value="packing">Packing Services</option>
                            <option value="storage">Storage Services</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">
                            Pickup Address
                        </label>
                        <input
                            type="text"
                            name="pickupAddress"
                            value={formData.pickupAddress}
                            onChange={handleChange}
                            required
                            placeholder="Enter pickup address"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">
                            Delivery Address
                        </label>
                        <input
                            type="text"
                            name="deliveryAddress"
                            value={formData.deliveryAddress}
                            onChange={handleChange}
                            required
                            placeholder="Enter delivery address"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-2">
                                Moving Date
                            </label>
                            <input
                                type="date"
                                name="movingDate"
                                value={formData.movingDate}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-2">
                                Number of Rooms
                            </label>
                            <input
                                type="number"
                                name="roomCount"
                                value={formData.roomCount}
                                onChange={handleChange}
                                required
                                min="1"
                                placeholder="e.g., 3"
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">
                            Special Instructions (Optional)
                        </label>
                        <textarea
                            name="specialInstructions"
                            value={formData.specialInstructions}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Any special requirements or items that need special handling..."
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm resize-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg"
                    >
                        Submit Request
                    </button>
                </form>
            </div>
        </div>
    );
}

export default RequestService;
