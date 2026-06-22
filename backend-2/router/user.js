// const express = require('express');
// const router = express.Router();
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const userSchema = require('../model/userModel');

// require('dotenv').config({ quiet: true });

// // SIGNUP
// router.post(process.env.USER_SIGNUP, async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         if (!email || !password) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Email and password are required'
//             });
//         }

//         const existingUser = await userSchema.findOne({ email });

//         if (existingUser) {
//             return res.status(409).json({
//                 success: false,
//                 message: 'Email already exists'
//             });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);

//         let role = 'student';

//         if (email.includes('620129')) {
//             role = 'teacher';
//         }

//         if (email.includes('790390')) {
//             role = 'principal';
//         }

//         const user = await userSchema.create({
//             email,
//             password: hashedPassword,
//             role
//         });

//         return res.status(201).json({
//             success: true,
//             message: 'User registered successfully',
//             user: {
//                 id: user._id,
//                 email: user.email,
//                 role: user.role
//             }
//         });

//     } catch (err) {
//         console.error('Signup Error:', err);

//         return res.status(500).json({
//             success: false,
//             message: 'Internal server error'
//         });
//     }
// });

// // LOGIN
// router.post(process.env.USER_LOGIN, async (req, res) => {
//     try {
//         const { email, password, collegeCode } = req.body;

//         if (!email || !password) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Email and password are required'
//             });
//         }

//         const user = await userSchema.findOne({ email });

//         if (!user) {
//             return res.status(401).json({
//                 success: false,
//                 message: "User doesn't exist"
//             });
//         }

//         const isPasswordValid = await bcrypt.compare(
//             password,
//             user.password
//         );

//         if (!isPasswordValid) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'Invalid password'
//             });
//         }

//         const token = jwt.sign(
//             {
//                 id: user._id,
//                 email: user.email,
//                 role: user.role,
//                 collegeCode
//             },
//             process.env.SECRATE_KEY,
//             {
//                 expiresIn: '3h'
//             }
//         );

//         return res.status(200).json({
//             success: true,
//             message: 'Login successful',
//             user: {
//                 id: user._id,
//                 email: user.email,
//                 role: user.role,
//                 collegeCode
//             },
//             token
//         });

//     } catch (err) {
//         console.error('Login Error:', err);

//         return res.status(500).json({
//             success: false,
//             message: 'Internal server error'
//         });
//     }
// });

// module.exports = router;










const express = require('express')
const router = express.Router()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const userSchema = require('../model/userModel')

require('dotenv').config({ quiet: true })

router.post(process.env.USER_SIGNUP, async (req, res) => {
    try {
        const users = await userSchema.find({ email: req.body.email })
        // console.log("1")
        if (users.length > 0) {
            // console.log("hellow")
            return res.status(409).json({
                msg: 'email already exist'
            })
        }
        // console.log("2")
        const hashCode = await bcrypt.hash(req.body.password, 10)
        let role = 'student'
        if (req.body.email.includes("620129")) {
            role = "teacher"
        }
        if (req.body.email.includes("790390")) {
            role = "principal"
        }
        // console.log("3")

        const user = new userSchema({
            email: req.body.email,
            password: hashCode,
            role: role
        })
        const data = await user.save()
        res.status(200).json({
            congrates: "user saved",
            msg: data
        })
        // console.log("4")
    }
    catch (err) {
        console.log("something went wrong in the sign up request")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})

router.post(process.env.USER_LOGIN, async (req, res) => {
    try {
        const checkMail = await userSchema.find({ email: req.body.email })
        if (checkMail.length == 0) {
            return res.status(401).json({
                msg: "user doesn't exist"
            })
        }
        const checkPass = await bcrypt.compare(req.body.password, checkMail[0].password)
        if (!checkPass) {
            return res.status(409).json({
                msg: "invalid password"
            })
        }
        const token = await jwt.sign({
            id: checkMail[0]._id,
            email: checkMail[0].email,
            role: checkMail[0].role,
            collegeCode: req.body.collegeCode
        },
            'college info',
            {
                expiresIn: '3hr'
            }
        )
        res.status(200).json({
            msg: "congrates you are loggedin",
            ID: checkMail[0]._id,
            Email: checkMail[0].email,
            Role: checkMail[0].role,
            College_Code: req.body.collegeCode,
            Token: token
        })
    }
    catch (err) {
        console.log("something went wrong in the login request")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})

module.exports = router