import api from "../api/api";

// GET all quotes
export const getQuotes = async () => {
  const res = await api.get("/quotes");
  return res.data;
};

// CREATE quote
export const createQuote = async (quoteData) => {
  const res = await api.post("/quotes/create", quoteData);
  return res.data;
};
