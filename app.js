import express from "express";
import cors from "cors";
import Stripe from "stripe";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET);

const app = express();
const port = process.env.PORT || 5000;
const YOUR_DOMAIN = process.env.FRONTEND_URL;

app.use(cors({ origin: YOUR_DOMAIN, methods: ["GET", "POST"] }));
app.use(helmet());
app.use(morgan("tiny"));

app.use(express.json());
app.use(express.static("public"));


// Routes
app.get("/", (req, res) => res.send("Hello World!"));

app.post("/create-checkout-session", async (req, res) => {
  try {
    const { items } = req.body;

    const line_items = items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.title,
          description: `${item.sizeType} (${item.size} / ${item.color})`, 
          images: [item.image],
          metadata: {
            size: item.size,
            color: item.color,
            sizeType: item.sizeType,
            id: item.id,
          },
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity || 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${YOUR_DOMAIN}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${YOUR_DOMAIN}/cancel`,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error("Stripe Checkout Error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});


// Verify Session
app.get("/verify-session/:id", async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.id);

    if (session.payment_status === "paid") {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  } catch (error) {
    res.status(400).json({ success: false });
  }
});


// Error Handling
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({ error: "Internal Server Error" });
});

// Listen Route
app.listen(port, () => console.log(`Local server run's on port ${port}!`));
