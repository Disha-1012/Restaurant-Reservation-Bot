import express from "express";
import cors from "cors";
import session from "express-session";
import reservationRoutes from "./routes/reservationRoutes.js";

const app = express();

/* ------------------ Middleware ------------------ */
app.use(cors({
  origin: "http://localhost:5173", // frontend URL (Vite)
  credentials: true,               // IMPORTANT for sessions
}));

app.use(express.json());

/* ------------------ Session Setup ------------------ */
app.use(
  session({
    name: "restaurant-chat-session",
    secret: process.env.SESSION_SECRET || "restaurant_secret_key",
    resave: false,
    saveUninitialized: true,
    cookie: {
      secure: false,        // true only if using HTTPS
      httpOnly: true,
      maxAge: 1000 * 60 * 30 // 30 minutes
    },
  })
);

/* ------------------ Routes ------------------ */
app.use("/api/reservations", reservationRoutes);

/* ------------------ Health Check ------------------ */
app.get("/", (req, res) => {
  res.send("Restaurant Reservation Chatbot Backend Running 🚀");
});

export default app;
