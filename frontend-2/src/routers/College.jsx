import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import "../routerCss/college.css"

const College = () => {

    const navigate = useNavigate()
    const location = useLocation()

    const college = location.state

    const slideTexts = [
        {
            title: college.collegeName,
            subtitle: "Building Future Engineers Through Innovation & Excellence"
        },
        {
            title: "A Legacy of Learning & Innovation",
            subtitle: ""
        },
        {
            title: "Empowering Minds, Creating Leaders",
            subtitle: ""
        }
    ]

    const images = [
        college.collegePhoto1Url,
        college.collegePhoto2Url,
        college.collegePhoto3Url
    ].filter(Boolean)

    const [currentSlide, setCurrentSlide] = useState(0)

    useEffect(() => {

        if (images.length <= 1) return

        const interval = setInterval(() => {

            setCurrentSlide(prev =>
                (prev + 1) % images.length
            )

        }, 4000)

        return () => clearInterval(interval)

    }, [images.length])

    if (!college) {

        return (

            <div className="cl-error">

                <h2>College Data Not Found</h2>

            </div>

        )

    }

    return (

        <div className="cl-body">

            {/* Hero Section */}

            <section className="cl-hero">

                <div className="cl-overlay">

                    <img
                        src={images[currentSlide]}
                        alt={college.collegeName}
                        className="cl-hero-image"
                    />
                    <div className="cl-hero-content">

                        <h1 className="cl-title">
                            {slideTexts[currentSlide].title}
                        </h1>

                        {
                            slideTexts[currentSlide].subtitle &&
                            (
                                <p className="cl-tagline">
                                    {slideTexts[currentSlide].subtitle}
                                </p>
                            )
                        }

                    </div>
                </div>

            </section>

            <section className="cl-about">

                <div className="cl-about-card">

                    <h2 className="cl-about-title">
                        <span className="cl-about-line"></span>
                        A Legacy of Learning & Innovation
                        <span className="cl-about-line"></span>
                    </h2>

                    <p className="cl-about-text">
                        {college.collegeDescription}
                    </p>

                </div>

            </section>

            {/* Info Grid */}

            <section className="cl-grid">                {/* Contact Card */}

                <div className="cl-card">

                    <h2 className="cl-card-title">
                        Contact Information
                    </h2>

                    <div className="cl-contact-info">

                        <h3>
                            {college.collegeName}
                        </h3>

                        <p>
                            📍 {college.collegeAddress}
                        </p>

                        <p>
                            {college.collegeState} - {college.collegePincode}
                        </p>

                        <p>
                            📞 {college.collegePhone}
                        </p>

                        <p>
                            ✉️ {college.collegeEmail}
                        </p>

                    </div>

                    <div className="cl-social-links">

                        <a
                            href={college.collegeFacebookUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="cl-social-btn"
                        >
                            Facebook
                        </a>

                        <a
                            href={college.collegeInstagramUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="cl-social-btn"
                        >
                            Instagram
                        </a>

                        <a
                            href={college.collegeYoutubeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="cl-social-btn"
                        >
                            YouTube
                        </a>

                        <a
                            href={college.collegeTwitterUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="cl-social-btn"
                        >
                            Twitter
                        </a>

                    </div>

                </div>

                {/* Quick Links */}

                <div className="cl-card">

                    <h2 className="cl-card-title">
                        Quick Links
                    </h2>

                    <div className="cl-links">

                        <button
                            onClick={() =>
                                navigate(
                                    "/principal",
                                    {
                                        state: college
                                    }
                                )
                            }
                            className="cl-link-btn"
                        >
                            Principal
                        </button>

                        <button
                            onClick={() =>
                                navigate("/teacher")
                            }
                            className="cl-link-btn"
                        >
                            Faculty
                        </button>

                        <button
                            onClick={() =>
                                navigate("/Sports")
                            }
                            className="cl-link-btn"
                        >
                            Achievements
                        </button>

                        <button
                            onClick={() =>
                                navigate("/Events")
                            }
                            className="cl-link-btn"
                        >
                            Events
                        </button>

                        <button
                            onClick={() =>
                                navigate("/result-form")
                            }
                            className="cl-link-btn"
                        >
                            Results
                        </button>

                        <button
                            onClick={() =>
                                navigate("/Festivals")
                            }
                            className="cl-link-btn"
                        >
                            Gallery
                        </button>

                        <button
                            onClick={() =>
                                navigate("/queries")
                            }
                            className="cl-link-btn"
                        >
                            Queries
                        </button>

                    </div>

                </div>                {/* Location Card */}

                <div className="cl-card">

                    <h2 className="cl-card-title">
                        College Location
                    </h2>

                    <div className="cl-location-info">

                        <p className="cl-location-address">

                            📍 {college.locationAddress}

                        </p>

                    </div>

                </div>

            </section>

            {/* Map Section */}

            <section className="cl-map-section">

                <h2 className="cl-map-title">

                    Find Us On Map

                </h2>

                <div className="cl-map-wrapper">

                    <iframe
                        className="cl-map"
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

export default College