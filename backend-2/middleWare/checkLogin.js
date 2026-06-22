// const jwt = require('jsonwebtoken');

// require('dotenv').config({ quiet: true });

// const checkLogin = (req, res, next) => {
//     try {
//         const authHeader = req.headers.authorization;

//         if (!authHeader || !authHeader.startsWith('Bearer ')) {
//             return res.status(401).json({
//                 success: false,
//                 message: 'Authorization token required'
//             });
//         }

//         const token = authHeader.split(' ')[1];

//         console.log("Auth Header:", authHeader);
//         console.log("Token:", token);

//         const decoded = jwt.verify(
//             token,
//             process.env.SECRATE_KEY
//         );

//         req.userData = decoded;

//         next();

//     } catch (err) {
//         console.error('Authentication Error:', err.message);

//         return res.status(401).json({
//             success: false,
//             message: 'Invalid or expired token'
//         });
//     }
// };

// module.exports = checkLogin;







const jwt = require('jsonwebtoken')

require('dotenv').config({ quiet: true })

const data = async (req, res, next) => {
    try {
        // console.log(req.headers.authorization)
        const verify = await jwt.verify(req.headers.authorization.split(" ")[1], process.env.SECRATE_KEY)
        // console.log(verify)
        if (!verify || verify == 0) {
            return res.status(401).json({ error: "Token not provided" })
        }
        req.userData = verify
        next()
    }
    catch (err) {
        console.log("something went wrong in the checkLogin")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
}

module.exports = data