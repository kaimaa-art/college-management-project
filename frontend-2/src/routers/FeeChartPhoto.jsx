import { useLocation, useNavigate } from "react-router-dom"
import "../routerCss/feeChartPhoto.css"

const FeeChartPhoto = () => {

    const navigate = useNavigate()
    const location = useLocation()

    const role = localStorage.getItem("Role")

    const feeChart = location.state

    return (

        <div className="fcp-body">

            <div className="fcp-wrapper">

                {
                    feeChart ?

                        (

                            <div className="fcp-card">

                                <div className="fcp-header">

                                    <h1 className="fcp-title">
                                        Fee Structure
                                    </h1>

                                    {
                                        role === "teacher" ||
                                            role === "principal" ?

                                            (

                                                <button
                                                    onClick={() =>
                                                        navigate(
                                                            "/add-fee-chart",
                                                            {
                                                                state:
                                                                    location.state
                                                            }
                                                        )
                                                    }
                                                    className="fcp-update-btn"
                                                >
                                                    Update Fee Chart
                                                </button>

                                            )

                                            : null
                                    }

                                </div>

                                <img
                                    src={
                                        feeChart.feeChartPhotoUrl
                                    }
                                    alt="Fee Chart"
                                    className="fcp-image"
                                />

                            </div>

                        )

                        :

                        (

                            <div className="fcp-empty">

                                <div className="fcp-empty-icon">
                                    📄
                                </div>

                                <h2 className="fcp-empty-title">
                                    No Fee Chart Found
                                </h2>

                                <p>
                                    Fee structure is not available.
                                </p>

                            </div>

                        )
                }

            </div>

        </div>

    )

}

export default FeeChartPhoto