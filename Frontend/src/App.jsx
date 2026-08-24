import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import {
  useEffect,
  useState
} from "react";

import Login from "./pages/Login";
import Employee from "./pages/Employee";
import Department from "./pages/Department";
import Leave from "./pages/Leave";
import Payroll from "./pages/Payroll";
import Settings from "./pages/Settings";

import "./index.css";


// =====================================================
// DASHBOARD
// =====================================================

function Dashboard() {

  /* ===============================
     STATES
  =============================== */

  const [employees, setEmployees] =
    useState([]);

  const [departments, setDepartments] =
    useState([]);

  const [leaves, setLeaves] =
    useState([]);

  const [payrolls, setPayrolls] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  /* ===============================
     LOGOUT
  =============================== */

  const logout = () => {

    localStorage.removeItem(
      "isLoggedIn"
    );

    window.location.href =
      "/login";

  };


  /* ===============================
     FETCH DASHBOARD DATA
  =============================== */

  useEffect(() => {

    const fetchDashboardData =
      async () => {

        try {

          const [
            employeeResponse,
            departmentResponse,
            leaveResponse,
            payrollResponse
          ] = await Promise.all([

            fetch(
              "http://localhost:5000/api/employees"
            ),

            fetch(
              "http://localhost:5000/api/departments"
            ),

            fetch(
              "http://localhost:5000/api/leaves"
            ),

            fetch(
              "http://localhost:5000/api/payrolls"
            )

          ]);


          const employeeData =
            await employeeResponse.json();

          const departmentData =
            await departmentResponse.json();

          const leaveData =
            await leaveResponse.json();

          const payrollData =
            await payrollResponse.json();


          if (employeeResponse.ok) {

            setEmployees(
              employeeData
            );

          }


          if (departmentResponse.ok) {

            setDepartments(
              departmentData
            );

          }


          if (leaveResponse.ok) {

            setLeaves(
              leaveData
            );

          }


          if (payrollResponse.ok) {

            setPayrolls(
              payrollData
            );

          }


        } catch (error) {

          console.error(
            "Dashboard data fetch error:",
            error
          );


        } finally {

          setLoading(false);

        }

      };


    fetchDashboardData();

  }, []);


  /* ===============================
     DASHBOARD COUNTS
  =============================== */

  const totalEmployees =
    employees.length;


  const totalDepartments =
    departments.length;


  const totalLeaves =
    leaves.length;


  /* ===============================
     TOTAL SALARY
  =============================== */

  const totalSalary =
    payrolls.reduce(

      (total, payroll) =>

        total +
        Number(
          payroll.netSalary || 0
        ),

      0

    );


  /* ===============================
     LEAVE COUNTS
  =============================== */

  const approvedLeaves =
    leaves.filter(

      (leave) =>
        leave.status === "Approved"

    ).length;


  const pendingLeaves =
    leaves.filter(

      (leave) =>
        leave.status === "Pending"

    ).length;


  const rejectedLeaves =
    leaves.filter(

      (leave) =>
        leave.status === "Rejected"

    ).length;


  /* ===============================
     CHART DATA
  =============================== */

  const chartData = [

    {
      name: "Employees",
      value: totalEmployees
    },

    {
      name: "Departments",
      value: totalDepartments
    },

    {
      name: "Leaves",
      value: totalLeaves
    }

  ];


  /* ===============================
     LOADING
  =============================== */

  if (loading) {

    return (

      <div
        style={{
          padding: "40px",
          textAlign: "center"
        }}
      >

        <h2>
          Loading Dashboard...
        </h2>

      </div>

    );

  }


  return (

    <div className="app-layout">


      {/* ===============================
          SIDEBAR
      =============================== */}

      <aside className="sidebar">

        <div className="sidebar-logo">

          <div>

            <h2>
              Employee EMS
            </h2>

          </div>

        </div>


        <div className="sidebar-welcome">

          Welcome Admin

        </div>


        <div className="sidebar-menu">


          <a
            className="menu active-menu"
            href="/"
          >

            🏠 Dashboard

          </a>


          <a
            className="menu"
            href="/employee"
          >

            👥 Employee

          </a>


          <a
            className="menu"
            href="/department"
          >

            🏢 Department

          </a>


          <a
            className="menu"
            href="/leave"
          >

            📄 Leave

          </a>


          <a
            className="menu"
            href="/payroll"
          >

            💰 Salary

          </a>


          <a
            className="menu"
            href="/settings"
          >

            ⚙️ Settings

          </a>

        </div>

      </aside>


      {/* ===============================
          MAIN CONTENT
      =============================== */}

      <main className="main-content">


        {/* ===============================
            TOP HEADER
        =============================== */}

        <div className="topbar">

          <h1>
            Dashboard Overview
          </h1>


          <div className="admin-profile">

            <div className="admin-avatar">
              A
            </div>


            <div className="admin-info">

              <strong>
                Admin
              </strong>

              <span>
                Administrator
              </span>

            </div>


            <button
              className="dashboard-logout"
              onClick={logout}
            >

              Logout

            </button>

          </div>

        </div>


        {/* ===============================
            TOP CARDS
        =============================== */}

        <div className="dashboard-cards">


          {/* EMPLOYEES */}

          <div className="dashboard-card">

            <div className="card-icon employee-icon">

              👥

            </div>


            <div>

              <p>
                Total Employees
              </p>

              <h2>
                {totalEmployees}
              </h2>

            </div>

          </div>


          {/* DEPARTMENTS */}

          <div className="dashboard-card">

            <div className="card-icon department-icon">

              🏢

            </div>


            <div>

              <p>
                Total Departments
              </p>

              <h2>
                {totalDepartments}
              </h2>

            </div>

          </div>


          {/* SALARY */}

          <div className="dashboard-card">

            <div className="card-icon salary-icon">

              💵

            </div>


            <div>

              <p>
                Monthly Salary
              </p>

              <h2>

                ₹
                {totalSalary.toLocaleString(
                  "en-IN"
                )}

              </h2>

            </div>

          </div>

        </div>


        {/* ===============================
            LEAVE DETAILS
        =============================== */}

        <div className="leave-section">

          <h2>
            Leave Details
          </h2>


          <div className="leave-grid">


            {/* APPLIED */}

            <div className="leave-card">

              <div className="leave-icon applied">

                📄

              </div>


              <div>

                <p>
                  Leave Applied
                </p>

                <h3>
                  {totalLeaves}
                </h3>

              </div>

            </div>


            {/* APPROVED */}

            <div className="leave-card">

              <div className="leave-icon approved">

                ✓

              </div>


              <div>

                <p>
                  Leave Approved
                </p>

                <h3>
                  {approvedLeaves}
                </h3>

              </div>

            </div>


            {/* PENDING */}

            <div className="leave-card">

              <div className="leave-icon pending">

                ⏳

              </div>


              <div>

                <p>
                  Leave Pending
                </p>

                <h3>
                  {pendingLeaves}
                </h3>

              </div>

            </div>


            {/* REJECTED */}

            <div className="leave-card">

              <div className="leave-icon rejected">

                ✕

              </div>


              <div>

                <p>
                  Leave Rejected
                </p>

                <h3>
                  {rejectedLeaves}
                </h3>

              </div>

            </div>

          </div>

        </div>


        {/* ===============================
            ANALYTICS
        =============================== */}

        <div className="analytics-section">

          <h2>
            EMS Analytics
          </h2>


          <div className="chart-box">

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart
                data={chartData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="name"
                />

                <YAxis
                  allowDecimals={false}
                />

                <Tooltip />


                <Bar
                  dataKey="value"
                  name="Count"
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* ===============================
            RECENT ACTIVITIES
        =============================== */}

        <div className="activity-section">

          <h2>
            Recent Activities
          </h2>


          <div className="activity-list">


            {/* EMPLOYEE ACTIVITIES */}

            {employees
              .slice(-3)
              .reverse()
              .map((employee) => (

                <div
                  className="activity-item"
                  key={
                    `employee-${employee.id}`
                  }
                >

                  <div className="activity-icon">

                    👤

                  </div>


                  <div>

                    <strong>
                      {employee.name}
                    </strong>

                    <p>

                      Employee added •{" "}

                      {employee.department}

                    </p>

                  </div>

                </div>

              ))}


            {/* NOTIFICATIONS */}

            <div className="notification-section">

              <div className="notification-header">

                <h2>
                  Notifications
                </h2>


                {pendingLeaves > 0 && (

                  <span className="notification-count">

                    {pendingLeaves}

                  </span>

                )}

              </div>


              <div className="notification-list">


                {leaves

                  .filter(
                    (leave) =>
                      leave.status ===
                      "Pending"
                  )

                  .slice(-5)

                  .reverse()

                  .map((leave) => (

                    <div
                      className="notification-item"
                      key={
                        `notification-${leave.id}`
                      }
                    >

                      <div className="notification-icon">

                        🔔

                      </div>


                      <div>

                        <strong>
                          Leave Request
                        </strong>

                        <p>

                          {leave.employee}
                          {" "}has requested{" "}

                          {leave.leaveType}.

                        </p>

                      </div>

                    </div>

                  ))}


                {pendingLeaves === 0 && (

                  <div className="notification-item">

                    <div className="notification-icon">

                      ✓

                    </div>


                    <div>

                      <strong>
                        All caught up!
                      </strong>

                      <p>
                        No pending leave requests.
                      </p>

                    </div>

                  </div>

                )}

              </div>

            </div>


            {/* LEAVE ACTIVITIES */}

            {leaves

              .slice(-3)

              .reverse()

              .map((leave) => (

                <div
                  className="activity-item"
                  key={
                    `leave-${leave.id}`
                  }
                >

                  <div className="activity-icon">

                    📄

                  </div>


                  <div>

                    <strong>
                      {leave.employee}
                    </strong>

                    <p>
                      Leave {leave.status}
                    </p>

                  </div>

                </div>

              ))}


            {/* DEPARTMENT ACTIVITIES */}

            {departments

              .slice(-2)

              .reverse()

              .map((department) => (

                <div
                  className="activity-item"
                  key={
                    `department-${department.id}`
                  }
                >

                  <div className="activity-icon">

                    🏢

                  </div>


                  <div>

                    <strong>
                      {department.name}
                    </strong>

                    <p>
                      Department added
                    </p>

                  </div>

                </div>

              ))}


            {/* NO ACTIVITY */}

            {employees.length === 0 &&
              leaves.length === 0 &&
              departments.length === 0 && (

                <div className="activity-item">

                  <div className="activity-icon">

                    ℹ️

                  </div>


                  <div>

                    <strong>
                      No recent activities
                    </strong>

                    <p>
                      Activities will appear here.
                    </p>

                  </div>

                </div>

              )}

          </div>

        </div>


      </main>

    </div>

  );

}


// =====================================================
// ROUTER
// =====================================================

function AppRouter() {

  const isLoggedIn =
    localStorage.getItem(
      "isLoggedIn"
    ) === "true";


  return (

    <BrowserRouter>

      <Routes>


        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* DASHBOARD */}

        <Route
          path="/"
          element={

            isLoggedIn ? (

              <Dashboard />

            ) : (

              <Navigate
                to="/login"
                replace
              />

            )

          }
        />


        {/* EMPLOYEE */}

        <Route
          path="/employee"
          element={

            isLoggedIn ? (

              <Employee />

            ) : (

              <Navigate
                to="/login"
                replace
              />

            )

          }
        />


        {/* DEPARTMENT */}

        <Route
          path="/department"
          element={

            isLoggedIn ? (

              <Department />

            ) : (

              <Navigate
                to="/login"
                replace
              />

            )

          }
        />


        {/* LEAVE */}

        <Route
          path="/leave"
          element={

            isLoggedIn ? (

              <Leave />

            ) : (

              <Navigate
                to="/login"
                replace
              />

            )

          }
        />


        {/* PAYROLL */}

        <Route
          path="/payroll"
          element={

            isLoggedIn ? (

              <Payroll />

            ) : (

              <Navigate
                to="/login"
                replace
              />

            )

          }
        />


        {/* SETTINGS */}

        <Route
          path="/settings"
          element={

            isLoggedIn ? (

              <Settings />

            ) : (

              <Navigate
                to="/login"
                replace
              />

            )

          }
        />


        {/* INVALID URL */}

        <Route
          path="*"
          element={

            <Navigate
              to={
                isLoggedIn
                  ? "/"
                  : "/login"
              }
              replace
            />

          }
        />

      </Routes>

    </BrowserRouter>

  );

}


export default AppRouter;