import { supabase } from "../supabase/client";

export const orderService = {
  async createOrder(orderData) {
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user?.id || null;

    const orderPayload = {
      user_id: userId,
      customer_name: orderData.customerName,
      customer_email: orderData.customerEmail,
      customer_phone: orderData.customerPhone,
      shipping_address: {
        street: orderData.shippingStreet,
        city: orderData.shippingCity,
        postal_code: orderData.shippingPostalCode,
        country: orderData.shippingCountry,
        region: orderData.shippingRegion,
      },
      billing_address: orderData.useSameAddress
        ? null
        : {
            street: orderData.billingStreet,
            city: orderData.billingCity,
            postal_code: orderData.billingPostalCode,
            country: orderData.billingCountry,
          },
      items: orderData.items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.qty,
        image_url: item.image_url,
        total: item.price * item.qty,
      })),
      subtotal: orderData.subtotal,
      shipping_fee: orderData.shippingFee,
      tax_amount: orderData.taxAmount,
      total_amount: orderData.totalAmount,
      payment_method: orderData.paymentMethod,
      payment_status: "pending",
      order_status: "processing",
      notes: orderData.notes || "",
    };
    const handleCheckout = async () => {
      const orderData = {
        customerName: `${form.firstName} ${form.lastName}`,
        customerEmail: form.email,
        customerPhone: "000000000",
        shippingStreet: form.street,
        shippingCity: form.city,
        shippingPostalCode: form.postalCode,
        shippingCountry: form.country,
        shippingRegion: "",
        useSameAddress: true,
        items: cart,
        subtotal: total,
        shippingFee: shippingCost,
        taxAmount: 0,
        totalAmount: orderTotal,
        paymentMethod: form.paymentMethod,
        notes: "",
      };

      const order = await orderService.createOrder(orderData);

      navigate(`/order-confirmation/${order.id}`);
    };

    const { data, error } = await supabase
      .from("orders")
      .insert([orderPayload])
      .select()
      .single();

    if (error) {
      console.error("Error creating order:", error);
      throw error;
    }

    await this.updateProductStock(orderData.items);
    return data;
  },

  async updateProductStock(items) {
    for (const item of items) {
      const { data: product } = await supabase
        .from("products")
        .select("stock_quantity")
        .eq("id", item.id)
        .single();

      if (product) {
        const newStock = product.stock_quantity - item.qty;
        await supabase
          .from("products")
          .update({ stock_quantity: newStock < 0 ? 0 : newStock })
          .eq("id", item.id);
      }
    }
  },

  async getUserOrders() {
    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) return [];

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getOrderById(orderId) {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();

    if (error) throw error;
    return data;
  },

  async updateOrderStatus(orderId, status) {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) throw new Error("Authentication required");

    const { data, error } = await supabase
      .from("orders")
      .update({
        order_status: status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", orderId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updatePaymentStatus(orderId, paymentStatus) {
    const { data, error } = await supabase
      .from("orders")
      .update({
        payment_status: paymentStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", orderId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  calculateShippingFee(subtotal) {
    return subtotal > 2000 ? 0 : 150;
  },

  calculateTax(subtotal) {
    return subtotal * 0.15;
  },
};
