// const express = require('express')
// const router = express.Router()
// const studentSchema = require('../model/studentModel')
// const checkLogin = require("../middleWare/checkLogin")
// const checkTeacher = require("../middleWare/checkTeacher")
// const departmentSchema = require('../model/departmentModel')

// const cloudinary = require('cloudinary').v2

// require('dotenv').config({ quiet: true })

// cloudinary.config({
//     cloud_name: process.env.CLOUD_NAME,
//     api_key: process.env.API_KEY,
//     api_secret: process.env.API_SECRET
// })

// router.get(process.env.STUDENT_GET_ALL, checkLogin, async (req, res) => {
//     try {
//         const students = await studentSchema
//             .find({
//                 collegeCode: req.userData.collegeCode
//             })
//             .lean();

//         return res.status(200).json({
//             success: true,
//             message: 'Students fetched successfully',
//             students
//         });

//     } catch (err) {
//         console.error('Get All Students Error:', err.message);

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to fetch students'
//         });
//     }
// });

// router.get(process.env.STUDENT_GET_BY_BATCH, checkLogin, async (req, res) => {
//     try {
//         const students = await studentSchema
//             .find({
//                 collegeCode: req.userData.collegeCode,
//                 studentBranch: req.params.department,
//                 studentBatch: req.params.batch
//             })
//             .lean();

//         return res.status(200).json({
//             success: true,
//             message: 'Students fetched successfully',
//             students
//         });

//     } catch (err) {
//         console.error('Get Batch Students Error:', err.message);

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to fetch students'
//         });
//     }
// });

// router.get(process.env.STUDENT_GET, checkLogin, async (req, res) => {
//     try {
//         const student = await studentSchema
//             .findById(req.params._id)
//             .lean();

//         if (!student) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Student not found'
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             message: 'Student fetched successfully',
//             student
//         });

//     } catch (err) {
//         console.error('Get Student Error:', err.message);

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to fetch student'
//         });
//     }
// });

// router.post(process.env.STUDENT_POST, checkTeacher, async (req, res) => {
//     try {
//         if (!req.files || !req.files.studentPhoto) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Student photo is required'
//             });
//         }

//         const photo = await cloudinary.uploader.upload(
//             req.files.studentPhoto.tempFilePath,
//             {
//                 folder: 'college-info'
//             }
//         );

//         const student = await studentSchema.create({
//             studentName: req.body.studentName,
//             studentBranch: req.body.studentBranch,
//             studentFatherName: req.body.studentFatherName,
//             studentMotherName: req.body.studentMotherName,
//             studentBranchHead: req.body.studentBranchHead,
//             studentYear: req.body.studentYear,
//             studentSemester: req.body.studentSemester,
//             studentBatch: req.body.studentBatch,
//             studentPhone: req.body.studentPhone,
//             studentEmail: req.body.studentEmail,
//             studentAddress: req.body.studentAddress,
//             studentRegisterationNumber:
//                 req.body.studentRegisterationNumber,
//             studentPhotoUrl: photo.secure_url,
//             studentPhotoId: photo.public_id,
//             collegeCode: req.userData.collegeCode,
//             studentLastSchool: req.body.studentLastSchool
//         });

//         return res.status(201).json({
//             success: true,
//             message: 'Student created successfully',
//             student
//         });

//     } catch (err) {
//         console.error('Create Student Error:', err.message);

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to create student'
//         });
//     }
// });

// router.put(process.env.STUDENT_UPDATE, checkTeacher, async (req, res) => {
//     try {
//         const existingStudent =
//             await studentSchema.findById(req.params._id);

//         if (!existingStudent) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Student not found'
//             });
//         }

//         let studentPhotoUrl =
//             existingStudent.studentPhotoUrl;

//         let studentPhotoId =
//             existingStudent.studentPhotoId;

//         if (req.files && req.files.studentPhoto) {
//             await cloudinary.uploader.destroy(
//                 existingStudent.studentPhotoId
//             );

//             const uploadedPhoto =
//                 await cloudinary.uploader.upload(
//                     req.files.studentPhoto.tempFilePath,
//                     {
//                         folder: 'college-info'
//                     }
//                 );

//             studentPhotoUrl =
//                 uploadedPhoto.secure_url;

//             studentPhotoId =
//                 uploadedPhoto.public_id;
//         }

//         const updatedStudent =
//             await studentSchema.findByIdAndUpdate(
//                 req.params._id,
//                 {
//                     studentName: req.body.studentName,
//                     studentBranch: req.body.studentBranch,
//                     studentBranchHead: req.body.studentBranchHead,
//                     studentFatherName: req.body.studentFatherName,
//                     studentMotherName: req.body.studentMotherName,
//                     studentYear: req.body.studentYear,
//                     studentSemester: req.body.studentSemester,
//                     studentBatch: req.body.studentBatch,
//                     studentPhone: req.body.studentPhone,
//                     studentEmail: req.body.studentEmail,
//                     studentAddress: req.body.studentAddress,
//                     studentRegisterationNumber:
//                         req.body.studentRegisterationNumber,
//                     studentPhotoUrl,
//                     studentPhotoId,
//                     studentLastSchool:
//                         req.body.studentLastSchool
//                 },
//                 {
//                     new: true
//                 }
//             );

//         return res.status(200).json({
//             success: true,
//             message: 'Student updated successfully',
//             student: updatedStudent
//         });

//     } catch (err) {
//         console.error('Update Student Error:', err.message);

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to update student'
//         });
//     }
// });

// router.delete(process.env.STUDENT_DELETE, checkTeacher, async (req, res) => {
//     try {
//         const student = await studentSchema.findById(req.params._id);

//         if (!student) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Student not found'
//             });
//         }

//         if (student.studentPhotoId) {
//             await cloudinary.uploader.destroy(
//                 student.studentPhotoId
//             );
//         }

//         await studentSchema.findByIdAndDelete(
//             req.params._id
//         );

//         return res.status(200).json({
//             success: true,
//             message: 'Student deleted successfully'
//         });

//     } catch (err) {
//         console.error(
//             'Delete Student Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to delete student'
//         });
//     }
// });

// router.delete(
//     process.env.STUDENT_DELETE_BY_BATCH,
//     checkTeacher,
//     async (req, res) => {
//         try {
//             const students = await studentSchema.find({
//                 collegeCode: req.userData.collegeCode,
//                 studentBranch: req.params.department,
//                 studentBatch: req.params.batch
//             });

//             if (students.length === 0) {
//                 return res.status(404).json({
//                     success: false,
//                     message: 'No students found'
//                 });
//             }

//             await Promise.all(
//                 students.map((student) => {
//                     if (student.studentPhotoId) {
//                         return cloudinary.uploader.destroy(
//                             student.studentPhotoId
//                         );
//                     }
//                 })
//             );

//             const result =
//                 await studentSchema.deleteMany({
//                     collegeCode:
//                         req.userData.collegeCode,
//                     studentBranch:
//                         req.params.department,
//                     studentBatch:
//                         req.params.batch
//                 });

//             return res.status(200).json({
//                 success: true,
//                 message:
//                     'Students deleted successfully',
//                 deletedCount: result.deletedCount
//             });

//         } catch (err) {
//             console.error(
//                 'Delete Batch Error:',
//                 err.message
//             );

//             return res.status(500).json({
//                 success: false,
//                 message:
//                     'Failed to delete students'
//             });
//         }
//     }
// );


// module.exports = router




const express = require('express')
const router = express.Router()
const studentSchema = require('../model/studentModel')
const checkLogin = require("../middleWare/checkLogin")
const checkTeacher = require("../middleWare/checkTeacher")
const departmentSchema = require('../model/departmentModel')

const cloudinary = require('cloudinary').v2

require('dotenv').config({ quiet: true })

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
})

router.get(process.env.STUDENT_GET_ALL, checkLogin, async (req, res) => {
    try {
        const verify = req.userData
        const data = await studentSchema.find({ collegeCode: verify.collegeCode })
        res.status(200).json({
            msg: "all students",
            students: data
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

router.get(process.env.STUDENT_GET_BY_BATCH, checkLogin, async (req, res) => {
    try {
        const verify = req.userData
        const data = await studentSchema.find({ collegeCode: verify.collegeCode, studentBranch: req.params.department, studentBatch: req.params.batch })
        res.status(200).json({
            msg: "all students",
            students: data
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

router.get(process.env.STUDENT_GET, checkLogin, async (req, res) => {
    try {
        const data = await studentSchema.findOne({ _id: req.params._id })
        console.log("data has arrieved")
        res.status(200).json({
            msg: "student data",
            data: data,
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

router.post(process.env.STUDENT_POST, checkTeacher, async (req, res) => {
    try {
        const verify = (req.userData)
        // console.log(verify)
        const photo = await cloudinary.uploader.upload(req.files.studentPhoto.tempFilePath, { folder: "college-info" })
        const student = new studentSchema({
            studentName: req.body.studentName,
            studentBranch: req.body.studentBranch,
            studentFatherName: req.body.studentFatherName,
            studentMotherName: req.body.studentMotherName,
            studentBranchHead: req.body.studentBranchHead,
            studentYear: req.body.studentYear,
            studentSemester: req.body.studentSemester,
            studentBatch: req.body.studentBatch,
            studentPhone: req.body.studentPhone,
            studentEmail: req.body.studentEmail,
            studentAddress: req.body.studentAddress,
            studentRegisterationNumber: req.body.studentRegisterationNumber,
            studentPhotoUrl: photo.secure_url,
            studentPhotoId: photo.public_id,
            collegeCode: verify.collegeCode,
            studentLastSchool: req.body.studentLastSchool,
        })
        const data = await student.save()
        // console.log("data has been saved")
        res.status(200).json({
            msg: "new student",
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

router.put(process.env.STUDENT_UPDATE, checkTeacher, async (req, res) => {
    try {
        const verify = req.userData
        const findData = await studentSchema.findOne({ _id: req.params._id })
        let studentPhotoUrl = findData.studentPhotoUrl
        let studentPhotoId = findData.studentPhotoId
        // console.log(req.files)
        if (req.files && req.files.studentPhoto) {
            await cloudinary.uploader.destroy(findData.studentPhotoId)
            const updatedPhoto = await cloudinary.uploader.upload(req.files.studentPhoto.tempFilePath, { folder: "college-info" })
            const data = {
                studentName: req.body.studentName,
                studentBranch: req.body.studentBranch,
                studentBranchHead: req.body.studentBranchHead,
                studentFatherName: req.body.studentFatherName,
                studentMotherName: req.body.studentMotherName,
                studentYear: req.body.studentYear,
                studentSemester: req.body.studentSemester,
                studentBatch: req.body.studentBatch,
                studentPhone: req.body.studentPhone,
                studentEmail: req.body.studentEmail,
                studentAddress: req.body.studentAddress,
                studentRegisterationNumber: req.body.studentRegisterationNumber,
                studentPhotoUrl: updatedPhoto.secure_url,
                studentPhotoId: updatedPhoto.public_id,
                studentLastSchool: req.body.studentLastSchool,
            }

            const newData = await studentSchema.findOneAndUpdate({ _id: req.params._id }, data, { new: true })
            res.status(200).json({
                msg: "data has been updated",
                Data: newData
            })
        }
        else {
            const data = {
                studentName: req.body.studentName,
                studentBranch: req.body.studentBranch,
                studentBranchHead: req.body.studentBranchHead,
                studentFatherName: req.body.studentFatherName,
                studentMotherName: req.body.studentMotherName,
                studentYear: req.body.studentYear,
                studentSemester: req.body.studentSemester,
                studentBatch: req.body.studentBatch,
                studentPhone: req.body.studentPhone,
                studentEmail: req.body.studentEmail,
                studentAddress: req.body.studentAddress,
                studentRegisterationNumber: req.body.studentRegisterationNumber,
                studentPhotoUrl: studentPhotoUrl,
                studentPhotoId: studentPhotoId,
                studentLastSchool: req.body.studentLastSchool,
            }

            const newData = await studentSchema.findOneAndUpdate({ _id: req.params._id }, data, { new: true })
            res.status(200).json({
                msg: "data has been updated",
                Data: newData
            })
        }
    }
    catch (err) {
        console.log('something went wrong in the update request')
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})

router.delete(process.env.STUDENT_DELETE, checkTeacher, async (req, res) => {
    try {
        const verify = req.userData
        const findData = await studentSchema.findOne({ _id: req.params._id })
        await cloudinary.uploader.destroy(findData.studentPhotoId)
        await studentSchema.findOneAndDelete({ _id: req.params._id })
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

router.delete(process.env.STUDENT_DELETE_BY_BATCH, checkTeacher, async (req, res) => {
    try {
        const verify = req.userData

        // 🔥 Find all students
        const data =
            await studentSchema.find({
                collegeCode: verify.collegeCode,
                studentBranch: req.params.department,
                studentBatch: req.params.batch
            })

        // 🔥 Delete all photos from cloudinary
        for (const student of data) {
            if (student.studentPhotoId) {
                await cloudinary.uploader.destroy(
                    student.studentPhotoId
                )
            }
        }

        // 🔥 Delete all students
        await studentSchema.deleteMany({
            collegeCode: verify.collegeCode,
            studentBranch: req.params.department,
            studentBatch: req.params.batch
        })

        res.status(200).json({
            msg:
                "All students deleted successfully"
        })
    }

    catch (err) {
        console.log("something went wrong in delete many")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
}
)


module.exports = router