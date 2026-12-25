const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("land/home", { title: "Browse land" });
});

router.get("/submit", (req, res) => {
  res.render("land/seller", { title: "List your land" });
});

router.get("/staff", (req, res) => {
  res.render("land/staff", { title: "Review listings" });
});

router.get("/:listingId", (req, res) => {
  res.render("land/detail", {
    title: "Plot details",
    listingId: req.params.listingId,
  });
});

module.exports = router;
