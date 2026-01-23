import { useEffect, useState } from "react";
import { getQuotes } from "../../service/quoteService";

function ViewQuotes() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadQuotes = async () => {
      try {
        const data = await getQuotes();
        console.log("Quotes API response:", data);
        setQuotes(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Failed to load quotes");
      } finally {
        setLoading(false);
      }
    };

    loadQuotes();
  }, []);

  const handleApprove = (id) => alert(`Quote ${id} approved`);
  const handleReject = (id) => {
    if (confirm("Are you sure you want to reject this quote?")) {
      alert(`Quote ${id} rejected`);
    }
  };
  const handleEdit = (id) => alert(`Edit quote ${id}`);

  if (loading) return <div>Loading quotes...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-white">Quote Requests</h2>
        <div className="flex gap-4 text-sm">
          <div className="text-gray-400">
            Pending:{" "}
            <span className="text-yellow-300 font-semibold">
              {quotes.filter(q => q.status === "PENDING").length}
            </span>
          </div>
          <div className="text-gray-400">
            Total:{" "}
            <span className="text-blue-300 font-semibold">{quotes.length}</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-800/50 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Moving From
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Moving To
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Estimate
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {quotes.map((quote) => (
                <tr key={quote._id} className="hover:bg-white/5 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                    {quote.userEmail}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {new Date(quote.movingFromDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {new Date(quote.movingToDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    ${quote.estimatedCost ? quote.estimatedCost.toFixed(2) : "N/A"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        quote.status === "PENDING"
                          ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                          : quote.status === "APPROVED"
                          ? "bg-green-500/20 text-green-300 border border-green-500/30"
                          : "bg-red-500/20 text-red-300 border border-red-500/30"
                      }`}
                    >
                      {quote.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex gap-2">
                      {quote.status === "PENDING" && (
                        <>
                          <button
                            onClick={() => handleApprove(quote._id)}
                            className="px-3 py-1 bg-green-500/20 hover:bg-green-500/30 text-green-300 rounded-lg transition border border-green-500/30"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(quote._id)}
                            className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition border border-red-500/30"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleEdit(quote._id)}
                        className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg transition border border-blue-500/30"
                      >
                        View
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

export default ViewQuotes;
