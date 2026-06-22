// const mongoose = require('mongoose');

// const resultSchema = new mongoose.Schema(
//     {
//         resultDepartmentName: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         resultSemester: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         resultBatch: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         resultYear: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeCode: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         resultPhotoUrl: {
//             type: String,
//             required: true
//         },

//         resultPhotoId: {
//             type: String,
//             required: true
//         }
//     },
//     {
//         timestamps: true
//     }
// );

// resultSchema.index({
//     resultDepartmentName: 1,
//     resultYear: 1,
//     resultSemester: 1,
//     resultBatch: 1
// });

// resultSchema.index({
//     collegeCode: 1
// });

// module.exports = mongoose.model('result', resultSchema);










const mongoose = require('mongoose')
const resultSchema = mongoose.Schema({
    resultDepartmentName: { type: String, required: true },
    resultSemester: { type: String, required: true },
    resultBatch: { type: String, required: true },
    resultYear: { type: String, required: true },
    collegeCode: { type: String, required: true },
    resultPhotoUrl: { type: String, required: true },
    resultPhotoId: { type: String, required: true }
})

module.exports = mongoose.model('result', resultSchema)