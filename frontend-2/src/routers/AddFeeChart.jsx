import axios from "axios"
import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
// import "../routerCss/resultForm.css"
import "../routerCss/feeChart.css"
import Swal from "sweetalert2"

const AddFeeChart = () => {

    const navigate = useNavigate()
    const location = useLocation()

    const feeChartData = location.state
    const isEdit = !!feeChartData

    const [loading, setLoading] = useState(false)
    const [preview, setPreview] = useState("")

    const [formData, setFormData] = useState({
        feeChartDepartmentName: "",
        feeChartPhoto: null
    })

    useEffect(() => {

        if (isEdit) {

            setFormData({
                feeChartDepartmentName:
                    feeChartData.feeChartDepartmentName || "",
                feeChartPhoto: null
            })

        }

    }, [feeChartData])

    const handleChange = (e) => {

        const { name, value, files } = e.target

        if (name === "feeChartPhoto") {

            const file = files[0]

            setFormData(prev => ({
                ...prev,
                feeChartPhoto: file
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

        if (!formData.feeChartDepartmentName) {

            return Swal.fire({
                icon: "warning",
                title: "Department Required",
                text: "Please select a department"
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
                    import.meta.env.VITE_FEE_CHART_UPDATE +
                    feeChartData.feeChartDepartmentName,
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
                    title: "Updated",
                    text: "Fee chart updated successfully"
                })

            } else {

                await axios.post(
                    import.meta.env.VITE_FEE_CHART_POST,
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
                    title: "Added",
                    text: "Fee chart added successfully"
                })

            }

            navigate("/fee-chart")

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

    const departments = [
        "EE",
        "ECE",
        "ME",
        "CE",
        "CSE"
    ]

    if (loading) {

        return (
            <div className="app-loader">

                <div className="loader-card">

                    <div className="loader-ring">

                        <div className="loader-logo">
                            F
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

        <div className="fc-body">

            <div className="fc-wrapper">

                <div className="fc-card">

                    <div className="fc-header">
                        <h1 className="add-teacher-heading">

                            {
                                isEdit
                                    ? "Update Fee Chart"
                                    : "Add Fee Chart"
                            }

                        </h1>
                        <p>
                            Select your department to  {
                                isEdit
                                    ? "update"
                                    : "add"
                            } fee chart
                        </p>

                    </div>

                    <form
                        className="fc-form"
                        onSubmit={handleSubmit}
                    >

                        <h3 className="fc-section-title">
                            Select Department
                        </h3>

                        <div className="fc-department-grid">

                            {
                                departments.map((dept, index) => (

                                    <label
                                        key={index}
                                        className={
                                            formData.feeChartDepartmentName === dept
                                                ?
                                                "fc-dept-card fc-dept-active"
                                                :
                                                "fc-dept-card"
                                        }
                                    >

                                        <input
                                            type="radio"
                                            name="feeChartDepartmentName"
                                            value={dept}
                                            checked={
                                                formData.feeChartDepartmentName === dept
                                            }
                                            onChange={handleChange}
                                            className="fc-radio"
                                        />

                                        <span className="fc-dept-name">
                                            {dept}
                                        </span>

                                    </label>

                                ))
                            }

                        </div>
                        
                        <div className="as-upload-section">
                            <h3 className="as-upload-title">
                                Fee Chart Image
                            </h3>
                            <input
                                type="file"
                                name="feeChartPhoto"
                                onChange={handleChange}
                                className="as-file-input"
                            />

                        </div>

                        {
                            preview && (
                                <div className="as-preview-wrap">
                                    <img
                                        src={preview}
                                        alt="Fee Chart Preview"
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
                                        ? "Update Fee Chart"
                                        : "Create Fee Chart"
                                }

                            </button>
                        </div>

                    </form>

                </div>

            </div>

        </div>

    )

}

export default AddFeeChart