import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  // Handle Krypt Pay payment creation
  const { amount, currency, orderId, type } = await req.json();
  
  // Validate input
  if (!amount || !currency || !orderId || !type) {
    return new Response(
      JSON.stringify({ error: "Missing required fields" }),
      { headers: { "Content-Type": "application/json" }, status: 400 }
    );
  }

  // Krypt Pay integration - simulate payment creation
  const paymentData = {
    id: `krypt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    amount,
    currency,
    orderId,
    type,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  return new Response(
    JSON.stringify({ success: true, payment: paymentData }),
    { headers: { "Content-Type": "application/json" }, status: 200 }
  );
});