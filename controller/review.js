const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { listingSchema, reviewSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");

module.exports.addReview = async (req, res) => {
  let result = reviewSchema.validate(req.body.review);
  console.log(result);
  if (result.error) {
    throw new ExpressError(
      400,
      result.error.details.map((el) => el.message).join(",")
    );
  }
  let { id } = req.params;
  let { rating, comment } = req.body.review;
  let review = new Review({
    rating: rating,
    comment: comment,
  });
  review.author = req.user._id;
  await review.save();
  const listing = await Listing.findById(id);
  listing.reviews.push(review);
  await listing.save();
  req.flash("success", "Your Review has been Added!");
  res.redirect(`/listings/${id}`);
};

module.exports.deleteReview = async (req, res) => {
  let { id, review_id } = req.params;
  // remove current review from reviews as well as listing collection
  await Listing.findByIdAndUpdate(id, {
    $pull: { reviews: review_id },
  });
  await Review.findByIdAndDelete(review_id);
  req.flash("success", "Your Review has been removed!");
  res.redirect(`/listings/${id}`);
};
