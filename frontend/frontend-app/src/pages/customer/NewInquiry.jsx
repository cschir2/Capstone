import { useState } from "react";

function NewInquiry() {
    const [formData, setFormData] = useState({
        subject: "",
        category: "general",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.subject.trim() || !formData.message.trim()) {
            alert("Please fill in subject and message.");
            return;
        }

        console.log("Inquiry submitted:", formData);
        alert("Your inquiry has been submitted. We'll get back to you soon!");
        setFormData({
            subject: "",
            category: "general",
            message: "",
        });
    };

    return (
        <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-white mb-6">New Inquiry</h2>
            
            <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">
                            Subject
                        </label>
                        <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="What is your inquiry about?"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">
                            Category
                        </label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm"
                        >
                            <option value="general">General Question</option>
                            <option value="pricing">Pricing</option>
                            <option value="services">Services</option>
                            <option value="scheduling">Scheduling</option>
                            <option value="complaint">Complaint</option>
                            <option value="feedback">Feedback</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">
                            Message
                        </label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="6"
                            placeholder="Please provide details about your inquiry..."
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition backdrop-blur-sm resize-none"
                        />
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-sm p-1">
                        <div className="flex items-start gap-3">
                            <span className="inline-flex items-center justify-center mt-0.5 w-5 h-5 flex-shrink-0 rounded-full bg-blue-500/15 ring-1 ring-blue-400/20">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="block text-blue-300">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </span>
                            <div className="text-sm text-gray-100">
                                We typically respond to inquiries within 24 hours during business days. For urgent matters, please call our customer service line.
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-green-200 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 rounded-xl transition duration-300 transform hover:scale-105 shadow-lg"
                    >
                        Submit Inquiry
                    </button>
                </form>
            </div>
        </div>
    );
}

export default NewInquiry;
