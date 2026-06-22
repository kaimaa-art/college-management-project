import "../routerCss/quaries.css"
import { useState } from "react"
import axios from "axios"
import Swal from "sweetalert2"
import { useNavigate } from "react-router-dom"

const Quaries = () => {

    const [query, setQuery] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = async (e) => {

        e.preventDefault()

        if (!query.trim()) {

            Swal.fire({
                icon: "warning",
                title: "Empty Query",
                text: "Please write your query first"
            })

            return
        }

        try {

            setLoading(true)

            await axios.post(

                import.meta.env.VITE_QUERIE_POST,

                {
                    query
                },

                {
                    headers: {
                        Authorization:
                            "Bearer " +
                            localStorage.getItem("Token")
                    }
                }

            )
            setLoading(false)

            await Swal.fire({

                icon: "success",

                title: "Query Submitted",

                text:
                    "Your query has been sent successfully"

            })

            setQuery("")

            navigate("/dashboard")

        }

        catch (error) {

            console.log(error)
            setLoading(false)

            Swal.fire({

                icon: "error",

                title: "Failed",

                text:
                    "Failed to send query"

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
                        Q
                        </div>

                    </div>

                    <h2 className="loader-title">
                        Sending...
                    </h2>

                    <p className="loader-subtitle">
                        processing...
                    </p>

                </div>

            </div>

        )

    }

    return (

        <div className="qr-body">

            <div className="qr-wrapper">

                <div className="qr-card">

                    <div className="qr-header">

                        <span className="qr-badge">

                            💬 Student Support

                        </span>

                        <h1 className="qr-title">

                            Need Help?

                        </h1>

                        <p className="qr-subtitle">

                            Submit your query and our team
                            will get back to you shortly.

                        </p>

                    </div>
                    <form
                        className="qr-form"
                        onSubmit={handleSubmit}
                    >

                        <label className="qr-label">

                            Your Query

                        </label>

                        <textarea
                            className="qr-textarea"
                            placeholder="Describe your issue, question, or feedback..."
                            rows="8"
                            value={query}
                            onChange={(e) =>
                                setQuery(
                                    e.target.value
                                )
                            }
                        />

                        <div className="qr-footer">

                            <button
                                type="submit"
                                className="qr-submit-btn"
                            >

                                Submit Query

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    )

}

export default Quaries