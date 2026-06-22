// const mongoose = require('mongoose');

// const occationsSchema = new mongoose.Schema(
//     {
//         occationName: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         occationDate: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         occationTime: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         occationDescription: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         occationOrganizer: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         occationCategory: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeCode: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         occationPhoto1Url: {
//             type: String,
//             required: true
//         },

//         occationPhoto2Url: {
//             type: String,
//             required: true
//         },

//         occationPhoto3Url: {
//             type: String,
//             required: true
//         },

//         occationPhoto4Url: {
//             type: String,
//             required: true
//         },

//         occationPhoto1Id: {
//             type: String,
//             required: true
//         },

//         occationPhoto2Id: {
//             type: String,
//             required: true
//         },

//         occationPhoto3Id: {
//             type: String,
//             required: true
//         },

//         occationPhoto4Id: {
//             type: String,
//             required: true
//         }
//     },
//     {
//         timestamps: true
//     }
// );

// occationsSchema.index({
//     collegeCode: 1,
//     occationCategory: 1
// });

// occationsSchema.index({
//     createdAt: -1
// });

// module.exports = mongoose.model(
//     'occation',
//     occationsSchema
// );





const mongoose = require('mongoose')

const occationsSchema = mongoose.Schema({

    occationName: { type: String, required: true },
    occationDate: { type: String, required: true },
    occationTime: { type: String, required: true },
    occationDescription: { type: String, required: true },
    occationOrganizer: { type: String, required: true },
    occationCategory: { type: String, required: true },
    collegeCode: { type: String, required: true },

    occationPhoto1Url: { type: String, required: true },
    occationPhoto2Url: { type: String, required: true },
    occationPhoto3Url: { type: String, required: true },
    occationPhoto4Url: { type: String, required: true },

    occationPhoto1Id: { type: String, required: true },
    occationPhoto2Id: { type: String, required: true },
    occationPhoto3Id: { type: String, required: true },
    occationPhoto4Id: { type: String, required: true }

}, { timestamps: true })

module.exports = mongoose.model('occation', occationsSchema)