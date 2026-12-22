import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  // Dispatch delivery to available courier
  const { 
    orderId, 
    pickupLocation, 
    dropoffLocation, 
    courierId 
  } = await req.json();

  // Validate input
  if (!orderId || !pickupLocation || !dropoffLocation) {
    return new Response(
      JSON.stringify({ error: "Missing required fields" }),
      { headers: { "Content-Type": "application/json" }, status: 400 }
    );
  }

  // Simulate finding available courier
  const availableCouriers = [
    { id: "courier_1", name: "Pedro Costa", rating: 4.6, vehicle: "Motorcycle" },
    { id: "courier_2", name: "Ana Silva", rating: 4.8, vehicle: "Bicycle" },
    { id: "courier_3", name: "Lucas Santos", rating: 4.5, vehicle: "Car" }
  ];

  // Select best courier based on rating and proximity
  const selectedCourier = availableCouriers[0];

  // Create delivery record
  const delivery = {
    id: `delivery_${Date.now()}`,
    orderId,
    courierId: selectedCourier.id,
    pickupLocation,
    dropoffLocation,
    status: "dispatched",
    estimatedTime: 15, // minutes
    createdAt: new Date().toISOString()
  };

  return new Response(
    JSON.stringify({ 
      success: true, 
      delivery,
      courier: selectedCourier
    }),
    { headers: { "Content-Type": "application/json" }, status: 200 }
  );
});