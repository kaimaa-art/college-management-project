// const jwt = require('jsonwebtoken')

// require('dotenv').config({ quiet: true })

// const data = async (req, res, next) => {
//     try {
//         const verify = await jwt.verify(req.headers.authorization.split(" ")[1], process.env.SECRATE_KEY)
//         if (!verify) {
//             return res.status(401).json({ error: "Token not provided" })
//         }
//         req.userData = verify
//         if (verify.role != 'principal') {
//             return res.status(406).json({
//                 msg: "access denied because you are not principal"
//             })
//         }
//         next()
//     }
//     catch (err) {
//         console.log("something went wrong in the checkPrincipal")
//         console.log(err)
//         res.status(500).json({
//             error: err
//         })
//     }
// }

// module.exports = data





const jwt = require('jsonwebtoken')

require('dotenv').config({ quiet: true })

const data = async (req, res, next) => {
    try {
        const verify = await jwt.verify(req.headers.authorization.split(" ")[1], process.env.SECRATE_KEY)
        if (!verify) {
            return res.status(401).json({ error: "Token not provided" })
        }
        req.userData = verify
        if (verify.role != 'principal') {
            return res.status(406).json({
                msg: "access denied because you are not principal"
            })
        }
        next()
    }
    catch (err) {
        console.log("something went wrong in the checkPrincipal")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
}

module.exports = data