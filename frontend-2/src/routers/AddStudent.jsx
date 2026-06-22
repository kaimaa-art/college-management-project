import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import "../routerCss/addStudent.css"
import axios from "axios"
import Swal from "sweetalert2"

const AddStudent = () => {

    const location = useLocation()
    const navigate = useNavigate()

    const studentData = location.state
    const isEdit = !!studentData

    const [loading, setLoading] = useState(false)

    const [preview, setPreview] = useState("")

    const [formData, setFormData] = useState({

        studentName: "",
        studentFatherName: "",
        studentMotherName: "",
        studentBranchHead: "",
        studentPhone: "",
        studentEmail: "",
        studentAddress: "",
        studentRegisterationNumber: "",
        studentBranch: "",
        studentSemester: "",
        studentYear: "",
        studentBatch: "",
        studentLastSchool: "",
        studentPhoto: null

    })

    useEffect(() => {

        if (isEdit) {

            setFormData({

                studentName:
                    studentData.studentName || "",

                studentFatherName:
                    studentData.studentFatherName || "",

                studentMotherName:
                    studentData.studentMotherName || "",

                studentPhone:
                    studentData.studentPhone || "",

                studentEmail:
                    studentData.studentEmail || "",

                studentAddress:
                    studentData.studentAddress || "",

                studentRegisterationNumber:
                    studentData.studentRegisterationNumber || "",

                studentBranch:
                    studentData.studentBranch || "",

                studentBranchHead:
                    studentData.studentBranchHead || "",

                studentSemester:
                    studentData.studentSemester || "",

                studentYear:
                    studentData.studentYear || "",

                studentBatch:
                    studentData.studentBatch || "",

                studentLastSchool:
                    studentData.studentLastSchool || "",

                studentPhoto: null

            })

        }

    }, [studentData])

    const handleChange = (e) => {

        const { name, value, files } = e.target

        if (name === "studentPhoto") {

            const file = files[0]

            setFormData(prev => ({
                ...prev,
                studentPhoto: file
            }))

            if (file) {
                setPreview(
                    URL.createObjectURL(file)
                )
            }

        }

        else {

            setFormData(prev => ({
                ...prev,
                [name]: value
            }))

        }

    }

    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            setLoading(true)

            const form = new FormData()

            Object.keys(formData).forEach(key => {
                form.append(key, formData[key] || "")
            })

            if (isEdit) {

                await axios.put(

                    import.meta.env.VITE_STUDENT_UPDATE +
                    studentData._id,

                    form,

                    {
                        headers: {
                            Authorization:
                                "Bearer " +
                                localStorage.getItem("Token")
                        }
                    }

                )

                setLoading(false)

                await Swal.fire({
                    icon: "success",
                    title: "Updated!",
                    text: "Student updated successfully"
                })

            }

            else {

                await axios.post(

                    import.meta.env.VITE_STUDENT_POST,

                    form,

                    {
                        headers: {
                            Authorization:
                                "Bearer " +
                                localStorage.getItem("Token")
                        }
                    }

                )
                setLoading(false)

                await Swal.fire({
                    icon: "success",
                    title: "Added!",
                    text: "Student added successfully"
                })

                console.log("swal complete now navigate")

            }

            navigate("/student")

        }

        catch (err) {

            console.log(err)

            setLoading(false)

            Swal.fire({
                icon: "error",
                title: "Error",
                text:
                    err.response?.data?.error ||
                    "Something went wrong"
            })

        }

        finally {

            setLoading(false)

        }

    }

    if (loading) {

        return (

            <div className="app-loader">

                <div className="loader-card">

                    <div className="loader-ring">

                        <div className="loader-logo">
                            S
                        </div>

                    </div>

                    {
                        isEdit ?
                            (
                                <h2 className="loader-title">
                                    Updating...
                                </h2>
                            ) :
                            (
                                <h2 className="loader-title">
                                    Adding...
                                </h2>
                            )
                    }

                    <p className="loader-subtitle">
                        processing...
                    </p>

                </div>

            </div>

        )

    }

    return (

        <div className="as-body">

            <div className="as-wrapper">

                <form
                    className="as-form"
                    onSubmit={handleSubmit}
                >

                    <h1 className="as-title">

                        {
                            isEdit
                                ? "Update Student"
                                : "Add Student"
                        }

                    </h1>

                    <div className="as-grid">

                        <label className="as-label">

                            Student Name

                            <input
                                type="text"
                                name="studentName"
                                value={formData.studentName}
                                onChange={handleChange}
                                placeholder="Enter student name"
                                className="as-input"
                            />

                        </label>

                        <label className="as-label">

                            Father's Name

                            <input
                                type="text"
                                name="studentFatherName"
                                value={formData.studentFatherName}
                                onChange={handleChange}
                                placeholder="Enter father name"
                                className="as-input"
                            />

                        </label>

                        <label className="as-label">

                            Mother's Name

                            <input
                                type="text"
                                name="studentMotherName"
                                value={formData.studentMotherName}
                                onChange={handleChange}
                                placeholder="Enter mother name"
                                className="as-input"
                            />

                        </label>

                        <label className="as-label">

                            Phone Number

                            <input
                                type="tel"
                                name="studentPhone"
                                value={formData.studentPhone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                className="as-input"
                            />

                        </label>

                        <label className="as-label">

                            Email Address

                            <input
                                type="email"
                                name="studentEmail"
                                value={formData.studentEmail}
                                onChange={handleChange}
                                placeholder="Enter email"
                                className="as-input"
                            />

                        </label>

                        <label className="as-label">

                            Registration Number

                            <input
                                type="number"
                                name="studentRegisterationNumber"
                                value={formData.studentRegisterationNumber}
                                onChange={handleChange}
                                placeholder="Registration number"
                                className="as-input"
                            />

                        </label>

                        <label className="as-label">

                            Branch

                            <input
                                type="text"
                                name="studentBranch"
                                value={formData.studentBranch}
                                onChange={handleChange}
                                placeholder="Department / Branch"
                                className="as-input"
                            />

                        </label>

                        <label className="as-label">

                            Head Of Department

                            <input
                                type="text"
                                name="studentBranchHead"
                                value={formData.studentBranchHead}
                                onChange={handleChange}
                                placeholder="HOD Name"
                                className="as-input"
                            />

                        </label>

                        <label className="as-label">

                            Semester

                            <input
                                type="text"
                                name="studentSemester"
                                value={formData.studentSemester}
                                onChange={handleChange}
                                placeholder="Semester"
                                className="as-input"
                            />

                        </label>

                        <label className="as-label">

                            Year

                            <input
                                type="text"
                                name="studentYear"
                                value={formData.studentYear}
                                onChange={handleChange}
                                placeholder="Year"
                                className="as-input"
                            />

                        </label>

                        <label className="as-label">

                            Batch

                            <input
                                type="text"
                                name="studentBatch"
                                value={formData.studentBatch}
                                onChange={handleChange}
                                placeholder="Batch"
                                className="as-input"
                            />

                        </label>

                        <label className="as-label">

                            Last School

                            <input
                                type="text"
                                name="studentLastSchool"
                                value={formData.studentLastSchool}
                                onChange={handleChange}
                                placeholder="Previous School"
                                className="as-input"
                            />

                        </label>

                        <label
                            className="as-label as-address"
                        >

                            Address

                            <textarea
                                name="studentAddress"
                                value={formData.studentAddress}
                                onChange={handleChange}
                                placeholder="Enter full address"
                                className="as-textarea"
                                rows="4"
                            />

                        </label>

                    </div>

                    <div className="as-upload-section">

                        <h3 className="as-upload-title">
                            Student Photo
                        </h3>

                        <input
                            type="file"
                            name="studentPhoto"
                            onChange={handleChange}
                            className="as-file-input"
                        />

                    </div>

                    {
                        preview && (

                            <div className="as-preview-wrap">

                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="as-preview"
                                />

                            </div>

                        )
                    }

                    <div className="as-submit-wrap">

                        <button
                            type="submit"
                            className="as-submit-btn"
                        >

                            {
                                isEdit
                                    ? "UPDATE STUDENT"
                                    : "+ADD STUDENT"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    )

}

export default AddStudent