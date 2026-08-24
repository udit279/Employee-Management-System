import { useState } from "react";

function Login() {

  const [isRegister, setIsRegister] =
    useState(false);

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [name, setName] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [remember, setRemember] =
    useState(false);

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const API_URL =
    "http://localhost:5000/api/auth";


  /* ===============================
     LOGIN
  =============================== */

  const handleLogin =
    async (e) => {

      e.preventDefault();

      setError("");
      setLoading(true);


      try {

        const response =
          await fetch(
            `${API_URL}/login`,
            {

              method: "POST",

              headers: {
                "Content-Type":
                  "application/json"
              },

              body: JSON.stringify({

                email,
                password

              })

            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Invalid username or password"
          );

        }


        localStorage.setItem(
          "isLoggedIn",
          "true"
        );


        localStorage.setItem(
          "currentUser",
          data.user.name
        );


        if (remember) {

          localStorage.setItem(
            "rememberMe",
            "true"
          );

        } else {

          localStorage.removeItem(
            "rememberMe"
          );

        }


        window.location.href = "/";


      } catch (error) {

        setError(
          error.message
        );

      } finally {

        setLoading(false);

      }

    };


  /* ===============================
     REGISTER
  =============================== */

  const handleRegister =
    async (e) => {

      e.preventDefault();

      setError("");


      if (
        password !==
        confirmPassword
      ) {

        setError(
          "Passwords do not match"
        );

        return;

      }


      setLoading(true);


      try {

        const response =
          await fetch(
            `${API_URL}/register`,
            {

              method: "POST",

              headers: {
                "Content-Type":
                  "application/json"
              },

              body: JSON.stringify({

                name,
                email,
                password

              })

            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Registration failed"
          );

        }


        alert(
          "Account created successfully!"
        );


        setIsRegister(false);

        setName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setError("");


      } catch (error) {

        setError(
          error.message
        );

      } finally {

        setLoading(false);

      }

    };


  /* ===============================
     SWITCH LOGIN / REGISTER
  =============================== */

  const switchMode = () => {

    setIsRegister(
      !isRegister
    );

    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setError("");

  };


  return (

    <div className="login-container">


      {/* HEADER */}

      <div className="login-header">

        <h1>
          Employee Management System
        </h1>

      </div>


      {/* LOGIN / REGISTER BOX */}

      <div className="login-box">

        <h2>

          {isRegister
            ? "Create New Account"
            : "Login"}

        </h2>


        {isRegister ? (

          /* ================= REGISTER ================= */

          <form
            onSubmit={
              handleRegister
            }
          >


            {/* NAME */}

            <div className="login-input-group">

              <label>
                Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                required
              />

            </div>


            {/* EMAIL */}

            <div className="login-input-group">

              <label>
                Email
              </label>

              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                required
              />

            </div>


            {/* PASSWORD */}

            <div className="login-input-group">

              <label>
                Password
              </label>

              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                required
              />

            </div>


            {/* CONFIRM PASSWORD */}

            <div className="login-input-group">

              <label>
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm password"
                value={
                  confirmPassword
                }
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }
                required
              />

            </div>


            {/* ERROR */}

            {error && (

              <p className="login-error">

                {error}

              </p>

            )}


            {/* REGISTER */}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >

              {loading
                ? "Creating Account..."
                : "Create Account"}

            </button>


            {/* BACK LOGIN */}

            <button
              type="button"
              className="forgot-btn"
              style={{
                width: "100%",
                marginTop: "15px"
              }}
              onClick={
                switchMode
              }
            >

              Already have an account?
              {" "}Login

            </button>

          </form>

        ) : (

          /* ================= LOGIN ================= */

          <form
            onSubmit={
              handleLogin
            }
          >


            {/* EMAIL */}

            <div className="login-input-group">

              <label>
                Email
              </label>

              <input
                type="text"
                placeholder="Enter email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                required
              />

            </div>


            {/* PASSWORD */}

            <div className="login-input-group">

              <label>
                Password
              </label>

              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                required
              />

            </div>


            {/* REMEMBER + FORGOT */}

            <div className="login-options">

              <label className="remember">

                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) =>
                    setRemember(
                      e.target.checked
                    )
                  }
                />

                <span>
                  Remember me
                </span>

              </label>


              <button
                type="button"
                className="forgot-btn"
                onClick={() =>
                  alert(
                    "Please contact administrator to reset password."
                  )
                }
              >

                Forgot password?

              </button>

            </div>


            {/* ERROR */}

            {error && (

              <p className="login-error">

                {error}

              </p>

            )}


            {/* LOGIN */}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >

              {loading
                ? "Logging in..."
                : "Login"}

            </button>


            {/* REGISTER */}

            <button
              type="button"
              className="forgot-btn"
              style={{
                width: "100%",
                marginTop: "15px"
              }}
              onClick={
                switchMode
              }
            >

              Create New Account

            </button>

          </form>

        )}

      </div>

    </div>

  );

}

export default Login;