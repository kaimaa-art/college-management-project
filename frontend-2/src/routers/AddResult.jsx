import axios from "axios"
import "../routerCss/addResult.css"
import { useEffect, useState } from "react"
import {
    useLocation,
    useNavigate
} from "react-router-dom"
import Swal from "sweetalert2"

const AddResult = () => {

    const navigate = useNavigate()
    const location = useLocation()

    const resultData = location.state
    const isEdit = !!resultData

    const [loading, setLoading] = useState(false)
    const [preview, setPreview] = useState("")

    const [formData, setFormData] = useState({
        resultDepartmentName: "",
        resultBatch: "",
        resultYear: "",
        resultSemester: "",
        resultPhoto: null
    })

    useEffect(() => {

        if (isEdit) {

            setFormData({
                resultDepartmentName:
                    resultData.resultDepartmentName || "",

                resultBatch:
                    resultData.resultBatch || "",

                resultYear:
                    resultData.resultYear || "",

                resultSemester:
                    resultData.resultSemester || "",

                resultPhoto: null
            })

        }

    }, [resultData])

    const handleChange = (e) => {

        const { name, value, files } = e.target

        if (name === "resultPhoto") {

            const file = files[0]

            setFormData(prev => ({
                ...prev,
                resultPhoto: file
            }))

            if (file) {
                setPreview(URL.createObjectURL(file))
            }

        } else {

            setFormData(prev => ({
                ...prev,
                [name]: value
            }))

        }

    }

    const handleSubmit = async (e) => {

        e.preventDefault()

        const {
            resultDepartmentName,
            resultBatch,
            resultYear,
            resultSemester
        } = formData

        if (
            !resultDepartmentName ||
            !resultBatch ||
            !resultYear ||
            !resultSemester
        ) {

            return Swal.fire({
                icon: "warning",
                title: "Missing Fields",
                text: "Please fill all required fields"
            })

        }

        try {

            setLoading(true)

            const data = new FormData()

            Object.keys(formData).forEach(key => {
                data.append(key, formData[key] || "")
            })

            if (isEdit) {

                await axios.put(

                    import.meta.env.VITE_RESULT_UPDATE +

                    `${resultData.resultDepartmentName}/${resultData.resultYear}/${resultData.resultSemester}/${resultData.resultBatch}`,

                    data,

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
                    text: "Result updated successfully"
                })

            }

            else {

                await axios.post(

                    import.meta.env.VITE_RESULT_POST,

                    data,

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
                    text: "Result added successfully"
                })

            }

            navigate("/result-form")

        }

        catch (err) {

            console.log(err)

            setLoading(false)

            Swal.fire({
                icon: "error",
                title: "Oops...",
                text:
                    err.response?.data?.error ||
                    "Something went wrong"
            })

        }

        finally {

            setLoading(false)

        }

    }

    const departments = [
        "EE",
        "ECE",
        "ME",
        "CE",
        "CSE"
    ]

    const years = [
        "1st",
        "2nd",
        "3rd",
        "4th"
    ]

    const semesters = [
        "1st",
        "2nd",
        "3rd",
        "4th",
        "5th",
        "6th",
        "7th",
        "8th"
    ]

    if (loading) {

        return (
            <div className="app-loader">

                <div className="loader-card">

                    <div className="loader-ring">

                        <div className="loader-logo">
                            R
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

        <div className="ar-body">

            <div className="ar-wrapper">

                <form
                    className="ar-form"
                    onSubmit={handleSubmit}
                >

                    <h1 className="ar-title">

                        {
                            isEdit
                                ? "Update Result"
                                : "Add Result"
                        }

                    </h1>

                    <div className="ar-section">

                        <h3 className="ar-section-title">
                            Department
                        </h3>

                        <div className="ar-radio-group">

                            {
                                departments.map((dept, index) => (

                                    <label
                                        key={index}
                                        className="ar-radio-card"
                                    >

                                        <input
                                            type="radio"
                                            name="resultDepartmentName"
                                            value={dept}
                                            checked={
                                                formData.resultDepartmentName === dept
                                            }
                                            onChange={handleChange}
                                        />

                                        <span>{dept}</span>

                                    </label>

                                ))
                            }

                        </div>

                    </div>

                    <div className="ar-section">

                        <h3 className="ar-section-title">
                            Batch
                        </h3>

                        <input
                            type="text"
                            name="resultBatch"
                            value={formData.resultBatch}
                            onChange={handleChange}
                            className="ar-input"
                            placeholder="Enter Batch"
                        />

                    </div>

                    <div className="ar-section">

                        <h3 className="ar-section-title">
                            Year
                        </h3>

                        <div className="ar-radio-group">

                            {
                                years.map((year, index) => (

                                    <label
                                        key={index}
                                        className="ar-radio-card"
                                    >

                                        <input
                                            type="radio"
                                            name="resultYear"
                                            value={year}
                                            checked={
                                                formData.resultYear === year
                                            }
                                            onChange={handleChange}
                                        />

                                        <span>{year}</span>

                                    </label>

                                ))
                            }

                        </div>

                    </div>

                    <div className="ar-section">

                        <h3 className="ar-section-title">
                            Semester
                        </h3>

                        <div className="ar-radio-group">

                            {
                                semesters.map((sem, index) => (

                                    <label
                                        key={index}
                                        className="ar-radio-card"
                                    >

                                        <input
                                            type="radio"
                                            name="resultSemester"
                                            value={sem}
                                            checked={
                                                formData.resultSemester === sem
                                            }
                                            onChange={handleChange}
                                        />

                                        <span>{sem}</span>

                                    </label>

                                ))
                            }

                        </div>

                    </div>

                    <div className="ar-section">

                        <h3 className="ar-section-title">
                            Result Photo
                        </h3>

                        <input
                            type="file"
                            name="resultPhoto"
                            onChange={handleChange}
                            className="ar-file-input"
                        />

                    </div>

                    {
                        preview && (

                            <img
                                src={preview}
                                alt="Preview"
                                className="ar-preview"
                            />

                        )
                    }

                    <div className="ar-submit-wrap">

                        <button
                            type="submit"
                            className="ar-submit-btn"
                        >

                            {
                                isEdit
                                    ? "UPDATE RESULT"
                                    : "SUBMIT RESULT"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    )

}

export default AddResult