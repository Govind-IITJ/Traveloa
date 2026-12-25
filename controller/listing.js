const { listingSchema, reviewSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mapToken ? mbxGeocoding({ accessToken: mapToken }) : null;
const mongoose = require("mongoose");

const CATEGORY_ORDER = [
  "Trending",
  "Beachfront",
  "Mountains",
  "City Stays",
  "Luxury",
  "Budget",
  "Cabins",
  "Family Friendly",
  "Pet Friendly",
  "Countryside",
];

const CATEGORY_TITLES = {
  Beachfront: "Beachside Escapes",
  Mountains: "Mountain Retreats",
  "City Stays": "City Getaways",
  Luxury: "Luxury Stays",
  Budget: "Affordable Picks",
  Cabins: "Cozy Cabins",
  Countryside: "Country Living",
  "Family Friendly": "Perfect for Families",
  "Pet Friendly": "Pets Welcome",
  Trending: "Trending Now",
};

module.exports.index = async (req, res) => {
  const listingsByCategory = await Listing.aggregate([
    {
      $group: {
        _id: "$category",
        listings: { $push: "$$ROOT" },
      },
    },

    // break listings array
    { $unwind: "$listings" },

    // populate reviews properly
    {
      $lookup: {
        from: "reviews",
        localField: "listings.reviews",
        foreignField: "_id",
        as: "listings.reviews",
      },
    },

    // regroup listings back into array
    {
      $group: {
        _id: "$_id",
        listings: { $push: "$listings" },
      },
    },

    // order categories
    {
      $addFields: {
        order: { $indexOfArray: [CATEGORY_ORDER, "$_id"] },
      },
    },

    { $sort: { order: 1 } },

    {
      $project: {
        _id: 0,
        category: "$_id",
        listings: 1,
      },
    },
  ]);
  let searched = req.query.searched;
  console.log(searched);
  let searchListings = null;
  if (searched && searched.trim() !== "") {
    const words = searched.trim().split(/\s+/);
    searchListings = await Listing.find({
      title: {
        $regex: words.join("|"),
        $options: "i",
      },
    });
  }

  res.render("./listings/index.ejs", {
    listingsByCategory,
    CATEGORY_TITLES,
    searchListings,
    searched,
  });
};

module.exports.renderNewForm = (req, res) => {
  res.render("./listings/new.ejs", { CATEGORY_ORDER, CATEGORY_TITLES });
};

module.exports.addListing = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;
  let result = listingSchema.validate(req.body);
  if (result.error) {
    console.log("error");
    throw new ExpressError(
      400,
      result.error.details.map((el) => el.message).join(","),
    );
  }
  let { title, description, price, category, location, country } = req.body;
  if (!category || !category.length) category = "others";
  console.log(category);
  let listing = new Listing({
    title: title,
    description: description,
    country: country,
    price: price,
    image: {
      filename: filename,
      url: url,
    },
    location: location,
    category: category,
  });
  listing.owner = req.user._id;
  if (!geocodingClient) {
    throw new ExpressError(503, "Map geocoding is not configured for legacy Traveloa listings.");
  }
  let response = await geocodingClient
    .forwardGeocode({
      query: req.body.location,
      limit: 1,
    })
    .send();
  listing.geometry = response.body.features[0].geometry;
  await listing.save();
  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    req.flash("error", "Listing, you are looking for, is Not Available!");
    return res.redirect("/listings");
  }
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
        model: "User",
      },
    })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Listing, you are looking for, is Not Available!");
    return res.redirect("/listings");
  }

  const similarListings = await Listing.find({
    _id: { $ne: listing._id },
    category: listing.category,
  })
    .limit(4)
    .select("title price location image category");

  res.render("listings/show.ejs", {
    listing,
    similarListings,
    coordinates: listing.geometry?.coordinates || null,
    mapToken: process.env.MAP_TOKEN,
  });
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing, you are looking for, is Not Available!");
    return res.redirect("/listings");
  }
  let originalUrl = listing.image.url;
  let resizedUrl = originalUrl.replace("/upload", "/upload/h_250");
  res.render("./listings/edit.ejs", {
    listing,
    resizedUrl,
    CATEGORY_ORDER,
    CATEGORY_TITLES,
  });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let { error } = listingSchema.validate(req.body);
  if (error) {
    console.log(error);
    throw new ExpressError(
      400,
      error.details.map((el) => el.message).join(","),
    );
  }
  let { title, description, price, category, location, country } = req.body;
  console.log(category);
  let listing = await Listing.findByIdAndUpdate(
    id,
    { title, description, country, category, price, location },
    { new: true },
  );
  if (req.file) {
    listing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
    await listing.save();
  }
  req.flash("success", "Listing Details Updated!");
  res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  // delete reviews as well
  req.flash("success", "Listing Removed!");
  res.redirect("/listings");
};
