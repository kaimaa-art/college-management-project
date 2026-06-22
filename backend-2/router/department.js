// const express = require('express')
// const router = express.Router()
// const departmentSchema = require('../model/departmentModel')
// const checkLogin = require('../middleWare/checkLogin')
// const checkTeacher = require('../middleWare/checkTeacher')
// const cloudinary = require('cloudinary').v2

// require('dotenv').config({ quiet: true })

// cloudinary.config({
//     cloud_name: process.env.CLOUD_NAME,
//     api_key: process.env.API_KEY,
//     api_secret: process.env.API_SECRET
// })

// router.get(process.env.DEPARTMENT_GET, checkLogin, async (req, res) => {
//     try {
//         const department = await departmentSchema
//             .findById(req.params._id)
//             .lean();

//         if (!department) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Department not found'
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             department
//         });

//     } catch (err) {
//         console.error(
//             'Get Department Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to fetch department'
//         });
//     }
// });

// router.get(process.env.DEPARTMENT_GET_ALL, checkLogin, async (req, res) => {
//     try {
//         const departments = await departmentSchema
//             .find({
//                 collegeCode:
//                     req.userData.collegeCode
//             })
//             .lean();

//         return res.status(200).json({
//             success: true,
//             departments
//         });

//     } catch (err) {
//         console.error(
//             'Get Departments Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message:
//                 'Failed to fetch departments'
//         });
//     }
// });

// router.post(process.env.DEPARTMENT_POST, checkTeacher, async (req, res) => {
//     try {

//         if (!req.files || !req.files.departmentPhoto) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Department photo is required'
//             });
//         }

//         const verify = req.userData
//         const photo = await cloudinary.uploader.upload(req.files.departmentPhoto.tempFilePath, { folder: 'college-info' })
//         const department = new departmentSchema({
//             departmentName: req.body.departmentName,
//             departmentHead: req.body.departmentHead,
//             departmentBatch: req.body.departmentBatch,
//             collegeCode: verify.collegeCode,
//             departmentPhotoUrl: photo.secure_url,
//             departmentPhotoId: photo.public_id
//         })

//         const data = await department.save()
//         return res.status(201).json({
//             success: true,
//             message:
//                 'Department created successfully',
//             department: data
//         });

//     }
//     catch (err) {
//         res.status(500).json({
//             error: err
//         })
//         console.log('something went wrong')
//         console.log(err)
//     }
// })

// router.put(process.env.DEPARTMENT_UPDATE, checkTeacher, async (req, res) => {
//     try {
//         const verify = req.userData
//         const findData = await departmentSchema.findOne({ _id: req.params._id })

//         if (!findData) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Department not found'
//             });
//         }

//         let departmentPhotoUrl = findData.departmentPhotoUrl
//         let departmentPhotoId = findData.departmentPhotoId
//         if (req.files && req.files.departmentPhoto) {
//             await cloudinary.uploader.destroy(findData.departmentPhotoId)
//             const photo = await cloudinary.uploader.upload(req.files.departmentPhoto.tempFilePath, { folder: "college-info" })
//             const data = {
//                 departmentName: req.body.departmentName,
//                 departmentHead: req.body.departmentHead,
//                 departmentBatch: req.body.departmentBatch,
//                 collegeCode: verify.collegeCode,
//                 departmentPhotoUrl: photo.secure_url,
//                 departmentPhotoId: photo.public_id
//             }

//             const newData = await departmentSchema.findOneAndUpdate({ _id: req.params._id }, data, { new: true })
//             return res.status(200).json({
//                 success: true,
//                 message:
//                     'Department updated successfully',
//                 department: newData
//             });
//         }
//         else {
//             const data = {
//                 departmentName: req.body.departmentName,
//                 departmentHead: req.body.departmentHead,
//                 departmentBatch: req.body.departmentBatch,
//                 collegeCode: verify.collegeCode,
//                 departmentPhotoUrl: departmentPhotoUrl,
//                 departmentPhotoId: departmentPhotoId
//             }

//             const newData = await departmentSchema.findOneAndUpdate({ _id: req.params._id }, data, { new: true })
//             return res.status(200).json({
//                 success: true,
//                 message:
//                     'Department updated successfully',
//                 department: newData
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

// router.delete(process.env.DEPARTMENT_DELETE, checkTeacher, async (req, res) => {
//     try {
//         const department =
//             await departmentSchema.findById(
//                 req.params._id
//             );

//         if (!department) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Department not found'
//             });
//         }

//         if (department.departmentPhotoId) {
//             await cloudinary.uploader.destroy(
//                 department.departmentPhotoId
//             );
//         }

//         await departmentSchema.findByIdAndDelete(
//             req.params._id
//         );

//         return res.status(200).json({
//             success: true,
//             message:
//                 'Department deleted successfully'
//         });

//     } catch (err) {
//         console.error(
//             'Delete Department Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message:
//                 'Failed to delete department'
//         });
//     }
// });

// module.exports = router




const express = require('express')
const router = express.Router()
const departmentSchema = require('../model/departmentModel')
const checkLogin = require('../middleWare/checkLogin')
const checkTeacher = require('../middleWare/checkTeacher')
const cloudinary = require('cloudinary').v2

require('dotenv').config({ quiet: true })

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
})

router.get(process.env.DEPARTMENT_GET, checkLogin, async (req, res) => {
    try {
        const data = await departmentSchema.findOne({ _id: req.params._id })
        res.status(200).json({
            msg: data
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

router.get(process.env.DEPARTMENT_GET_ALL, checkLogin, async (req, res) => {
    try {
        const verify = req.userData
        const data = await departmentSchema.find({ collegeCode: verify.collegeCode })
        res.status(200).json({
            departments: data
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

router.post(process.env.DEPARTMENT_POST, checkTeacher, async (req, res) => {
    try {
        const verify = req.userData
        const photo = await cloudinary.uploader.upload(req.files.departmentPhoto.tempFilePath, { folder: 'college-info' })
        const department = new departmentSchema({
            departmentName: req.body.departmentName,
            departmentHead: req.body.departmentHead,
            departmentBatch: req.body.departmentBatch,
            collegeCode: verify.collegeCode,
            departmentPhotoUrl: photo.secure_url,
            departmentPhotoId: photo.public_id
        })

        const data = await department.save()
        // console.log('data has been saved')
        res.status(200).json({
            msg: data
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

router.put(process.env.DEPARTMENT_UPDATE, checkTeacher, async (req, res) => {
    try {
        const verify = req.userData
        const findData = await departmentSchema.findOne({ _id: req.params._id })
        let departmentPhotoUrl = findData.departmentPhotoUrl
        let departmentPhotoId = findData.departmentPhotoId
        if (req.files && req.files.departmentPhoto) {
            await cloudinary.uploader.destroy(findData.departmentPhotoId)
            const photo = await cloudinary.uploader.upload(req.files.departmentPhoto.tempFilePath, { folder: "college-info" })
            const data = {
                departmentName: req.body.departmentName,
                departmentHead: req.body.departmentHead,
                departmentBatch: req.body.departmentBatch,
                collegeCode: verify.collegeCode,
                departmentPhotoUrl: photo.secure_url,
                departmentPhotoId: photo.public_id
            }

            const newData = await departmentSchema.findOneAndUpdate({ _id: req.params._id }, data, { new: true })
            res.status(200).json({
                msg: newData
            })
        }
        else {
            const data = {
                departmentName: req.body.departmentName,
                departmentHead: req.body.departmentHead,
                departmentBatch: req.body.departmentBatch,
                collegeCode: verify.collegeCode,
                departmentPhotoUrl: departmentPhotoUrl,
                departmentPhotoId: departmentPhotoId
            }

            const newData = await departmentSchema.findOneAndUpdate({ _id: req.params._id }, data, { new: true })
            res.status(200).json({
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

router.delete(process.env.DEPARTMENT_DELETE, checkTeacher, async (req, res) => {
    try {
        const findData = await departmentSchema.findOne({ _id: req.params._id })
        await cloudinary.uploader.destroy(findData.departmentPhotoId)
        await departmentSchema.deleteOne({ _id: req.params._id })
        res.status(200).json({
            msg: "department data has been deleted"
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