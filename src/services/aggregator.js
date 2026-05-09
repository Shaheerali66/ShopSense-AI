export async function fetchProducts(query, mode, filters = {}) {
  try {
    const res = await fetch(`http://localhost:3001/api/search?q=${encodeURIComponent(query)}&mode=${mode}`);
    if (!res.ok) throw new Error('Failed to fetch from backend');
    let products = await res.json();

    // Apply filters locally (or move them to backend, doing it locally is fine for now)
    if (filters.minRating) {
      products = products.filter(p => p.rating >= filters.minRating);
    }
    if (filters.maxPrice) {
      products = products.filter(p => p.price <= filters.maxPrice);
    }
    if (filters.minPrice) {
      products = products.filter(p => p.price >= filters.minPrice);
    }
    if (filters.marketplace && filters.marketplace !== 'all') {
      products = products.filter(p => p.marketplace === filters.marketplace);
    }

    return products;
  } catch (error) {
    console.error("Aggregation Error:", error);
    return []; // Return empty array if backend fails or doesn't find results
  }
}
