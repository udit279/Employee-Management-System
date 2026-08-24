import { useState, useEffect } from "react";

const emptyForm = {
  employee: "",
  month: "",
  basicSalary: "",
  allowance: "",
  deduction: "",
  status: "Pending"
};

function Payroll() {

  const API_URL =
    "http://localhost:5000/api/payrolls";

  const EMPLOYEE_API =
    "http://localhost:5000/api/employees";


  const [showForm, setShowForm] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [payrolls, setPayrolls] =
    useState([]);

  const [employees, setEmployees] =
    useState([]);

  const [formData, setFormData] =
    useState(emptyForm);


  /* ===============================
     GET PAYROLLS + EMPLOYEES
  =============================== */

  useEffect(() => {

    const fetchData = async () => {

      try {

        const payrollResponse =
          await fetch(API_URL);

        const payrollData =
          await payrollResponse.json();

        if (!payrollResponse.ok) {

          throw new Error(
            payrollData.message ||
            "Failed to fetch payrolls"
          );

        }

        setPayrolls(payrollData);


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
     ADD PAYROLL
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
            "Failed to add payroll"

          );

        }


        setPayrolls(
          (prevPayrolls) => [

            data,

            ...prevPayrolls

          ]
        );


        setFormData(
          emptyForm
        );

        setShowForm(false);


        alert(
          "Payroll generated successfully"
        );


      } catch (error) {

        console.error(
          "Payroll error:",
          error
        );

        alert(
          error.message
        );

      }

    };


  /* ===============================
     MARK PAID
  =============================== */

  const handlePaid =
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

                  status: "Paid"

                })

            }

          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(

            data.message ||
            "Failed to update payroll"

          );

        }


        setPayrolls(
          (prevPayrolls) =>

            prevPayrolls.map(
              (payroll) =>

                payroll.id === id
                  ? data
                  : payroll

            )

        );


      } catch (error) {

        console.error(
          "Update error:",
          error
        );

        alert(
          error.message
        );

      }

    };


  /* ===============================
     DELETE PAYROLL
  =============================== */

  const handleDelete =
    async (id) => {

      const confirmDelete =
        window.confirm(

          "Are you sure you want to delete this payroll record?"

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
            "Failed to delete payroll"

          );

        }


        setPayrolls(
          (prevPayrolls) =>

            prevPayrolls.filter(
              (payroll) =>
                payroll.id !== id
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
     TOTAL PAYROLL
  =============================== */

  const totalPayroll =
    payrolls.reduce(

      (total, payroll) =>

        total +
        Number(
          payroll.netSalary || 0
        ),

      0

    );


  /* ===============================
     PAID COUNT
  =============================== */

  const paidCount =
    payrolls.filter(

      (payroll) =>
        payroll.status === "Paid"

    ).length;


  /* ===============================
     PENDING COUNT
  =============================== */

  const pendingCount =
    payrolls.filter(

      (payroll) =>
        payroll.status === "Pending"

    ).length;


  /* ===============================
     SEARCH
  =============================== */

  const filteredPayrolls =
    payrolls.filter(

      (payroll) =>

        payroll.employee
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

    );


  /* ===============================
     NET SALARY PREVIEW
  =============================== */

  const netPreview =

    Number(
      formData.basicSalary || 0
    )

    +

    Number(
      formData.allowance || 0
    )

    -

    Number(
      formData.deduction || 0
    );


  return (

    <div className="employee-page">


      {/* ===============================
          HEADER
      =============================== */}

      <div className="employee-header">

        <div>

          <h2>
            Payroll Management
          </h2>

          <p>
            Manage employee salaries and payroll
          </p>

        </div>


        <button
          className="add-btn"
          onClick={() => {

            setFormData(
              emptyForm
            );

            setShowForm(true);

          }}
        >

          + Generate Payroll

        </button>

      </div>


      {/* ===============================
          SUMMARY CARDS
      =============================== */}

      <div className="attendance-cards">


        <div className="attendance-card">

          <h4>
            Total Payroll
          </h4>

          <h2>

            ₹
            {totalPayroll.toLocaleString(
              "en-IN"
            )}

          </h2>

        </div>


        <div className="attendance-card">

          <h4>
            Total Records
          </h4>

          <h2>
            {payrolls.length}
          </h2>

        </div>


        <div className="attendance-card">

          <h4>
            Paid
          </h4>

          <h2>
            {paidCount}
          </h2>

        </div>


        <div className="attendance-card">

          <h4>
            Pending
          </h4>

          <h2>
            {pendingCount}
          </h2>

        </div>

      </div>


      {/* ===============================
          GENERATE PAYROLL FORM
      =============================== */}

      {showForm && (

        <div className="employee-form">

          <h3>
            Generate Payroll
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


              {/* MONTH */}

              <div className="form-group">

                <label>
                  Payroll Month
                </label>


                <input
                  type="month"
                  name="month"
                  value={
                    formData.month
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>


              {/* BASIC SALARY */}

              <div className="form-group">

                <label>
                  Basic Salary
                </label>


                <input
                  type="number"
                  name="basicSalary"
                  value={
                    formData.basicSalary
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter basic salary"
                  required
                />

              </div>


              {/* ALLOWANCE */}

              <div className="form-group">

                <label>
                  Allowance
                </label>


                <input
                  type="number"
                  name="allowance"
                  value={
                    formData.allowance
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter allowance"
                />

              </div>


              {/* DEDUCTION */}

              <div className="form-group">

                <label>
                  Deduction
                </label>


                <input
                  type="number"
                  name="deduction"
                  value={
                    formData.deduction
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter deduction"
                />

              </div>


              {/* STATUS */}

              <div className="form-group">

                <label>
                  Status
                </label>


                <select
                  name="status"
                  value={
                    formData.status
                  }
                  onChange={
                    handleChange
                  }
                >

                  <option value="Pending">
                    Pending
                  </option>

                  <option value="Paid">
                    Paid
                  </option>

                </select>

              </div>

            </div>


            {/* NET SALARY PREVIEW */}

            <div
              style={{
                marginTop: "15px",
                padding: "15px",
                background: "#f5f6fa",
                borderRadius: "8px"
              }}
            >

              <strong>

                Net Salary: ₹
                {netPreview.toLocaleString(
                  "en-IN"
                )}

              </strong>

            </div>


            {/* BUTTONS */}

            <div className="form-buttons">


              <button
                type="button"
                className="cancel-btn"
                onClick={() => {

                  setFormData(
                    emptyForm
                  );

                  setShowForm(false);

                }}
              >

                Cancel

              </button>


              <button
                type="submit"
                className="save-btn"
              >

                Generate Payroll

              </button>

            </div>

          </form>

        </div>

      )}


      {/* ===============================
          PAYROLL TABLE
      =============================== */}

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
                Month
              </th>

              <th>
                Basic
              </th>

              <th>
                Allowance
              </th>

              <th>
                Deduction
              </th>

              <th>
                Net Salary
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

            {filteredPayrolls.map(
              (payroll) => (

                <tr
                  key={
                    payroll.id
                  }
                >


                  <td>
                    {payroll.id}
                  </td>


                  <td>

                    <strong>
                      {
                        payroll.employee
                      }
                    </strong>

                  </td>


                  <td>
                    {payroll.month}
                  </td>


                  <td>

                    ₹
                    {Number(
                      payroll.basicSalary ||
                      0
                    ).toLocaleString(
                      "en-IN"
                    )}

                  </td>


                  <td>

                    ₹
                    {Number(
                      payroll.allowance ||
                      0
                    ).toLocaleString(
                      "en-IN"
                    )}

                  </td>


                  <td>

                    ₹
                    {Number(
                      payroll.deduction ||
                      0
                    ).toLocaleString(
                      "en-IN"
                    )}

                  </td>


                  <td>

                    <strong>

                      ₹
                      {Number(
                        payroll.netSalary ||
                        0
                      ).toLocaleString(
                        "en-IN"
                      )}

                    </strong>

                  </td>


                  <td>

                    <span
                      className={`employee-status ${
                        payroll.status ===
                        "Paid"
                          ? "active"
                          : "inactive"
                      }`}
                    >

                      {
                        payroll.status
                      }

                    </span>

                  </td>


                  <td>

                    {payroll.status ===
                      "Pending" && (

                      <button
                        className="edit-btn"
                        onClick={() =>
                          handlePaid(
                            payroll.id
                          )
                        }
                      >

                        Mark Paid

                      </button>

                    )}


                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(
                          payroll.id
                        )
                      }
                    >

                      Delete

                    </button>

                  </td>

                </tr>

              )
            )}


            {filteredPayrolls.length ===
              0 && (

              <tr>

                <td
                  colSpan="9"
                  style={{
                    textAlign:
                      "center",
                    padding:
                      "30px"
                  }}
                >

                  No payroll records found

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Payroll;