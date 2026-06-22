import { useLocation, useNavigate } from "react-router-dom"
import "../routerCss/teacherStatus.css"
import { useState } from "react"
import Swal from "sweetalert2"
import axios from "axios"

const TeacherStatus = () => {

  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()

  const role = localStorage.getItem("Role")

  const teacher = location.state

  const deleteTeacher = async (id) => {

    try {

      const result = await Swal.fire({

        title: "Delete Teacher ?",

        text:
          "This action cannot be undone",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#ef4444",

        confirmButtonText: "Delete"

      })

      if (!result.isConfirmed) return

      setLoading(true)

      await axios.delete(

        import.meta.env.VITE_TEACHER_DELETE + id,

        {
          headers: {
            Authorization:
              "Bearer " +
              localStorage.getItem("Token")
          }
        }

      )
      setLoading(false)

      await Swal.fire(
        "Deleted!",
        "Teacher deleted successfully",
        "success"
      )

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
              D
            </div>

          </div>

          <h2 className="loader-title">
            Deleting...
          </h2>

          <p className="loader-subtitle">
            processing...
          </p>

        </div>

      </div>

    )

  }
  return (

    <div className="ts-body">

      <div className="ts-wrapper">

        <div className="ts-header">

          <div>

            <h1 className="ts-name">

              {teacher.facaltyName}

            </h1>

            <span className="ts-badge">

              👨‍🏫 {teacher.facaltyDepartment}

            </span>

          </div>

          {
            role === "principal" && (

              <div className="ts-actions">

                <button
                  onClick={() =>
                    navigate(
                      "/add-teacher",
                      {
                        state:
                          teacher
                      }
                    )
                  }
                  className="ts-edit-btn"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteTeacher(
                      teacher._id
                    )
                  }
                  className="ts-delete-btn"
                >
                  Delete
                </button>

              </div>

            )
          }

        </div>

        {/* Profile */}

        <div className="ts-profile">

          <img
            src={teacher.facaltyPhotoUrl}
            alt={teacher.facaltyName}
            className="ts-image"
          />

        </div>

        {/* Details */}

        <div className="ts-info-card">

          <div className="ts-info-grid">

            <div className="ts-item">
              <span className="ts-label">
                Full Name
              </span>
              <span className="ts-value">
                {teacher.facaltyName}
              </span>
            </div>

            <div className="ts-item">
              <span className="ts-label">
                Department
              </span>
              <span className="ts-value">
                {teacher.facaltyDepartment}
              </span>
            </div>

            <div className="ts-item">
              <span className="ts-label">
                College Code
              </span>
              <span className="ts-value">
                {teacher.collegeCode}
              </span>
            </div>

            <div className="ts-item">
              <span className="ts-label">
                Phone
              </span>
              <span className="ts-value">
                {teacher.facaltyPhone}
              </span>
            </div>

            <div className="ts-item">
              <span className="ts-label">
                Email
              </span>
              <span className="ts-value">
                {teacher.facaltyEmail}
              </span>
            </div>

            <div className="ts-item">
              <span className="ts-label">
                Address
              </span>
              <span className="ts-value">
                {teacher.facaltyAddress}
              </span>
            </div>

            <div className="ts-item">
              <span className="ts-label">
                Age
              </span>
              <span className="ts-value">
                {teacher.facaltyAge}
              </span>
            </div>

            <div className="ts-item">
              <span className="ts-label">
                Teaching Experience
              </span>
              <span className="ts-value">
                {teacher.facaltyTeachingExp}
              </span>
            </div>

            <div className="ts-item">
              <span className="ts-label">
                Education
              </span>
              <span className="ts-value">
                {teacher.facaltyEducation}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>

  )

}

export default TeacherStatus