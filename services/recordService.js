import Record from "../models/Record.js";

export const getRecords = async (query) => {
  const {
    page = 1,
    limit = 10,
    type,
    category,
    startDate,
    endDate,
    search,
  } = query;

  const filter = {};
  if (type) filter.type = type;
  if (category) filter.category = category;

  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  if (search) {
    filter.description = { $regex: search, $options: "i" };
  }

  const records = await Record.find(filter)
    .skip((page - 1) * limit)
    .limit(Number(limit));

  return records;
};
