function getPagination(query) {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.max(parseInt(query.limit || "10", 10), 1);
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}

function buildPaginatedResponse({ data, total, page, limit }) {
  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
}

module.exports = {
  getPagination,
  buildPaginatedResponse
};
