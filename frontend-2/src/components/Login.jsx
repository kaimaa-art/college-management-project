import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import "../css/login.css"
import axios from "axios"
import Swal from "sweetalert2"

const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [collegeCode, setCollegeCode] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const submitHandler = async (e) => {

        e.preventDefault()

        try {

            if (!email || !password || !collegeCode) {
                return Swal.fire({
                    icon: "warning",
                    title: "Missing Fields",
                    text: "Please fill all fields"
                })
            }

            setLoading(true)

            const loginData = await axios.post(
                import.meta.env.VITE_LOGIN_POST,
                {
                    email,
                    password,
                    collegeCode
                }
            )

            setLoading(false)

            localStorage.setItem('msg', loginData.data.msg)
            localStorage.setItem('ID', loginData.data.ID)
            localStorage.setItem('Email', loginData.data.Email)
            localStorage.setItem('Role', loginData.data.Role)
            localStorage.setItem('College_Code', loginData.data.College_Code)
            localStorage.setItem('Token', loginData.data.Token)

            navigate("/dashboard")

        }
        catch (err) {

            console.log(err)

            setLoading(false)

            Swal.fire({
                icon: "error",
                title: err.response?.data?.msg || "Something went wrong",
                text: "Please check the data"
            })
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
                        Signing in...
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
                        🎓
                    </div>

                    <h1 className="login-heading">
                        Welcome Back
                    </h1>

                    <p className="login-subtitle">
                        Sign in to access your college management portal
                    </p>

                </div>

                <form
                    className="login-wrapper-form"
                    onSubmit={submitHandler}
                >

                    <input
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address"
                        type="email"
                        className="login-form-input"
                    />

                    <input
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        type="password"
                        autoComplete="off"
                        className="login-form-input"
                    />

                    <input
                        required
                        value={collegeCode}
                        onChange={(e) => setCollegeCode(e.target.value)}
                        placeholder="College Code"
                        type="text"
                        className="login-form-input"
                    />

                    <button
                        type="submit"
                        className="login-button"
                    >
                        Login
                    </button>

                </form>

                <div className="login-form-paras">

                    <div className="login-inside-form-para">
                        <p
                            onClick={() => navigate('/forgot-password')}
                            className="forgot-link"
                        >
                            Forgot Password?
                        </p>
                    </div>

                    <div className="login-inside-form-para">
                        <p>
                            Don't have an account?{" "}
                            <Link
                                to="/register"
                                className="login-link-tag"
                            >
                                Register Now
                            </Link>
                        </p>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default Login