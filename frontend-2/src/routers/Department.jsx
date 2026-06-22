import { useNavigate } from "react-router-dom"
import "../routerCss/department.css"
import { useEffect, useState } from "react"
import Swal from "sweetalert2"
import axios from "axios"

const Department = () => {

    const [loading, setLoading] = useState(false)
    const [allDepartments, setAllDepartments] = useState([])

    const navigate = useNavigate()

    const role = localStorage.getItem("Role")

    useEffect(() => {
        allDepartmentsData()
    }, [])

    const allDepartmentsData = async () => {

        try {

            setLoading(true)

            const res = await axios.get(

                import.meta.env.VITE_DEPARTMENT_GET_ALL,

                {
                    headers: {
                        Authorization:
                            "Bearer " +
                            localStorage.getItem("Token")
                    }
                }

            )

            setAllDepartments(
                res?.data?.departments || []
            )

        }

        catch (err) {

            console.log(err)

            setLoading(false)

            Swal.fire({
                icon: "error",
                title: "Error",
                text:
                    err?.response?.data?.error ||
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

                    <h2 className="loader-title">
                        Getting...
                    </h2>
                    <p className="loader-subtitle">
                        Processing...
                    </p>

                </div>

            </div>

        )

    }

    if (allDepartments.length === 0) {

        return (

            <div className="dp-empty">

                <div className="dp-empty-box">

                    <div className="dp-empty-icon">
                        🏛️
                    </div>

                    <h1 className="dp-empty-title">
                        No Department Found
                    </h1>

                    <p className="dp-empty-subtitle">
                        Add your first department
                    </p>

                    {
                        role === "principal" &&

                        <button
                            onClick={() =>
                                navigate("/add-department")
                            }
                            className="dp-empty-btn"
                        >
                            Add Department
                        </button>
                    }

                </div>

            </div>

        )

    }

    return (

        <div className="dp-body">

            <div className="dp-header">

                <div>

                    <h1 className="dp-page-title">
                        Departments
                    </h1>

                    <p className="dp-page-subtitle">

                        {allDepartments.length}
                        {" "}
                        Department Available

                    </p>

                </div>

                {
                    role === "principal" &&

                    <button
                        onClick={() =>
                            navigate("/add-department")
                        }
                        className="dp-add-btn"
                    >
                        + Add Department
                    </button>
                }

            </div>

            <div className="dp-wrapper">                {
                allDepartments.map((data, index) => (

                    <div
                        key={index}
                        onClick={() =>
                            navigate(
                                "/department/status",
                                {
                                    state: data
                                }
                            )
                        }
                        className="dp-card"
                    >

                        <div className="dp-image-wrap">

                            <img
                                src={data.departmentPhotoUrl}
                                alt={data.departmentName}
                                className="dp-image"
                            />

                            <div className="dp-overlay">

                                <span className="dp-view-btn">
                                    View Details →
                                </span>

                            </div>

                        </div>

                        <div className="dp-content">

                            <h3 className="dp-title">

                                {data.departmentName}

                            </h3>

                            <div className="dp-info">

                                <span className="dp-badge">

                                    👨‍🏫 HOD :
                                    {" "}
                                    {data.departmentHead}

                                </span>

                            </div>

                            <div className="dp-info">

                                <span className="dp-badge dp-batch">

                                    🎓 Batch :
                                    {" "}
                                    {data.departmentBatch}

                                </span>

                            </div>

                        </div>

                    </div>

                ))
            }

            </div>

        </div>

    )

}

export default Department