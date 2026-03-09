import { serve } from "https://deno.land/std/http/server.ts";

serve(async (req) => {
  const body = await req.json();

  const { orderId, amount, email } = body;

  // PayGate credentials
  const PAYGATE_ID = Deno.env.get("PAYGATE_ID");
  const PAYGATE_SECRET = Deno.env.get("PAYGATE_SECRET");

  // PayGate payload
  const payload = {
    PAYGATE_ID,
    REFERENCE: orderId,
    AMOUNT: Math.round(amount * 100), // cents
    CURRENCY: "ZAR",
    RETURN_URL: `https://embassy-prototype.com/payment-success/${orderId}`,
    TRANSACTION_DATE: new Date().toISOString(),
    LOCALE: "en-za",
    COUNTRY: "NAM",
    EMAIL: email,
  };

  // Normally you would hash payload here with secret

  return new Response(
    JSON.stringify({
      redirectUrl: "https://secure.paygate.co.za/payweb3/process.trans",
      payload,
    }),
    {
      headers: { "Content-Type": "application/json" },
    },
  );
});
