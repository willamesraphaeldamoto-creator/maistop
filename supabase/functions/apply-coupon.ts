import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  // Apply coupon to order
  const { couponCode, orderId, userId } = await req.json();

  // Validate input
  if (!couponCode || !orderId || !userId) {
    return new Response(
      JSON.stringify({ error: "Missing required fields" }),
      { headers: { "Content-Type": "application/json" }, status: 400 }
    );
  }

  // Simulate coupon validation
  const coupons = {
    "MAISTOP10": { discount: 0.1, maxDiscount: 10, type: "percentage" },
    "MAISTOP20": { discount: 0.2, maxDiscount: 20, type: "percentage" },
    "FRETE10": { discount: 10, maxDiscount: 10, type: "fixed" },
    "PRIMEIRACOMPRA": { discount: 0.15, maxDiscount: 15, type: "percentage" }
  };

  const coupon = coupons[couponCode];
  
  if (!coupon) {
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: "Invalid coupon code" 
      }),
      { headers: { "Content-Type": "application/json" }, status: 404 }
    );
  }

  // Simulate coupon application
  const discountAmount = coupon.type === "percentage" 
    ? Math.min(coupon.discount * 100, coupon.maxDiscount)
    : Math.min(coupon.discount, coupon.maxDiscount);

  return new Response(
    JSON.stringify({ 
      success: true, 
      coupon: {
        code: couponCode,
        discount: coupon.discount,
        maxDiscount: coupon.maxDiscount,
        type: coupon.type,
        discountAmount,
        orderId,
        userId
      }
    }),
    { headers: { "Content-Type": "application/json" }, status: 200 }
  );
});