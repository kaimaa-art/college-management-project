import axios from "axios"
import { useNavigate } from "react-router-dom"
import "../routerCss/feeChart.css"
import { useState } from "react"
import Swal from "sweetalert2"

const FeeChart = () => {

    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [selectedDept, setSelectedDept] = useState("")

    const role = localStorage.getItem("Role")

    const departments = [
        "EE",
        "ECE",
        "ME",
        "CE",
        "CSE"
    ]

    const handleSubmit = async (e) => {

        e.preventDefault()

        if (!selectedDept) {

            Swal.fire({
                icon: "warning",
                title: "Department Required",
                text: "Please select a department"
            })

            return
        }

        try {

            setLoading(true)

            const res = await axios.get(

                import.meta.env.VITE_FEE_CHART_GET +
                `${selectedDept}`,

                {
                    headers: {
                        Authorization:
                            "Bearer " +
                            localStorage.getItem("Token")
                    }
                }

            )

            navigate(
                "/fee-chart-photo",
                {
                    state: res.data.feeChart
                }
            )

        }

        catch (err) {

            console.log(err)
            setLoading(false)

            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Data not found"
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
                            F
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

        <div className="fc-body">

            <div className="fc-wrapper">

                <div className="fc-card">

                    <div className="fc-header">

                        <h1 className="fc-title">
                            Fee Structure
                        </h1>

                        <p className="fc-subtitle">
                            Select your department to view fee chart
                        </p>

                    </div>                    {
                        role === "teacher" ||
                            role === "principal" ?

                            (

                                <button
                                    onClick={() =>
                                        navigate(
                                            "/add-fee-chart"
                                        )
                                    }
                                    className="fc-add-btn"
                                >
                                    + Add Fee Chart
                                </button>

                            )

                            : null
                    }

                    <form
                        onSubmit={handleSubmit}
                        className="fc-form"
                    >

                        <h3 className="fc-section-title">
                            Select Department
                        </h3>

                        <div className="fc-department-grid">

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
                                                    "fc-dept-card fc-dept-active"
                                                    :
                                                    "fc-dept-card"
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
                                                className="fc-radio"
                                            />

                                            <span className="fc-dept-name">

                                                {dept}

                                            </span>

                                        </label>

                                    )
                                )
                            }

                        </div>

                        <button
                            type="submit"
                            className="fc-submit-btn"
                        >
                            Show Fee Chart
                        </button>

                    </form>

                </div>

            </div>

        </div>

    )

}

export default FeeChart