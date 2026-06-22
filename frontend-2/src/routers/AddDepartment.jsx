import "../routerCss/addDepartment.css"
import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import axios from "axios"
import Swal from "sweetalert2"

const AddDepartment = () => {

    const location = useLocation()
    const navigate = useNavigate()

    const departmentData = location.state
    const isEdit = !!departmentData

    const [loading, setLoading] = useState(false)

    const [preview, setPreview] = useState("")

    const [formData, setFormData] = useState({
        departmentName: "",
        departmentHead: "",
        departmentBatch: "",
        departmentPhoto: null
    })

    useEffect(() => {

        if (isEdit) {

            setFormData({
                departmentName: departmentData.departmentName || "",
                departmentHead: departmentData.departmentHead || "",
                departmentBatch: departmentData.departmentBatch || "",
                departmentPhoto: null
            })

        }

    }, [departmentData])

    const handleChange = (e) => {

        const { name, value, files } = e.target

        if (name === "departmentPhoto") {

            const file = files[0]

            setFormData(prev => ({
                ...prev,
                departmentPhoto: file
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

        try {

            const form = new FormData()

            Object.keys(formData).forEach(key => {
                form.append(key, formData[key] || "")
            })

            setLoading(true)

            if (isEdit) {

                await axios.put(
                    import.meta.env.VITE_DEPARTMENT_UPDATE + departmentData._id,
                    form,
                    {
                        headers: {
                            Authorization:
                                "Bearer " + localStorage.getItem("Token")
                        }
                    }
                )

                setLoading(false)

                await Swal.fire({
                    icon: "success",
                    title: "Updated",
                    text: "Department updated successfully"
                })

            } else {

                await axios.post(
                    import.meta.env.VITE_DEPARTMENT_POST,
                    form,
                    {
                        headers: {
                            Authorization:
                                "Bearer " + localStorage.getItem("Token")
                        }
                    }
                )

                setLoading(false)

                await Swal.fire({
                    icon: "success",
                    title: "Added",
                    text: "Department added successfully"
                })

            }

            navigate("/departments")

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
                            D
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

        <div className="add-teacher-body">

            <div className="add-teacher-wrapper">

                <form
                    className="add-teacher-form"
                    onSubmit={handleSubmit}
                >

                    <h1 className="add-teacher-heading">

                        {
                            isEdit
                                ? "Update Department"
                                : "Create New Department"
                        }

                    </h1>

                    <div className="add-teacher-inputs">

                        <label className="add-teacher-label">

                            Department Name

                            <input
                                name="departmentName"
                                value={formData.departmentName}
                                onChange={handleChange}
                                type="text"
                                placeholder="Enter department name"
                                className="add-teacher-input"
                                required
                            />

                        </label>

                        <label className="add-teacher-label">

                            Department HOD

                            <input
                                name="departmentHead"
                                value={formData.departmentHead}
                                onChange={handleChange}
                                type="text"
                                placeholder="Enter HOD name"
                                className="add-teacher-input"
                                required
                            />

                        </label>

                        <label className="add-teacher-label">

                            Department Batch

                            <input
                                name="departmentBatch"
                                value={formData.departmentBatch}
                                onChange={handleChange}
                                type="text"
                                placeholder="Enter batch"
                                className="add-teacher-input"
                                required
                            />

                        </label>

                        <label className="add-teacher-label">

                            Department Photo

                            <input
                                name="departmentPhoto"
                                onChange={handleChange}
                                type="file"
                                className="add-teacher-input"
                            />

                        </label>

                    </div>

                    {
                        preview && (
                            <img
                                src={preview}
                                alt="Department Preview"
                                className="preview-image"
                            />
                        )
                    }

                    <br />

                    <button
                        type="submit"
                        className="add-teacher-button"
                    >

                        {
                            isEdit
                                ? "Update Department"
                                : "Create Department"
                        }

                    </button>

                </form>

            </div>

        </div>

    )

}

export default AddDepartment