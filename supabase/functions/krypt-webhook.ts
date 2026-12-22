import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  // Handle Krypt Pay webhook notifications
  const body = await req.json();
  
  const { event, paymentId, status, type } = body;

  // Validate webhook event
  if (!event || !paymentId) {
    return new Response(
      JSON.stringify({ error: "Invalid webhook payload" }),
      { headers: { "Content-Type": "application/json" }, status: 400 }
    );
  }

  // Process different event types
  let response;
  
  if (event === "payment.success") {
    response = { 
      status: "completed", 
      message: "Payment completed successfully" 
    };
  } else if (event === "payment.failed") {
    response = { 
      status: "failed", 
      message: "Payment failed" 
    };
  } else if (event === "payment.pending") {
    response = { 
      status: "pending", 
      message: "Payment pending" 
    };
  } else {
    response = { 
      status: "received", 
      message: "Webhook event received" 
    };
  }

  return new Response(
    JSON.stringify({ success: true, event, response }),
    { headers: { "Content-Type": "application/json" }, status: 200 }
  );
});