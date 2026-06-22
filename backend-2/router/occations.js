// const express = require('express')
// const router = express.Router()
// const occationSchema = require('../model/occationsModel')
// const checkLogin = require("../middleWare/checkLogin")
// const checkTeacher = require("../middleWare/checkTeacher")

// const cloudinary = require('cloudinary').v2

// require('dotenv').config({ quiet: true })

// cloudinary.config({
//     cloud_name: process.env.CLOUD_NAME,
//     api_key: process.env.API_KEY,
//     api_secret: process.env.API_SECRET
// })

// router.get(process.env.OCCATION_GET_ALL, checkLogin, async (req, res) => {
//     try {
//         const occations = await occationSchema
//             .find({
//                 collegeCode: req.userData.collegeCode,
//                 occationCategory: req.params.occationCategory
//             })
//             .sort({ createdAt: -1 })
//             .lean();

//         return res.status(200).json({
//             success: true,
//             occations
//         });

//     } catch (err) {
//         console.error(
//             'Get Occations Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to fetch occations'
//         });
//     }
// });

// router.get(process.env.OCCATION_GET, checkLogin, async (req, res) => {
//     try {
//         const occation =
//             await occationSchema
//                 .findById(req.params._id)
//                 .lean();

//         if (!occation) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Occation not found'
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             occation
//         });

//     } catch (err) {
//         console.error(
//             'Get Occation Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to fetch occation'
//         });
//     }
// });

// router.post(process.env.OCCATION_POST, checkTeacher, async (req, res) => {
//     try {
//         const verify = (req.userData)

//         const [
//             occationPhoto1,
//             occationPhoto2,
//             occationPhoto3,
//             occationPhoto4
//         ] = await Promise.all([
//             cloudinary.uploader.upload(
//                 req.files.occationPhoto1.tempFilePath,
//                 { folder: 'college-info' }
//             ),
//             cloudinary.uploader.upload(
//                 req.files.occationPhoto2.tempFilePath,
//                 { folder: 'college-info' }
//             ),
//             cloudinary.uploader.upload(
//                 req.files.occationPhoto3.tempFilePath,
//                 { folder: 'college-info' }
//             ),
//             cloudinary.uploader.upload(
//                 req.files.occationPhoto4.tempFilePath,
//                 { folder: 'college-info' }
//             )
//         ]);

//         const occation = new occationSchema({
//             occationName: req.body.occationName,
//             occationDate: req.body.occationDate,
//             occationTime: req.body.occationTime,
//             occationDescription: req.body.occationDescription,
//             occationOrganizer: req.body.occationOrganizer,
//             occationCategory: req.body.occationCategory,
//             collegeCode: verify.collegeCode,

//             occationPhoto1Url: occationPhoto1.secure_url,
//             occationPhoto2Url: occationPhoto2.secure_url,
//             occationPhoto3Url: occationPhoto3.secure_url,
//             occationPhoto4Url: occationPhoto4.secure_url,

//             occationPhoto1Id: occationPhoto1.public_id,
//             occationPhoto2Id: occationPhoto2.public_id,
//             occationPhoto3Id: occationPhoto3.public_id,
//             occationPhoto4Id: occationPhoto4.public_id

//         })
//         const data = await occation.save()
//         console.log("data has been saved")
//         res.status(200).json({
//             msg: "new occation",
//             occation: data
//         })
//     }
//     catch (err) {
//         console.log("something went wrong in the post request")
//         console.log(err)
//         res.status(500).json({
//             error: err
//         })
//     }
// })

// router.put(process.env.OCCATION_UPDATE, checkTeacher, async (req, res) => {
//     try {
//         const verify = req.userData
//         const findData = await occationSchema.findOne({ _id: req.params._id })

//         if (!findData) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Occation not found'
//             });
//         }

//         // ================= FILE UPDATE CASE =================
//         if (
//             req.files &&
//             req.files.occationPhoto1 &&
//             req.files.occationPhoto2 &&
//             req.files.occationPhoto3 &&
//             req.files.occationPhoto4
//         ) {

//             await Promise.all([
//                 cloudinary.uploader.destroy(
//                     findData.occationPhoto1Id
//                 ),
//                 cloudinary.uploader.destroy(
//                     findData.occationPhoto2Id
//                 ),
//                 cloudinary.uploader.destroy(
//                     findData.occationPhoto3Id
//                 ),
//                 cloudinary.uploader.destroy(
//                     findData.occationPhoto4Id
//                 )
//             ]);

//             const [
//                 occationPhoto1,
//                 occationPhoto2,
//                 occationPhoto3,
//                 occationPhoto4
//             ] = await Promise.all([
//                 cloudinary.uploader.upload(
//                     req.files.occationPhoto1.tempFilePath,
//                     { folder: 'college-info' }
//                 ),
//                 cloudinary.uploader.upload(
//                     req.files.occationPhoto2.tempFilePath,
//                     { folder: 'college-info' }
//                 ),
//                 cloudinary.uploader.upload(
//                     req.files.occationPhoto3.tempFilePath,
//                     { folder: 'college-info' }
//                 ),
//                 cloudinary.uploader.upload(
//                     req.files.occationPhoto4.tempFilePath,
//                     { folder: 'college-info' }
//                 )
//             ]);

//             const data = {

//                 occationName: req.body.occationName,
//                 occationDate: req.body.occationDate,
//                 occationTime: req.body.occationTime,
//                 occationDescription: req.body.occationDescription,
//                 occationOrganizer: req.body.occationOrganizer,
//                 occationCategory: req.body.occationCategory,

//                 occationPhoto1Url: occationPhoto1.secure_url,
//                 occationPhoto2Url: occationPhoto2.secure_url,
//                 occationPhoto3Url: occationPhoto3.secure_url,
//                 occationPhoto4Url: occationPhoto4.secure_url,

//                 occationPhoto1Id: occationPhoto1.public_id,
//                 occationPhoto2Id: occationPhoto2.public_id,
//                 occationPhoto3Id: occationPhoto3.public_id,
//                 occationPhoto4Id: occationPhoto4.public_id
//             }

//             const newData = await occationSchema.findOneAndUpdate(
//                 { _id: req.params._id },
//                 data,
//                 { new: true }
//             )

//             return res.status(200).json({
//                 msg: "data has been updated",
//                 occation: newData
//             })
//         }

//         // ================= NORMAL UPDATE =================
//         else {
//             const data = {

//                 occationName: req.body.occationName,
//                 occationDate: req.body.occationDate,
//                 occationTime: req.body.occationTime,
//                 occationDescription: req.body.occationDescription,
//                 occationOrganizer: req.body.occationOrganizer,
//                 occationCategory: req.body.occationCategory
//             }

//             const newData = await occationSchema.findOneAndUpdate(
//                 { _id: req.params._id },
//                 data,
//                 { new: true }
//             )

//             return res.status(200).json({
//                 msg: "data has been updated",
//                 occation: newData
//             })
//         }

//     } catch (err) {
//         console.log('something went wrong in the update request')
//         console.log(err)
//         res.status(500).json({
//             error: err
//         })
//     }
// })


// router.delete(process.env.OCCATION_DELETE, checkTeacher, async (req, res) => {
//     try {
//         const verify = req.userData
//         const findData = await occationSchema.findOne({ _id: req.params._id })

//         await Promise.all([
//             cloudinary.uploader.destroy(
//                 findData.occationPhoto1Id
//             ),
//             cloudinary.uploader.destroy(
//                 findData.occationPhoto2Id
//             ),
//             cloudinary.uploader.destroy(
//                 findData.occationPhoto3Id
//             ),
//             cloudinary.uploader.destroy(
//                 findData.occationPhoto4Id
//             )
//         ]);

//         await occationSchema.findOneAndDelete({ _id: req.params._id })
//         console.log("data has been deleted")
//         res.status(200).json({
//             msg: "data has been deleted"
//         })
//     }
//     catch (err) {
//         console.log("something went wrong in the delete request")
//         console.log(err)
//         res.status(500).json({
//             error: err
//         })
//     }
// })


// module.exports = router






const express = require('express')
const router = express.Router()
const occationSchema = require('../model/occationsModel')
const checkLogin = require("../middleWare/checkLogin")
const checkTeacher = require("../middleWare/checkTeacher")

const cloudinary = require('cloudinary').v2

require('dotenv').config({ quiet: true })

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
})

router.get(process.env.OCCATION_GET_ALL, checkLogin, async (req, res) => {
    try {
        const verify = req.userData
        const data = await occationSchema.find({
            collegeCode: verify.collegeCode,
            occationCategory: req.params.occationCategory
        }).sort({ createdAt: -1 })
        res.status(200).json({
            msg: "all occations",
            occations: data
        })
    }
    catch (err) {
        console.log("something went wrong in the get request")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})

router.get(process.env.OCCATION_GET, checkLogin, async (req, res) => {
    try {
        const data = await occationSchema.findOne({ _id: req.params._id })
        console.log("data has arrieved")
        res.status(200).json({
            msg: "occation data",
            occation: data,
        })
    }
    catch (err) {
        console.log("something went wrong in the get by id request")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})

router.post(process.env.OCCATION_POST, checkTeacher, async (req, res) => {
    try {
        const verify = (req.userData)
        const occationPhoto1 = await cloudinary.uploader.upload(req.files.occationPhoto1.tempFilePath, { folder: "college-info" })
        const occationPhoto2 = await cloudinary.uploader.upload(req.files.occationPhoto2.tempFilePath, { folder: "college-info" })
        const occationPhoto3 = await cloudinary.uploader.upload(req.files.occationPhoto3.tempFilePath, { folder: "college-info" })
        const occationPhoto4 = await cloudinary.uploader.upload(req.files.occationPhoto4.tempFilePath, { folder: "college-info" })

        const occation = new occationSchema({
            occationName: req.body.occationName,
            occationDate: req.body.occationDate,
            occationTime: req.body.occationTime,
            occationDescription: req.body.occationDescription,
            occationOrganizer: req.body.occationOrganizer,
            occationCategory: req.body.occationCategory,
            collegeCode: verify.collegeCode,

            occationPhoto1Url: occationPhoto1.secure_url,
            occationPhoto2Url: occationPhoto2.secure_url,
            occationPhoto3Url: occationPhoto3.secure_url,
            occationPhoto4Url: occationPhoto4.secure_url,

            occationPhoto1Id: occationPhoto1.public_id,
            occationPhoto2Id: occationPhoto2.public_id,
            occationPhoto3Id: occationPhoto3.public_id,
            occationPhoto4Id: occationPhoto4.public_id

        })
        const data = await occation.save()
        console.log("data has been saved")
        res.status(200).json({
            msg: "new occation",
            occation: data
        })
    }
    catch (err) {
        console.log("something went wrong in the post request")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})

router.put(process.env.OCCATION_UPDATE, checkTeacher, async (req, res) => {
    try {
        const verify = req.userData
        const findData = await occationSchema.findOne({ _id: req.params._id })

        // ================= FILE UPDATE CASE =================
        if (
            req.files &&
            req.files.occationPhoto1 &&
            req.files.occationPhoto2 &&
            req.files.occationPhoto3 &&
            req.files.occationPhoto4
        ) {

            await cloudinary.uploader.destroy(findData.occationPhoto1Id)
            await cloudinary.uploader.destroy(findData.occationPhoto2Id)
            await cloudinary.uploader.destroy(findData.occationPhoto3Id)
            await cloudinary.uploader.destroy(findData.occationPhoto4Id)

            const occationPhoto1 = await cloudinary.uploader.upload(req.files.occationPhoto1.tempFilePath, { folder: "college-info" })
            const occationPhoto2 = await cloudinary.uploader.upload(req.files.occationPhoto2.tempFilePath, { folder: "college-info" })
            const occationPhoto3 = await cloudinary.uploader.upload(req.files.occationPhoto3.tempFilePath, { folder: "college-info" })
            const occationPhoto4 = await cloudinary.uploader.upload(req.files.occationPhoto4.tempFilePath, { folder: "college-info" })

            const data = {

                occationName: req.body.occationName,
                occationDate: req.body.occationDate,
                occationTime: req.body.occationTime,
                occationDescription: req.body.occationDescription,
                occationOrganizer: req.body.occationOrganizer,
                occationCategory: req.body.occationCategory,

                occationPhoto1Url: occationPhoto1.secure_url,
                occationPhoto2Url: occationPhoto2.secure_url,
                occationPhoto3Url: occationPhoto3.secure_url,
                occationPhoto4Url: occationPhoto4.secure_url,

                occationPhoto1Id: occationPhoto1.public_id,
                occationPhoto2Id: occationPhoto2.public_id,
                occationPhoto3Id: occationPhoto3.public_id,
                occationPhoto4Id: occationPhoto4.public_id
            }

            const newData = await occationSchema.findOneAndUpdate(
                { _id: req.params._id },
                data,
                { new: true }
            )

            return res.status(200).json({
                msg: "data has been updated",
                occation: newData
            })
        }

        // ================= NORMAL UPDATE =================
        else {
            const data = {

                occationName: req.body.occationName,
                occationDate: req.body.occationDate,
                occationTime: req.body.occationTime,
                occationDescription: req.body.occationDescription,
                occationOrganizer: req.body.occationOrganizer,
                occationCategory: req.body.occationCategory
            }

            const newData = await occationSchema.findOneAndUpdate(
                { _id: req.params._id },
                data,
                { new: true }
            )

            return res.status(200).json({
                msg: "data has been updated",
                occation: newData
            })
        }

    } catch (err) {
        console.log('something went wrong in the update request')
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})


router.delete(process.env.OCCATION_DELETE, checkTeacher, async (req, res) => {
    try {
        const verify = req.userData
        const findData = await occationSchema.findOne({ _id: req.params._id })
        if (verify.role !== 'teacher' && verify.role !== "principal") {
            return res.status(406).json({
                invalid: "you are not teacher or principal"
            })
        }
        await cloudinary.uploader.destroy(findData.occationPhoto1Id)
        await cloudinary.uploader.destroy(findData.occationPhoto2Id)
        await cloudinary.uploader.destroy(findData.occationPhoto3Id)
        await cloudinary.uploader.destroy(findData.occationPhoto4Id)
        await occationSchema.findOneAndDelete({ _id: req.params._id })
        console.log("data has been deleted")
        res.status(200).json({
            msg: "data has been deleted"
        })
    }
    catch (err) {
        console.log("something went wrong in the delete request")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})


module.exports = router