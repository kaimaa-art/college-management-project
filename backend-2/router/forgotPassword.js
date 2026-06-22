// const express = require('express');
// const router = express.Router();

// const userSchema = require('../model/userModel');
// const nodemailer = require('nodemailer');
// const bcrypt = require('bcrypt');

// require('dotenv').config({ quiet: true });

// const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//         user: process.env.EMAIL,
//         pass: process.env.EMAIL_PASS
//     }
// });

// // SEND OTP
// router.post('/send-otp', async (req, res) => {
//     try {
//         const { email } = req.body;

//         if (!email) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Email is required'
//             });
//         }

//         const user = await userSchema.findOne({ email });

//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Email doesn't exist"
//             });
//         }

//         const otp = Math.floor(
//             100000 + Math.random() * 900000
//         ).toString();

//         user.otp = otp;
//         user.otpExpiry = new Date(
//             Date.now() + 5 * 60 * 1000
//         );

//         await user.save();

//         await transporter.sendMail({
//             from: process.env.EMAIL,
//             to: email,
//             subject: 'Password Reset OTP',
//             html: `
//                 <h2>Password Reset OTP</h2>
//                 <p>Your OTP is:</p>
//                 <h1>${otp}</h1>
//                 <p>This OTP will expire in 5 minutes.</p>
//             `
//         });

//         return res.status(200).json({
//             success: true,
//             message: 'OTP sent successfully'
//         });

//     } catch (err) {
//         console.error(
//             'Send OTP Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to send OTP'
//         });
//     }
// });

// // VERIFY OTP
// router.post('/verify-otp', async (req, res) => {
//     try {
//         const { email, otp } = req.body;

//         if (!email || !otp) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Email and OTP are required'
//             });
//         }

//         const user = await userSchema.findOne({ email });

//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'User not found'
//             });
//         }

//         if (user.otp !== otp) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'Invalid OTP'
//             });
//         }

//         if (
//             !user.otpExpiry ||
//             new Date() > user.otpExpiry
//         ) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'OTP expired'
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             message: 'OTP verified successfully'
//         });

//     } catch (err) {
//         console.error(
//             'Verify OTP Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to verify OTP'
//         });
//     }
// });

// // RESET PASSWORD
// router.post('/reset-password', async (req, res) => {
//     try {
//         const {
//             email,
//             otp,
//             password
//         } = req.body;

//         if (!email || !otp || !password) {
//             return res.status(400).json({
//                 success: false,
//                 message:
//                     'Email, OTP and password are required'
//             });
//         }

//         const user = await userSchema.findOne({ email });

//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'User not found'
//             });
//         }

//         if (user.otp !== otp) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'Invalid OTP'
//             });
//         }

//         if (
//             !user.otpExpiry ||
//             new Date() > user.otpExpiry
//         ) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'OTP expired'
//             });
//         }

//         const hashedPassword = await bcrypt.hash(
//             password,
//             10
//         );

//         user.password = hashedPassword;
//         user.otp = null;
//         user.otpExpiry = null;

//         await user.save();

//         return res.status(200).json({
//             success: true,
//             message: 'Password updated successfully'
//         });

//     } catch (err) {
//         console.error(
//             'Reset Password Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to reset password'
//         });
//     }
// });

// module.exports = router;






const express = require("express")
const router = express.Router()

const userSchema = require("../model/userModel")
const nodemailer = require("nodemailer")

const bcrypt = require("bcrypt")

require("dotenv").config({ quiet: true })

router.post("/send-otp", async (req, res) => {

    try {

        const checkUser = await userSchema.findOne({
            email: req.body.email
        })

        if (!checkUser) {
            return res.status(404).json({
                msg: "email doesn't exist, please enter valid email"
            })
        }

        const otp = Math.floor(
            100000 + Math.random() * 900000
        ).toString()

        const otpExpiry = new Date(
            Date.now() + 5 * 60 * 1000
        )

        checkUser.otp = otp
        checkUser.otpExpiry = otpExpiry

        await checkUser.save()

        const transporter = nodemailer.createTransport({

            service: "gmail",

            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASS
            }
        })

        const mailOptions = {

            from: process.env.EMAIL,

            to: req.body.email,

            subject: "Password Reset OTP",

            html: `
        <h2>Password Reset OTP</h2>

        <p>Your OTP is:</p>

        <h1>${otp}</h1>

        <p>This OTP will expire in 5 minutes.</p>
    `
        }

        await transporter.sendMail(mailOptions)

        res.status(200).json({
            msg: "OTP generated successfully"
        })

    }

    catch (err) {

        console.log("something went wrong in send otp")
        console.log(err)

        res.status(500).json({
            error: err
        })
    }
})

router.post("/verify-otp", async (req, res) => {

    try {

        const user = await userSchema.findOne({
            email: req.body.email
        })

        if (!user) {
            return res.status(404).json({
                msg: "User not found"
            })
        }

        if (user.otp !== req.body.otp) {
            return res.status(401).json({
                msg: "Invalid OTP"
            })
        }

        if (new Date() > user.otpExpiry) {
            return res.status(401).json({
                msg: "OTP Expired"
            })
        }

        res.status(200).json({
            msg: "OTP Verified Successfully"
        })

    }

    catch (err) {

        console.log("something went wrong in verify otp")
        console.log(err)

        res.status(500).json({
            error: err
        })
    }
})

router.post("/reset-password", async (req, res) => {

    try {

        const user = await userSchema.findOne({
            email: req.body.email
        })

        if (!user) {
            return res.status(404).json({
                msg: "User not found"
            })
        }

        const hashPassword = await bcrypt.hash(
            req.body.password,
            10
        )

        user.password = hashPassword
        user.otp = null
        user.otpExpiry = null

        await user.save()

        res.status(200).json({
            msg: "Password updated successfully"
        })

    }

    catch (err) {

        console.log("something went wrong in reset password")
        console.log(err)

        res.status(500).json({
            error: err
        })
    }
})

module.exports = router



// const express = require('express');
// const router = express.Router();

// const userSchema = require('../model/userModel');
// const nodemailer = require('nodemailer');
// const bcrypt = require('bcrypt');

// require('dotenv').config({ quiet: true });

// const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//         user: process.env.EMAIL,
//         pass: process.env.EMAIL_PASS
//     }
// });

// // SEND OTP
// router.post('/send-otp', async (req, res) => {
//     try {
//         const { email } = req.body;

//         if (!email) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Email is required'
//             });
//         }

//         const user = await userSchema.findOne({ email });

//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Email doesn't exist"
//             });
//         }

//         const otp = Math.floor(
//             100000 + Math.random() * 900000
//         ).toString();

//         user.otp = otp;
//         user.otpExpiry = new Date(
//             Date.now() + 5 * 60 * 1000
//         );

//         await user.save();

//         await transporter.sendMail({
//             from: process.env.EMAIL,
//             to: email,
//             subject: 'Password Reset OTP',
//             html: `
//                 <h2>Password Reset OTP</h2>
//                 <p>Your OTP is:</p>
//                 <h1>${otp}</h1>
//                 <p>This OTP will expire in 5 minutes.</p>
//             `
//         });

//         return res.status(200).json({
//             success: true,
//             message: 'OTP sent successfully'
//         });

//     } catch (err) {
//         console.error(
//             'Send OTP Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to send OTP'
//         });
//     }
// });

// // VERIFY OTP
// router.post('/verify-otp', async (req, res) => {
//     try {
//         const { email, otp } = req.body;

//         if (!email || !otp) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Email and OTP are required'
//             });
//         }

//         const user = await userSchema.findOne({ email });

//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'User not found'
//             });
//         }

//         if (user.otp !== otp) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'Invalid OTP'
//             });
//         }

//         if (
//             !user.otpExpiry ||
//             new Date() > user.otpExpiry
//         ) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'OTP expired'
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             message: 'OTP verified successfully'
//         });

//     } catch (err) {
//         console.error(
//             'Verify OTP Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to verify OTP'
//         });
//     }
// });

// // RESET PASSWORD
// router.post('/reset-password', async (req, res) => {
//     try {
//         const {
//             email,
//             otp,
//             password
//         } = req.body;

//         if (!email || !otp || !password) {
//             return res.status(400).json({
//                 success: false,
//                 message:
//                     'Email, OTP and password are required'
//             });
//         }

//         const user = await userSchema.findOne({ email });

//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'User not found'
//             });
//         }

//         if (user.otp !== otp) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'Invalid OTP'
//             });
//         }

//         if (
//             !user.otpExpiry ||
//             new Date() > user.otpExpiry
//         ) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'OTP expired'
//             });
//         }

//         const hashedPassword = await bcrypt.hash(
//             password,
//             10
//         );

//         user.password = hashedPassword;
//         user.otp = null;
//         user.otpExpiry = null;

//         await user.save();

//         return res.status(200).json({
//             success: true,
//             message: 'Password updated successfully'
//         });

//     } catch (err) {
//         console.error(
//             'Reset Password Error:',
//             err.message
//         );

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to reset password'
//         });
//     }
// });

// module.exports = router;