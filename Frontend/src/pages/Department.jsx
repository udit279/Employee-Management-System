import { useState, useEffect } from "react";

function Department() {

  const API_URL =
    "http://localhost:5000/api/departments";


  const [showForm, setShowForm] =
    useState(false);

  const [editId, setEditId] =
    useState(null);

  const [departments, setDepartments] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  const [formData, setFormData] = useState({

    name: "",
    manager: "",
    employees: "",
    description: ""

  });


  /* ===============================
     GET ALL DEPARTMENTS
  =============================== */

  useEffect(() => {

    const fetchDepartments =
      async () => {

        try {

          const response =
            await fetch(API_URL);


          if (!response.ok) {

            throw new Error(
              "Failed to fetch departments"
            );

          }


          const data =
            await response.json();


          setDepartments(data);


        } catch (error) {

          console.error(
            "Failed to fetch departments:",
            error
          );

          alert(
            "Failed to load departments"
          );


        } finally {

          setLoading(false);

        }

      };


    fetchDepartments();

  }, []);


  /* ===============================
     INPUT
  =============================== */

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });

  };


  /* ===============================
     ADD / UPDATE
  =============================== */

  const handleSubmit =
    async (e) => {

      e.preventDefault();


      try {


        /* =========================
           UPDATE
        ========================= */

        if (editId !== null) {

          const response =
            await fetch(

              `${API_URL}/${editId}`,

              {

                method: "PUT",

                headers: {

                  "Content-Type":
                    "application/json"

                },

                body:
                  JSON.stringify(
                    formData
                  )

              }

            );


          const data =
            await response.json();


          if (!response.ok) {

            throw new Error(

              data.message ||
              "Failed to update department"

            );

          }


          setDepartments(
            (prevDepartments) =>

              prevDepartments.map(
                (department) =>

                  department.id === editId
                    ? data
                    : department

              )

          );


          alert(
            "Department updated successfully"
          );


        }


        /* =========================
           ADD
        ========================= */

        else {

          const response =
            await fetch(

              API_URL,

              {

                method: "POST",

                headers: {

                  "Content-Type":
                    "application/json"

                },

                body:
                  JSON.stringify(
                    formData
                  )

              }

            );


          const data =
            await response.json();


          if (!response.ok) {

            throw new Error(

              data.message ||
              "Failed to add department"

            );

          }


          setDepartments(
            (prevDepartments) => [

              data,

              ...prevDepartments

            ]

          );


          alert(
            "Department added successfully"
          );

        }


        resetForm();


      } catch (error) {

        console.error(
          "Department operation failed:",
          error
        );

        alert(
          error.message
        );

      }

    };


  /* ===============================
     EDIT
  =============================== */

  const handleEdit =
    (department) => {

      setEditId(
        department.id
      );


      setFormData({

        name:
          department.name,

        manager:
          department.manager,

        employees:
          department.employees,

        description:
          department.description

      });


      setShowForm(true);

    };


  /* ===============================
     DELETE
  =============================== */

  const handleDelete =
    async (id) => {

      const confirmDelete =
        window.confirm(

          "Are you sure you want to delete this department?"

        );


      if (!confirmDelete) {

        return;

      }


      try {

        const response =
          await fetch(

            `${API_URL}/${id}`,

            {

              method: "DELETE"

            }

          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(

            data.message ||
            "Failed to delete department"

          );

        }


        setDepartments(
          (prevDepartments) =>

            prevDepartments.filter(
              (department) =>
                department.id !== id
            )

        );


        alert(
          "Department deleted successfully"
        );


      } catch (error) {

        console.error(
          "Delete failed:",
          error
        );

        alert(
          error.message
        );

      }

    };


  /* ===============================
     RESET
  =============================== */

  const resetForm = () => {

    setShowForm(false);

    setEditId(null);


    setFormData({

      name: "",
      manager: "",
      employees: "",
      description: ""

    });

  };


  /* ===============================
     ADD FORM
  =============================== */

  const openAddForm = () => {

    resetForm();

    setShowForm(true);

  };


  return (

    <div className="employee-page">


      {/* HEADER */}

      <div className="employee-header">

        <div>

          <h2>
            Department Management
          </h2>

          <p>
            Manage company departments
          </p>

        </div>


        <button
          className="add-btn"
          onClick={openAddForm}
        >

          + Add Department

        </button>

      </div>


      {/* FORM */}

      {showForm && (

        <div className="employee-form">

          <h3>

            {editId !== null

              ? "Edit Department"

              : "Add New Department"

            }

          </h3>


          <form
            onSubmit={handleSubmit}
          >

            <div className="form-grid">


              {/* NAME */}

              <div className="form-group">

                <label>
                  Department Name
                </label>


                <input
                  type="text"
                  name="name"
                  value={
                    formData.name
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter department name"
                  required
                />

              </div>


              {/* MANAGER */}

              <div className="form-group">

                <label>
                  Department Manager
                </label>


                <input
                  type="text"
                  name="manager"
                  value={
                    formData.manager
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter manager name"
                  required
                />

              </div>


              {/* EMPLOYEES */}

              <div className="form-group">

                <label>
                  Number of Employees
                </label>


                <input
                  type="number"
                  name="employees"
                  value={
                    formData.employees
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter number of employees"
                  required
                />

              </div>


              {/* DESCRIPTION */}

              <div className="form-group">

                <label>
                  Description
                </label>


                <input
                  type="text"
                  name="description"
                  value={
                    formData.description
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Department description"
                  required
                />

              </div>

            </div>


            {/* BUTTONS */}

            <div className="form-buttons">

              <button
                type="button"
                className="cancel-btn"
                onClick={
                  resetForm
                }
              >

                Cancel

              </button>


              <button
                type="submit"
                className="save-btn"
              >

                {editId !== null

                  ? "Update Department"

                  : "Save Department"

                }

              </button>

            </div>

          </form>

        </div>

      )}


      {/* TABLE */}

      <div className="employee-content">

        <table
          className="employee-table"
        >

          <thead>

            <tr>

              <th>ID</th>

              <th>
                Department
              </th>

              <th>
                Manager
              </th>

              <th>
                Employees
              </th>

              <th>
                Description
              </th>

              <th>
                Action
              </th>

            </tr>

          </thead>


          <tbody>


            {loading ? (

              <tr>

                <td
                  colSpan="6"
                  style={{
                    textAlign:
                      "center",
                    padding:
                      "30px"
                  }}
                >

                  Loading departments...

                </td>

              </tr>

            ) : departments.length > 0 ? (

              departments.map(
                (department) => (

                  <tr
                    key={
                      department.id
                    }
                  >

                    <td>
                      {
                        department.id
                      }
                    </td>


                    <td>

                      <strong>
                        {
                          department.name
                        }
                      </strong>

                    </td>


                    <td>
                      {
                        department.manager
                      }
                    </td>


                    <td>
                      {
                        department.employees
                      }
                    </td>


                    <td>
                      {
                        department.description
                      }
                    </td>


                    <td>

                      <button
                        className="edit-btn"
                        onClick={() =>
                          handleEdit(
                            department
                          )
                        }
                      >

                        Edit

                      </button>


                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDelete(
                            department.id
                          )
                        }
                      >

                        Delete

                      </button>

                    </td>

                  </tr>

                )

              )

            ) : (

              <tr>

                <td
                  colSpan="6"
                  style={{
                    textAlign:
                      "center",
                    padding:
                      "30px"
                  }}
                >

                  No departments found

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}


export default Department;