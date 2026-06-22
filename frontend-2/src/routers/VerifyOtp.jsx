import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import axios from "axios"
import "../routerCss/verifyOtp.css"

const VerifyOtp = () => {

    const [otp, setOtp] = useState("")

    const location = useLocation()
    const navigate = useNavigate()

    const email = location.state?.email

    const submitHandler = async (e) => {

        e.preventDefault()

        if (!otp) {

            return Swal.fire({

                icon: "warning",

                title: "OTP Required",

                text: "Please enter OTP"

            })

        }

        try {

            const response = await axios.post(

                import.meta.env.VITE_VERIFY_OTP,

                {
                    email,
                    otp
                }

            )

            Swal.fire({

                icon: "success",

                title: "Success",

                text: response.data.msg

            })

            navigate(

                "/reset-password",

                {
                    state: { email }
                }

            )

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

        <div className="vo-body">

            <div className="vo-wrapper">

                <div className="vo-card">

                    <div className="vo-logo">
                        🔐
                    </div>

                    <h1 className="vo-heading">
                        Verify OTP
                    </h1>

                    <p className="vo-subtitle">

                        Enter the OTP sent to your email

                    </p>

                    <form
                        onSubmit={submitHandler}
                        className="vo-form"
                    >

                        <input
                            type="text"
                            value={otp}
                            placeholder="Enter OTP"
                            onChange={(e) =>
                                setOtp(
                                    e.target.value
                                )
                            }
                            className="vo-input"
                        />

                        <button
                            type="submit"
                            className="vo-btn"
                        >
                            Verify OTP
                        </button>

                    </form>

                    <p className="vo-note">

                        Make sure you enter the
                        latest OTP received.

                    </p>

                </div>

            </div>

        </div>

    )

}

export default VerifyOtp