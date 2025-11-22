import express from "express";
import cors from "cors";
import { supabase } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// GET ITEMS
app.get("/items", async (req, res) => {
  const { data, error } = await supabase.from("items").select("*");
  if (error) return res.status(500).json(error);
  res.json(data);
});

// ADD SALE (billing)
app.post("/sales", async (req, res) => {
  const { data, error } = await supabase.from("sales").insert(req.body).select();
  if (error) return res.status(500).json(error);
  res.json(data);
});

app.get("/", (req, res) => res.send("POS Backend Running..."));

app.listen(4000, () => console.log("Backend running on port 4000"));
