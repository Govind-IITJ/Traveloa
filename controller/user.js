const User = require("../models/user.js");

module.exports.signup = async (req, res) => {
  res.render("./users/signup.ejs");
};

module.exports.signin = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;
    let newUser = new User({
      email: email,
      username: username,
    });
    if (req.file) {
      newUser.profileUrl = req.file.path;
    }
    let result = await User.register(newUser, password);
    console.log(result);
    req.login(result, (err) => {
      if (err) {
        return next(err);
      } else {
        req.flash("success", `Welcome to Traveloa!`);
        res.redirect("/listings");
      }
    });
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/signup");
  }
};

module.exports.loginForm = async (req, res) => {
  res.render("./users/login.ejs");
};

module.exports.login = async (req, res) => {
  req.flash("success", "Welcome back to Traveloa!");
  let url = res.locals.redirectUrl || "/listings";
  res.redirect(url);
};

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      next(err);
    } else {
      req.flash("success", "You are logged out!");
      res.redirect("/listings");
    }
  });
};
