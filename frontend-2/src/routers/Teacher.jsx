import { useEffect, useState } from "react"
import "../routerCss/teacher.css"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import axios from "axios"

const Teacher = () => {

    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [allTeachers, setAllTeachers] = useState([])
    const [search, setSearch] = useState("")

    const role = localStorage.getItem("Role")

    useEffect(() => {

        allTeacherData()

    }, [])

    const allTeacherData = async () => {

        try {

            setLoading(true)

            const res = await axios.get(

                import.meta.env.VITE_TEACHER_GET_ALL,

                {
                    headers: {
                        Authorization:
                            "Bearer " +
                            localStorage.getItem("Token")
                    }
                }

            )

            setAllTeachers(
                res?.data?.teachers || []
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

    const filteredTeachers =
        allTeachers.filter(teacher =>
            teacher.facaltyName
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
                            T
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
    if (allTeachers.length === 0) {

        return (

            <div className="tc-empty">

                <div className="tc-empty-box">

                    <div className="tc-empty-icon">
                        👨‍🏫
                    </div>

                    <h1 className="tc-empty-title">
                        No Teachers Found
                    </h1>

                    <p className="tc-empty-text">
                        Add your first teacher to get started
                    </p>

                    {
                        role === "principal" && (

                            <button
                                onClick={() =>
                                    navigate("/add-teacher")
                                }
                                className="tc-add-btn"
                            >
                                + Add Teacher
                            </button>

                        )
                    }

                </div>

            </div>

        )

    }

    return (

        <div className="tc-body">

            <div className="tc-wrapper">

                <div className="tc-header">

                    <div>

                        <h1 className="tc-title">
                            Faculty Directory
                        </h1>

                        <p className="tc-subtitle">

                            {filteredTeachers.length}
                            {" "}
                            Teachers Available

                        </p>

                    </div>

                    <div className="tc-header-actions">

                        <input
                            type="text"
                            placeholder="Search Teacher..."
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                            className="tc-search"
                        />

                        {
                            role === "principal" && (

                                <button
                                    onClick={() =>
                                        navigate(
                                            "/add-teacher"
                                        )
                                    }
                                    className="tc-add-btn"
                                >
                                    + Add Teacher
                                </button>

                            )
                        }

                    </div>

                </div>

                <div className="tc-grid">

                    {
                        filteredTeachers.map(
                            (
                                teacher,
                                index
                            ) => (

                                <div
                                    key={index}
                                    className="tc-card"
                                    onClick={() =>
                                        navigate(
                                            "/teacher/status",
                                            {
                                                state:
                                                    teacher
                                            }
                                        )
                                    }
                                >

                                    <img
                                        src={
                                            teacher.facaltyPhotoUrl
                                        }
                                        alt={
                                            teacher.facaltyName
                                        }
                                        className="tc-image"
                                    />

                                    <div className="tc-content">

                                        <h3 className="tc-name">

                                            {
                                                teacher.facaltyName
                                            }

                                        </h3>

                                        <span className="tc-dept">

                                            {
                                                teacher.facaltyDepartment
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

export default Teacher