// const mongoose = require('mongoose');

// const departmentSchema = new mongoose.Schema(
//     {
//         departmentName: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         departmentHead: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         departmentBatch: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeCode: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         departmentPhotoUrl: {
//             type: String,
//             required: true
//         },

//         departmentPhotoId: {
//             type: String,
//             required: true
//         }
//     },
//     {
//         timestamps: true
//     }
// );

// departmentSchema.index({
//     collegeCode: 1
// });

// departmentSchema.index({
//     departmentName: 1
// });

// departmentSchema.index({
//     departmentBatch: 1
// });

// module.exports = mongoose.model(
//     'department',
//     departmentSchema
// );





const mongoose = require('mongoose')
const departmentSchema = mongoose.Schema({
    departmentName: { type: String, required: true },
    departmentHead: { type: String, required: true },
    departmentBatch: { type: String, required: true },
    collegeCode: { type: String, required: true },
    departmentPhotoUrl: { type: String, required: true },
    departmentPhotoId: { type: String, required: true }
})

module.exports = mongoose.model('department', departmentSchema)











