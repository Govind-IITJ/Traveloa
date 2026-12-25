const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("land/home", { title: "Explore land", landMode: true });
});

router.get("/submit", (req, res) => {
  res.render("land/seller", { title: "List your land", landMode: true });
});

router.get("/staff", (req, res) => {
  res.render("land/staff", { title: "Review listings", landMode: true });
});

router.get("/:listingId", (req, res) => {
  res.render("land/detail", {
    title: "Plot details",
    listingId: req.params.listingId,
    landMode: true,
  });
});

module.exports = router;
