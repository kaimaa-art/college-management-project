import { useNavigate, useLocation } from "react-router-dom"
import "../routerCss/departmentStatus.css"
import { useEffect, useState } from "react"
import Swal from "sweetalert2"
import axios from "axios"

const DepartmentStatus = () => {

  const navigate = useNavigate()
  const location = useLocation()

  const role = localStorage.getItem("Role")

  const [branchStudents, setBranchStudents] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    studentByBranch()
  }, [])

  const studentByBranch = async () => {

    try {

      setLoading(true)

      const res = await axios.get(

        import.meta.env.VITE_BRANCH_STUDENT_GET_ALL +

        location.state.departmentName +

        "/" +

        location.state.departmentBatch,

        {
          headers: {
            Authorization:
              "Bearer " +
              localStorage.getItem("Token")
          }
        }

      )

      setBranchStudents(
        res?.data?.students || []
      )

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

  const deleteStudent = async (id) => {

    try {

      const result = await Swal.fire({

        title: "Delete Student ?",
        text: "This action cannot be undone",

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

      Swal.fire(
        "Deleted!",
        "Student deleted successfully",
        "success"
      )

      studentByBranch()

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

  const deleteDepartment = async (id) => {

    try {

      const result = await Swal.fire({

        title: "Delete Department ?",

        text:
          "All department students will also be deleted",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#ef4444",

        confirmButtonText: "Delete"

      })

      if (!result.isConfirmed) return

      setLoading(true)

      await axios.delete(

        import.meta.env.VITE_DEPARTMENT_DELETE + id,

        {
          headers: {
            Authorization:
              "Bearer " +
              localStorage.getItem("Token")
          }
        }

      )

      await axios.delete(

        import.meta.env.VITE_STUDENT_DELETE_BY_BATCH +

        location.state.departmentName +

        "/" +

        location.state.departmentBatch,

        {
          headers: {
            Authorization:
              "Bearer " +
              localStorage.getItem("Token")
          }
        }

      )

      setLoading(false)

      Swal.fire(
        "Deleted!",
        "Department removed successfully",
        "success"
      )

      navigate("/departments")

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
            Deleteing...
          </h2>

          <p className="loader-subtitle">
            processing...
          </p>

        </div>

      </div>

    )

  } return (

    <div className="ds-body">

      <div className="ds-wrapper">

        {/* Department Header */}

        <div className="ds-header-card">

          <div className="ds-header-content">

            <h1 className="ds-title">
              {location.state?.departmentName}
            </h1>

            <div className="ds-meta">

              <span className="ds-badge">
                👨‍🏫 HOD :
                {" "}
                {location.state?.departmentHead}
              </span>

              <span className="ds-badge ds-batch">
                🎓 Batch :
                {" "}
                {location.state?.departmentBatch}
              </span>

            </div>

          </div>

          {
            role === "principal" && (

              <div className="ds-actions">

                <button
                  onClick={() =>
                    navigate(
                      "/add-department",
                      {
                        state:
                          location.state
                      }
                    )
                  }
                  className="ds-btn ds-edit"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteDepartment(
                      location.state._id
                    )
                  }
                  className="ds-btn ds-delete"
                >
                  Delete
                </button>

                <button
                  onClick={() =>
                    navigate(
                      "/add-student"
                    )
                  }
                  className="ds-btn ds-add"
                >
                  Add Student
                </button>

              </div>

            )
          }

        </div>

        {/* Student Section */}

        <div className="ds-student-section">

          <h2 className="ds-section-title">
            Students
          </h2>

          {
            branchStudents.length === 0 ?

              (

                <div className="ds-empty">

                  <div className="ds-empty-icon">
                    🎓
                  </div>

                  <h3>
                    No Students Found
                  </h3>

                  <p>
                    This department currently has no students.
                  </p>

                </div>

              )

              :

              (

                <div className="ds-table-wrap">

                  <table className="ds-table">

                    <thead>

                      <tr>

                        <th>#</th>

                        <th>Photo</th>

                        <th>Name</th>

                        <th>Branch</th>

                        <th>Year</th>

                        <th>Phone</th>

                        {
                          (
                            role === "teacher" ||
                            role === "principal"
                          ) && (
                            <th>
                              Actions
                            </th>
                          )
                        }

                      </tr>

                    </thead>

                    <tbody>

                      {
                        branchStudents.map(
                          (
                            data,
                            index
                          ) => (

                            <tr
                              key={index}
                            >

                              <td>
                                {
                                  index + 1
                                }
                              </td>

                              <td>

                                <img
                                  src={
                                    data.studentPhotoUrl
                                  }
                                  alt="student"
                                  className="ds-student-img"
                                />

                              </td>

                              <td>
                                {
                                  data.studentName
                                }
                              </td>

                              <td>
                                {
                                  data.studentBranch
                                }
                              </td>

                              <td>
                                {
                                  data.studentYear
                                }
                              </td>

                              <td>
                                {
                                  data.studentPhone
                                }
                              </td>

                              {
                                (
                                  role === "teacher" ||
                                  role === "principal"
                                ) && (

                                  <td>

                                    <div className="ds-action-group">

                                      <button
                                        onClick={() =>
                                          navigate(
                                            "/student/status",
                                            {
                                              state: data
                                            }
                                          )
                                        }
                                        className="ds-mini-btn ds-view"
                                      >
                                        Detail
                                      </button>

                                      <button
                                        onClick={() =>
                                          navigate(
                                            "/add-student",
                                            {
                                              state: data
                                            }
                                          )
                                        }
                                        className="ds-mini-btn ds-edit-mini"
                                      >
                                        Edit
                                      </button>

                                      <button
                                        onClick={() =>
                                          deleteStudent(
                                            data._id
                                          )
                                        }
                                        className="ds-mini-btn ds-delete-mini"
                                      >
                                        Delete
                                      </button>

                                    </div>

                                  </td>

                                )
                              }

                            </tr>

                          )
                        )
                      }

                    </tbody>

                  </table>

                </div>

              )

          }

        </div>

      </div>

    </div>

  )

}

export default DepartmentStatus