import { useLocation, useNavigate } from "react-router-dom"
import "../routerCss/resultPhoto.css"

const ResultPhoto = () => {

    const navigate = useNavigate()
    const location = useLocation()

    const result = location.state

    const role = localStorage.getItem("Role")

    return (

        <div className="rpv-body">

            <div className="rpv-wrapper">

                {
                    result ?

                        (

                            <div className="rpv-card">

                                <div className="rpv-header">

                                    <h1 className="rpv-title">
                                        Examination Result
                                    </h1>

                                    {
                                        (
                                            role === "teacher" ||
                                            role === "principal"
                                        ) && (

                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        "/add-result",
                                                        {
                                                            state:
                                                                location.state
                                                        }
                                                    )
                                                }
                                                className="rpv-update-btn"
                                            >
                                                Update Result
                                            </button>

                                        )
                                    }

                                </div>

                                <img
                                    src={result.resultPhotoUrl}
                                    alt="Result"
                                    className="rpv-image"
                                />

                            </div>

                        )

                        :

                        (

                            <div className="rpv-empty">

                                <div className="rpv-empty-icon">
                                    📄
                                </div>

                                <h2 className="rpv-empty-title">
                                    No Result Found
                                </h2>

                                <p>
                                    Result is currently unavailable.
                                </p>

                            </div>

                        )
                }

            </div>

        </div>

    )

}

export default ResultPhoto