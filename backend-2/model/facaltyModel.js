// const mongoose = require('mongoose');

// const facaltySchema = new mongoose.Schema(
//     {
//         facaltyName: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         facaltyDepartment: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         facaltyAddress: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         facaltyPhone: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         facaltyTeachingExp: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         facaltyAge: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         facaltyEducation: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         facaltyEmail: {
//             type: String,
//             required: true,
//             trim: true,
//             lowercase: true
//         },

//         collegeCode: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         facaltyPhotoUrl: {
//             type: String,
//             required: true
//         },

//         facaltyPhotoId: {
//             type: String,
//             required: true
//         }
//     },
//     {
//         timestamps: true
//     }
// );

// facaltySchema.index({
//     collegeCode: 1
// });

// facaltySchema.index({
//     facaltyDepartment: 1
// });

// facaltySchema.index({
//     facaltyEmail: 1
// });

// module.exports = mongoose.model(
//     'facalty',
//     facaltySchema
// );




const mongoose = require('mongoose')
const facalty = mongoose.Schema({
    facaltyName: { type: String, required: true },
    facaltyDepartment: { type: String, required: true },
    facaltyAddress: { type: String, required: true },
    facaltyPhone: { type: String, required: true },
    facaltyTeachingExp: { type: String, required: true },
    facaltyAge: { type: String, required: true },
    facaltyEducation: { type: String, required: true },
    facaltyEmail: { type: String, required: true },
    collegeCode: { type: String, required: true },
    facaltyPhotoUrl: { type: String, required: true },
    facaltyPhotoId: { type: String, required: true }
})


module.exports = mongoose.model('facalty', facalty)