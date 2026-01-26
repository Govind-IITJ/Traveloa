const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/user");

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
       callbackURL: "https://traveloa.onrender.com/auth/google/callback", 
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Check if user already exists
        let user = await User.findOne({ email: profile.emails[0].value });

        if (!user) {
          // Create new user
          user = await User.create({
            username: profile.displayName,
            email: profile.emails[0].value,
            profileUrl: profile.photos?.[0]?.value || imageUrl,
          });
        }
        done(null, user);
      } catch (err) {
        done(err, null);
      }
    },
  ),
);

// Store user id in session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Get user from id
passport.deserializeUser(async (id, done) => {
  const user = await User.findById(id);
  done(null, user);
});
