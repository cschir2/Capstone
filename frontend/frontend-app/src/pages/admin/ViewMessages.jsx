import { useState } from "react";

function ViewMessages() {
    // Sample data - replace with actual API call
    const [messages] = useState([
        { id: 1, customerName: "John Doe", email: "john@example.com", subject: "Moving Inquiry", message: "I need help with moving from NYC to Boston", date: "2026-01-18", status: "Unread" },
        { id: 2, customerName: "Jane Smith", email: "jane@example.com", subject: "Quote Request", message: "Can you provide a quote for office relocation?", date: "2026-01-17", status: "Read" },
        { id: 3, customerName: "Mike Johnson", email: "mike@example.com", subject: "Service Feedback", message: "Great service! Thank you for the smooth move.", date: "2026-01-16", status: "Read" },
    ]);

    const [selectedMessage, setSelectedMessage] = useState(null);

    const handleReply = (id) => {
        alert(`Reply to message ${id}`);
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-white mb-6">Customer Messages</h2>

            {!selectedMessage ? (
                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-800/50 border-b border-white/10">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Subject</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10">
                                {messages.map((msg) => (
                                    <tr key={msg.id} className="hover:bg-white/5 transition">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-white">{msg.customerName}</div>
                                            <div className="text-xs text-gray-400">{msg.email}</div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-300">
                                            {msg.subject}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                            {msg.date}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                msg.status === "Unread" 
                                                    ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" 
                                                    : "bg-gray-500/20 text-gray-300 border border-gray-500/30"
                                            }`}>
                                                {msg.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <button
                                                onClick={() => setSelectedMessage(msg)}
                                                className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg transition border border-blue-500/30"
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
                    <button
                        onClick={() => setSelectedMessage(null)}
                        className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Messages
                    </button>
                    
                    <div className="space-y-4">
                        <div>
                            <h3 className="text-2xl font-bold text-white">{selectedMessage.subject}</h3>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                                <span>{selectedMessage.customerName}</span>
                                <span>•</span>
                                <span>{selectedMessage.email}</span>
                                <span>•</span>
                                <span>{selectedMessage.date}</span>
                            </div>
                        </div>
                        
                        <div className="border-t border-white/10 pt-4">
                            <p className="text-gray-300 leading-relaxed">{selectedMessage.message}</p>
                        </div>
                        
                        <div className="border-t border-white/10 pt-4">
                            <button
                                onClick={() => handleReply(selectedMessage.id)}
                                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-xl transition duration-300 transform hover:scale-105 shadow-lg"
                            >
                                Reply
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ViewMessages;
