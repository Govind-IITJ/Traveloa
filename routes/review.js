const express = require("express");
const wrapAsync = require("../utils/wrapAsync.js");
const { listingSchema, reviewSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isAuthor } = require("../middleware.js");
const router = express.Router({ mergeParams: true });
const reviewController = require("../controller/review.js");

// Reviews
router.post(
  "/",
  isLoggedIn,
  wrapAsync(reviewController.addReview)
);

router.delete(
  "/:review_id",
  isLoggedIn,
  isAuthor,
  wrapAsync(reviewController.deleteReview)
);

module.exports = router;
