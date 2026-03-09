import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "./../components/ProductCard";
import { Search, Filter, X, ShoppingBag } from "lucide-react";
import { supabase } from "../supabase/client";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
    search: "",
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const sampleProducts = [
    {
      id: "3c91efc6-4d3e-4a2c-accc-76c1d8349092",
      name: "Macallan 25 Year Old",
      category: "Whiskey",
      brand: "Macallan",
      price: 12000,
      image_url:
        "https://unsplash.com/photos/person-pouring-red-wine-on-wine-glass-etWlaoFnTl4",
      stock_quantity: 5,
      description: "Exceptionally rare single malt Scotch whisky",
    },
    {
      id: "176ce298-d4be-4991-8d88-2d46f3302fb5",
      name: "Johnnie Walker Blue Label",
      category: "Whiskey",
      brand: "Johnnie Walker",
      price: 9200,
      image_url: "https://images.unsplash.com/photo-1615634260167-c8cd1d50d3be",
      stock_quantity: 5,
      description: "Exceptionally rare single malt Scotch whisky",
    },

    {
      id: "8e20bdfb-4090-4a1b-ad26-41cce098a8ce",
      name: "Hennessy VS Cognac",
      category: "Cognac",
      brand: "Hennessy",
      price: 8500,
      image_url: "https://images.unsplash.com/photo-1615634260167-c8cd1d50d3be",
      stock_quantity: 5,
      description: "Exceptionally rare single malt Scotch whisky",
    },
  ];

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error loading products:", error);
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    };

    loadProducts();
  }, []);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: "",
      brand: "",
      minPrice: "",
      maxPrice: "",
      search: "",
    });
  };

  const filteredProducts = products.filter((product) => {
    if (filters.category && product.category !== filters.category) return false;

    if (filters.brand && product.brand !== filters.brand) return false;

    if (filters.minPrice && product.price < Number(filters.minPrice))
      return false;

    if (filters.maxPrice && product.price > Number(filters.maxPrice))
      return false;

    if (
      filters.search &&
      !product.name.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false;

    return true;
  });

  return (
    <div className="min-h-screen bg-neutral-950 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-100 mb-2">
              Collections
            </h1>
            <p className="text-gray-500">
              Discover our curated selection of premium spirits
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
              <input
                type="text"
                placeholder="Search spirits..."
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-900/50 border border-gray-700/30 rounded-lg text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-gray-600/50 w-64"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 text-gray-500 hover:text-gray-300 transition-colors"
            >
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Filters Sidebar */}
        {showFilters && (
          <div className="lg:w-64 lg:pr-8 mb-8 lg:mb-0">
            <div className="bg-neutral-900/50 border border-gray-800/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-gray-100 mb-4">Filters</h3>
              <div className="space-y-4">
                {/* Category Filter */}
                <div>
                  <label className="text-sm font-medium text-gray-400 mb-2 block">
                    Category
                  </label>
                  <select
                    value={filters.category}
                    onChange={(e) =>
                      handleFilterChange("category", e.target.value)
                    }
                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700/30 rounded-lg text-gray-100 focus:outline-none"
                  >
                    <option value="">All Categories</option>
                    <option value="Whiskey">Whiskey</option>
                    <option value="Wine">Wine</option>
                    {/* Add more */}
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium text-gray-400 mb-2 block">
                    Price Range
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(e) =>
                        handleFilterChange("minPrice", e.target.value)
                      }
                      className="flex-1 px-3 py-2 bg-gray-900/50 border border-gray-700/30 rounded-lg text-gray-100 placeholder:text-gray-500 focus:outline-none"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(e) =>
                        handleFilterChange("maxPrice", e.target.value)
                      }
                      className="flex-1 px-3 py-2 bg-gray-900/50 border border-gray-700/30 rounded-lg text-gray-100 placeholder:text-gray-500 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  onClick={clearFilters}
                  className="w-full py-2 text-sm text-gray-400 hover:text-gray-300 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex-1">
          {/* Results Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-gray-100">
                Premium Collection ({filteredProducts.length} items)
              </h3>
            </div>
            <div className="text-right">
              <div className="text-gray-300 text-lg font-bold">
                N${" "}
                {filteredProducts
                  .reduce((sum, p) => sum + p.price, 0)
                  .toLocaleString()}
              </div>
              <p className="text-gray-500 text-xs">Total collection value</p>
            </div>
          </div>

          {loading ? (
            <div className="py-32 text-center">
              <div className="w-12 h-12 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              <h3 className="text-xl text-gray-300 mb-2">
                Loading Collection...
              </h3>
              <p className="text-gray-500">
                Curating the finest spirits for you
              </p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-32 text-center">
              <div className="text-6xl text-gray-700 mb-6 opacity-20">
                <ShoppingBag />
              </div>
              <h3 className="text-2xl text-gray-100 mb-4">No Spirits Found</h3>
              <p className="text-gray-500 mb-6 max-w-md mx-auto">
                Try adjusting your filters or search for something different.
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-3 bg-gray-800 text-gray-100 font-bold rounded-lg hover:bg-gray-700 transition-all"
              >
                Show All Collections
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
