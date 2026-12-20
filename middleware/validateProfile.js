function validateProfile(req, res, next){
    const { name, email, professionalTitle, biography} = req.body || {};

    if(
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof professionalTitle !== "string" || !professionalTitle.trim() ||
        typeof biography !== "string" || !biography.trim()
    ) {
        const error = new Error(
            "All fields are required and must be non-empty string"
        );
        error.status = 400;
        return next(error);
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
        const error = new Error("Invalid email format");
        error.status = 400;
        return next(error);
    }
    next();
}
module.exports = validateProfile;