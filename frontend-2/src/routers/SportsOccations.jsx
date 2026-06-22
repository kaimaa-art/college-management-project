import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import "../routerCss/occations.css"
import Swal from "sweetalert2"
import axios from "axios"

const SportsOccations = () => {

    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [allSports, setAllSports] = useState([])
    const [search, setSearch] = useState("")

    const role = localStorage.getItem("Role")

    const canManage =
        role === "teacher" ||
        role === "principal"

    useEffect(() => {

        fetchSports()

    }, [])

    const fetchSports = async () => {

        try {

            setLoading(true)

            const res = await axios.get(

                import.meta.env.VITE_OCCATION_GET_ALL_SPORT,

                {
                    headers: {
                        Authorization:
                            "Bearer " +
                            localStorage.getItem("Token")
                    }
                }

            )

            setAllSports(
                res?.data?.occations || []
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

    const filteredSports =
        allSports.filter(item =>
            item.occationName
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
    if (allSports.length === 0) {

        return (

            <div className="eo-empty">

                <div className="eo-empty-box">

                    <div className="eo-empty-icon">
                        🏆
                    </div>

                    <h1 className="eo-empty-title">
                        No Sports Available
                    </h1>

                    <p className="eo-empty-text">
                        Add your first sports achievement
                    </p>

                    {
                        canManage &&

                        <button
                            onClick={() =>
                                navigate("/add-occasion")
                            }
                            className="eo-empty-btn"
                        >
                            Add Sports
                        </button>
                    }

                </div>

            </div>

        )

    }

    return (

        <div className="eo-body">

            <div className="eo-header">

                <div>

                    <h1 className="eo-title">
                        Sports & Achievements
                    </h1>

                    <p className="eo-subtitle">

                        {filteredSports.length}
                        {" "}
                        Sports Records Available

                    </p>

                </div>

                <div className="eo-actions">

                    <input
                        type="text"
                        placeholder="Search Sports..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        className="eo-search"
                    />

                    {
                        canManage &&

                        <button
                            onClick={() =>
                                navigate("/add-occasion")
                            }
                            className="eo-add-btn"
                        >
                            + Add Sports
                        </button>
                    }

                </div>

            </div>

            <div className="eo-wrapper">

                {
                    filteredSports.length === 0 ?

                        (

                            <div className="eo-search-empty">

                                <div className="eo-search-empty-icon">
                                    🔍
                                </div>

                                <h2>
                                    No Matching Sports Found
                                </h2>

                                <p>
                                    Try another keyword
                                </p>

                            </div>

                        )

                        :

                        (

                            filteredSports.map(
                                (
                                    sport,
                                    index
                                ) => (

                                    <div
                                        key={index}
                                        className="eo-card"
                                        onClick={() =>
                                            navigate(
                                                "/occation-status",
                                                {
                                                    state:
                                                        sport
                                                }
                                            )
                                        }
                                    >

                                        <div className="eo-image-wrap">

                                            <img
                                                src={
                                                    sport.occationPhoto1Url
                                                }
                                                alt={
                                                    sport.occationName
                                                }
                                                className="eo-image"
                                            />

                                            <div className="eo-overlay">

                                                <span className="eo-view-btn">
                                                    View Details →
                                                </span>

                                            </div>

                                            <div className="eo-date-badge">

                                                📅
                                                {" "}
                                                {
                                                    sport.occationDate
                                                }

                                            </div>

                                        </div>

                                        <div className="eo-content">

                                            <div className="eo-type">

                                                🏆 Sports

                                            </div>

                                            <h3 className="eo-card-title">

                                                {
                                                    sport.occationName
                                                }

                                            </h3>

                                            {
                                                sport.occationDescription &&

                                                (
                                                    <p className="eo-desc">

                                                        {
                                                            sport.occationDescription
                                                        }

                                                    </p>
                                                )
                                            }

                                            <div className="eo-meta">

                                                <span>

                                                    ⏰
                                                    {" "}
                                                    {
                                                        sport.occationTime
                                                    }

                                                </span>

                                            </div>

                                            {
                                                sport.occationOrganizer &&

                                                (
                                                    <div className="eo-organizer">

                                                        👤
                                                        {" "}
                                                        {
                                                            sport.occationOrganizer
                                                        }

                                                    </div>
                                                )
                                            }

                                        </div>

                                    </div>

                                )
                            )

                        )
                }

            </div>

        </div>

    )

}

export default SportsOccations