require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const dbUrl = process.env.ATLASDB_URL;

async function main() {
  try {
    await mongoose.connect(dbUrl);
    console.log("Connected to MongoDB");

    await seedDB();

    await mongoose.connection.close();
    console.log("Connection closed");
  } catch (err) {
    console.error("MongoDB connection failed");
    console.error(err);
  }
}

async function seedDB() {
  await Listing.deleteMany({});
  console.log("Old listings removed");

  await Listing.insertMany(initData.data);
  console.log("New listings inserted");
}

main();



