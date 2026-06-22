import { useLocation, useNavigate } from "react-router-dom"
import "../routerCss/studentStatus.css"
import { useState } from "react"
import Swal from "sweetalert2"
import axios from "axios"

const StudentStatus = () => {

  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()

  const role = localStorage.getItem("Role")

  const student = location.state

  const deleteStudent = async (id) => {

    try {

      const result = await Swal.fire({

        title: "Delete Student ?",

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

        import.meta.env.VITE_STUDENT_DELETE + id,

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
        "Student deleted successfully",
        "success"
      )

      navigate("/student")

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

    <div className="ss-body">

      <div className="ss-wrapper">

        <div className="ss-header">

          <div>

            <h1 className="ss-name">

              {student.studentName}

            </h1>

            <span className="ss-badge">

              🎓 {student.studentBranch}

            </span>

          </div>

          {
            (
              role === "teacher" ||
              role === "principal"
            ) && (

              <div className="ss-actions">

                <button
                  onClick={() =>
                    navigate(
                      "/add-student",
                      {
                        state:
                          student
                      }
                    )
                  }
                  className="ss-edit-btn"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteStudent(
                      student._id
                    )
                  }
                  className="ss-delete-btn"
                >
                  Delete
                </button>

              </div>

            )
          }

        </div>

        {/* Profile Section */}

        <div className="ss-profile">

          <img
            src={student.studentPhotoUrl}
            alt={student.studentName}
            className="ss-image"
          />

        </div>

        {/* Details Card */}

        <div className="ss-info-card">

          <div className="ss-info-grid">

            <div className="ss-item">
              <span className="ss-label">
                Father Name
              </span>
              <span className="ss-value">
                {student.studentFatherName}
              </span>
            </div>

            <div className="ss-item">
              <span className="ss-label">
                Mother Name
              </span>
              <span className="ss-value">
                {student.studentMotherName}
              </span>
            </div>

            <div className="ss-item">
              <span className="ss-label">
                Department
              </span>
              <span className="ss-value">
                {student.studentBranch}
              </span>
            </div>

            <div className="ss-item">
              <span className="ss-label">
                HOD
              </span>
              <span className="ss-value">
                {student.studentBranchHead}
              </span>
            </div>

            <div className="ss-item">
              <span className="ss-label">
                College Code
              </span>
              <span className="ss-value">
                {student.collegeCode}
              </span>
            </div>

            <div className="ss-item">
              <span className="ss-label">
                Phone
              </span>
              <span className="ss-value">
                {student.studentPhone}
              </span>
            </div>

            <div className="ss-item">
              <span className="ss-label">
                Email
              </span>
              <span className="ss-value">
                {student.studentEmail}
              </span>
            </div>

            <div className="ss-item">
              <span className="ss-label">
                Address
              </span>
              <span className="ss-value">
                {student.studentAddress}
              </span>
            </div>

            <div className="ss-item">
              <span className="ss-label">
                Year
              </span>
              <span className="ss-value">
                {student.studentYear}
              </span>
            </div>

            <div className="ss-item">
              <span className="ss-label">
                Semester
              </span>
              <span className="ss-value">
                {student.studentSemester}
              </span>
            </div>

            <div className="ss-item">
              <span className="ss-label">
                Batch
              </span>
              <span className="ss-value">
                {student.studentBatch}
              </span>
            </div>

            <div className="ss-item">
              <span className="ss-label">
                Last Education
              </span>
              <span className="ss-value">
                {student.studentLastSchool}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>

  )

}

export default StudentStatus