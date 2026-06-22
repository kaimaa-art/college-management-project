import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import "../routerCss/addStudent.css"
import axios from "axios"
import Swal from "sweetalert2"

const AddTeacher = () => {

  const location = useLocation()
  const navigate = useNavigate()

  const facaltyData = location.state
  const isEdit = !!facaltyData

  const [loading, setLoading] = useState(false)

  const [preview, setPreview] = useState("")

  const [formData, setFormData] = useState({

    facaltyName: "",
    facaltyDepartment: "",
    facaltyPhone: "",
    facaltyEmail: "",
    facaltyAddress: "",
    facaltyAge: "",
    facaltyTeachingExp: "",
    facaltyEducation: "",
    facaltyPhoto: null

  })

  useEffect(() => {

    if (isEdit) {

      setFormData({

        facaltyName:
          facaltyData.facaltyName || "",

        facaltyDepartment:
          facaltyData.facaltyDepartment || "",

        facaltyPhone:
          facaltyData.facaltyPhone || "",

        facaltyEmail:
          facaltyData.facaltyEmail || "",

        facaltyAddress:
          facaltyData.facaltyAddress || "",

        facaltyAge:
          facaltyData.facaltyAge || "",

        facaltyTeachingExp:
          facaltyData.facaltyTeachingExp || "",

        facaltyEducation:
          facaltyData.facaltyEducation || "",

        facaltyPhoto: null

      })

    }

  }, [facaltyData])

  const handleChange = (e) => {

    const { name, value, files } = e.target

    if (name === "facaltyPhoto") {

      const file = files[0]

      setFormData(prev => ({
        ...prev,
        facaltyPhoto: file
      }))

      if (file) {

        setPreview(
          URL.createObjectURL(file)
        )

      }

    }

    else {

      setFormData(prev => ({
        ...prev,
        [name]: value
      }))

    }

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const form = new FormData()

      Object.keys(formData).forEach(key => {
        form.append(key, formData[key] || "")
      })

      setLoading(true)

      if (isEdit) {

        await axios.put(

          import.meta.env.VITE_TEACHER_UPDATE +
          facaltyData._id,

          form,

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
          title: "Updated!",
          text: "Teacher updated successfully"
        })

      }

      else {

        await axios.post(

          import.meta.env.VITE_TEACHER_POST,

          form,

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
          title: "Added!",
          text: "Teacher added successfully"
        })

      }

      navigate("/teacher")

    }

    catch (err) {

      console.log(err)
      setLoading(false)

      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          err.response?.data?.error ||
          "Something went wrong"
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
              F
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

    )

  }

  return (

    <div className="as-body">

      <div className="as-wrapper">

        <form
          className="as-form"
          onSubmit={handleSubmit}
        >

          <h1 className="as-title">

            {
              isEdit
                ? "Update Teacher"
                : "Add Teacher"
            }

          </h1>

          <div className="as-grid">

            <label className="as-label">

              Teacher Name

              <input
                type="text"
                name="facaltyName"
                value={formData.facaltyName}
                onChange={handleChange}
                placeholder="Enter teacher name"
                className="as-input"
              />

            </label>

            <label className="as-label">

              Department

              <input
                type="text"
                name="facaltyDepartment"
                value={formData.facaltyDepartment}
                onChange={handleChange}
                placeholder="Department"
                className="as-input"
              />

            </label>

            <label className="as-label">

              Phone Number

              <input
                type="tel"
                name="facaltyPhone"
                value={formData.facaltyPhone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="as-input"
              />

            </label>

            <label className="as-label">

              Email Address

              <input
                type="email"
                name="facaltyEmail"
                value={formData.facaltyEmail}
                onChange={handleChange}
                placeholder="Email Address"
                className="as-input"
              />

            </label>

            <label className="as-label">

              Age

              <input
                type="text"
                name="facaltyAge"
                value={formData.facaltyAge}
                onChange={handleChange}
                placeholder="Teacher Age"
                className="as-input"
              />

            </label>

            <label className="as-label">

              Teaching Experience

              <input
                type="text"
                name="facaltyTeachingExp"
                value={formData.facaltyTeachingExp}
                onChange={handleChange}
                placeholder="Teaching Experience"
                className="as-input"
              />

            </label>

            <label className="as-label">

              Education

              <input
                type="text"
                name="facaltyEducation"
                value={formData.facaltyEducation}
                onChange={handleChange}
                placeholder="Education Qualification"
                className="as-input"
              />

            </label>

            <label
              className="as-label as-address"
            >

              Address

              <textarea
                name="facaltyAddress"
                value={formData.facaltyAddress}
                onChange={handleChange}
                placeholder="Enter Full Address"
                className="as-textarea"
                rows="4"
              />

            </label>

          </div>

          <div className="as-upload-section">

            <h3 className="as-upload-title">
              Teacher Photo
            </h3>

            <input
              type="file"
              name="facaltyPhoto"
              onChange={handleChange}
              className="as-file-input"
            />

          </div>

          {
            preview && (

              <div className="as-preview-wrap">

                <img
                  src={preview}
                  alt="Teacher Preview"
                  className="as-preview"
                />

              </div>

            )
          }

          <div className="as-submit-wrap">

            <button
              type="submit"
              className="as-submit-btn"
            >

              {
                isEdit
                  ? "UPDATE TEACHER"
                  : "+ADD TEACHER"
              }

            </button>

          </div>

        </form>

      </div>

    </div>

  )

}

export default AddTeacher