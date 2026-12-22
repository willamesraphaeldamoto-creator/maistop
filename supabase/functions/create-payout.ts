import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  // Create payout for driver or courier
  const { 
    userId, 
    amount, 
    currency,
    paymentMethod,
    referenceId,
    type // 'ride' or 'delivery'
  } = await req.json();

  // Validate input
  if (!userId || !amount || !currency || !paymentMethod || !referenceId || !type) {
    return new Response(
      JSON.stringify({ error: "Missing required fields" }),
      { headers: { "Content-Type": "application/json" }, status: 400 }
    );
  }

  // Simulate payout processing
  const payout = {
    id: `payout_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    userId,
    amount,
    currency,
    paymentMethod,
    referenceId,
    type,
    status: "completed",
    createdAt: new Date().toISOString(),
    completedAt: new Date().toISOString()
  };

  return new Response(
    JSON.stringify({ success: true, payout }),
    { headers: { "Content-Type": "application/json" }, status: 200 }
  );
});