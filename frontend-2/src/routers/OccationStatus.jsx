import { useLocation, useNavigate } from "react-router-dom"
import "../routerCss/occationStatus.css"
import { useState } from "react"
import Swal from "sweetalert2"
import axios from "axios"

const OccationStatus = () => {

    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()
    const location = useLocation()

    const role = localStorage.getItem("Role")

    const occation = location.state

    const deleteOccation = async (id) => {

        try {

            const result = await Swal.fire({

                title: "Delete Occasion ?",

                text:
                    "This action cannot be undone",

                icon: "warning",

                showCancelButton: true,

                confirmButtonColor: "#ef4444",

                confirmButtonText: "Delete"

            })

            if (!result.isConfirmed) return

            setLoading(true)

            await axios.delete(

                import.meta.env.VITE_OCCATION_DELETE + id,

                {
                    headers: {
                        Authorization:
                            "Bearer " +
                            localStorage.getItem("Token")
                    }
                }

            )
            setLoading(false)

            Swal.fire(
                "Deleted!",
                "Occasion deleted successfully",
                "success"
            )

            navigate("/events-occations")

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
                            O
                        </div>

                    </div>

                    <h2 className="loader-title">
                        Deleting...
                    </h2>

                    <p className="loader-subtitle">
                        processing...
                    </p>

                </div>

            </div>

        )

    } const categoryLabel =
        occation?.occationCategory === "event"
            ? "🎉 Event"
            : occation?.occationCategory === "festival"
                ? "🎊 Festival"
                : "🏆 Sports"

    return (

        <div className="os-body">

            <div className="os-wrapper">

                {/* Header */}

                <div className="os-header">

                    <div>

                        <div className="os-badge">
                            {categoryLabel}
                        </div>

                        <h1 className="os-title">
                            {occation?.occationName}
                        </h1>

                    </div>

                    {
                        (
                            role === "teacher" ||
                            role === "principal"
                        ) && (

                            <div className="os-actions">

                                <button
                                    onClick={() =>
                                        navigate(
                                            "/add-occasion",
                                            {
                                                state: occation
                                            }
                                        )
                                    }
                                    className="os-edit-btn"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        deleteOccation(
                                            occation._id
                                        )
                                    }
                                    className="os-delete-btn"
                                >
                                    Delete
                                </button>

                            </div>

                        )
                    }

                </div>

                {/* Info Card */}

                <div className="os-info-card">

                    <div className="os-info-grid">

                        <div className="os-info-item">

                            <span>
                                👤 Organizer
                            </span>

                            <h4>
                                {
                                    occation?.occationOrganizer
                                }
                            </h4>

                        </div>

                        <div className="os-info-item">

                            <span>
                                📅 Date
                            </span>

                            <h4>
                                {
                                    occation?.occationDate
                                }
                            </h4>

                        </div>

                        <div className="os-info-item">

                            <span>
                                ⏰ Time
                            </span>

                            <h4>
                                {
                                    occation?.occationTime
                                }
                            </h4>

                        </div>

                    </div>

                    <div className="os-description">

                        <h3>
                            Description
                        </h3>

                        <p>
                            {
                                occation?.occationDescription
                            }
                        </p>

                    </div>

                </div>

                {/* Gallery */}

                <div className="os-gallery">

                    {
                        [
                            occation?.occationPhoto1Url,
                            occation?.occationPhoto2Url,
                            occation?.occationPhoto3Url,
                            occation?.occationPhoto4Url
                        ]

                            .filter(Boolean)

                            .map((img, index) => (

                                <div
                                    key={index}
                                    className="os-image-card"
                                >

                                    <img
                                        src={img}
                                        alt={`occasion-${index}`}
                                        className="os-image"
                                    />

                                </div>

                            ))
                    }

                </div>

            </div>

        </div>

    )

}

export default OccationStatus