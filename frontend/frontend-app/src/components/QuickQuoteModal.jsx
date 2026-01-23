function QuickQuote() {
  return (
    <div className="max-w-lg bg-white rounded-xl shadow-md border p-6">
      <h3 className="text-xl font-semibold text-slate-800 mb-4">
        Quick Quote
      </h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Moving From
          </label>
          <input
            type="date"
            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Moving To
          </label>
          <input
            type="date"
            className="w-full rounded-md border border-slate-300 px-3 py-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        <button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-md mt-2"
        >
          Get Quote
        </button>
      </div>
    </div>
  );
}

export default QuickQuote;
