import { Link, useNavigate } from "react-router-dom"
import "../css/register.css"
import { useState } from "react"
import axios from "axios"
import Swal from "sweetalert2"

const Register = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const submitHandler = async (e) => {

        e.preventDefault()

        try {

            if (!email || !password || !confirmPassword) {
                return Swal.fire({
                    icon: "warning",
                    title: "Missing Fields",
                    text: "Please fill all fields"
                })
            }

            if (password !== confirmPassword) {
                return Swal.fire({
                    icon: "error",
                    title: "Passwords do not match",
                    text: "Please check both password fields"
                })
            }

            setLoading(true)

            await axios.post(
                import.meta.env.VITE_SIGNUP_POST,
                {
                    email,
                    password,
                    confirmPassword
                }
            )

            Swal.fire({
                icon: "success",
                title: "Registration Successful"
            })

            navigate("/login")

        }
        catch (err) {

            console.log(err)

            Swal.fire({
                icon: "error",
                title: err.response?.data?.msg || "Something went wrong",
                text: "Try another email"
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
                        Creating account...
                    </p>

                </div>

            </div>
        )
    }

    return (

        <div className="register-wrapper">

            <div className="register-bg-circle register-bg-circle-1"></div>
            <div className="register-bg-circle register-bg-circle-2"></div>

            <div className="register-wrapper-box register-card">

                <div className="register-top">

                    <div className="register-logo">
                        🚀
                    </div>

                    <h1 className="register-heading">
                        Create Account
                    </h1>

                    <p className="register-subtitle">
                        Register your account and start managing your college portal
                    </p>

                </div>

                <form
                    className="register-wrapper-form"
                    onSubmit={submitHandler}
                >

                    <input
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address"
                        type="email"
                        className="register-form-input"
                    />

                    <input
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        type="password"
                        className="register-form-input"
                    />

                    <input
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm Password"
                        type="password"
                        className="register-form-input"
                    />

                    <button
                        type="submit"
                        className="register-button"
                        disabled={loading}
                    >
                        Create Account
                    </button>

                </form>

                <div className="register-form-paras">

                    <div className="register-inside-form-para">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="register-link-tag"
                        >
                            Login
                        </Link>
                    </div>

                </div>

            </div>

        </div>

    )
}

export default Register