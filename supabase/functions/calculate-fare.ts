import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  // Calculate fare for rides and deliveries
  const { 
    distance, 
    duration, 
    baseFare, 
    perKmRate, 
    perMinRate, 
    surgeMultiplier,
    couponCode 
  } = await req.json();

  // Validate input
  if (!distance || !duration || !baseFare || !perKmRate || !perMinRate) {
    return new Response(
      JSON.stringify({ error: "Missing required fields" }),
      { headers: { "Content-Type": "application/json" }, status: 400 }
    );
  }

  // Calculate base fare
  const distanceFare = distance * perKmRate;
  const timeFare = duration * perMinRate;
  let totalFare = baseFare + distanceFare + timeFare;

  // Apply surge pricing
  if (surgeMultiplier && surgeMultiplier > 1) {
    totalFare *= surgeMultiplier;
  }

  // Apply coupon discount
  if (couponCode) {
    // Simulate coupon validation
    const couponDiscount = 0.1; // 10% discount
    totalFare *= (1 - couponDiscount);
  }

  // Round to 2 decimal places
  totalFare = Math.round(totalFare * 100) / 100;

  return new Response(
    JSON.stringify({ 
      success: true, 
      fare: {
        baseFare,
        distanceFare,
        timeFare,
        totalFare,
        surgeMultiplier: surgeMultiplier || 1,
        couponDiscount: couponCode ? 0.1 : 0
      }
    }),
    { headers: { "Content-Type": "application/json" }, status: 200 }
  );
});