import { Link, Outlet, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const emailId = useSelector(gs => gs.auth.emailId);
  const [activeSection, setActiveSection] = useState("dashboard");

  const logout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-slate-900/50 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Move With Chris</h1>
                <p className="text-xs text-gray-400">Admin Panel - {emailId}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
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
              to="/admin"
              onClick={() => setActiveSection("dashboard")}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeSection === "dashboard" ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "text-gray-300 hover:bg-white/5"}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Dashboard
            </Link>

            <Link
              to="add-service"
              onClick={() => setActiveSection("add-service")}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeSection === "add-service" ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "text-gray-300 hover:bg-white/5"}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Service
            </Link>

            <Link
              to="view-service"
              onClick={() => setActiveSection("view-service")}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeSection === "view-service" ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "text-gray-300 hover:bg-white/5"}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              View Services
            </Link>

            <Link
              to="messages"
              onClick={() => setActiveSection("messages")}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeSection === "messages" ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "text-gray-300 hover:bg-white/5"}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              View Messages
            </Link>

            <Link
              to="quotes"
              onClick={() => setActiveSection("quotes")}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeSection === "quotes" ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "text-gray-300 hover:bg-white/5"}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              View Quotes
            </Link>

            <Link
              to="orders"
              onClick={() => setActiveSection("orders")}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeSection === "orders" ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "text-gray-300 hover:bg-white/5"}`}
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
          <Outlet />
        </main>
      </div>
    </div>
  );
}
