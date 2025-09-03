const Listing = require("../models/listing");

module.exports.index = async(req,res)=>{
    const allListing = await Listing.find({});
    res.render("listings/index.ejs",{allListing});
}

module.exports.renderNewForm = (req,res) =>{
    res.render("listings/new.ejs");
}

module.exports.ShowListing = async(req,res)=>{
    const {id} =  req.params;
    const listing = await Listing.findById(id)
    .populate({path: "reviews",
       populate:{
          path: "author",
       },
    })
    .populate("owner");
    if(!listing){
       req.flash("error", "Listing you request for does not exist!");
       res.redirect("/listings");
    }
    res.render("listings/show.ejs", {listing});
    
 };

 module.exports.createListing = async(req,res,next)=>{
   let url = req.file.path;
    let filename = req.file.filename;
    const newlisting = new Listing (req.body.Listing);
    newlisting.owner = req.user._id;
    newlisting.image = {url, filename}
    await newlisting.save();
    req.flash("success", "New listing created!");
    res.redirect("/listings");
    };

    module.exports.renderEditForm = async(req,res)=>{
        let {id} = req.params;
        let listing = await Listing.findById(id);
        if(!listing){
           req.flash("error", "Listing you request for does not exist!");
           res.redirect("/listings");
        }
        res.render("listings/edit.ejs",{listing});
     };

     module.exports.editListing = async (req,res)=>{
        let {id} = req.params;
        const editlisting =  {...req.body.Listing};
         let listing = await Listing.findByIdAndUpdate(id, editlisting);

         if(typeof req.file !== "undefined"){
         let url = req.file.path;
         let filename = req.file.filename;
         listing.image = ({url, filename});
         await listing.save();
         }
         req.flash("success", "Listing Updated!");
        res.redirect("/listings");
     };

     module.exports.destroyListing = async(req,res)=>{
        let {id} = req.params;
        await Listing.findByIdAndDelete(id);
        req.flash("success", "Listing Deleted!");
        res.redirect("/listings");
     };