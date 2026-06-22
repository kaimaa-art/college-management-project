// const mongoose = require('mongoose');

// const feeChartSchema = new mongoose.Schema(
//     {
//         feeChartDepartmentName: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         collegeCode: {
//             type: String,
//             required: true,
//             trim: true
//         },

//         feeChartPhotoUrl: {
//             type: String,
//             required: true
//         },

//         feeChartPhotoId: {
//             type: String,
//             required: true
//         }
//     },
//     {
//         timestamps: true
//     }
// );

// feeChartSchema.index({
//     feeChartDepartmentName: 1
// });

// feeChartSchema.index({
//     collegeCode: 1
// });

// module.exports = mongoose.model(
//     'feeChart',
//     feeChartSchema
// );






const mongoose = require('mongoose')
const feeChartSchema = mongoose.Schema({
    feeChartDepartmentName: { type: String, required: true },
    // feeChartSemester: { type: String, required: true },
    // feeChartBatch: { type: String, required: true },
    // departmentHead: { type: String, required: true },
    collegeCode: { type: String, required: true },
    feeChartPhotoUrl: { type: String, required: true },
    feeChartPhotoId: { type: String, required: true }
})

module.exports = mongoose.model('feeChart', feeChartSchema)