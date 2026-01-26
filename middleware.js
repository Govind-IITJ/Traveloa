const Review = require("./models/review.js");
const Listing = require("./models/listing.js");

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "Please log in to continue.");
    return res.redirect("/login");
  } else next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing.owner.equals(res.locals.currUser._id)) {
    req.flash("error", "Only the listing owner can edit this listing.");
    return res.redirect(`/listings/${id}`);
  } else next();
};

module.exports.isAuthor = async (req, res, next) => {
  let { id, review_id } = req.params;
  let review = await Review.findById(review_id);
  console.log(res.locals.currUser._id);
  console.log(review.author._id);
  if (!review.author.equals(res.locals.currUser._id)) {
    req.flash("error", "Only the review author can delete this review.");
    return res.redirect(`/listings/${id}`);
  } else next();
};
