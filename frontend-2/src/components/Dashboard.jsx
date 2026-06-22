import { useNavigate } from "react-router-dom"
import "../css/dashboard.css"

import Swal from "sweetalert2"
import axios from "axios"

import studentImg from "../assets/OIP (1).webp"
import resultImg from "../assets/OIP (3).webp"
import teacherImg from "../assets/vector-teaching-icon.jpg"
import deptImg from "../assets/OIP (2).webp"
import feeImg from "../assets/OIP (1).jpeg"

import facebook from "../assets/f_logo_RGB-Blue_1024.png"
import instagram from "../assets/download.png"
import youtube from "../assets/3610206.png"
import twitter from "../assets/x-new-twitter-logo-free-png.webp"
import { useEffect, useState } from "react"

const Dashboard = () => {

    const [loading, setLoading] = useState(false)
    const [collegeInfo, setCollegeInfo] = useState(null)
    const [checkData, setCheckData] = useState(false)
    const [email, setEmail] = useState(localStorage.getItem('Email'))

    const role = localStorage.getItem("Role")

    const navigate = useNavigate()

    useEffect(() => {
        collegeData()
    }, [])

    const logoutHandler = async () => {

        try {

            const result = await Swal.fire({
                title: "Logout?",
                text: "Do you want to logout from your account?",
                icon: "question",
                showCancelButton: true,
                confirmButtonColor: "#dc3545",
                cancelButtonColor: "#6c757d",
                confirmButtonText: "Yes, Logout"
            })

            if (!result.isConfirmed) {
                return
            }

            localStorage.clear()

            await Swal.fire({
                icon: "success",
                title: "Logged Out",
                text: "You have been logged out successfully"
            })

            navigate("/login")

        }

        catch (err) {

            console.log("something went wrong in logout")
            console.log(err)

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to logout"
            })
        }
    }

    const collegeData = async () => {
        try {
            setLoading(true)

            const res = await axios.get(
                import.meta.env.VITE_COLLEGE_GET,
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("Token")
                    }
                }
            )

            const data = res.data

            const college = data?.data
            // console.log(college)
            const principalID = localStorage.getItem("ID")
            // console.log(principalID)
            // console.log(college.UID)
            // console.log(college)

            setCollegeInfo(college)

            if (!college) {

                if (email?.includes("790390")) {
                    setCheckData(true)
                    return
                }

                Swal.fire({
                    icon: "error",
                    title: "not found college on that code",
                    text: "invalid college code"
                })

                navigate('/login')
                return
            }
            else {
                if (email?.includes("790390") && principalID != college.UID) {
                    Swal.fire({
                        icon: "error",
                        title: "unauthorised access",
                        text: "you are not the principal of that college"
                    })

                    navigate('/login')
                    return
                }
            }

        }

        catch (err) {
            console.log(err);

            let message = "Unknown error";

            if (err.response?.data?.error) {
                if (typeof err.response.data.error === "string") {
                    message = err.response.data.error;
                } else if (typeof err.response.data.error === "object") {
                    message = err.response.data.error.message || JSON.stringify(err.response.data.error);
                }
            } else if (err.message) {
                message = err.message;
            }

            Swal.fire({
                icon: "error",
                title: "Error",
                text: message
            });

            navigate("/login");
        }
        finally {
            setLoading(false)
        }
    }


    return (
        loading ?
            (
                <div className="app-loader">

                    <div className="loader-card">

                        <div className="loader-ring">

                            <div className="loader-logo">
                                TC
                            </div>

                        </div>

                        <h2 className="loader-title">
                            Toofani Campus
                        </h2>

                        <p className="loader-subtitle">
                            processing...
                        </p>

                    </div>

                </div>
            ) :
            (

                checkData ?
                    (
                        <div className="no-college-body">
                            <div className="no-college-wrapper">
                                <h1 className="add-teacher-h1">There is no college on the given college code</h1>
                                {
                                    role === "principal" ?
                                        (
                                            <button
                                                onClick={() => navigate("/add-college")}
                                                className="no-college-button btn btn-primary"
                                            >
                                                ADD COLLEGE
                                            </button>
                                        ) : null
                                }
                            </div>
                        </div>
                    ) :
                    (
                        < div className="wrapper" >


                            {/* College Logo */}

                            < div className="college-logo" >

                                <div className="college-logo-1">
                                    <img src={collegeInfo?.collegeLogoUrl} alt="college logo" />
                                </div>

                                <div className="college-logo-2">
                                    <h1>{collegeInfo?.collegeName}</h1>
                                    <p>{collegeInfo?.collegeAddress}</p>
                                    <div className="dashboard-btns">
                                        {
                                            role === "principal" ?
                                                (
                                                    <button
                                                        className="add-result btn btn-primary"
                                                        onClick={() =>
                                                            navigate("/add-college", {
                                                                state: collegeInfo
                                                            })
                                                        }
                                                    >
                                                        UPDATE
                                                    </button>
                                                ) : null
                                        }
                                        <button
                                            onClick={logoutHandler}
                                            className="logout-btn">
                                            LOGOUT
                                        </button>
                                    </div>
                                </div>

                            </div >


                            {/* Carousel */}

                            < div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel" >

                                <div className="carousel-inner">

                                    <div className="carousel-item active">
                                        <img src={collegeInfo?.collegePhoto1Url} className="d-block w-100 carousel-img" alt="slide" />
                                    </div>

                                    <div className="carousel-item">
                                        <img src={collegeInfo?.collegePhoto2Url} className="d-block w-100 carousel-img" alt="slide" />
                                    </div>

                                    <div className="carousel-item">
                                        <img src={collegeInfo?.collegePhoto3Url} className="d-block w-100 carousel-img" alt="slide" />
                                    </div>

                                </div>

                                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                                    <span className="carousel-control-prev-icon"></span>
                                </button>

                                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                                    <span className="carousel-control-next-icon"></span>
                                </button>

                            </div >


                            {/* Dashboard Cards */}

                            < div className="small-divs" >

                                <div onClick={() => navigate("/student")} className="small-div-part-1">
                                    <img src={studentImg} className="small-div-part-2" alt="students" />
                                    <p className="button">STUDENTS</p>
                                </div>

                                <div onClick={() => navigate("/result-form")} className="small-div-part-1">
                                    <img src={resultImg} className="small-div-part-2" alt="results" />
                                    <p className="button">RESULTS</p>
                                </div>

                                <div onClick={() => navigate("/teacher")} className="small-div-part-1">
                                    <img src={teacherImg} className="small-div-part-2" alt="teachers" />
                                    <p className="button">TEACHERS</p>
                                </div>

                                <div onClick={() => navigate("/departments")} className="small-div-part-1">
                                    <img src={deptImg} className="small-div-part-2" alt="departments" />
                                    <p className="button">DEPARTMENTS</p>
                                </div>

                                <div onClick={() => navigate("/fee-chart")} className="small-div-part-1">
                                    <img src={feeImg} className="small-div-part-2" alt="fee chart" />
                                    <p className="button">FEE CHART</p>
                                </div>

                            </div >


                            {/* About Section */}

                            < div className="about-thoughts" >

                                <div onClick={() => navigate("/college", { state: collegeInfo })} className="about-college">

                                    <h3>ABOUT COLLEGE</h3>

                                    <img src={collegeInfo?.collegePhoto1Url} alt="college" className="college-img" />

                                    <p>
                                        Our college is a distinguished institution dedicated to fostering excellence,
                                        creativity, and leadership. With world-class academics and inspiring learning
                                        culture we shape minds that shape the future.
                                    </p>

                                    <p className="button">READ</p>

                                </div>


                                <div onClick={() => navigate("/principal", { state: collegeInfo })} className="about-principal">

                                    <h3>PRINCIPAL'S MESSAGE</h3>

                                    <img src={collegeInfo?.collegePrincipalPhotoUrl} alt="principal" className="principal-img" />

                                    <p>
                                        Education is not merely about acquiring knowledge but shaping character
                                        and nurturing wisdom. At our college we inspire students to think beyond
                                        boundaries and lead with purpose.
                                    </p>

                                    <p className="button">READ</p>

                                </div>

                            </div >


                            {/* Gallery */}

                            < h1 className="college-gallery-h1" > COLLEGE GALLERY</h1 >

                            <div className="gallery-divs">

                                <div onClick={() => navigate("/events")} className="events-gallery">
                                    <img src={collegeInfo?.collegeEventPhotoUrl} className="events-gallery-img" alt="events" />
                                    <h3 className="events-gallery-h3">EVENTS</h3>
                                </div>

                                <div onClick={() => navigate("/sports")} className="sports-gallery">
                                    <img src={collegeInfo?.collegeSportPhotoUrl} className="sports-gallery-img" alt="sports" />
                                    <h3 className="sports-gallery-h3">SPORTS</h3>
                                </div>

                                <div onClick={() => navigate("/festivals")} className="festival-gallery">
                                    <img src={collegeInfo?.collegeFestivalPhotoUrl} className="festival-gallery-img" alt="festivals" />
                                    <h3 className="festival-gallery-h3">FESTIVALS</h3>
                                </div>

                            </div>


                            {/* Contact / Quick Links / Location */}

                            <h1 className="reaching-us-h1">We’re Here to Help</h1>

                            <div className="riching-us">


                                {/* Contact */}

                                <div className="contact-us">

                                    <div className="contact-us-1">
                                        <h2>CONTACT US</h2>
                                    </div>

                                    <div className="contact-us-2">

                                        <h4>{collegeInfo?.collegeName}</h4>

                                        <p className="contact-paras">
                                            {collegeInfo?.collegeAddress} <br />
                                            {collegeInfo?.collegeState} - {collegeInfo?.collegePincode} <br />
                                            Phone - {collegeInfo?.collegePhone} <br />
                                            Email - {collegeInfo?.collegeEmail}
                                        </p>

                                    </div>

                                    <p>Follow us on:-</p>

                                    <div className="contact-us-3">

                                        <div className="links">
                                            <a href={collegeInfo?.collegeFacebookUrl} target="_blank" rel="noopener noreferrer">
                                                <img className="contact-us-images" src={facebook} alt="facebook logo" />
                                            </a>
                                        </div>

                                        <div className="links">
                                            <a href={collegeInfo?.collegeInstagramUrl} target="_blank" rel="noopener noreferrer">
                                                <img className="contact-us-images" src={instagram} alt="instagram logo" />
                                            </a>
                                        </div>

                                        <div className="links">
                                            <a href={collegeInfo?.collegeYoutubeUrl} target="_blank" rel="noopener noreferrer">
                                                <img className="contact-us-images" src={youtube} alt="youtube logo" />
                                            </a>
                                        </div>

                                        <div className="links">
                                            <a href={collegeInfo?.collegeTwitterUrl} target="_blank" rel="noopener noreferrer">
                                                <img className="contact-us-images" src={twitter} alt="twitter logo" />
                                            </a>
                                        </div>

                                    </div>

                                </div>


                                {/* Quick Links */}

                                <div className="quick-links">

                                    <div className="quick-links-1">
                                        <h2>QUICK LINKS</h2>
                                    </div>

                                    <div className="quick-link-2">

                                        <div onClick={() => navigate("/principal", { state: collegeInfo })} className="quick-links-2-1">PRINCIPAL</div>
                                        <div onClick={() => navigate("/teacher")} className="quick-links-2-1">FACULTIES</div>
                                        <div onClick={() => navigate("/sports")} className="quick-links-2-1">ACHIEVEMENTS</div>
                                        <div onClick={() => navigate("/events")} className="quick-links-2-1">EVENTS</div>
                                        <div onClick={() => navigate("/result-form")} className="quick-links-2-1">RESULTS</div>
                                        <div onClick={() => navigate("/festivals")} className="quick-links-2-1">GALLERIES</div>
                                        <div onClick={() => navigate("/queries")} className="quick-links-2-1">QUERIES</div>

                                    </div>

                                </div>


                                {/* Location */}

                                <div className='location'>
                                    <div className='location-1'>
                                        <h2>LOCATION</h2>
                                    </div>
                                    <div className='location-2'>
                                        <p style={{ marginBottom: "10px" }}>
                                            use the map for the location of the college
                                        </p>
                                        <iframe
                                            className="iframe-map"
                                            width="100%"
                                            height="450"
                                            loading="lazy"
                                            allowFullScreen
                                            referrerPolicy="no-referrer-when-downgrade"
                                            src={`https://www.google.com/maps?q=${collegeInfo?.locationLat},${collegeInfo?.locationLng}&output=embed`}
                                        >
                                        </iframe>
                                    </div>
                                </div>


                            </div>

                        </div >

                    )

            )
    )
}

export default Dashboard