// const express = require('express')
// const router = express.Router()
// const facaltySchema = require('../model/facaltyModel')
// const checkLogin = require('../middleWare/checkLogin')
// const checkPrincipal = require('../middleWare/checkPrincipal')

// const cloudinary = require('cloudinary').v2

// require('dotenv').config({ quiet: true })

// cloudinary.config({
//     cloud_name: process.env.CLOUD_NAME,
//     api_key: process.env.API_KEY,
//     api_secret: process.env.API_SECRET
// });

// router.get(process.env.FACALTY_GET, checkLogin, async (req, res) => {
//     try {
//         const teacher = await facaltySchema
//             .findById(req.params._id)
//             .lean();

//         if (!teacher) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Faculty not found'
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             teacher
//         });

//     } catch (err) {
//         console.error(
//             'Get Faculty Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to fetch faculty'
//         });
//     }
// });

// router.get(process.env.FACALTY_GET_ALL, checkLogin, async (req, res) => {
//     try {
//         const teachers = await facaltySchema
//             .find({
//                 collegeCode:
//                     req.userData.collegeCode
//             })
//             .lean();

//         return res.status(200).json({
//             success: true,
//             teachers
//         });

//     } catch (err) {
//         console.error(
//             'Get Faculties Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to fetch faculties'
//         });
//     }
// });

// router.post(process.env.FACALTY_POST, checkPrincipal, async (req, res) => {
//     try {

//         if (!req.files || !req.files.facaltyPhoto) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Faculty photo is required'
//             });
//         }

//         const photo = await cloudinary.uploader.upload(req.files.facaltyPhoto.tempFilePath, { folder: "college-info" })
//         const facalty = new facaltySchema({
//             facaltyName: req.body.facaltyName,
//             facaltyDepartment: req.body.facaltyDepartment,
//             facaltyAddress: req.body.facaltyAddress,
//             facaltyPhone: req.body.facaltyPhone,
//             facaltyTeachingExp: req.body.facaltyTeachingExp,
//             facaltyAge: req.body.facaltyAge,
//             facaltyEducation: req.body.facaltyEducation,
//             facaltyEmail: req.body.facaltyEmail,
//             collegeCode: verify.collegeCode,
//             facaltyPhotoUrl: photo.secure_url,
//             facaltyPhotoId: photo.public_id
//         })

//         const data = await facalty.save()
//         console.log("data has been saved")
//         return res.status(201).json({
//             success: true,
//             message: 'Faculty created successfully',
//             faculty: data
//         });
//     }
//     catch (err) {
//         console.log("something went wrong in the post request")
//         console.log(err)
//         res.status(500).json({
//             error: err
//         })
//     }
// })

// router.put(process.env.FACALTY_UPDATE, checkPrincipal, async (req, res) => {
//     try {
//         const verify = req.userData
//         const findData = await facaltySchema.findOne({ _id: req.params._id })

//         if (!findData) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Faculty not found'
//             });
//         }

//         let facaltyPhotoUrl = findData.facaltyPhotoUrl
//         let facaltyPhotoId = findData.facaltyPhotoId
//         if (req.files && req.files.facaltyPhoto) {
//             await cloudinary.uploader.destroy(findData.facaltyPhotoId)
//             const photo = await cloudinary.uploader.upload(req.files.facaltyPhoto.tempFilePath, { folder: "college-info" })
//             const data = {
//                 facaltyName: req.body.facaltyName,
//                 facaltyDepartment: req.body.facaltyDepartment,
//                 facaltyAddress: req.body.facaltyAddress,
//                 facaltyPhone: req.body.facaltyPhone,
//                 facaltyTeachingExp: req.body.facaltyTeachingExp,
//                 facaltyAge: req.body.facaltyAge,
//                 facaltyEducation: req.body.facaltyEducation,
//                 facaltyEmail: req.body.facaltyEmail,
//                 collegeCode: verify.collegeCode,
//                 facaltyPhotoUrl: photo.secure_url,
//                 facaltyPhotoId: photo.public_id
//             }

//             const newData = await facaltySchema.findOneAndUpdate({ _id: req.params._id }, data, { new: true })
//             return res.status(200).json({
//                 success: true,
//                 message: 'Faculty updated successfully',
//                 faculty: newData
//             });
//         }
//         else {
//             const data = {
//                 facaltyName: req.body.facaltyName,
//                 facaltyDepartment: req.body.facaltyDepartment,
//                 facaltyAddress: req.body.facaltyAddress,
//                 facaltyPhone: req.body.facaltyPhone,
//                 facaltyTeachingExp: req.body.facaltyTeachingExp,
//                 facaltyAge: req.body.facaltyAge,
//                 facaltyEducation: req.body.facaltyEducation,
//                 facaltyEmail: req.body.facaltyEmail,
//                 collegeCode: verify.collegeCode,
//                 facaltyPhotoUrl: facaltyPhotoUrl,
//                 facaltyPhotoId: facaltyPhotoId
//             }

//             const newData = await facaltySchema.findOneAndUpdate({ _id: req.params._id }, data, { new: true })
//             return res.status(200).json({
//                 success: true,
//                 message: 'Faculty updated successfully',
//                 faculty: newData
//             });
//         }

//     }
//     catch (err) {
//         console.log("something went wrong in the update request")
//         console.log(err)
//         res.status(500).json({
//             error: err
//         })
//     }
// })

// router.delete(process.env.FACALTY_DELETE, checkPrincipal, async (req, res) => {
//     try {
//         const faculty =
//             await facaltySchema.findById(
//                 req.params._id
//             );

//         if (!faculty) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Faculty not found'
//             });
//         }

//         if (faculty.facaltyPhotoId) {
//             await cloudinary.uploader.destroy(
//                 faculty.facaltyPhotoId
//             );
//         }

//         await facaltySchema.findByIdAndDelete(
//             req.params._id
//         );

//         return res.status(200).json({
//             success: true,
//             message:
//                 'Faculty deleted successfully'
//         });

//     } catch (err) {
//         console.error(
//             'Delete Faculty Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message:
//                 'Failed to delete faculty'
//         });
//     }
// });

// module.exports = router







const express = require('express')
const router = express.Router()
const facaltySchema = require('../model/facaltyModel')
const checkLogin = require('../middleWare/checkLogin')
const checkPrincipal = require('../middleWare/checkPrincipal')

const cloudinary = require('cloudinary').v2

require('dotenv').config({ quiet: true })

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
});

router.get(process.env.FACALTY_GET, checkLogin, async (req, res) => {
    try {
        const data = await facaltySchema.findOne({ _id: req.params._id })
        res.status(200).json({
            msg: "facalty data",
            data: data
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

router.get(process.env.FACALTY_GET_ALL, checkLogin, async (req, res) => {
    try {
        const verify = req.userData
        const data = await facaltySchema.find({ collegeCode: verify.collegeCode })
        res.status(200).json({
            teachers: data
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

router.post(process.env.FACALTY_POST, checkPrincipal, async (req, res) => {
    try {
        const verify = req.userData
        if (verify.role !== 'principal') {
            return res.status(403).json({
                invalid: "you are not principal"
            })
        }
        const photo = await cloudinary.uploader.upload(req.files.facaltyPhoto.tempFilePath, { folder: "college-info" })
        const facalty = new facaltySchema({
            facaltyName: req.body.facaltyName,
            facaltyDepartment: req.body.facaltyDepartment,
            facaltyAddress: req.body.facaltyAddress,
            facaltyPhone: req.body.facaltyPhone,
            facaltyTeachingExp: req.body.facaltyTeachingExp,
            facaltyAge: req.body.facaltyAge,
            facaltyEducation: req.body.facaltyEducation,
            facaltyEmail: req.body.facaltyEmail,
            collegeCode: verify.collegeCode,
            facaltyPhotoUrl: photo.secure_url,
            facaltyPhotoId: photo.public_id
        })

        const data = await facalty.save()
        console.log("data has been saved")
        res.status(200).json({
            msg: "new facalty",
            data: data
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

router.put(process.env.FACALTY_UPDATE, checkPrincipal, async (req, res) => {
    try {
        const verify = req.userData
        const findData = await facaltySchema.findOne({ _id: req.params._id })
        let facaltyPhotoUrl = findData.facaltyPhotoUrl
        let facaltyPhotoId = findData.facaltyPhotoId
        if (req.files && req.files.facaltyPhoto) {
            await cloudinary.uploader.destroy(findData.facaltyPhotoId)
            const photo = await cloudinary.uploader.upload(req.files.facaltyPhoto.tempFilePath, { folder: "college-info" })
            const data = {
                facaltyName: req.body.facaltyName,
                facaltyDepartment: req.body.facaltyDepartment,
                facaltyAddress: req.body.facaltyAddress,
                facaltyPhone: req.body.facaltyPhone,
                facaltyTeachingExp: req.body.facaltyTeachingExp,
                facaltyAge: req.body.facaltyAge,
                facaltyEducation: req.body.facaltyEducation,
                facaltyEmail: req.body.facaltyEmail,
                collegeCode: verify.collegeCode,
                facaltyPhotoUrl: photo.secure_url,
                facaltyPhotoId: photo.public_id
            }

            const newData = await facaltySchema.findOneAndUpdate({ _id: req.params._id }, data, { new: true })
            res.status(200).json({
                msg: "facalty data",
                msg: newData
            })
        }
        else {
            const data = {
                facaltyName: req.body.facaltyName,
                facaltyDepartment: req.body.facaltyDepartment,
                facaltyAddress: req.body.facaltyAddress,
                facaltyPhone: req.body.facaltyPhone,
                facaltyTeachingExp: req.body.facaltyTeachingExp,
                facaltyAge: req.body.facaltyAge,
                facaltyEducation: req.body.facaltyEducation,
                facaltyEmail: req.body.facaltyEmail,
                collegeCode: verify.collegeCode,
                facaltyPhotoUrl: facaltyPhotoUrl,
                facaltyPhotoId: facaltyPhotoId
            }

            const newData = await facaltySchema.findOneAndUpdate({ _id: req.params._id }, data, { new: true })
            res.status(200).json({
                msg: "facalty data",
                msg: newData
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

router.delete(process.env.FACALTY_DELETE, checkPrincipal, async (req, res) => {
    try {
        const data = await facaltySchema.findOne({ _id: req.params._id })
        await cloudinary.uploader.destroy(data.facaltyPhotoId)
        await facaltySchema.deleteOne({ _id: req.params._id })
        res.status(200).json({
            msg: "facalty member's data has been deleted"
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