const profileModel = require("../models/profileModel");

function getAllProfiles(req, res){
    const profiles = profileModel.getAllProfiles();
    res.status(200).json(profiles);
}

function getProfileById(req, res, next) {
    const id = Number(req.params.id);
    const profile = profileModel.getProfileById(id);

    if (!profile) {
        const error = new Error("Profile not found");
        error.status = 404;
        return next(error);
    }

    res.status(200).json(profile);
}

function createProfile(req,res){
    const newProfile = profileModel.createProfile(req.body);
    res.status(201).json(newProfile);
}

function updateProfile(req, res, next) {
    const id = Number(req.params.id);
    const updatedProfile = profileModel.updateProfile(id, req.body);

    if (!updatedProfile) {
        const error = new Error("Profile not found");
        error.status = 404;
        return next(error);
    }

    res.status(200).json(updatedProfile);
}

function deleteProfile(req,res,next){
    const id = Number(req.params.id);
    const deletedProfile = profileModel.deleteProfile(id);

    if(!deletedProfile){
        const error = new Error("Profile not found");
        error.status = 404;
        return next(error);
    }
    res.status(200).json({
        message: "Profile deleted successfully",
        profile: deletedProfile
    });
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};