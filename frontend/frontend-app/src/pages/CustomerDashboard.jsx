import { useSelector } from "react-redux";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const handleQuickQuote = async (e) => {
  e.preventDefault();

  if (movingFrom > movingTo) {
    alert("Invalid date range");
    return;
  }

  await axios.post("http://localhost:5000/api/quotes", {
    emailId,
    movingFromDate: movingFrom,
    movingToDate: movingTo
  });

  alert("Quote submitted successfully");
  setShowQuickQuote(false);
};


function CustomerDashboard() {
    const navigate = useNavigate();
    const emailId = useSelector(gs=>gs.auth.emailId);
    const [activeSection, setActiveSection] = useState("dashboard");
    const [showQuickQuote, setShowQuickQuote] = useState(false);
    const [movingFrom, setMovingFrom] = useState("");
    const [movingTo, setMovingTo] = useState("");
    const [pickupZip, setPickupZip] = useState("");
    const [deliveryZip, setDeliveryZip] = useState("");

    const logout = () => {
        navigate("/");
    };

 const handleQuickQuote = (e) => {
  e.preventDefault();

  if (!movingFrom || !movingTo || !pickupZip || !deliveryZip) return;

  if (movingFrom > movingTo) {
    alert("Moving To date must be after Moving From date");
    return;
  }

  alert(`Quote requested from ${pickupZip} to ${deliveryZip} (${movingFrom} - ${movingTo})`);
  setShowQuickQuote(false);
  setMovingFrom("");
  setMovingTo("");
  setPickupZip("");
  setDeliveryZip("");
};

    return(
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Header */}
            <header className="bg-slate-900/50 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div>
                                <h1 className="text-xl font-bold text-white">Move With Chris</h1>
                                <p className="text-xs text-gray-400">Welcome, {emailId}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setShowQuickQuote(!showQuickQuote)}
                                className="px-4 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 rounded-lg transition border border-green-500/30 hover:border-green-500/50 flex items-center gap-2"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                Quick Quote
                            </button>
                            <button
                                onClick={logout}
                                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition border border-red-500/30 hover:border-red-500/50 flex items-center gap-2"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex max-w-7xl mx-auto">
                {/* Sidebar Navigation */}
                <aside className="w-64 min-h-screen bg-slate-900/30 backdrop-blur-sm border-r border-white/10 p-4">
                    <nav className="space-y-2">
                        <Link 
                            to="/customer"
                            onClick={() => {setActiveSection("dashboard"); setShowQuickQuote(false);}}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeSection === "dashboard" ? "bg-green-500/20 text-green-300 border border-green-500/30" : "text-gray-300 hover:bg-white/5"}`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            Dashboard
                        </Link>
                        
                        <Link 
                            to="request"
                            onClick={() => {setActiveSection("request"); setShowQuickQuote(false);}}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeSection === "request" ? "bg-green-500/20 text-green-300 border border-green-500/30" : "text-gray-300 hover:bg-white/5"}`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                            Request Service
                        </Link>
                        
                        <button
                            onClick={() => {setShowQuickQuote(true); setActiveSection("quote");}}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeSection === "quote" ? "bg-green-500/20 text-green-300 border border-green-500/30" : "text-gray-300 hover:bg-white/5"}`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            Quick Quote
                        </button>


                       
                        
                        <Link 
                            to="inquiry"
                            onClick={() => {setActiveSection("inquiry"); setShowQuickQuote(false);}}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeSection === "inquiry" ? "bg-green-500/20 text-green-300 border border-green-500/30" : "text-gray-300 hover:bg-white/5"}`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                            </svg>
                            New Inquiry
                        </Link>
                        
                        <Link 
                            to="view"
                            onClick={() => {setActiveSection("orders"); setShowQuickQuote(false);}}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeSection === "orders" ? "bg-green-500/20 text-green-300 border border-green-500/30" : "text-gray-300 hover:bg-white/5"}`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                            </svg>
                            View Orders
                        </Link>
                    </nav>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 p-6">
                    <div className="relative z-10">
                        {showQuickQuote ? (
                            <div className="max-w-2xl mx-auto">
                                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-2xl font-bold text-white">Quick Quote</h3>
                                        <button
                                            onClick={() => setShowQuickQuote(false)}
                                            className="text-gray-400 hover:text-white transition"
                                        >
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>
                                    <form onSubmit={handleQuickQuote} className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-200 mb-2">
                                                    Pickup Zip Code
                                                </label>
                                                <input
                                                    type="text"
                                                    value={pickupZip}
                                                    onChange={(e) => setPickupZip(e.target.value)}
                                                    required
                                                    pattern="[0-9]{5}"
                                                    maxLength="5"
                                                    placeholder="e.g., 12345"
                                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-200 mb-2">
                                                    Delivery Zip Code
                                                </label>
                                                <input
                                                    type="text"
                                                    value={deliveryZip}
                                                    onChange={(e) => setDeliveryZip(e.target.value)}
                                                    required
                                                    pattern="[0-9]{5}"
                                                    maxLength="5"
                                                    placeholder="e.g., 67890"
                                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm"
                                                />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-200 mb-2">
                                                    Moving From (Date)
                                                </label>
                                                <input
                                                    type="date"
                                                    value={movingFrom}
                                                    onChange={(e) => setMovingFrom(e.target.value)}
                                                    required
                                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-200 mb-2">
                                                    Moving To (Date)
                                                </label>
                                                <input
                                                    type="date"
                                                    value={movingTo}
                                                    onChange={(e) => setMovingTo(e.target.value)}
                                                    required
                                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm"
                                                />
                                            </div>
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg"
                                        >
                                            Get Quote
                                        </button>
                                    </form>
                                </div>
                            </div>
                        ) : (
                            <Outlet/>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
export default CustomerDashboard;