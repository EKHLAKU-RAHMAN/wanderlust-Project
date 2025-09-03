const express = require('express');
const router = express.Router({mergeParams: true});
const wrapAsync = require('../util/wrapAsync.js');
const {validateReview, isLoggedIn, isOwner, isReviewAuthor} = require("../middleware.js");

const reviewController = require("../controllers/review.js");

//Review Post Route
router.post("/", isLoggedIn,
    validateReview,
    wrapAsync( reviewController.createReview));

//Delete Review Route
router.delete("/:reviewId",
        isLoggedIn,
        isReviewAuthor,
        wrapAsync(reviewController.destroyReview));

module.exports = router;