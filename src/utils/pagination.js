const buildPaginationLinks = (basePath, { limit, page, query, sort, result }) => {
  const buildLink = (targetPage) => {
    if (!targetPage) return null;
    const params = new URLSearchParams();
    params.set("limit", String(limit));
    params.set("page", String(targetPage));
    if (query && Object.keys(query).length) {
      params.set("query", JSON.stringify(query));
    }
    if (sort) {
      const sortStr =
        typeof sort === "string"
          ? sort
          : Object.entries(sort)
              .map(([k, v]) => `${k}:${v === -1 || v === "desc" ? "desc" : "asc"}`)
              .join(",");
      if (sortStr) params.set("sort", sortStr);
    }
    return `${basePath}?${params.toString()}`;
  };

  return {
    ...result,
    prevLink: buildLink(result.prevPage),
    nextLink: buildLink(result.nextPage),
  };
};

const parseListQuery = (req) => {
  const limit = Number(req.query.limit) || 10;
  const page = Number(req.query.page) || 1;
  let query = {};
  let sort = req.query.sort || {};

  if (req.query.query) {
    try {
      query = typeof req.query.query === "string" ? JSON.parse(req.query.query) : req.query.query;
    } catch {
      query = {};
    }
  }

  if (typeof sort === "string" && sort.length > 0) {
    const sortObj = {};
    for (const part of sort.split(",")) {
      const [field, order] = part.trim().split(":");
      if (field) sortObj[field] = order === "desc" ? -1 : 1;
    }
    sort = sortObj;
  }

  return { limit, page, query, sort };
};

module.exports = { buildPaginationLinks, parseListQuery };
