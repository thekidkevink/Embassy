import { supabase } from "../supabase/client";

export const productService = {
  // Get all products with optional filters
  async getAllProducts(filters = {}) {
    let query = supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    // Apply filters
    if (filters.category) {
      query = query.eq("category", filters.category);
    }

    if (filters.brand) {
      query = query.eq("brand", filters.brand);
    }

    if (filters.minPrice) {
      query = query.gte("price", filters.minPrice);
    }

    if (filters.maxPrice) {
      query = query.lte("price", filters.maxPrice);
    }

    if (filters.search) {
      query = query.or(
        `name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`,
      );
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching products:", error);
      throw error;
    }

    return data || [];
  },

  // Get featured products
  async getFeaturedProducts(limit = 6) {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_featured", true)
      .limit(limit)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching featured products:", error);
      throw error;
    }

    return data || [];
  },

  // Get product by ID
  async getProductById(id) {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error fetching product:", error);
      throw error;
    }

    return data;
  },

  // Get products by category
  async getProductsByCategory(category, limit = 20) {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("category", category)
      .limit(limit)
      .order("price", { ascending: true });

    if (error) {
      console.error("Error fetching products by category:", error);
      throw error;
    }

    return data || [];
  },

  // Search products with full-text search
  async searchProducts(searchTerm, limit = 20) {
    if (!searchTerm || searchTerm.trim() === "") {
      return [];
    }

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .or(
        `name.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%,brand.ilike.%${searchTerm}%`,
      )
      .limit(limit)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error searching products:", error);
      throw error;
    }

    return data || [];
  },

  // Get unique categories
  async getCategories() {
    const { data, error } = await supabase
      .from("products")
      .select("category")
      .order("category");

    if (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }

    const uniqueCategories = [...new Set(data.map((item) => item.category))];
    return uniqueCategories;
  },

  // Get unique brands
  async getBrands() {
    const { data, error } = await supabase
      .from("products")
      .select("brand")
      .order("brand");

    if (error) {
      console.error("Error fetching brands:", error);
      throw error;
    }

    const uniqueBrands = [...new Set(data.map((item) => item.brand))];
    return uniqueBrands;
  },

  // Update product stock
  async updateStock(productId, quantity) {
    const { data, error } = await supabase
      .from("products")
      .update({ stock_quantity: quantity })
      .eq("id", productId)
      .select()
      .single();

    if (error) {
      console.error("Error updating stock:", error);
      throw error;
    }

    return data;
  },

  // Get product statistics
  async getProductStats() {
    const { data, error } = await supabase
      .from("products")
      .select("category, price, stock_quantity");

    if (error) {
      console.error("Error fetching product stats:", error);
      throw error;
    }

    return data;
  },
};
