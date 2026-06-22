import { useLocation, useNavigate } from "react-router-dom"
import "../routerCss/principal.css"

const Principal = () => {

    const navigate = useNavigate()
    const location = useLocation()

    const college = location.state

    if (!college) {

        return (

            <div className="pr-error">

                <h2>
                    Principal Data Not Found
                </h2>

            </div>

        )

    }

    return (

        <div className="pr-body">

            {/* Hero Section */}

            <section className="pr-hero">

                <div className="pr-hero-card">

                    <div className="pr-photo-box">

                        <img
                            src={
                                college.collegePrincipalPhotoUrl
                            }
                            alt="Principal"
                            className="pr-photo"
                        />

                    </div>

                    <div className="pr-content">

                        <span className="pr-badge">

                            🎓 Leadership

                        </span>

                        <h1 className="pr-title">

                            Message From The Principal

                        </h1>

                        <p className="pr-message">

                            {
                                college.collegePrincipalDescription
                            }

                        </p>

                    </div>

                </div>

            </section>            {/* Signature Section */}

            <section className="pr-signature-section">

                <div className="pr-signature-card">

                    <h3 className="pr-signature-message">

                        With warm wishes & greetings for this year.
                        May all your goals be achieved and your
                        future shine brighter than ever.

                    </h3>

                    <div className="pr-signature">

                        <h2>

                            {
                                college.collegePrincipalName
                            }

                        </h2>

                        <span>
                            Principal
                        </span>

                    </div>

                </div>

            </section>

            {/* Info Grid */}

            <section className="pr-grid">

                {/* Contact Card */}

                <div className="pr-card">

                    <h2 className="pr-card-title">
                        Contact Information
                    </h2>

                    <div className="pr-contact">

                        <h3>
                            {college.collegeName}
                        </h3>

                        <p>
                            📍 {college.collegeAddress}
                        </p>

                        <p>
                            {college.collegeState}
                            {" - "}
                            {college.collegePincode}
                        </p>

                        <p>
                            📞 {college.collegePhone}
                        </p>

                        <p>
                            ✉️ {college.collegeEmail}
                        </p>

                    </div>

                    <div className="pr-socials">

                        <a
                            href={college.collegeFacebookUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="pr-social-btn"
                        >
                            Facebook
                        </a>

                        <a
                            href={college.collegeInstagramUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="pr-social-btn"
                        >
                            Instagram
                        </a>

                        <a
                            href={college.collegeYoutubeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="pr-social-btn"
                        >
                            YouTube
                        </a>

                        <a
                            href={college.collegeTwitterUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="pr-social-btn"
                        >
                            Twitter
                        </a>

                    </div>

                </div>

                {/* Quick Links */}

                <div className="pr-card">

                    <h2 className="pr-card-title">
                        Quick Links
                    </h2>

                    <div className="pr-links">                        <button
                        onClick={() =>
                            navigate(
                                "/college",
                                {
                                    state: college
                                }
                            )
                        }
                        className="pr-link-btn"
                    >
                        College
                    </button>

                        <button
                            onClick={() =>
                                navigate("/teacher")
                            }
                            className="pr-link-btn"
                        >
                            Faculty
                        </button>

                        <button
                            onClick={() =>
                                navigate("/sports")
                            }
                            className="pr-link-btn"
                        >
                            Achievements
                        </button>

                        <button
                            onClick={() =>
                                navigate("/events")
                            }
                            className="pr-link-btn"
                        >
                            Events
                        </button>

                        <button
                            onClick={() =>
                                navigate("/result-form")
                            }
                            className="pr-link-btn"
                        >
                            Results
                        </button>

                        <button
                            onClick={() =>
                                navigate("/festivals")
                            }
                            className="pr-link-btn"
                        >
                            Gallery
                        </button>

                        <button
                            onClick={() =>
                                navigate("/queries")
                            }
                            className="pr-link-btn"
                        >
                            Queries
                        </button>

                    </div>

                </div>

                {/* Location Card */}

                <div className="pr-card">

                    <h2 className="pr-card-title">
                        Campus Location
                    </h2>

                    <p className="pr-location-text">

                        📍 {college.locationAddress}

                    </p>

                </div>

            </section>

            {/* Map Section */}

            <section className="pr-map-section">

                <h2 className="pr-map-title">
                    Find Us On Map
                </h2>

                <div className="pr-map-wrapper">

                    <iframe
                        className="pr-map"
                        width="100%"
                        height="450"
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={`https://www.google.com/maps?q=${college.locationLat},${college.locationLng}&output=embed`}
                    >
                    </iframe>

                </div>

            </section>

        </div>

    )

}

export default Principal