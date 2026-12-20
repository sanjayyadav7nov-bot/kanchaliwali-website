// Creates a Razorpay order. Prices are always taken from products.json on the server,
// so a customer cannot change the amount from their browser.
const { products, config } = require("../products.json");
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const clean = (s, n) => String(s || "").trim().slice(0, n);

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const key = process.env.RAZORPAY_KEY_ID, secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key || !secret) return res.status(500).json({ error: "Payments are not set up yet." });

  const { items, customer: c = {} } = req.body || {};
  if (!Array.isArray(items) || !items.length || items.length > 30)
    return res.status(400).json({ error: "Your cart is empty." });

  let sub = 0; const lines = [];
  for (const it of items) {
    const p = products.find((x) => x.id === Number(it.id));
    const qty = Math.floor(Number(it.qty));
    if (!p || !(qty >= 1 && qty <= 10) || !SIZES.includes(it.size))
      return res.status(400).json({ error: "An item in your cart is not valid. Please refresh the page and try again." });
    sub += p.p * qty;
    lines.push(`${p.n} (${it.size}) x${qty}`);
  }

  const name = clean(c.name, 80), phone = clean(c.phone, 10), email = clean(c.email, 100),
    address = clean(c.address, 200), city = clean(c.city, 60), pincode = clean(c.pincode, 6), state = clean(c.state, 40);
  if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone) || !/^\S+@\S+\.\S+$/.test(email) || address.length < 6 ||
      !city || !/^[1-9]\d{5}$/.test(pincode) || !state)
    return res.status(400).json({ error: "Please check your delivery details." });

  const discount = Math.round((sub * config.discountPct) / 100);
  const shipping = sub >= config.freeShippingAbove ? 0 : config.shippingFee;
  const total = sub - discount + shipping;
  const receipt = "KW" + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10);

  // Shown to you in the Razorpay dashboard on every payment (Payments > open a payment > Notes)
  const notes = { customer: name, phone, email, address, city_state_pin: `${city}, ${state} - ${pincode}`,
    amounts: `items ${sub}, prepaid discount ${discount}, shipping ${shipping}, total ${total}` };
  const text = lines.join("; ");
  for (let i = 0; i * 250 < text.length && i < 4; i++) notes["items_" + (i + 1)] = text.slice(i * 250, i * 250 + 250);

  try {
    const r = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Basic " + Buffer.from(key + ":" + secret).toString("base64") },
      body: JSON.stringify({ amount: total * 100, currency: "INR", receipt, notes }),
    });
    const order = await r.json();
    if (!r.ok) { console.error("Razorpay error", order); return res.status(502).json({ error: "Could not start the payment. Please try again." }); }
    return res.status(200).json({ key, orderId: order.id, amount: order.amount, receipt });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "Could not reach the payment service. Please try again." });
  }
};
