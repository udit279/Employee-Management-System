import { useEffect, useState } from "react";

function Leave() {

  const API_URL =
    "http://localhost:5000/api/leaves";

  const EMPLOYEE_API =
    "http://localhost:5000/api/employees";


  const [showForm, setShowForm] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [leaves, setLeaves] =
    useState([]);

  const [employees, setEmployees] =
    useState([]);


  const [formData, setFormData] =
    useState({
      employee: "",
      leaveType: "",
      fromDate: "",
      toDate: "",
      reason: ""
    });


  /* ===============================
     GET LEAVES + EMPLOYEES
  =============================== */

  useEffect(() => {

    const fetchData = async () => {

      try {

        const leaveResponse =
          await fetch(API_URL);

        const leaveData =
          await leaveResponse.json();

        if (!leaveResponse.ok) {

          throw new Error(
            leaveData.message ||
            "Failed to fetch leaves"
          );

        }

        setLeaves(leaveData);


        const employeeResponse =
          await fetch(EMPLOYEE_API);

        const employeeData =
          await employeeResponse.json();

        if (!employeeResponse.ok) {

          throw new Error(
            employeeData.message ||
            "Failed to fetch employees"
          );

        }

        setEmployees(employeeData);


      } catch (error) {

        console.error(
          "Data fetch error:",
          error
        );

      }

    };


    fetchData();

  }, []);


  /* ===============================
     INPUT CHANGE
  =============================== */

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });

  };


  /* ===============================
     APPLY LEAVE
  =============================== */

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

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
            "Failed to apply leave"

          );

        }


        setLeaves(
          (prevLeaves) => [

            data,

            ...prevLeaves

          ]
        );


        setFormData({

          employee: "",
          leaveType: "",
          fromDate: "",
          toDate: "",
          reason: ""

        });


        setShowForm(false);


        alert(
          "Leave applied successfully"
        );


      } catch (error) {

        console.error(
          "Leave error:",
          error
        );

        alert(
          error.message
        );

      }

    };


  /* ===============================
     APPROVE
  =============================== */

  const handleApprove =
    async (id) => {

      try {

        const response =
          await fetch(

            `${API_URL}/${id}`,

            {

              method: "PUT",

              headers: {

                "Content-Type":
                  "application/json"

              },

              body:
                JSON.stringify({

                  status: "Approved"

                })

            }

          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(

            data.message ||
            "Failed to approve leave"

          );

        }


        setLeaves(
          (prevLeaves) =>

            prevLeaves.map(
              (leave) =>

                leave.id === id
                  ? data
                  : leave

            )

        );


      } catch (error) {

        console.error(
          "Approve error:",
          error
        );

        alert(
          error.message
        );

      }

    };


  /* ===============================
     REJECT
  =============================== */

  const handleReject =
    async (id) => {

      try {

        const response =
          await fetch(

            `${API_URL}/${id}`,

            {

              method: "PUT",

              headers: {

                "Content-Type":
                  "application/json"

              },

              body:
                JSON.stringify({

                  status: "Rejected"

                })

            }

          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(

            data.message ||
            "Failed to reject leave"

          );

        }


        setLeaves(
          (prevLeaves) =>

            prevLeaves.map(
              (leave) =>

                leave.id === id
                  ? data
                  : leave

            )

        );


      } catch (error) {

        console.error(
          "Reject error:",
          error
        );

        alert(
          error.message
        );

      }

    };


  /* ===============================
     DELETE
  =============================== */

  const handleDelete =
    async (id) => {

      const confirmDelete =
        window.confirm(

          "Are you sure you want to delete this leave request?"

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
            "Failed to delete leave"

          );

        }


        setLeaves(
          (prevLeaves) =>

            prevLeaves.filter(
              (leave) =>
                leave.id !== id
            )

        );


      } catch (error) {

        console.error(
          "Delete error:",
          error
        );

        alert(
          error.message
        );

      }

    };


  /* ===============================
     COUNTS
  =============================== */

  const totalLeaves =
    leaves.length;


  const pendingLeaves =
    leaves.filter(
      (leave) =>
        leave.status === "Pending"
    ).length;


  const approvedLeaves =
    leaves.filter(
      (leave) =>
        leave.status === "Approved"
    ).length;


  const rejectedLeaves =
    leaves.filter(
      (leave) =>
        leave.status === "Rejected"
    ).length;


  /* ===============================
     SEARCH
  =============================== */

  const filteredLeaves =
    leaves.filter(

      (leave) =>

        leave.employee
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

    );


  return (

    <div className="employee-page">


      {/* HEADER */}

      <div className="employee-header">

        <div>

          <h2>
            Leave Management
          </h2>

          <p>
            Manage employee leave requests
          </p>

        </div>


        <button
          className="add-btn"
          onClick={() => {

            setFormData({

              employee: "",
              leaveType: "",
              fromDate: "",
              toDate: "",
              reason: ""

            });

            setShowForm(true);

          }}
        >

          + Apply Leave

        </button>

      </div>


      {/* SUMMARY */}

      <div className="attendance-cards">

        <div className="attendance-card">

          <h4>
            Total Requests
          </h4>

          <h2>
            {totalLeaves}
          </h2>

        </div>


        <div className="attendance-card">

          <h4>
            Pending
          </h4>

          <h2>
            {pendingLeaves}
          </h2>

        </div>


        <div className="attendance-card">

          <h4>
            Approved
          </h4>

          <h2>
            {approvedLeaves}
          </h2>

        </div>


        <div className="attendance-card">

          <h4>
            Rejected
          </h4>

          <h2>
            {rejectedLeaves}
          </h2>

        </div>

      </div>


      {/* FORM */}

      {showForm && (

        <div className="employee-form">

          <h3>
            Apply Leave
          </h3>


          <form
            onSubmit={handleSubmit}
          >

            <div className="form-grid">


              {/* EMPLOYEE */}

              <div className="form-group">

                <label>
                  Employee
                </label>


                <select
                  name="employee"
                  value={
                    formData.employee
                  }
                  onChange={
                    handleChange
                  }
                  required
                >

                  <option value="">
                    Select Employee
                  </option>


                  {employees.map(
                    (employee) => (

                      <option
                        key={
                          employee.id
                        }
                        value={
                          employee.name
                        }
                      >

                        {
                          employee.name
                        }

                      </option>

                    )
                  )}

                </select>

              </div>


              {/* LEAVE TYPE */}

              <div className="form-group">

                <label>
                  Leave Type
                </label>


                <select
                  name="leaveType"
                  value={
                    formData.leaveType
                  }
                  onChange={
                    handleChange
                  }
                  required
                >

                  <option value="">
                    Select Leave Type
                  </option>

                  <option value="Casual Leave">
                    Casual Leave
                  </option>

                  <option value="Sick Leave">
                    Sick Leave
                  </option>

                  <option value="Paid Leave">
                    Paid Leave
                  </option>

                  <option value="Emergency Leave">
                    Emergency Leave
                  </option>

                </select>

              </div>


              {/* FROM DATE */}

              <div className="form-group">

                <label>
                  From Date
                </label>


                <input
                  type="date"
                  name="fromDate"
                  value={
                    formData.fromDate
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>


              {/* TO DATE */}

              <div className="form-group">

                <label>
                  To Date
                </label>


                <input
                  type="date"
                  name="toDate"
                  value={
                    formData.toDate
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>


              {/* REASON */}

              <div className="form-group">

                <label>
                  Reason
                </label>


                <input
                  type="text"
                  name="reason"
                  value={
                    formData.reason
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter reason"
                  required
                />

              </div>

            </div>


            {/* BUTTONS */}

            <div className="form-buttons">

              <button
                type="button"
                className="cancel-btn"
                onClick={() => {

                  setFormData({

                    employee: "",
                    leaveType: "",
                    fromDate: "",
                    toDate: "",
                    reason: ""

                  });

                  setShowForm(false);

                }}
              >

                Cancel

              </button>


              <button
                type="submit"
                className="save-btn"
              >

                Apply Leave

              </button>

            </div>

          </form>

        </div>

      )}


      {/* TABLE */}

      <div className="employee-content">


        {/* SEARCH */}

        <div className="search-box">

          <input
            type="text"
            placeholder="Search employee..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>


        <table
          className="employee-table"
        >

          <thead>

            <tr>

              <th>
                ID
              </th>

              <th>
                Employee
              </th>

              <th>
                Leave Type
              </th>

              <th>
                From
              </th>

              <th>
                To
              </th>

              <th>
                Reason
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

            {filteredLeaves.map(
              (leave) => (

                <tr
                  key={
                    leave.id
                  }
                >

                  <td>
                    {leave.id}
                  </td>


                  <td>

                    <strong>
                      {
                        leave.employee
                      }
                    </strong>

                  </td>


                  <td>
                    {leave.leaveType}
                  </td>


                  <td>
                    {leave.fromDate}
                  </td>


                  <td>
                    {leave.toDate}
                  </td>


                  <td>
                    {leave.reason}
                  </td>


                  <td>

                    <span
                      className={`employee-status ${
                        leave.status ===
                        "Approved"
                          ? "active"
                          : leave.status ===
                            "Rejected"
                          ? "inactive"
                          : ""
                      }`}
                    >

                      {
                        leave.status
                      }

                    </span>

                  </td>


                  <td>

                    {leave.status ===
                      "Pending" && (

                      <>

                        <button
                          className="edit-btn"
                          onClick={() =>
                            handleApprove(
                              leave.id
                            )
                          }
                        >

                          Approve

                        </button>


                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleReject(
                              leave.id
                            )
                          }
                        >

                          Reject

                        </button>

                      </>

                    )}


                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(
                          leave.id
                        )
                      }
                    >

                      Delete

                    </button>

                  </td>

                </tr>

              )
            )}


            {filteredLeaves.length ===
              0 && (

              <tr>

                <td
                  colSpan="8"
                  style={{
                    textAlign:
                      "center",
                    padding:
                      "30px"
                  }}
                >

                  No leave requests found

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Leave;