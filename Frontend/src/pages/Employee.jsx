import { useState, useEffect } from "react";

function Employee() {

  const API_URL = "http://localhost:5000/api/employees";

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  /* EMPLOYEES */
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  /* SEARCH */
  const [search, setSearch] = useState("");

  /* FORM */
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    status: "Active"
  });


  /* ===============================
     GET ALL EMPLOYEES FROM MONGODB
  =============================== */

  useEffect(() => {

    const fetchEmployees = async () => {

      try {

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch employees");
        }

        const data = await response.json();

        setEmployees(data);

      } catch (error) {

        console.error(
          "Failed to fetch employees:",
          error
        );

        alert("Failed to load employees from server");

      } finally {

        setLoading(false);

      }

    };

    fetchEmployees();

  }, []);


  /* ===============================
     HANDLE INPUT
  =============================== */

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  /* ===============================
     RESET FORM
  =============================== */

  const resetForm = () => {

    setFormData({
      name: "",
      email: "",
      phone: "",
      department: "",
      designation: "",
      salary: "",
      status: "Active"
    });

    setEditId(null);

  };


  /* ===============================
     ADD / UPDATE EMPLOYEE
  =============================== */

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      /* ===============================
         UPDATE EMPLOYEE
      =============================== */

      if (editId !== null) {

        const response = await fetch(
          `${API_URL}/${editId}`,
          {
            method: "PUT",

            headers: {
              "Content-Type": "application/json"
            },

            body: JSON.stringify(formData)
          }
        );

        const data = await response.json();

        if (!response.ok) {

          throw new Error(
            data.message || "Failed to update employee"
          );

        }

        setEmployees((prevEmployees) =>
          prevEmployees.map((employee) =>
            employee.id === editId
              ? data
              : employee
          )
        );

        alert("Employee updated successfully");

      }


      /* ===============================
         ADD EMPLOYEE
      =============================== */

      else {

        const response = await fetch(
          API_URL,
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json"
            },

            body: JSON.stringify(formData)
          }
        );

        const data = await response.json();

        if (!response.ok) {

          throw new Error(
            data.message || "Failed to add employee"
          );

        }

        setEmployees((prevEmployees) => [
          data,
          ...prevEmployees
        ]);

        alert("Employee added successfully");

      }


      resetForm();

      setShowForm(false);


    } catch (error) {

      console.error(
        "Employee operation failed:",
        error
      );

      alert(error.message);

    }

  };


  /* ===============================
     EDIT EMPLOYEE
  =============================== */

  const handleEdit = (employee) => {

    setEditId(employee.id);

    setFormData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      designation: employee.designation,
      salary: employee.salary,
      status: employee.status
    });

    setShowForm(true);

  };


  /* ===============================
     DELETE EMPLOYEE
  =============================== */

  const handleDelete = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this employee?"
      );

    if (!confirmDelete) {
      return;
    }


    try {

      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (!response.ok) {

        throw new Error(
          data.message || "Failed to delete employee"
        );

      }

      setEmployees((prevEmployees) =>
        prevEmployees.filter(
          (employee) =>
            employee.id !== id
        )
      );

      alert("Employee deleted successfully");


    } catch (error) {

      console.error(
        "Delete failed:",
        error
      );

      alert(error.message);

    }

  };


  /* ===============================
     CANCEL
  =============================== */

  const handleCancel = () => {

    resetForm();

    setShowForm(false);

  };


  /* ===============================
     SEARCH FILTER
  =============================== */

  const filteredEmployees =
    employees.filter((employee) => {

      const searchText =
        search.toLowerCase();

      return (

        employee.name
          .toLowerCase()
          .includes(searchText)

        ||

        employee.email
          .toLowerCase()
          .includes(searchText)

        ||

        employee.department
          .toLowerCase()
          .includes(searchText)

        ||

        employee.designation
          .toLowerCase()
          .includes(searchText)

        ||

        employee.id
          .toLowerCase()
          .includes(searchText)

      );

    });


  return (

    <div className="employee-page">


      {/* HEADER */}

      <div className="employee-header">

        <div>

          <h2>
            Employee Management
          </h2>

          <p>
            Manage all employees
          </p>

        </div>


        <button
          className="add-btn"
          onClick={() => {

            resetForm();

            setShowForm(true);

          }}
        >

          + Add Employee

        </button>

      </div>


      {/* FORM */}

      {showForm && (

        <div className="employee-form">

          <h3>

            {editId !== null
              ? "Edit Employee"
              : "Add New Employee"}

          </h3>


          <form onSubmit={handleSubmit}>

            <div className="form-grid">


              {/* NAME */}

              <div className="form-group">

                <label>
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter employee name"
                  required
                />

              </div>


              {/* EMAIL */}

              <div className="form-group">

                <label>
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  required
                />

              </div>


              {/* PHONE */}

              <div className="form-group">

                <label>
                  Phone
                </label>

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                />

              </div>


              {/* DEPARTMENT */}

              <div className="form-group">

                <label>
                  Department
                </label>

                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select Department
                  </option>

                  <option value="IT">
                    IT
                  </option>

                  <option value="HR">
                    HR
                  </option>

                  <option value="Finance">
                    Finance
                  </option>

                  <option value="Marketing">
                    Marketing
                  </option>

                  <option value="Sales">
                    Sales
                  </option>

                </select>

              </div>


              {/* DESIGNATION */}

              <div className="form-group">

                <label>
                  Designation
                </label>

                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  placeholder="e.g. Software Developer"
                  required
                />

              </div>


              {/* SALARY */}

              <div className="form-group">

                <label>
                  Salary
                </label>

                <input
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="Enter salary"
                  required
                />

              </div>


              {/* STATUS */}

              <div className="form-group">

                <label>
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >

                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>

                </select>

              </div>

            </div>


            {/* BUTTONS */}

            <div className="form-buttons">

              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >

                Cancel

              </button>


              <button
                type="submit"
                className="save-btn"
              >

                {editId !== null
                  ? "Update Employee"
                  : "Save Employee"}

              </button>

            </div>

          </form>

        </div>

      )}


      {/* CONTENT */}

      <div className="employee-content">


        {/* SEARCH */}

        <div className="search-box">

          <input
            type="text"
            placeholder="Search employee..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>


        {/* TABLE */}

        <table className="employee-table">

          <thead>

            <tr>

              <th>ID</th>

              <th>
                Employee
              </th>

              <th>
                Email
              </th>

              <th>
                Department
              </th>

              <th>
                Designation
              </th>

              <th>
                Salary
              </th>

              <th>
                Status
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
                  colSpan="8"
                  style={{
                    textAlign: "center",
                    padding: "30px"
                  }}
                >

                  Loading employees...

                </td>

              </tr>

            ) : filteredEmployees.length > 0 ? (

              filteredEmployees.map(
                (employee) => (

                  <tr
                    key={employee.id}
                  >

                    <td>
                      {employee.id}
                    </td>


                    <td>

                      <strong>
                        {employee.name}
                      </strong>

                    </td>


                    <td>
                      {employee.email}
                    </td>


                    <td>
                      {employee.department}
                    </td>


                    <td>
                      {employee.designation}
                    </td>


                    <td>

                      ₹
                      {Number(
                        employee.salary || 0
                      ).toLocaleString(
                        "en-IN"
                      )}

                    </td>


                    <td>

                      <span
                        className={`employee-status ${
                          employee.status ===
                          "Active"
                            ? "active"
                            : "inactive"
                        }`}
                      >

                        {employee.status}

                      </span>

                    </td>


                    <td>

                      <button
                        className="edit-btn"
                        onClick={() =>
                          handleEdit(
                            employee
                          )
                        }
                      >

                        Edit

                      </button>


                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDelete(
                            employee.id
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
                  colSpan="8"
                  style={{
                    textAlign: "center",
                    padding: "30px"
                  }}
                >

                  No employees found

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}


export default Employee;