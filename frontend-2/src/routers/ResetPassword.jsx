import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import axios from "axios"
import "../routerCss/resetPassword.css"

const ResetPassword = () => {

    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    const navigate = useNavigate()
    const location = useLocation()

    const email = location.state?.email

    const submitHandler = async (e) => {

        e.preventDefault()

        if (!password || !confirmPassword) {

            return Swal.fire({
                icon: "warning",
                title: "Required",
                text: "Please fill all fields"
            })

        }

        if (password !== confirmPassword) {

            return Swal.fire({
                icon: "error",
                title: "Password Mismatch",
                text: "Both passwords must be same"
            })

        }

        try {

            const response = await axios.post(

                import.meta.env.VITE_RESET_PASSWORD,

                {
                    email,
                    password
                }

            )

            await Swal.fire({

                icon: "success",

                title: "Success",

                text: response.data.msg

            })

            navigate("/login")

        }

        catch (error) {

            console.log(error)

            Swal.fire({

                icon: "error",

                title: "Failed",

                text:
                    error?.response?.data?.msg ||
                    "Something went wrong"

            })

        }

    }

    return (

        <div className="rp-body">

            <div className="rp-wrapper">

                <div className="rp-card">

                    <span className="rp-badge">
                        🔒 Secure Reset
                    </span>

                    <h1 className="rp-title">
                        Reset Password
                    </h1>

                    <p className="rp-subtitle">
                        Create a new secure password for your account.
                    </p>

                    <form
                        onSubmit={submitHandler}
                        className="rp-form"
                    >

                        <input
                            type="password"
                            placeholder="New Password"
                            value={password}
                            onChange={(e) =>
                                setPassword(
                                    e.target.value
                                )
                            }
                            className="rp-input"
                        />

                        <input
                            type="password"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(
                                    e.target.value
                                )
                            }
                            className="rp-input"
                        />

                        <button
                            type="submit"
                            className="rp-submit-btn"
                        >
                            Update Password
                        </button>

                    </form>

                </div>

            </div>

        </div>

    )

}

export default ResetPassword