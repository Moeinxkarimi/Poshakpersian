import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
const asciiDigits = (value: string) => value.replace(/[۰-۹]/g, d => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const authHeader = req.headers.get("Authorization") ?? "";
    const token = authHeader.replace(/^Bearer\s+/i, "");
    if (!token || token === authHeader) return json({ error: "ابتدا وارد حساب کاربری شوید." }, 401);

    const url = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !anonKey || !serviceKey) {
      console.error("Missing Supabase environment configuration");
      return json({ error: "تنظیمات سرور کامل نیست." }, 500);
    }

    const authClient = createClient(url, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: userData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !userData.user) return json({ error: "نشست ورود معتبر نیست؛ دوباره وارد شوید." }, 401);

    const body = await req.json();
    const clean = (v: unknown, max: number) => typeof v === "string" ? v.trim().slice(0, max) : "";
    const recipient_name = clean(body.recipient_name, 100);
    const recipient_phone = asciiDigits(clean(body.recipient_phone, 20));
    const city = clean(body.city, 100);
    const shipping_address = clean(body.shipping_address, 1000);
    const postal_code = asciiDigits(clean(body.postal_code, 10));
    const coupon_code = clean(body.coupon_code, 30) || null;

    if (!recipient_name || !/^09\d{9}$/.test(recipient_phone) || !city || !shipping_address || !/^\d{10}$/.test(postal_code)) {
      return json({ error: "لطفاً نام، شماره موبایل ۱۱ رقمی و اطلاعات ارسال را درست وارد کنید." }, 400);
    }

    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await admin.rpc("create_order_secure", {
      p_user_id: userData.user.id,
      p_recipient_name: recipient_name,
      p_recipient_phone: recipient_phone,
      p_city: city,
      p_shipping_address: shipping_address,
      p_postal_code: postal_code,
      p_coupon_code: coupon_code,
    });
    if (error) {
      console.error("Order creation failed:", error.message);
      return json({ error: error.message || "ثبت سفارش انجام نشد." }, 400);
    }
    return json({ order: data });
  } catch (error) {
    console.error("Unexpected checkout error:", error);
    return json({ error: "خطای غیرمنتظره در ثبت سفارش." }, 500);
  }
});