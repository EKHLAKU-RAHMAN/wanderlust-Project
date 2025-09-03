const express = require('express');
const router = express.Router();
const wrapAsync = require('../util/wrapAsync.js');
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const { route } = require('./review.js');


const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});


router
   .route("/")
   .get( wrapAsync(listingController.index))
   .post(isLoggedIn,
      upload.single("Listing[image]"),
      wrapAsync(listingController.createListing))



   //new route
router.get("/new",isLoggedIn,listingController.renderNewForm);

router
   .route("/:id")
   .get(wrapAsync(listingController.ShowListing))
   .put(
      isLoggedIn,
       isOwner,
      upload.single("Listing[image]"),
      wrapAsync(listingController.editListing))
      .delete(
         isLoggedIn,
         isOwner,
         wrapAsync(listingController.destroyListing));

//Edit route
router.get("/:id/edit",
   isLoggedIn,
   isOwner,
   wrapAsync(listingController.renderEditForm));

module.exports = router;