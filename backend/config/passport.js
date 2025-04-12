require("dotenv").config();
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/userModels");
const ClId = process.env.GOOGLE_CLIENT_ID || null;
const ClSC = process.env.GOOGLE_CLIENT_SECRET || null;
const CallbackURI = process.env.GOOGLE_CALLBACK_URL || null;

//Goggle Strategy
passport.use(
  new GoogleStrategy(
    {
      clientID: ClId,
      clientSecret: ClSC,
      callbackURL: CallbackURI,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({ email: profile.emails[0].value });

        if (!user) {
          user = await User.create({
            email: profile.emails[0].value,
            password: "oauth",
            role: "user",
          });
        }

        done(null, user);
      } catch (err) {
        done(err, null);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});
passport.deserializeUser((id, done) => {
  User.findById(id)
    .then((user) => done(null, user))
    .catch((err) => done(err, null));
});
