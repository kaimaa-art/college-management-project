import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import "../routerCss/addOccations.css"
import axios from "axios"
import Swal from "sweetalert2"

const AddOccations = () => {

  const location = useLocation()
  const navigate = useNavigate()

  const occationData = location.state
  const isEdit = !!occationData

  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    occationName: "",
    occationDate: "",
    occationTime: "",
    occationDescription: "",
    occationOrganizer: "",
    occationCategory: "",

    occationPhoto1: null,
    occationPhoto2: null,
    occationPhoto3: null,
    occationPhoto4: null

  })

  // ================= PREFILL EDIT DATA =================

  useEffect(() => {

    if (isEdit) {

      setFormData({
        occationName: occationData.occationName || "",
        occationDate: occationData.occationDate || "",
        occationTime: occationData.occationTime || "",
        occationDescription: occationData.occationDescription || "",
        occationOrganizer: occationData.occationOrganizer || "",
        occationCategory: occationData.occationCategory || "",

        occationPhoto1: null,
        occationPhoto2: null,
        occationPhoto3: null,
        occationPhoto4: null
      })
    }
  }, [occationData])

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {

    const { name, value, files } = e.target

    if (files) {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }))
    }
    else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  // ================= SUBMIT =================

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {
      setLoading(true)
      const form = new FormData()

      Object.keys(formData).forEach(key => {
        form.append(key, formData[key] || "")
      })

      if (isEdit) {
        await axios.put(
          import.meta.env.VITE_OCCATION_UPDATE + occationData._id,
          form,
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("Token")
            }
          }
        )
        setLoading(false)

        await Swal.fire(
          "Updated!",
          "Occation updated successfully",
          "success"
        )
      }
      else {
        await axios.post(
          import.meta.env.VITE_OCCATION_POST,
          form,
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("Token")
            }
          }
        )
        setLoading(false)

        await Swal.fire(
          "Added!",
          "Occation added successfully",
          "success"
        )
      }

      navigate("/dashboard")

    }

    catch (err) {
      console.log(err)
      setLoading(false)
      Swal.fire(
        "Error",
        err.response?.data?.error || "Something went wrong",
        "error"
      )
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
                O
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
        <div className="add-occations-body">
          <div className="add-occations-wrapper">

            <form
              className="add-occations-form"
              onSubmit={handleSubmit}
            >

              <h1 className="add-occations-h1">
                {
                  isEdit ?
                    "Edit Occasion"
                    :
                    "Add Occasion"
                }
              </h1>

              <label className="add-occations-label">
                NAME
                <input
                  name="occationName"
                  value={formData.occationName}
                  onChange={handleChange}
                  type="text"
                  placeholder="name of the occasion?"
                  className="add-occations-input"
                />

              </label>

              <label className="add-occations-label">
                DATE
                <input
                  name="occationDate"
                  value={formData.occationDate}
                  onChange={handleChange}
                  type="date"
                  className="add-occations-input"
                />

              </label>

              <label className="add-occations-label">
                TIME
                <input
                  name="occationTime"
                  value={formData.occationTime}
                  onChange={handleChange}
                  type="time"
                  className="add-occations-input"
                />

              </label>

              <label className="add-occations-label">
                DESCRIPTION
                <input
                  name="occationDescription"
                  value={formData.occationDescription}
                  onChange={handleChange}
                  type="text"
                  placeholder="about the occasion"
                  className="add-occations-input"
                />

              </label>

              <label className="add-occations-label">
                ORGANIZER
                <input
                  name="occationOrganizer"
                  value={formData.occationOrganizer}
                  onChange={handleChange}
                  type="text"
                  placeholder="organizer of the occasion?"
                  className="add-occations-input"
                />

              </label>

              <label className="add-occations-label">
                CATEGORY
                <input
                  name="occationCategory"
                  value={formData.occationCategory}
                  onChange={handleChange}
                  type="text"
                  placeholder="ex:- sports, festival or event"
                  className="add-occations-input"
                />

              </label>

              <label className="add-occations-label">
                PHOTO-1
                <input
                  name="occationPhoto1"
                  onChange={handleChange}
                  type="file"
                  className="add-occations-input"
                />

              </label>

              <label className="add-occations-label">
                PHOTO-2
                <input
                  name="occationPhoto2"
                  onChange={handleChange}
                  type="file"
                  className="add-occations-input"
                />

              </label>

              <label className="add-occations-label">
                PHOTO-3
                <input
                  name="occationPhoto3"
                  onChange={handleChange}
                  type="file"
                  className="add-occations-input"
                />

              </label>

              <label className="add-occations-label">
                PHOTO-4
                <input
                  name="occationPhoto4"
                  onChange={handleChange}
                  type="file"
                  className="add-occations-input"
                />

              </label>

              <div className="add-student-submit">

                <button
                  type="submit"
                  className="submit-btn"
                >
                  {
                    isEdit ?
                      "UPDATE"
                      :
                      "SUBMIT"
                  }
                </button>
              </div>

            </form>

          </div>

        </div>
      )
  )
}

export default AddOccations