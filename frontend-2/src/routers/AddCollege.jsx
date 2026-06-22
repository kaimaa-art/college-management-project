import React, { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import "../routerCss/addCollege.css"
import axios from "axios"
import Swal from "sweetalert2"
import LocationPicker from "./LocationPicker"

const AddCollege = () => {

    const navigate = useNavigate()
    const location = useLocation()

    const collegeData = location.state
    const isEdit = !!collegeData

    const [loading, setLoading] = useState(false)

    const [form, setForm] = useState({

        collegeName: "",
        collegeCode: "",
        collegeEstablishedYear: "",

        collegeAddress: "",
        collegeCity: "",
        collegeState: "",
        collegePincode: "",

        collegeEmail: "",
        collegePhone: "",

        collegePrincipalName: "",

        collegeDescription: "",
        principalDescription: "",

        collegeFacebookUrl: "",
        collegeInstagramUrl: "",
        collegeYoutubeUrl: "",
        collegeTwitterUrl: "",

        location: {

            lat: "",
            lng: "",
            address: ""

        }

    })

    const [files, setFiles] = useState({

        collegeLogo: null,
        collegePhoto1: null,
        collegePhoto2: null,
        collegePhoto3: null,

        principalPhoto: null,

        eventPhoto: null,
        sportPhoto: null,
        festivalPhoto: null

    })

    const [search, setSearch] = useState("")
    const [results, setResults] = useState([])
    const [selectedLocation, setSelectedLocation] = useState(null)

    useEffect(() => {

        if (!isEdit) return

        setForm({

            collegeName:
                collegeData.collegeName || "",

            collegeCode:
                collegeData.collegeCode || "",

            collegeEstablishedYear:
                collegeData.collegeEstablishedYear || "",

            collegeAddress:
                collegeData.collegeAddress || "",

            collegeCity:
                collegeData.collegeCity || "",

            collegeState:
                collegeData.collegeState || "",

            collegePincode:
                collegeData.collegePincode || "",

            collegeEmail:
                collegeData.collegeEmail || "",

            collegePhone:
                collegeData.collegePhone || "",

            collegePrincipalName:
                collegeData.collegePrincipalName || "",

            collegeDescription:
                collegeData.collegeDescription || "",

            principalDescription:
                collegeData.principalDescription || "",

            collegeFacebookUrl:
                collegeData.collegeFacebookUrl || "",

            collegeInstagramUrl:
                collegeData.collegeInstagramUrl || "",

            collegeYoutubeUrl:
                collegeData.collegeYoutubeUrl || "",

            collegeTwitterUrl:
                collegeData.collegeTwitterUrl || "",

            location: {

                lat:
                    collegeData.locationLat || "",

                lng:
                    collegeData.locationLng || "",

                address:
                    collegeData.locationAddress || ""

            }

        })

        setSearch(
            collegeData.locationAddress || ""
        )

        setSelectedLocation({

            lat:
                collegeData.locationLat,

            lng:
                collegeData.locationLng,

            address:
                collegeData.locationAddress

        })

    }, [])

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]:
                e.target.value

        })

    }

    const handleFileChange = (e) => {

        setFiles({

            ...files,

            [e.target.name]:
                e.target.files[0]

        })

    }

    const handleSearch = async (value) => {

        setSearch(value)

        if (value.length < 3) return

        try {

            const res = await fetch(

                `https://nominatim.openstreetmap.org/search?format=json&q=${value}`,

                {
                    headers: {
                        "User-Agent":
                            "institute-info"
                    }
                }

            )

            const data =
                await res.json()

            setResults(data)

        }

        catch (err) {

            console.log(err)

        }

    }

    const selectLocation = (place) => {

        const locationData = {

            lat: place.lat,
            lng: place.lon,
            address:
                place.display_name

        }

        setSelectedLocation(
            locationData
        )

        setSearch(
            place.display_name
        )

        setResults([])

        setForm(prev => ({

            ...prev,

            location:
                locationData

        }))

    }
    const submitHandler = async (e) => {

        e.preventDefault()

        try {

            setLoading(true)

            const formData =
                new FormData()

            Object.keys(form).forEach(key => {

                if (key !== "location") {

                    formData.append(
                        key,
                        form[key]
                    )

                }

            })

            formData.append(
                "locationLat",
                selectedLocation?.lat || ""
            )

            formData.append(
                "locationLng",
                selectedLocation?.lng || ""
            )

            formData.append(
                "locationAddress",
                selectedLocation?.address || ""
            )

            Object.keys(files).forEach(key => {

                if (files[key]) {

                    formData.append(
                        key,
                        files[key]
                    )

                }

            })

            if (isEdit) {

                await axios.put(

                    import.meta.env
                        .VITE_COLLEGE_UPDATE +
                    collegeData._id,

                    formData,

                    {
                        headers: {
                            Authorization:
                                "Bearer " +
                                localStorage.getItem(
                                    "Token"
                                )
                        }
                    }

                )

                setLoading(false)

                Swal.fire({
                    icon: "success",
                    title:
                        "College Updated"
                })

            }

            else {

                await axios.post(

                    import.meta.env
                        .VITE_COLLEGE_POST,

                    formData,

                    {
                        headers: {
                            Authorization:
                                "Bearer " +
                                localStorage.getItem(
                                    "Token"
                                )
                        }
                    }

                )

                setLoading(false)

                Swal.fire({
                    icon: "success",
                    title:
                        "College Added"
                })

            }

            navigate("/college")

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

    return (

        loading ?
            (
                <div className="app-loader">

                    <div className="loader-card">

                        <div className="loader-ring">

                            <div className="loader-logo">
                                C
                            </div>

                        </div>

                        {
                            isEdit ?
                                (
                                    <h2 className="loader-title">
                                        Updating...
                                    </h2>
                                ) :
                                (
                                    <h2 className="loader-title">
                                        Adding...
                                    </h2>
                                )
                        }

                        <p className="loader-subtitle">
                            processing...
                        </p>

                    </div>

                </div>
            ) :
            (
                <div className="ac-body">

                    <div className="ac-wrapper">

                        <div className="ac-header">

                            <h1 className="ac-title">

                                {
                                    isEdit
                                        ? "Update College"
                                        : "Add College"
                                }

                            </h1>

                            <p className="ac-subtitle">

                                Manage complete
                                college information

                            </p>

                        </div>

                        <form
                            onSubmit={submitHandler}
                            className="ac-form"
                        >

                            {/* BASIC */}

                            <div className="ac-card">

                                <h2>
                                    College Details
                                </h2>

                                <div className="ac-grid">

                                    <input
                                        name="collegeName"
                                        placeholder="College Name"
                                        value={form.collegeName}
                                        onChange={handleChange}
                                    />

                                    <input
                                        name="collegeCode"
                                        placeholder="College Code"
                                        value={form.collegeCode}
                                        onChange={handleChange}
                                    />

                                    <input
                                        name="collegeEstablishedYear"
                                        placeholder="Established Year"
                                        value={form.collegeEstablishedYear}
                                        onChange={handleChange}
                                    />

                                    <input
                                        name="collegeEmail"
                                        placeholder="Email"
                                        value={form.collegeEmail}
                                        onChange={handleChange}
                                    />

                                    <input
                                        name="collegePhone"
                                        placeholder="Phone"
                                        value={form.collegePhone}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                            {/* ADDRESS */}

                            <div className="ac-card">

                                <h2>
                                    Address
                                </h2>

                                <div className="ac-grid">

                                    <input
                                        name="collegeAddress"
                                        placeholder="Address"
                                        value={form.collegeAddress}
                                        onChange={handleChange}
                                    />

                                    <input
                                        name="collegeCity"
                                        placeholder="City"
                                        value={form.collegeCity}
                                        onChange={handleChange}
                                    />

                                    <input
                                        name="collegeState"
                                        placeholder="State"
                                        value={form.collegeState}
                                        onChange={handleChange}
                                    />

                                    <input
                                        name="collegePincode"
                                        placeholder="Pincode"
                                        value={form.collegePincode}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                            {/* PRINCIPAL */}

                            <div className="ac-card">

                                <h2>
                                    Principal
                                </h2>

                                <div className="ac-grid">

                                    <input
                                        name="collegePrincipalName"
                                        placeholder="Principal Name"
                                        value={form.collegePrincipalName}
                                        onChange={handleChange}
                                    />

                                    <input
                                        type="file"
                                        name="principalPhoto"
                                        onChange={handleFileChange}
                                    />

                                </div>

                                <textarea
                                    rows="5"
                                    name="principalDescription"
                                    placeholder="Principal Message"
                                    value={
                                        form.principalDescription
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                            {/* COLLEGE DESCRIPTION */}

                            <div className="ac-card">

                                <h2>
                                    About College
                                </h2>

                                <textarea
                                    rows="6"
                                    name="collegeDescription"
                                    placeholder="College Description"
                                    value={
                                        form.collegeDescription
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                            {/* PHOTOS */}

                            <div className="ac-card">

                                <h2>
                                    Upload Photos
                                </h2>

                                <div className="ac-grid">

                                    <input
                                        type="file"
                                        name="collegeLogo"
                                        onChange={handleFileChange}
                                    />

                                    <input
                                        type="file"
                                        name="collegePhoto1"
                                        onChange={handleFileChange}
                                    />

                                    <input
                                        type="file"
                                        name="collegePhoto2"
                                        onChange={handleFileChange}
                                    />

                                    <input
                                        type="file"
                                        name="collegePhoto3"
                                        onChange={handleFileChange}
                                    />

                                </div>

                            </div>

                            {/* SOCIAL */}

                            <div className="ac-card">

                                <h2>
                                    Social Links
                                </h2>

                                <div className="ac-grid">

                                    <input
                                        name="collegeFacebookUrl"
                                        placeholder="Facebook URL"
                                        value={form.collegeFacebookUrl}
                                        onChange={handleChange}
                                    />

                                    <input
                                        name="collegeInstagramUrl"
                                        placeholder="Instagram URL"
                                        value={form.collegeInstagramUrl}
                                        onChange={handleChange}
                                    />

                                    <input
                                        name="collegeYoutubeUrl"
                                        placeholder="Youtube URL"
                                        value={form.collegeYoutubeUrl}
                                        onChange={handleChange}
                                    />

                                    <input
                                        name="collegeTwitterUrl"
                                        placeholder="Twitter URL"
                                        value={form.collegeTwitterUrl}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                            {/* LOCATION */}

                            <div className="ac-card">

                                <h2>
                                    Location
                                </h2>

                                <input
                                    value={search}
                                    onChange={(e) =>
                                        handleSearch(
                                            e.target.value
                                        )
                                    }
                                    placeholder="Search location..."
                                />

                                {
                                    results.length > 0 && (

                                        <div className="ac-location-results">

                                            {
                                                results.map(
                                                    (
                                                        place,
                                                        index
                                                    ) => (

                                                        <div
                                                            key={index}
                                                            onClick={() =>
                                                                selectLocation(
                                                                    place
                                                                )
                                                            }
                                                            className="ac-location-item"
                                                        >
                                                            {
                                                                place.display_name
                                                            }
                                                        </div>

                                                    )
                                                )
                                            }

                                        </div>

                                    )
                                }

                                <LocationPicker
                                    selectedLocation={
                                        selectedLocation
                                    }
                                />

                            </div>

                            <button
                                type="submit"
                                className="ac-submit-btn"
                            >

                                {
                                    loading
                                        ? "Processing..."
                                        : isEdit
                                            ? "Update College"
                                            : "+ Add College"
                                }

                            </button>

                        </form>

                    </div>

                </div>
            )

    )

}

export default AddCollege