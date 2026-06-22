const express = require('express')
const router = express.Router()
const collegeSchema = require('../model/collegeModel')
const checkLogin = require("../middleWare/checkLogin")
const checkPrincipal = require("../middleWare/checkPrincipal")

const cloudinary = require('cloudinary').v2

require('dotenv').config({ quiet: true })

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
})

router.get(process.env.COLLEGE_GET, checkLogin, async (req, res) => {
    try {
        const verify = req.userData
        const data = await collegeSchema.findOne({ collegeCode: verify.collegeCode })
        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'College not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: data
        });
    }
    catch (err) {
        console.log("something went wrong in the get by id request")
        console.log(err)
        res.status(500).json({
            error: err.message
        })
    }
})

router.post(process.env.COLLEGE_POST, checkPrincipal, async (req, res) => {
    try {
        const verify = req.userData

        const [
            collegeLogo,
            collegePhoto1,
            collegePhoto2,
            collegePhoto3,
            principalPhoto,
            eventPhoto,
            sportPhoto,
            festivalPhoto
        ] = await Promise.all([
            cloudinary.uploader.upload(
                req.files.collegeLogo.tempFilePath,
                { folder: "college-photos" }
            ),
            cloudinary.uploader.upload(
                req.files.collegePhoto1.tempFilePath,
                { folder: "college-photos" }
            ),
            cloudinary.uploader.upload(
                req.files.collegePhoto2.tempFilePath,
                { folder: "college-photos" }
            ),
            cloudinary.uploader.upload(
                req.files.collegePhoto3.tempFilePath,
                { folder: "college-photos" }
            ),
            cloudinary.uploader.upload(
                req.files.principalPhoto.tempFilePath,
                { folder: "principal-photos" }
            ),
            cloudinary.uploader.upload(
                req.files.eventPhoto.tempFilePath,
                { folder: "events-photos" }
            ),
            cloudinary.uploader.upload(
                req.files.sportPhoto.tempFilePath,
                { folder: "sports-photos" }
            ),
            cloudinary.uploader.upload(
                req.files.festivalPhoto.tempFilePath,
                { folder: "festival-photos" }
            )
        ]);

        const checkCollegeCode = await collegeSchema.findOne({ collegeCode: req.body.collegeCode })

        if (checkCollegeCode) {
            return res.status(401).json({
                error: "this college code has been registered, try another one"
            })
        }

        const parsedLocation = JSON.parse(req.body.location);

        const college = new collegeSchema({

            UID: verify.id,
            collegeName: req.body.collegeName,
            collegeCode: req.body.collegeCode,
            collegeEstablishedYear: req.body.collegeEstablishedYear,
            collegeAddress: req.body.collegeAddress,
            collegeCity: req.body.collegeCity,
            collegeState: req.body.collegeState,
            collegePincode: req.body.collegePincode,
            collegeEmail: req.body.collegeEmail,

            locationLat: Number(parsedLocation.lat),
            locationLng: Number(parsedLocation.lng),
            locationAddress: parsedLocation.address,

            collegeLogoUrl: collegeLogo.secure_url,
            collegePhoto1Url: collegePhoto1.secure_url,
            collegePhoto2Url: collegePhoto2.secure_url,
            collegePhoto3Url: collegePhoto3.secure_url,
            collegePrincipalPhotoUrl: principalPhoto.secure_url,
            collegeEventPhotoUrl: eventPhoto.secure_url,
            collegeSportPhotoUrl: sportPhoto.secure_url,
            collegeFestivalPhotoUrl: festivalPhoto.secure_url,

            collegeLogoId: collegeLogo.public_id,
            collegePhoto1Id: collegePhoto1.public_id,
            collegePhoto2Id: collegePhoto2.public_id,
            collegePhoto3Id: collegePhoto3.public_id,
            collegePrincipalPhotoId: principalPhoto.public_id,
            collegeEventPhotoId: eventPhoto.public_id,
            collegeSportPhotoId: sportPhoto.public_id,
            collegeFestivalPhotoId: festivalPhoto.public_id,

            collegePrincipalName: req.body.collegePrincipalName,
            collegeDescription: req.body.collegeDescription,
            collegePrincipalDescription: req.body.principalDescription,
            collegePhone: req.body.collegePhone,

            collegeFacebookUrl: req.body.collegeFacebookUrl,
            collegeInstagramUrl: req.body.collegeInstagramUrl,
            collegeYoutubeUrl: req.body.collegeYoutubeUrl,
            collegeTwitterUrl: req.body.collegeTwitterUrl,
        })

        const data = await college.save()

        res.status(200).json({
            msg: "new college",
            data: data
        })

    } catch (err) {
        console.log("something went wrong in the post request")
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})

router.put(process.env.COLLEGE_UPDATE, checkPrincipal, async (req, res) => {
    try {
        const verify = req.userData
        const findData = await collegeSchema.findOne({ _id: req.params._id })

        if (verify.id !== findData.UID) {
            return res.status(408).json({
                error: "you are not the principle of this college, so stay away"
            })
        }

        const parsedLocation = JSON.parse(req.body.location);

        // ================= FILE UPDATE CASE =================
        if (
            req.files &&
            req.files.collegeLogo
        ) {

            await Promise.all([
                cloudinary.uploader.destroy(findData.collegeLogoId),
                cloudinary.uploader.destroy(findData.collegePhoto1Id),
                cloudinary.uploader.destroy(findData.collegePhoto2Id),
                cloudinary.uploader.destroy(findData.collegePhoto3Id),
                cloudinary.uploader.destroy(findData.collegePrincipalPhotoId),
                cloudinary.uploader.destroy(findData.collegeEventPhotoId),
                cloudinary.uploader.destroy(findData.collegeSportPhotoId),
                cloudinary.uploader.destroy(findData.collegeFestivalPhotoId)
            ]);

            const [
                collegeLogo,
                collegePhoto1,
                collegePhoto2,
                collegePhoto3,
                principalPhoto,
                eventPhoto,
                sportPhoto,
                festivalPhoto
            ] = await Promise.all([
                cloudinary.uploader.upload(
                    req.files.collegeLogo.tempFilePath,
                    { folder: "college-photos" }
                ),
                cloudinary.uploader.upload(
                    req.files.collegePhoto1.tempFilePath,
                    { folder: "college-photos" }
                ),
                cloudinary.uploader.upload(
                    req.files.collegePhoto2.tempFilePath,
                    { folder: "college-photos" }
                ),
                cloudinary.uploader.upload(
                    req.files.collegePhoto3.tempFilePath,
                    { folder: "college-photos" }
                ),
                cloudinary.uploader.upload(
                    req.files.principalPhoto.tempFilePath,
                    { folder: "principal-photos" }
                ),
                cloudinary.uploader.upload(
                    req.files.eventPhoto.tempFilePath,
                    { folder: "events-photos" }
                ),
                cloudinary.uploader.upload(
                    req.files.sportPhoto.tempFilePath,
                    { folder: "sports-photos" }
                ),
                cloudinary.uploader.upload(
                    req.files.festivalPhoto.tempFilePath,
                    { folder: "festival-photos" }
                )
            ]);

            const data = {
                collegeName: req.body.collegeName,
                collegeEstablishedYear: req.body.collegeEstablishedYear,
                collegeAddress: req.body.collegeAddress,
                collegeCity: req.body.collegeCity,
                collegeState: req.body.collegeState,
                collegePincode: req.body.collegePincode,
                collegeEmail: req.body.collegeEmail,

                locationLat: Number(parsedLocation.lat),
                locationLng: Number(parsedLocation.lng),
                locationAddress: parsedLocation.address,

                collegeLogoUrl: collegeLogo.secure_url,
                collegePhoto1Url: collegePhoto1.secure_url,
                collegePhoto2Url: collegePhoto2.secure_url,
                collegePhoto3Url: collegePhoto3.secure_url,
                collegePrincipalPhotoUrl: principalPhoto.secure_url,
                collegeEventPhotoUrl: eventPhoto.secure_url,
                collegeSportPhotoUrl: sportPhoto.secure_url,
                collegeFestivalPhotoUrl: festivalPhoto.secure_url,

                collegeLogoId: collegeLogo.public_id,
                collegePhoto1Id: collegePhoto1.public_id,
                collegePhoto2Id: collegePhoto2.public_id,
                collegePhoto3Id: collegePhoto3.public_id,
                collegePrincipalPhotoId: principalPhoto.public_id,
                collegeEventPhotoId: eventPhoto.public_id,
                collegeSportPhotoId: sportPhoto.public_id,
                collegeFestivalPhotoId: festivalPhoto.public_id,

                collegePrincipalName: req.body.collegePrincipalName,
                aboutCollege: req.body.aboutCollege,
                aboutPrincipal: req.body.aboutPrincipal,
                collegeDescription: req.body.collegeDescription,
                collegePrincipalDescription: req.body.principalDescription,
                collegePhone: req.body.collegePhone,

                collegeFacebookUrl: req.body.collegeFacebookUrl,
                collegeInstagramUrl: req.body.collegeInstagramUrl,
                collegeYoutubeUrl: req.body.collegeYoutubeUrl,
                collegeTwitterUrl: req.body.collegeTwitterUrl,
            }

            const newData = await collegeSchema.findOneAndUpdate(
                { _id: req.params._id },
                data,
                { new: true }
            )

            return res.status(200).json({
                success: true,
                message: "College updated successfully",
                college: newData
            });
        }

        // ================= NORMAL UPDATE =================
        else {
            const data = {
                collegeName: req.body.collegeName,
                collegeEstablishedYear: req.body.collegeEstablishedYear,
                collegeAddress: req.body.collegeAddress,
                collegeCity: req.body.collegeCity,
                collegeState: req.body.collegeState,
                collegePincode: req.body.collegePincode,
                collegeEmail: req.body.collegeEmail,

                // 🔥 LOCATION ADDED
                // location: location,

                locationLat: Number(parsedLocation.lat),
                locationLng: Number(parsedLocation.lng),
                locationAddress: parsedLocation.address,

                collegePrincipalName: req.body.collegePrincipalName,
                aboutCollege: req.body.aboutCollege,
                aboutPrincipal: req.body.aboutPrincipal,
                collegeDescription: req.body.collegeDescription,
                collegePrincipalDescription: req.body.principalDescription,
                collegePhone: req.body.collegePhone,

                collegeFacebookUrl: req.body.collegeFacebookUrl,
                collegeInstagramUrl: req.body.collegeInstagramUrl,
                collegeYoutubeUrl: req.body.collegeYoutubeUrl,
                collegeTwitterUrl: req.body.collegeTwitterUrl,
            }

            const newData = await collegeSchema.findOneAndUpdate(
                { _id: req.params._id },
                data,
                { new: true }
            )

            return res.status(200).json({
                success: true,
                message: "College updated successfully",
                college: newData
            });
        }

    } catch (err) {
        console.log('something went wrong in the update request')
        console.log(err)
        res.status(500).json({
            error: err
        })
    }
})


module.exports = router