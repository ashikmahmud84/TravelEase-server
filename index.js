import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { MongoClient, ServerApiVersion, ObjectId } from "mongodb";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB URI
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.vvx5qsr.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function startServer() {
  try {
    await client.connect();

    console.log("✅ Successfully connected to MongoDB!");

    // Database
    const db = client.db("TravelEase");

    // Collections
    const vehiclesCollection = db.collection("vehicles");
    const bookingsCollection = db.collection("bookings");

    // Home Route
    app.get("/", (req, res) => {
      res.send("🚀 TravelEase Server is Running...");
    });

    // ==========================
    // VEHICLES API
    // ==========================



    // Get Latest 6 Vehicles

app.get("/latest-vehicles", async (req, res) => {
  const result = await vehiclesCollection
    .find()
    .sort({ createdAt: -1 })
    .limit(6)
    .toArray();

  res.send(result);
});

    // Get All Vehicles



    app.get("/vehicles", async (req, res) => {
      const result = await vehiclesCollection.find().toArray();
      res.send(result);
    });

    // Get Single Vehicle
    app.get("/vehicles/:id", async (req, res) => {
      const id = req.params.id;

      const query = {
        _id: new ObjectId(id),
      };

      const result = await vehiclesCollection.findOne(query);

      res.send(result);
    });

    // Add Vehicle
    app.post("/vehicles", async (req, res) => {
      const vehicle = req.body;

      const result = await vehiclesCollection.insertOne(vehicle);

      res.send(result);
    });

    // Get My Vehicles
    app.get("/my-vehicles", async (req, res) => {
      const email = req.query.email;

      const query = {
        ownerEmail: email,
      };

      const result = await vehiclesCollection.find(query).toArray();

      res.send(result);
    });

    // Get My Vehicles

    app.get("/my-vehicles", async (req, res) => {
      const email = req.query.email;

      const query = {
        ownerEmail: email,
      };

      const result = await vehiclesCollection.find(query).toArray();

      res.send(result);
    });
    

    // Delete Vehicle
    app.delete("/vehicles/:id", async (req, res) => {
      const id = req.params.id;

      const query = {
        _id: new ObjectId(id),
      };

      const result = await vehiclesCollection.deleteOne(query);

      res.send(result);
    });

    // Update Vehicle

    app.patch("/vehicles/:id", async (req, res) => {
      const id = req.params.id;

      const {
        vehicleName,
        category,
        pricePerDay,
        location,
        availability,
        coverImage,
        description,
      } = req.body;

      const filter = {
        _id: new ObjectId(id),
      };

      const updatedDoc = {
        $set: {
          vehicleName,
          category,
          pricePerDay,
          location,
          availability,
          coverImage,
          description,
        },
      };

      const result = await vehiclesCollection.updateOne(filter, updatedDoc);

      res.send(result);
    });

    // ==========================
    // BOOKINGS API
    // ==========================

    // Create Booking
    app.post("/bookings", async (req, res) => {
      const booking = req.body;

      const result = await bookingsCollection.insertOne(booking);

      res.send(result);
    });

    // Get My Bookings
    app.get("/bookings", async (req, res) => {
      const email = req.query.email;

      const query = {
        userEmail: email,
      };

      const result = await bookingsCollection.find(query).toArray();

      res.send(result);
    });

    // Delete Booking
    app.delete("/bookings/:id", async (req, res) => {
      const id = req.params.id;

      const query = {
        _id: new ObjectId(id),
      };

      const result = await bookingsCollection.deleteOne(query);

      res.send(result);
    });

    // Update Booking
    app.patch("/bookings/:id", async (req, res) => {
      const id = req.params.id;

      const { bookingDate, totalDays } = req.body;

      const filter = {
        _id: new ObjectId(id),
      };

      const updatedDoc = {
        $set: {
          bookingDate,
          totalDays,
        },
      };

      const result = await bookingsCollection.updateOne(filter, updatedDoc);

      res.send(result);
    });

    // Server Start
    app.listen(port, () => {
      console.log(`🚀 Server is running on port ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
}

startServer();
