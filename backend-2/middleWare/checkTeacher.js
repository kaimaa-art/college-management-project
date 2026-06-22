// const jwt = require('jsonwebtoken');

// require('dotenv').config({ quiet: true });

// const checkTeacher = (req, res, next) => {
//     try {
//         const authHeader = req.headers.authorization;

//         if (!authHeader || !authHeader.startsWith('Bearer ')) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'Authorization token required'
//             });
//         }

//         const token = authHeader.split(' ')[1];

//         const decoded = jwt.verify(
//             token,
//             process.env.SECRATE_KEY
//         );

//         req.userData = decoded;

//         if (
//             decoded.role !== 'teacher' &&
//             decoded.role !== 'principal'
//         ) {
//             return res.status(403).json({
//                 success: false,
//                 message:
//                     'Access denied. Only teacher or principal can perform this action.'
//             });
//         }

//         next();

//     } catch (err) {
//         console.error(
//             'Teacher Authorization Error:',
//             err.message
//         );

//         return res.status(401).json({
//             success: false,
//             message: 'Invalid or expired token'
//         });
//     }
// };

// module.exports = checkTeacher;












const jwt = require('jsonwebtoken')

require('dotenv').config({ quiet: true })

const data = async (req, res, next) => {
    try {
        const verify = await jwt.verify(req.headers.authorization.split(" ")[1], process.env.SECRATE_KEY)
        if (!verify) {
            return res.status(401).json({ error: "Token not provided" })
        }
        req.userData = verify
        if (verify.role != 'teacher' && verify.role != 'principal') {
            return res.status(406).json({
                msg: "access denied because you are not a teacher or principal"
            })
        }
        next()
    }
    catch (err) {
        console.log("something went wrong in the checkTeacher")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
}

module.exports = data