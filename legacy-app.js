if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}
const express = require("express");
const app = express();
app.set("trust proxy", 1);
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");

const wrapAsync = require("./utils/wrapAsync");
const ExpressError = require("./utils/ExpressError");

const Listing = require("./models/listing");
const Review = require("./models/review");
const User = require("./models/user");

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  require("./config/googleOauth");
}

// VIEW ENGINE & MIDDLEWARE

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// DATABASE

const dbUrl = process.env.ATLASDB_URL;

if (dbUrl) {
  mongoose
    .connect(dbUrl)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => {
      console.log("MongoDB connection error");
      console.log(err);
    });
} else {
  console.log("ATLASDB_URL is not set; database-backed Traveloa features are disabled.");
}

// SESSION STORE

let store;
if (dbUrl) {
  store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
      secret: process.env.SESSION_SECRET,
    },
    touchAfter: 24 * 3600,
  });

  store.on("error", (err) => {
    console.log("SESSION STORE ERROR", err);
  });
}

const sessionOptions = {
  ...(store ? { store } : {}),
  name: "traveloa.sid",
  secret: process.env.SESSION_SECRET || "local-demo-only-change-before-production",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  },
};

app.use(session(sessionOptions));
app.use(flash());

// PASSPORT

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// GLOBAL LOCALS

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

// ROUTES

const landRoutes = require("./routes/land");
const listings = require("./routes/listing");
const reviews = require("./routes/review");
const users = require("./routes/user");
const authRoutes = require("./routes/auth");

app.use("/land", landRoutes);
app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);
app.use("/auth", authRoutes);
app.use("/", users);

app.get("/", (req, res) => {
  res.redirect(dbUrl ? "/listings" : "/land");
});

// 404 HANDLER

app.use((req, res) => {
  req.flash("error", "Page Not Found");
  res.redirect(dbUrl ? "/listings" : "/land");
});

// ERROR HANDLER

app.use((err, req, res, next) => {
  const { statusCode = 500, message = "Something went wrong!" } = err;
  res.status(statusCode).render("error.ejs", { message });
});

// SERVER

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log("Server running on port " + port);
});
