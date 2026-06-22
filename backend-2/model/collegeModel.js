// const mongoose = require('mongoose');

// const collegeSchema = new mongoose.Schema(
//     {
//         UID: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeName: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeCode: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeEstablishedYear: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeAddress: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeCity: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeState: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegePincode: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeEmail: {
//             type: String,
//             required: true,
//             trim: true,
//             lowercase: true
//         },

//         locationLat: {
//             type: String,
//             required: true
//         },

//         locationLng: {
//             type: String,
//             required: true
//         },

//         locationAddress: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeLogoUrl: { type: String, required: true },
//         collegePhoto1Url: { type: String, required: true },
//         collegePhoto2Url: { type: String, required: true },
//         collegePhoto3Url: { type: String, required: true },
//         collegePrincipalPhotoUrl: { type: String, required: true },
//         collegeEventPhotoUrl: { type: String, required: true },
//         collegeSportPhotoUrl: { type: String, required: true },
//         collegeFestivalPhotoUrl: { type: String, required: true },

//         collegeLogoId: { type: String, required: true },
//         collegePhoto1Id: { type: String, required: true },
//         collegePhoto2Id: { type: String, required: true },
//         collegePhoto3Id: { type: String, required: true },
//         collegePrincipalPhotoId: { type: String, required: true },
//         collegeEventPhotoId: { type: String, required: true },
//         collegeSportPhotoId: { type: String, required: true },
//         collegeFestivalPhotoId: { type: String, required: true },

//         collegePrincipalName: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeDescription: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegePrincipalDescription: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegePhone: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeFacebookUrl: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeInstagramUrl: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeYoutubeUrl: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeTwitterUrl: {
//             type: String,
//             required: true,
//             trim: true
//         }
//     },
//     {
//         timestamps: true
//     }
// );

// // Performance Indexes
// collegeSchema.index({
//     collegeCode: 1
// });

// collegeSchema.index({
//     UID: 1
// });

// collegeSchema.index({
//     collegeEmail: 1
// });

// module.exports = mongoose.model(
//     'college',
//     collegeSchema
// );


const mongoose = require('mongoose')
const collegeSchema = mongoose.Schema({
    UID: { type: String, required: true },
    collegeName: { type: String, required: true },
    collegeCode: { type: String, required: true },
    collegeEstablishedYear: { type: String, required: true },
    collegeAddress: { type: String, required: true },
    collegeCity: { type: String, required: true },
    collegeState: { type: String, required: true },
    collegePincode: { type: String, required: true },
    collegeEmail: { type: String, required: true },

    locationLat: { type: String, required: true },
    locationLng: { type: String, required: true },
    locationAddress: { type: String, required: true },

    collegeLogoUrl: { type: String, required: true },
    collegePhoto1Url: { type: String, required: true },
    collegePhoto2Url: { type: String, required: true },
    collegePhoto3Url: { type: String, required: true },
    collegePrincipalPhotoUrl: { type: String, required: true },
    collegeEventPhotoUrl: { type: String, required: true },
    collegeSportPhotoUrl: { type: String, required: true },
    collegeFestivalPhotoUrl: { type: String, required: true },

    collegeLogoId: { type: String, required: true },
    collegePhoto1Id: { type: String, required: true },
    collegePhoto2Id: { type: String, required: true },
    collegePhoto3Id: { type: String, required: true },
    collegePrincipalPhotoId: { type: String, required: true },
    collegeEventPhotoId: { type: String, required: true },
    collegeSportPhotoId: { type: String, required: true },
    collegeFestivalPhotoId: { type: String, required: true },

    collegePrincipalName: { type: String, required: true },

    collegeDescription: { type: String, required: true },
    collegePrincipalDescription: { type: String, required: true },
    collegePhone: { type: String, required: true },

    collegeFacebookUrl: { type: String, required: true },
    collegeInstagramUrl: { type: String, required: true },
    collegeYoutubeUrl: { type: String, required: true },
    collegeTwitterUrl: { type: String, required: true },
})

module.exports = mongoose.model('college', collegeSchema)