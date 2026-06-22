// const mongoose = require('mongoose');

// const studentSchema = new mongoose.Schema(
//     {
//         studentName: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         studentBranch: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         studentBranchHead: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         studentFatherName: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         studentMotherName: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         studentYear: {
//             type: String,
//             required: true
//         },

//         studentSemester: {
//             type: String,
//             required: true
//         },

//         studentBatch: {
//             type: String,
//             required: true
//         },

//         studentPhone: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         studentEmail: {
//             type: String,
//             required: true,
//             trim: true,
//             lowercase: true
//         },

//         studentLastSchool: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         studentAddress: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         studentRegisterationNumber: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         studentPhotoUrl: {
//             type: String,
//             required: true
//         },

//         studentPhotoId: {
//             type: String,
//             required: true
//         },

//         collegeCode: {
//             type: String,
//             required: true,
//             trim: true
//         }
//     },
//     {
//         timestamps: true
//     }
// );

// studentSchema.index({
//     collegeCode: 1
// });

// studentSchema.index({
//     studentBranch: 1,
//     studentBatch: 1
// });

// studentSchema.index({
//     studentRegisterationNumber: 1
// });

// module.exports = mongoose.model('student', studentSchema);












const mongoose = require('mongoose')
const studentSchema = mongoose.Schema({
    studentName: { type: String, required: true },
    studentBranch: { type: String, required: true },
    studentBranchHead: { type: String, required: true },
    studentFatherName: { type: String, required: true },
    studentMotherName: { type: String, required: true },
    studentYear: { type: String, required: true },
    studentSemester: { type: String, required: true },
    studentBatch: { type: String, required: true },
    studentPhone: { type: String, required: true },
    studentEmail: { type: String, required: true },
    studentLastSchool: { type: String, required: true },
    studentAddress: { type: String, required: true },
    studentRegisterationNumber: { type: String, required: true },
    studentPhotoUrl: { type: String, required: true },
    studentPhotoId: { type: String, required: true },
    collegeCode: { type: String, required: true }
})

module.exports = mongoose.model('student', studentSchema)