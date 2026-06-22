const express = require('express')
const app = express()
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
const cors = require('cors')
const fileUpload = require('express-fileupload')
const departmentRoute = require("./router/department")
const facaltyRoute = require('./router/facalty')
const studentRoute = require('./router/student')
const collegeRoute = require('./router/college')
const userRoute = require('./router/user')
const feeChartRoute = require('./router/feeChart')
const resultRoute = require('./router/result')
const occationRoute = require('./router/occations')

const querieRoute = require('./router/querie')
const forgotPassword = require('./router/forgotPassword')

require('dotenv').config({ quiet: true })

const DataBase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_DB_URL)
        console.log('connected to the data base')
    }
    catch (err) {
        console.log('something went wrong in data base connectivity')
        console.log(err)
    }
}

DataBase()

app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: '/tmp/'
}));

app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())

app.use(cors())


app.use('/college', collegeRoute)
app.use('/department', departmentRoute)
app.use('/facalty', facaltyRoute)
app.use('/student', studentRoute)
app.use('/auth', userRoute)
app.use('/feeChart', feeChartRoute)
app.use('/result', resultRoute)
app.use('/occation', occationRoute)

app.use('/querie', querieRoute)
app.use('/forgotPassword', forgotPassword)

module.exports = app




// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const fileUpload = require('express-fileupload');

// require('dotenv').config({ quiet: true });

// const departmentRoute = require('./router/department');
// const facaltyRoute = require('./router/facalty');
// const studentRoute = require('./router/student');
// const collegeRoute = require('./router/college');
// const userRoute = require('./router/user');
// const feeChartRoute = require('./router/feeChart');
// const resultRoute = require('./router/result');
// const occationRoute = require('./router/occations');
// const querieRoute = require('./router/querie');
// const forgotPassword = require('./router/forgotPassword');

// const app = express();

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_DB_URL);
//         console.log('✅ MongoDB Connected Successfully');
//     } catch (err) {
//         console.error('❌ Database Connection Error:', err.message);
//     }
// };

// connectDB();

// app.use(
//     fileUpload({
//         useTempFiles: true,
//         tempFileDir: '/tmp/',
//     })
// );

// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());

// app.use(cors());

// app.get('/', (req, res) => {
//     res.status(200).json({
//         success: true,
//         message: 'Toofani Campus ERP API Running',
//     });
// });

// app.use('/college', collegeRoute);
// app.use('/department', departmentRoute);
// app.use('/facalty', facaltyRoute);
// app.use('/student', studentRoute);
// app.use('/auth', userRoute);
// app.use('/feeChart', feeChartRoute);
// app.use('/result', resultRoute);
// app.use('/occation', occationRoute);
// app.use('/querie', querieRoute);
// app.use('/forgotPassword', forgotPassword);

// module.exports = app;