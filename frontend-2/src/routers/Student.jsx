import { useEffect, useState } from "react"
import "../routerCss/student.css"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import axios from "axios"

const Student = () => {

    const [loading, setLoading] = useState(false)
    const [allStudents, setAllStudents] = useState([])
    const [search, setSearch] = useState("")

    const navigate = useNavigate()

    const role = localStorage.getItem("Role")

    useEffect(() => {

        allStudentData()

    }, [])

    const allStudentData = async () => {

        try {

            setLoading(true)

            const res = await axios.get(

                import.meta.env.VITE_STUDENT_GET_ALL,

                {
                    headers: {
                        Authorization:
                            "Bearer " +
                            localStorage.getItem("Token")
                    }
                }

            )

            setAllStudents(
                res?.data?.students || []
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

    const filteredStudents =
        allStudents.filter(student =>
            student.studentName
                ?.toLowerCase()
                .includes(
                    search.toLowerCase()
                )
        )

    if (loading) {

        return (

            <div className="app-loader">

                <div className="loader-card">

                    <div className="loader-ring">

                        <div className="loader-logo">
                            S
                        </div>

                    </div>

                    <h2 className="loader-title">
                        Getting...
                    </h2>

                    <p className="loader-subtitle">
                        processing...
                    </p>

                </div>

            </div>

        )

    }
    if (allStudents.length === 0) {

        return (

            <div className="st-empty">

                <div className="st-empty-box">

                    <div className="st-empty-icon">
                        🎓
                    </div>

                    <h1 className="st-empty-title">
                        No Students Found
                    </h1>

                    <p className="st-empty-text">
                        Add your first student to get started
                    </p>

                    {
                        (
                            role === "teacher" ||
                            role === "principal"
                        ) && (

                            <button
                                onClick={() =>
                                    navigate("/add-student")
                                }
                                className="st-add-btn"
                            >
                                + Add Student
                            </button>

                        )
                    }

                </div>

            </div>

        )

    }

    return (

        <div className="st-body">

            <div className="st-wrapper">

                <div className="st-header">

                    <div>

                        <h1 className="st-title">
                            Students Directory
                        </h1>

                        <p className="st-subtitle">

                            {filteredStudents.length}
                            {" "}
                            Students Available

                        </p>

                    </div>

                    <div className="st-header-actions">

                        <input
                            type="text"
                            placeholder="Search Student..."
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                            className="st-search"
                        />

                        {
                            (
                                role === "teacher" ||
                                role === "principal"
                            ) && (

                                <button
                                    onClick={() =>
                                        navigate(
                                            "/add-student"
                                        )
                                    }
                                    className="st-add-btn"
                                >
                                    + Add Student
                                </button>

                            )
                        }

                    </div>

                </div>

                <div className="st-grid">

                    {
                        filteredStudents.map(
                            (
                                student,
                                index
                            ) => (

                                <div
                                    key={index}
                                    className="st-card"
                                    onClick={() =>
                                        navigate(
                                            "/student/status",
                                            {
                                                state:
                                                    student
                                            }
                                        )
                                    }
                                >

                                    <img
                                        src={
                                            student.studentPhotoUrl
                                        }
                                        alt={
                                            student.studentName
                                        }
                                        className="st-image"
                                    />

                                    <div className="st-content">

                                        <h3 className="st-name">

                                            {
                                                student.studentName
                                            }

                                        </h3>

                                        <span className="st-branch">

                                            {
                                                student.studentBranch
                                            }

                                        </span>

                                    </div>

                                </div>

                            )
                        )
                    }

                </div>

            </div>

        </div>

    )

}

export default Student