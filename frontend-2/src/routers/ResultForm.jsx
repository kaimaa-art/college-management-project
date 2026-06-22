import axios from "axios"
import "../routerCss/resultForm.css"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import Swal from "sweetalert2"

const ResultForm = () => {

    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)

    const [selectedDept, setSelectedDept] = useState("")
    const [selectedYear, setSelectedYear] = useState("")
    const [selectedSemester, setSelectedSemester] = useState("")
    const [batch, setBatch] = useState("")

    const role = localStorage.getItem("Role")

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

    const handleSubmit = async (e) => {

        e.preventDefault()

        if (
            !selectedDept ||
            !selectedYear ||
            !selectedSemester ||
            !batch
        ) {

            let title = ""
            let text = ""

            if (!selectedDept) {

                title = "Department Required"
                text = "Please select department"

            }

            else if (!selectedYear) {

                title = "Year Required"
                text = "Please select year"

            }

            else if (!selectedSemester) {

                title = "Semester Required"
                text = "Please select semester"

            }

            else if (!batch) {

                title = "Batch Required"
                text = "Please enter batch"

            }

            Swal.fire({
                icon: "warning",
                title,
                text
            })

            return
        }

        try {

            setLoading(true)

            const res = await axios.get(

                import.meta.env.VITE_RESULT_GET +
                `${selectedDept}/${selectedYear}/${selectedSemester}/${batch}`,

                {
                    headers: {
                        Authorization:
                            "Bearer " +
                            localStorage.getItem("Token")
                    }
                }

            )

            navigate(
                "/result-photo",
                {
                    state: res.data.result
                }
            )

        }

        catch (err) {

            console.log(err)
            setLoading(false)

            Swal.fire({

                icon: "error",

                title: "Oops...",

                text: "Result not found"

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
                            R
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

    return (

        <div className="rf-body">

            <div className="rf-wrapper">

                <div className="rf-card">

                    <div className="rf-header">

                        <h1 className="rf-title">
                            Student Results
                        </h1>

                        <p className="rf-subtitle">
                            Select your department,
                            year, semester and batch
                        </p>

                    </div>                    {
                        (
                            role === "teacher" ||
                            role === "principal"
                        ) && (

                            <button
                                onClick={() =>
                                    navigate("/add-result")
                                }
                                className="rf-add-btn"
                            >
                                + Add Result
                            </button>

                        )
                    }

                    <form
                        onSubmit={handleSubmit}
                        className="rf-form"
                    >

                        {/* Department */}

                        <h3 className="rf-section-title">
                            Department
                        </h3>

                        <div className="rf-grid">

                            {
                                departments.map(
                                    (
                                        dept,
                                        index
                                    ) => (

                                        <label
                                            key={index}
                                            className={
                                                selectedDept === dept
                                                    ?
                                                    "rf-option-card rf-option-active"
                                                    :
                                                    "rf-option-card"
                                            }
                                        >

                                            <input
                                                type="radio"
                                                name="department"
                                                value={dept}
                                                checked={
                                                    selectedDept === dept
                                                }
                                                onChange={(e) =>
                                                    setSelectedDept(
                                                        e.target.value
                                                    )
                                                }
                                                hidden
                                            />

                                            {dept}

                                        </label>

                                    )
                                )
                            }

                        </div>

                        {/* Batch */}

                        <h3 className="rf-section-title">
                            Batch
                        </h3>

                        <input
                            type="text"
                            placeholder="Enter Batch"
                            value={batch}
                            onChange={(e) =>
                                setBatch(
                                    e.target.value
                                )
                            }
                            className="rf-input"
                        />

                        {/* Year */}

                        <h3 className="rf-section-title">
                            Year
                        </h3>

                        <div className="rf-grid">

                            {
                                years.map(
                                    (
                                        year,
                                        index
                                    ) => (

                                        <label
                                            key={index}
                                            className={
                                                selectedYear === year
                                                    ?
                                                    "rf-option-card rf-option-active"
                                                    :
                                                    "rf-option-card"
                                            }
                                        >

                                            <input
                                                type="radio"
                                                name="year"
                                                value={year}
                                                checked={
                                                    selectedYear === year
                                                }
                                                onChange={(e) =>
                                                    setSelectedYear(
                                                        e.target.value
                                                    )
                                                }
                                                hidden
                                            />

                                            {year}

                                        </label>

                                    )
                                )
                            }

                        </div>

                        {/* Semester */}

                        <h3 className="rf-section-title">
                            Semester
                        </h3>

                        <div className="rf-grid">

                            {
                                semesters.map(
                                    (
                                        sem,
                                        index
                                    ) => (

                                        <label
                                            key={index}
                                            className={
                                                selectedSemester === sem
                                                    ?
                                                    "rf-option-card rf-option-active"
                                                    :
                                                    "rf-option-card"
                                            }
                                        >

                                            <input
                                                type="radio"
                                                name="semester"
                                                value={sem}
                                                checked={
                                                    selectedSemester === sem
                                                }
                                                onChange={(e) =>
                                                    setSelectedSemester(
                                                        e.target.value
                                                    )
                                                }
                                                hidden
                                            />

                                            {sem}

                                        </label>

                                    )
                                )
                            }

                        </div>

                        <button
                            type="submit"
                            className="rf-submit-btn"
                        >
                            Get Result
                        </button>

                    </form>

                </div>

            </div>

        </div>

    )

}

export default ResultForm