// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema(
//     {
//         email: {
//             type: String,
//             required: true,
//             trim: true,
//             lowercase: true,
//             unique: true
//         },

//         password: {
//             type: String,
//             required: true
//         },

//         role: {
//             type: String,
//             enum: [
//                 'principal',
//                 'teacher',
//                 'student'
//             ],
//             default: 'student'
//         },

//         otp: {
//             type: String,
//             default: null
//         },

//         otpExpiry: {
//             type: Date,
//             default: null
//         }
//     },
//     {
//         timestamps: true
//     }
// );

// module.exports = mongoose.model(
//     'user',
//     userSchema
// );



const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    email: { type: String, required: true },

    password: { type: String, required: true },

    role: {
        type: String,
        enum: ['principal', 'teacher', 'student'],
        default: 'student'
    },

    otp: {
        type: String,
        default: null
    },

    otpExpiry: {
        type: Date,
        default: null
    }
})

module.exports = mongoose.model('user', userSchema)