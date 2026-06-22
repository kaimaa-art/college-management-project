import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../css/login.css"
import Swal from "sweetalert2"
import axios from "axios"

const ForgotPassword = () => {

    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const submitHandler = async (e) => {

        e.preventDefault()

        if (!email) {
            return Swal.fire({
                icon: "warning",
                title: "Email Required",
                text: "Please enter your email"
            })
        }

        try {

            setLoading(true)

            const response = await axios.post(
                import.meta.env.VITE_SEND_OTP,
                { email }
            )

            Swal.fire({
                icon: "success",
                title: "OTP Sent",
                text: response.data.msg
            })

            navigate("/verify-otp", {
                state: { email }
            })

        }
        catch (error) {

            console.log(error)

            Swal.fire({
                icon: "error",
                title: "Failed",
                text: error?.response?.data?.msg || "Something went wrong"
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
                            TC
                        </div>

                    </div>

                    <h2 className="loader-title">
                        Toofani Campus
                    </h2>

                    <p className="loader-subtitle">
                        Sending otp...
                    </p>

                </div>

            </div>
        )
    }

    return (

        <div className="login-wrapper">

            <div className="login-bg-circle login-bg-circle-1"></div>
            <div className="login-bg-circle login-bg-circle-2"></div>

            <div className="login-wrapper-box login-card">

                <div className="login-top">

                    <div className="login-logo">
                        🔐
                    </div>

                    <h1 className="login-heading">
                        Forgot Password
                    </h1>

                    <p className="login-subtitle">
                        Enter your registered email address and we'll send you a verification OTP.
                    </p>

                </div>

                <form
                    className="login-wrapper-form"
                    onSubmit={submitHandler}
                >

                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address"
                        type="email"
                        className="login-form-input"
                    />

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        Send OTP
                    </button>

                </form>

                <div className="login-form-paras">

                    <div className="login-inside-form-para">

                        <p
                            className="forgot-link"
                            onClick={() => navigate("/")}
                        >
                            ← Back To Login
                        </p>

                    </div>

                </div>

            </div>

        </div>

    )
}

export default ForgotPassword