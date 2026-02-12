import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface GiftCardRequest {
  fullName: string;
  email: string;
  phone: string;
  amount: number;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const body: GiftCardRequest = await req.json();

    const { fullName, email, phone, amount } = body;

    if (!fullName || !email || !phone || !amount) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    if (amount < 1000) {
      return new Response(
        JSON.stringify({ error: "Minimum gift card amount is $10" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const stripeSecretKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeSecretKey) {
      console.error("STRIPE_SECRET_KEY is not set");
      return new Response(
        JSON.stringify({ error: "Payment system not configured" }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !supabaseServiceRoleKey) {
      console.error("Supabase credentials not set");
      return new Response(
        JSON.stringify({ error: "Internal server error" }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: "2024-12-18.acacia",
      appInfo: {
        name: "MŌTTŌ Gift Cards",
        version: "1.0.0",
      },
    });

    const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

    const origin = req.headers.get("origin") || req.headers.get("referer")?.split("/").slice(0, 3).join("/") || "http://localhost:5173";

    console.log(`Creating checkout session for gift card: $${amount / 100} for ${email}`);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "MŌTTŌ Hand Roll Bar Gift Card",
              description: `Gift card worth $${amount / 100}`,
              images: ["https://g6uhbe1elm.ufs.sh/f/RxezvIp1JvOYbEU9zLFiLDFyHB3fazbuXxTMsSe6d7UgPK8V"],
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${origin}/gift-cards?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/gift-cards?canceled=true`,
      customer_email: email,
      metadata: {
        type: "gift_card",
        fullName: fullName,
        phone: phone,
      },
      payment_intent_data: {
        metadata: {
          type: "gift_card",
          fullName: fullName,
          email: email,
          phone: phone,
        },
      },
    });

    console.log(`Checkout session created: ${session.id}`);

    const { error: insertError } = await supabase.from("gift_card_purchases").insert({
      full_name: fullName,
      email: email,
      phone: phone,
      amount: amount,
      stripe_checkout_session_id: session.id,
      status: "pending",
    });

    if (insertError) {
      console.error("Failed to insert gift card purchase:", insertError);
    }

    return new Response(
      JSON.stringify({
        sessionId: session.id,
        url: session.url
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error: any) {
    console.error("Checkout error:", error);
    return new Response(
      JSON.stringify({
        error: error.message || "Internal server error",
        details: error.type || "unknown_error"
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
