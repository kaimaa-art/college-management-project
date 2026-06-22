import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import "../routerCss/occations.css"
import Swal from "sweetalert2"
import axios from "axios"

const FestivalsOccations = () => {

    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [allFestivals, setAllFestivals] = useState([])
    const [search, setSearch] = useState("")

    const role = localStorage.getItem("Role")

    const canManage =
        role === "teacher" ||
        role === "principal"

    useEffect(() => {

        fetchFestivals()

    }, [])

    const fetchFestivals = async () => {

        try {

            setLoading(true)

            const res = await axios.get(

                import.meta.env.VITE_OCCATION_GET_ALL_FESTIVAL,

                {
                    headers: {
                        Authorization:
                            "Bearer " +
                            localStorage.getItem("Token")
                    }
                }

            )

            setAllFestivals(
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

    const filteredFestivals =
        allFestivals.filter(item =>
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

    } if (allFestivals.length === 0) {

        return (

            <div className="eo-empty">

                <div className="eo-empty-box">

                    <div className="eo-empty-icon">
                        🎊
                    </div>

                    <h1 className="eo-empty-title">
                        No Festivals Available
                    </h1>

                    <p className="eo-empty-text">
                        Add your first festival celebration
                    </p>

                    {
                        canManage &&

                        <button
                            onClick={() =>
                                navigate("/add-occasion")
                            }
                            className="eo-empty-btn"
                        >
                            Add Festival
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
                        Festivals & Celebrations
                    </h1>

                    <p className="eo-subtitle">

                        {filteredFestivals.length}
                        {" "}
                        Festivals Available

                    </p>

                </div>

                <div className="eo-actions">

                    <input
                        type="text"
                        placeholder="Search Festival..."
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
                            + Add Festival
                        </button>
                    }

                </div>

            </div>

            <div className="eo-wrapper">

                {
                    filteredFestivals.length === 0 ?

                        (

                            <div className="eo-search-empty">

                                <div className="eo-search-empty-icon">
                                    🔍
                                </div>

                                <h2>
                                    No Matching Festivals
                                </h2>

                                <p>
                                    Try another keyword
                                </p>

                            </div>

                        )

                        :

                        (

                            filteredFestivals.map(
                                (
                                    festival,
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
                                                        festival
                                                }
                                            )
                                        }
                                    >

                                        <div className="eo-image-wrap">

                                            <img
                                                src={
                                                    festival.occationPhoto1Url
                                                }
                                                alt={
                                                    festival.occationName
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
                                                    festival.occationDate
                                                }

                                            </div>

                                        </div>

                                        <div className="eo-content">

                                            <div className="eo-type">

                                                🎊 Festival

                                            </div>

                                            <h3 className="eo-card-title">

                                                {
                                                    festival.occationName
                                                }

                                            </h3>

                                            {
                                                festival.occationDescription &&

                                                (
                                                    <p className="eo-desc">

                                                        {
                                                            festival.occationDescription
                                                        }

                                                    </p>
                                                )
                                            }

                                            <div className="eo-meta">

                                                <span>

                                                    ⏰
                                                    {" "}
                                                    {
                                                        festival.occationTime
                                                    }

                                                </span>

                                            </div>

                                            {
                                                festival.occationOrganizer &&

                                                (
                                                    <div className="eo-organizer">

                                                        👤
                                                        {" "}
                                                        {
                                                            festival.occationOrganizer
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

export default FestivalsOccations