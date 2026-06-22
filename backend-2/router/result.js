// const express = require('express')
// const router = express.Router()
// const resultSchema = require('../model/resultModel')
// const checkLogin = require('../middleWare/checkLogin')
// const checkTeacher = require('../middleWare/checkTeacher')
// const cloudinary = require('cloudinary').v2

// require('dotenv').config({ quiet: true })

// cloudinary.config({
//     cloud_name: process.env.CLOUD_NAME,
//     api_key: process.env.API_KEY,
//     api_secret: process.env.API_SECRET
// })

// router.get(process.env.RESULT_GET, checkLogin, async (req, res) => {
//     try {
//         const result = await resultSchema
//             .findOne({
//                 resultDepartmentName: req.params.department,
//                 resultYear: req.params.year,
//                 resultSemester: req.params.semester,
//                 resultBatch: req.params.batch
//             })
//             .lean();

//         if (!result) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Result not found'
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             result
//         });

//     } catch (err) {
//         console.error(
//             'Get Result Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to fetch result'
//         });
//     }
// });

// router.post(process.env.RESULT_POST, checkTeacher, async (req, res) => {
//     try {
//         if (!req.files || !req.files.resultPhoto) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Result file is required'
//             });
//         }

//         const photo = await cloudinary.uploader.upload(
//             req.files.resultPhoto.tempFilePath,
//             {
//                 folder: 'college-info'
//             }
//         );

//         const result = await resultSchema.create({
//             resultDepartmentName: req.body.resultDepartmentName,
//             resultSemester: req.body.resultSemester,
//             resultBatch: req.body.resultBatch,
//             resultYear: req.body.resultYear,
//             collegeCode: req.userData.collegeCode,
//             resultPhotoUrl: photo.secure_url,
//             resultPhotoId: photo.public_id
//         });

//         return res.status(201).json({
//             success: true,
//             message: 'Result uploaded successfully',
//             result
//         });

//     } catch (err) {
//         console.error(
//             'Create Result Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to upload result'
//         });
//     }
// });

// router.put(process.env.RESULT_UPDATE, checkTeacher, async (req, res) => {
//     try {
//         const existingResult =
//             await resultSchema.findOne({
//                 resultDepartmentName: req.params.department,
//                 resultYear: req.params.year,
//                 resultSemester: req.params.semester,
//                 resultBatch: req.params.batch
//             });

//         if (!existingResult) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Result not found'
//             });
//         }

//         let resultPhotoUrl =
//             existingResult.resultPhotoUrl;

//         let resultPhotoId =
//             existingResult.resultPhotoId;

//         if (
//             req.files &&
//             req.files.resultPhoto
//         ) {
//             await cloudinary.uploader.destroy(
//                 existingResult.resultPhotoId
//             );

//             const uploadedPhoto =
//                 await cloudinary.uploader.upload(
//                     req.files.resultPhoto.tempFilePath,
//                     {
//                         folder: 'college-info'
//                     }
//                 );

//             resultPhotoUrl =
//                 uploadedPhoto.secure_url;

//             resultPhotoId =
//                 uploadedPhoto.public_id;
//         }

//         const updatedResult =
//             await resultSchema.findOneAndUpdate(
//                 {
//                     resultDepartmentName: req.params.department,
//                     resultYear: req.params.year,
//                     resultSemester: req.params.semester,
//                     resultBatch: req.params.batch
//                 },
//                 {
//                     resultDepartmentName:
//                         req.body.resultDepartmentName,
//                     resultSemester:
//                         req.body.resultSemester,
//                     resultBatch:
//                         req.body.resultBatch,
//                     resultYear:
//                         req.body.resultYear,
//                     collegeCode:
//                         req.userData.collegeCode,
//                     resultPhotoUrl,
//                     resultPhotoId
//                 },
//                 {
//                     new: true
//                 }
//             );

//         return res.status(200).json({
//             success: true,
//             message: 'Result updated successfully',
//             result: updatedResult
//         });

//     } catch (err) {
//         console.error(
//             'Update Result Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to update result'
//         });
//     }
// });

// router.delete(process.env.RESULT_DELETE, checkTeacher, async (req, res) => {
//     try {
//         const result =
//             await resultSchema.findOne({
//                 resultDepartmentName: req.params.department,
//                 resultYear: req.params.year,
//                 resultSemester: req.params.semester,
//                 resultBatch: req.params.batch
//             });

//         if (!result) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Result not found'
//             });
//         }

//         if (result.resultPhotoId) {
//             await cloudinary.uploader.destroy(
//                 result.resultPhotoId
//             );
//         }

//         await resultSchema.deleteOne({
//             resultDepartmentName: req.params.department,
//             resultYear: req.params.year,
//             resultSemester: req.params.semester,
//             resultBatch: req.params.batch
//         });

//         return res.status(200).json({
//             success: true,
//             message: 'Result deleted successfully'
//         });

//     } catch (err) {
//         console.error(
//             'Delete Result Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to delete result'
//         });
//     }
// });

// module.exports = router












const express = require('express')
const router = express.Router()
const resultSchema = require('../model/resultModel')
const checkLogin = require('../middleWare/checkLogin')
// const checkPrincipal = require('../middleWare/checkPrincipal')
const checkTeacher = require('../middleWare/checkTeacher')
const cloudinary = require('cloudinary').v2

require('dotenv').config({ quiet: true })

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
})

router.get(process.env.RESULT_GET, checkLogin, async (req, res) => {

    try {
        const data = await resultSchema.findOne({
            resultDepartmentName: req.params.department,
            resultYear: req.params.year,
            resultSemester: req.params.semester,
            resultBatch: req.params.batch
        })

        res.status(200).json({
            result: data
        })

    }

    catch (err) {
        console.log("something went wrong in the get request")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
}
)

router.post(process.env.RESULT_POST, checkTeacher, async (req, res) => {
    try {
        const verify = req.userData
        const photo = await cloudinary.uploader.upload(req.files.resultPhoto.tempFilePath, { folder: 'college-info' })
        const result = new resultSchema({
            resultDepartmentName: req.body.resultDepartmentName,
            resultSemester: req.body.resultSemester,
            resultBatch: req.body.resultBatch,
            resultYear: req.body.resultYear,
            collegeCode: verify.collegeCode,
            resultPhotoUrl: photo.secure_url,
            resultPhotoId: photo.public_id
        })

        const data = await result.save()
        res.status(200).json({
            result: data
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

router.put(process.env.RESULT_UPDATE, checkTeacher, async (req, res) => {

    try {
        const verify = req.userData
        const findData =
            await resultSchema.findOne({
                resultDepartmentName: req.params.department,
                resultYear: req.params.year,
                resultSemester: req.params.semester,
                resultBatch: req.params.batch
            })

        let resultPhotoUrl =
            findData.resultPhotoUrl

        let resultPhotoId =
            findData.resultPhotoId

        // 🔥 If new photo uploaded
        if (
            req.files &&
            req.files.resultPhoto
        ) {

            await cloudinary.uploader.destroy(
                findData.resultPhotoId
            )

            const photo =
                await cloudinary.uploader.upload(
                    req.files.resultPhoto.tempFilePath,
                    {
                        folder: "college-info"
                    }
                )

            const data = {

                resultDepartmentName: req.body.resultDepartmentName,
                resultSemester: req.body.resultSemester,
                resultBatch: req.body.resultBatch,
                resultYear: req.body.resultYear,
                collegeCode: verify.collegeCode,
                resultPhotoUrl: photo.secure_url,
                resultPhotoId: photo.public_id
            }

            const newData =
                await resultSchema.findOneAndUpdate({
                    resultDepartmentName: req.params.department,
                    resultYear: req.params.year,
                    resultSemester: req.params.semester,
                    resultBatch: req.params.batch
                },

                    data,
                    { new: true }
                )

            res.status(200).json({
                result: newData
            })
        }

        // 🔥 Without new photo
        else {
            const data = {
                resultDepartmentName: req.body.resultDepartmentName,
                resultSemester: req.body.resultSemester,
                resultBatch: req.body.resultBatch,
                resultYear: req.body.resultYear,
                collegeCode: verify.collegeCode,
                resultPhotoUrl: resultPhotoUrl,
                resultPhotoId: resultPhotoId
            }

            const newData =
                await resultSchema.findOneAndUpdate(
                    {
                        resultDepartmentName: req.params.department,
                        resultYear: req.params.year,
                        resultSemester: req.params.semester,
                        resultBatch: req.params.batch
                    },
                    data, { new: true }
                )

            res.status(200).json({
                result: newData
            })
        }
    }

    catch (err) {
        console.log(
            "something went wrong in the update request"
        )
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
}
)
router.delete(process.env.RESULT_DELETE, checkTeacher, async (req, res) => {
    try {
        const findData =
            await resultSchema.findOne({
                resultDepartmentName: req.params.department,
                resultYear: req.params.year,
                resultSemester: req.params.semester,
                resultBatch: req.params.batch
            })

        await cloudinary.uploader.destroy(
            findData.resultPhotoId
        )

        await resultSchema.deleteOne({
            resultDepartmentName: req.params.department,
            resultYear: req.params.year,
            resultSemester: req.params.semester,
            resultBatch: req.params.batch
        })

        res.status(200).json({
            msg:
                "Result data has been deleted"
        })
    }

    catch (err) {
        console.log(
            "something went wrong in the delete request"
        )
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
}
)

module.exports = router

