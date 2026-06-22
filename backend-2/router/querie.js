// const express = require('express');
// const router = express.Router();

// const collegeModel = require('../model/collegeModel');
// const checkLogin = require('../middleWare/checkLogin');

// const nodemailer = require('nodemailer');

// require('dotenv').config({ quiet: true });

// const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//         user: process.env.EMAIL,
//         pass: process.env.EMAIL_PASS
//     }
// });

// router.post(
//     process.env.QUERIE_POST,
//     checkLogin,
//     async (req, res) => {
//         try {
//             const { query } = req.body;

//             if (!query || !query.trim()) {
//                 return res.status(400).json({
//                     success: false,
//                     message: 'Query is required'
//                 });
//             }

//             const verify = req.userData;

//             if (!verify.email) {
//                 return res.status(400).json({
//                     success: false,
//                     message: 'User email not found'
//                 });
//             }

//             const college =
//                 await collegeModel.findOne({
//                     collegeCode:
//                         verify.collegeCode
//                 });

//             if (!college) {
//                 return res.status(404).json({
//                     success: false,
//                     message: 'College not found'
//                 });
//             }

//             const mailOptions = {
//                 from: process.env.EMAIL,

//                 to: college.collegeEmail,

//                 replyTo: verify.email,

//                 subject: 'New Query From Website',

//                 html: `
//                     <h2>New Query</h2>

//                     <p>
//                         <b>User Email:</b>
//                         ${verify.email}
//                     </p>

//                     <p>
//                         <b>Query:</b>
//                     </p>

//                     <p>${query}</p>
//                 `
//             };

//             await transporter.sendMail(
//                 mailOptions
//             );

//             return res.status(200).json({
//                 success: true,
//                 message:
//                     'Query sent successfully'
//             });

//         } catch (err) {
//             console.error(
//                 'Query Route Error:',
//                 err.message
//             );

//             return res.status(500).json({
//                 success: false,
//                 message:
//                     'Failed to send query'
//             });
//         }
//     }
// );

// module.exports = router;




const express = require("express")
const router = express.Router()
const collegeModel = require('../model/collegeModel')
const checkLogin = require('../middleWare/checkLogin')

const nodemailer = require("nodemailer")

require("dotenv").config({ quiet: true })

router.post(process.env.QUERIE_POST, checkLogin, async (req, res) => {

    try {
        const verify = req.userData

        if (!verify.email) {
            return res.status(400).json({
                msg: "User email not found"
            })
        }

        const data = await collegeModel.findOne({ collegeCode: verify.collegeCode })

        if (!data) {
            return res.status(404).json({
                msg: "College not found"
            })
        }

        const transporter = nodemailer.createTransport({

            service: "gmail",

            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASS
            }
        })
        const mailOptions = {

            from: process.env.EMAIL,

            to: data.collegeEmail,

            replyTo: verify.email,

            subject: "New Query From Website",

            html: `
                   <h2>New Query</h2>
                   
                   <p><b>User Email:</b> ${verify.email}</p>
                   
                   <p><b>Query:</b></p>
                   
                   <p>${req.body.query}</p>
                `
        }

        await transporter.sendMail(mailOptions)

        res.status(200).json({
            msg: "query sent successfully"
        })

    }

    catch (err) {

        console.log("something went wrong in query route")
        console.log(err)

        res.status(500).json({
            error: err
        })
    }
})

module.exports = router