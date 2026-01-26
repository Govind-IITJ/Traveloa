const Joi = require("joi");

module.exports.listingSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  location: Joi.string().required(),
  country: Joi.string().required(),
  price: Joi.number().required().min(0),
  image: Joi.string().allow("", null),
  url: Joi.string().allow("", null),
  category: Joi.string().valid(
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
    "Others"
  ).required(),
});

module.exports.reviewSchema = Joi.object({
  // username: Joi.string().required(),
  comment: Joi.string().required(),
  rating: Joi.number().required().min(1).max(5),
});
