import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import "../routerCss/occations.css"
import Swal from "sweetalert2"
import axios from "axios"

const EventsOccations = () => {

    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [allEvents, setAllEvents] = useState([])
    const [search, setSearch] = useState("")

    const role = localStorage.getItem("Role")

    const canManage =
        role === "teacher" ||
        role === "principal"

    useEffect(() => {

        fetchEvents()

    }, [])

    const fetchEvents = async () => {

        try {

            setLoading(true)

            const res = await axios.get(

                import.meta.env.VITE_OCCATION_GET_ALL_EVENT,

                {
                    headers: {
                        Authorization:
                            "Bearer " +
                            localStorage.getItem("Token")
                    }
                }

            )

            setAllEvents(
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

    const filteredEvents =
        allEvents.filter(event =>
            event.occationName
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
                            E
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

    if (allEvents.length === 0) {

        return (

            <div className="eo-empty">

                <div className="eo-empty-box">

                    <div className="eo-empty-icon">
                        🎉
                    </div>

                    <h1 className="eo-empty-title">
                        No Events Available
                    </h1>

                    <p className="eo-empty-text">
                        Add your first event to get started
                    </p>

                    {
                        canManage &&

                        <button
                            onClick={() =>
                                navigate(
                                    "/add-occasion"
                                )
                            }
                            className="eo-empty-btn"
                        >
                            Add Event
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
                        Events & Occasions
                    </h1>

                    <p className="eo-subtitle">

                        {filteredEvents.length}
                        {" "}
                        Events Available

                    </p>

                </div>

                <div className="eo-actions">

                    <input
                        type="text"
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        placeholder="Search Event..."
                        className="eo-search"
                    />

                    {
                        canManage &&

                        <button
                            onClick={() =>
                                navigate(
                                    "/add-occasion"
                                )
                            }
                            className="eo-add-btn"
                        >
                            + Add Event
                        </button>
                    }

                </div>

            </div>

            <div className="eo-wrapper">                {
                filteredEvents.length === 0 ?

                    (

                        <div className="eo-search-empty">

                            <div className="eo-search-empty-icon">
                                🔍
                            </div>

                            <h2>
                                No Matching Events
                            </h2>

                            <p>
                                Try searching with another keyword
                            </p>

                        </div>

                    )

                    :

                    (

                        filteredEvents.map(
                            (
                                event,
                                index
                            ) => (

                                <div
                                    key={index}
                                    className="eo-card"
                                    onClick={() =>
                                        navigate(
                                            "/occation-status",
                                            {
                                                state: event
                                            }
                                        )
                                    }
                                >

                                    <div className="eo-image-wrap">

                                        <img
                                            src={
                                                event.occationPhoto1Url
                                            }
                                            alt={
                                                event.occationName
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
                                                event.occationDate
                                            }

                                        </div>

                                    </div>

                                    <div className="eo-content">

                                        <div className="eo-type">

                                            🎉 Event

                                        </div>

                                        <h3 className="eo-card-title">

                                            {
                                                event.occationName
                                            }

                                        </h3>

                                        {
                                            event.occationDescription &&

                                            (
                                                <p className="eo-desc">

                                                    {
                                                        event.occationDescription
                                                    }

                                                </p>
                                            )
                                        }

                                        <div className="eo-meta">

                                            <span>

                                                ⏰
                                                {" "}
                                                {
                                                    event.occationTime
                                                }

                                            </span>

                                        </div>

                                        {
                                            event.occationOrganizer &&

                                            (
                                                <div className="eo-organizer">

                                                    👤
                                                    {" "}
                                                    {
                                                        event.occationOrganizer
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

export default EventsOccations