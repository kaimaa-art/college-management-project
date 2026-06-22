// const express = require('express')
// const router = express.Router()
// const feeChartSchema = require('../model/feeChartModel')
// const checkLogin = require('../middleWare/checkLogin')
// const checkTeacher = require('../middleWare/checkTeacher')
// const cloudinary = require('cloudinary').v2

// require('dotenv').config({ quiet: true })

// cloudinary.config({
//     cloud_name: process.env.CLOUD_NAME,
//     api_key: process.env.API_KEY,
//     api_secret: process.env.API_SECRET
// })

// router.get(process.env.FEE_CHART_GET, checkLogin, async (req, res) => {
//     try {
//         const feeChart = await feeChartSchema
//             .findOne({
//                 feeChartDepartmentName:
//                     req.params.feeChartDepartmentName
//             })
//             .lean();

//         if (!feeChart) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Fee chart not found'
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             feeChart
//         });

//     } catch (err) {
//         console.error(
//             'Get Fee Chart Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to fetch fee chart'
//         });
//     }
// });

// router.post(process.env.FEE_CHART_POST, checkTeacher, async (req, res) => {
//     try {
//         if (!req.files || !req.files.feeChartPhoto) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Fee chart image is required'
//             });
//         }

//         const photo =
//             await cloudinary.uploader.upload(
//                 req.files.feeChartPhoto.tempFilePath,
//                 {
//                     folder: 'college-info'
//                 }
//             );

//         const feeChart =
//             await feeChartSchema.create({
//                 feeChartDepartmentName:
//                     req.body.feeChartDepartmentName,
//                 collegeCode:
//                     req.userData.collegeCode,
//                 feeChartPhotoUrl:
//                     photo.secure_url,
//                 feeChartPhotoId:
//                     photo.public_id
//             });

//         return res.status(201).json({
//             success: true,
//             message:
//                 'Fee chart created successfully',
//             feeChart
//         });

//     } catch (err) {
//         console.error(
//             'Create Fee Chart Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message:
//                 'Failed to create fee chart'
//         });
//     }
// });

// router.put(process.env.FEE_CHART_UPDATE, checkTeacher, async (req, res) => {
//     try {
//         const existingFeeChart =
//             await feeChartSchema.findOne({
//                 feeChartDepartmentName:
//                     req.params
//                         .feeChartDepartmentName
//             });

//         if (!existingFeeChart) {
//             return res.status(404).json({
//                 success: false,
//                 message:
//                     'Fee chart not found'
//             });
//         }

//         let feeChartPhotoUrl =
//             existingFeeChart.feeChartPhotoUrl;

//         let feeChartPhotoId =
//             existingFeeChart.feeChartPhotoId;

//         if (
//             req.files &&
//             req.files.feeChartPhoto
//         ) {
//             await cloudinary.uploader.destroy(
//                 existingFeeChart
//                     .feeChartPhotoId
//             );

//             const uploadedPhoto =
//                 await cloudinary.uploader.upload(
//                     req.files.feeChartPhoto
//                         .tempFilePath,
//                     {
//                         folder:
//                             'college-info'
//                     }
//                 );

//             feeChartPhotoUrl =
//                 uploadedPhoto.secure_url;

//             feeChartPhotoId =
//                 uploadedPhoto.public_id;
//         }

//         const updatedFeeChart =
//             await feeChartSchema.findOneAndUpdate(
//                 {
//                     feeChartDepartmentName:
//                         req.params
//                             .feeChartDepartmentName
//                 },
//                 {
//                     feeChartDepartmentName:
//                         req.body
//                             .feeChartDepartmentName,
//                     collegeCode:
//                         req.userData
//                             .collegeCode,
//                     feeChartPhotoUrl,
//                     feeChartPhotoId
//                 },
//                 {
//                     new: true
//                 }
//             );

//         return res.status(200).json({
//             success: true,
//             message:
//                 'Fee chart updated successfully',
//             feeChart:
//                 updatedFeeChart
//         });

//     } catch (err) {
//         console.error(
//             'Update Fee Chart Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message:
//                 'Failed to update fee chart'
//         });
//     }
// });

// router.delete(process.env.FEE_CHART_DELETE, checkTeacher, async (req, res) => {
//     try {
//         const feeChart =
//             await feeChartSchema.findOne({
//                 feeChartDepartmentName:
//                     req.params
//                         .feeChartDepartmentName
//             });

//         if (!feeChart) {
//             return res.status(404).json({
//                 success: false,
//                 message:
//                     'Fee chart not found'
//             });
//         }

//         if (feeChart.feeChartPhotoId) {
//             await cloudinary.uploader.destroy(
//                 feeChart.feeChartPhotoId
//             );
//         }

//         await feeChartSchema.deleteOne({
//             feeChartDepartmentName:
//                 req.params
//                     .feeChartDepartmentName
//         });

//         return res.status(200).json({
//             success: true,
//             message:
//                 'Fee chart deleted successfully'
//         });

//     } catch (err) {
//         console.error(
//             'Delete Fee Chart Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message:
//                 'Failed to delete fee chart'
//         });
//     }
// });

// module.exports = router







const express = require('express')
const router = express.Router()
const feeChartSchema = require('../model/feeChartModel')
const checkLogin = require('../middleWare/checkLogin')
const checkTeacher = require('../middleWare/checkTeacher')
const cloudinary = require('cloudinary').v2

require('dotenv').config({ quiet: true })

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
})

router.get(process.env.FEE_CHART_GET, checkLogin, async (req, res) => {
    try {
        const data = await feeChartSchema.findOne({ feeChartDepartmentName: req.params.feeChartDepartmentName })
        res.status(200).json({
            feeChart: data
        })
    }
    catch (err) {
        console.log("somethimg went wrong in the get request")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})

router.post(process.env.FEE_CHART_POST, checkTeacher, async (req, res) => {
    try {
        const verify = req.userData
        const photo = await cloudinary.uploader.upload(req.files.feeChartPhoto.tempFilePath, { folder: 'college-info' })
        const feeChart = new feeChartSchema({
            feeChartDepartmentName: req.body.feeChartDepartmentName,
            collegeCode: verify.collegeCode,
            feeChartPhotoUrl: photo.secure_url,
            feeChartPhotoId: photo.public_id
        })

        const data = await feeChart.save()
        res.status(200).json({
            feeChart: data
        })

    }
    catch (err) {
        res.status(500).json({
            error: err
        })
        console.log('something went wrong')
        console.log(err)
    }
})

router.put(process.env.FEE_CHART_UPDATE, checkTeacher, async (req, res) => {
    try {
        const verify = req.userData
        const findData = await feeChartSchema.findOne({ feeChartDepartmentName: req.params.feeChartDepartmentName })
        let feeChartPhotoUrl = findData.feeChartPhotoUrl
        let feeChartPhotoId = findData.feeChartPhotoId
        if (req.files && req.files.feeChartPhoto) {
            await cloudinary.uploader.destroy(findData.feeChartPhotoId)
            const photo = await cloudinary.uploader.upload(req.files.feeChartPhoto.tempFilePath, { folder: "college-info" })
            const data = {
                feeChartDepartmentName: req.body.feeChartDepartmentName,
                collegeCode: verify.collegeCode,
                feeChartPhotoUrl: photo.secure_url,
                feeChartPhotoId: photo.public_id
            }

            const newData = await feeChartSchema.findOneAndUpdate({ feeChartDepartmentName: req.params.feeChartDepartmentName }, data, { new: true })
            res.status(200).json({
                feeChart: newData
            })
        }
        else {
            const data = {
                feeChartDepartmentName: req.body.feeChartDepartmentName,
                collegeCode: verify.collegeCode,
                feeChartPhotoUrl: feeChartPhotoUrl,
                feeChartPhotoId: feeChartPhotoId
            }

            const newData = await feeChartSchema.findOneAndUpdate({ feeChartDepartmentName: req.params.feeChartDepartmentName }, data, { new: true })
            res.status(200).json({
                feeChart: newData
            })
        }

    }
    catch (err) {
        console.log("something went wrong in the update request")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})

router.delete(process.env.FEE_CHART_DELETE, checkTeacher, async (req, res) => {
    try {
        const findData = await feeChartSchema.findOne({ feeChartDepartmentName: req.params.feeChartDepartmentName })
        await cloudinary.uploader.destroy(findData.feeChartPhotoId)
        await feeChartSchema.deleteOne({ feeChartDepartmentName: req.params.feeChartDepartmentName })
        res.status(200).json({
            msg: "fee chart data has been deleted"
        })
    }
    catch (err) {
        console.log("somenthing went wrong in the delete request")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})

module.exports = router

