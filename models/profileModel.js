let profiles = [
    {
        id: 1,
        name: "Aruzhan",
        email: "aruzhan@example.com",
        professionalTitle: "SE",
        biography: "Student interested in backend development"
    }
];

let nextId = 2;
function getAllProfiles(){
    return profiles;
}

function getProfileById(id){
    return profiles.find(profile => profile.id === id);
}

function createProfile(data){
    const newProfile = {
        id: nextId++,
        name: data.name,
        email: data.email,
        professionalTitle: data.professionalTitle,
        biography: data.biography
    };
    profiles.push(newProfile);
    return newProfile;
}

function updateProfile(id, data){
    const profile = getProfileById(id);

    if(!profile){
        return null;
    }
    profile.name = data.name;
    profile.email = data.email;
    profile.professionalTitle = data.professionalTitle;
    profile.biography = data.biography;

    return profile;
}

function deleteProfile(id){
    const index = profiles.findIndex(profile => profile.id === id);

    if(index === -1){
        return null;
    }
    return profiles.splice(index, 1)[0];
}
module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};