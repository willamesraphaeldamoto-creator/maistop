import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  // Dispatch ride to available driver
  const { 
    passengerId, 
    pickupLocation, 
    dropoffLocation, 
    vehicleType,
    fare
  } = await req.json();

  // Validate input
  if (!passengerId || !pickupLocation || !dropoffLocation || !fare) {
    return new Response(
      JSON.stringify({ error: "Missing required fields" }),
      { headers: { "Content-Type": "application/json" }, status: 400 }
    );
  }

  // Simulate finding available driver
  const availableDrivers = [
    { id: "driver_1", name: "João Silva", rating: 4.8, vehicle: "Toyota Corolla" },
    { id: "driver_2", name: "Maria Santos", rating: 4.9, vehicle: "Honda Civic" },
    { id: "driver_3", name: "Carlos Oliveira", rating: 4.7, vehicle: "Hyundai Elantra" }
  ];

  // Select best driver based on rating and proximity
  const selectedDriver = availableDrivers[0];

  // Create ride record
  const ride = {
    id: `ride_${Date.now()}`,
    passengerId,
    driverId: selectedDriver.id,
    pickupLocation,
    dropoffLocation,
    vehicleType,
    fare,
    status: "dispatched",
    estimatedTime: 5, // minutes
    createdAt: new Date().toISOString()
  };

  return new Response(
    JSON.stringify({ 
      success: true, 
      ride,
      driver: selectedDriver
    }),
    { headers: { "Content-Type": "application/json" }, status: 200 }
  );
});