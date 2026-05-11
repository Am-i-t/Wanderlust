require('dotenv').config();

const express = require('express');
const router = express.Router({ mergeParams: true });
const wrapAsync = require('../utils/wrapAsync.js');
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage  });

router.route("/")
.get(wrapAsync(listingController.index)) //(index Route)--sara data dikhana
.post( isLoggedIn, validateListing, upload.single('listing[image]'), wrapAsync(listingController.createListing));//Create Route


//new route
router.get("/new", isLoggedIn, listingController.renderNewForm);


router.route("/:id")
.get( wrapAsync(listingController.showListing))//show Route
.put( isLoggedIn, isOwner,upload.single('listing[image]'), validateListing, wrapAsync(listingController.updateListing))//Update Route
.delete( isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));//Delete Route

//Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));


module.exports = router;
