import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// 1. Connect to MongoDB (Updated Connection Logic)
// ✅ CHANGE: Used '0.0.0.0' instead of localhost/127.0.0.1 for better Windows support
mongoose.connect('mongodb://0.0.0.0:27017/trip_planner') 
  .then(() => console.log("✅ MongoDB Connected Successfully!"))
  .catch(err => console.error("❌ MongoDB Connection FAILED:", err)); 

// 2. Define Schema
const BookingSchema = new mongoose.Schema({
    name: String,
    surname: String,
    mobile: String,
    email: String,
    address: String,
    pkgTitle: String,
    totalPrice: Number,
    date: String,
    travellers: String,
    bookedAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', BookingSchema);

// 3. API Endpoint
app.post('/api/bookings', async (req, res) => {
    try {
        console.log("📥 Receiving Data:", req.body);
        
        const newBooking = new Booking(req.body);
        await newBooking.save();
        
        console.log("✅ Data Saved to DB!");
        res.status(201).json({ message: "Booking Saved Successfully!" });
    } catch (error) {
        console.error("❌ Save Error:", error.message);
        res.status(500).json({ error: "SERVER ERROR: " + error.message }); 
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));