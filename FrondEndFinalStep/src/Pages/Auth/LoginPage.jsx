import React, { useState } from "react";
import logo from "./../../assets/Images/logo/logo-finalstep-removebg-preview.png";
import authImage from "./../../assets/Images/Tset.png";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux"; // Added useSelector
import { login } from "../../store/AuthActions";
import { useLanguage } from "../../hooks/useLanguage";
import { jwtDecode } from "jwt-decode";

import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t, isRTL } = useLanguage();

  // 1. Get the current theme from Redux
  const theme = useSelector((state) => state?.theme?.theme);

  const [passVisiple, setPassVisiple] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  // --- LOGIN LOGIC ---
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const actionResult = await dispatch(login(formData));

      if (login.fulfilled.match(actionResult)) {
        const token = actionResult.payload?.token;

        if (token) {
          const decoded = jwtDecode(token);
          const userRole =
            decoded?.role ||
            decoded?.Role ||
            decoded[
              "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
            ];

          console.log("Login Success. Role found:", userRole);

          let isAdmin = false;

          if (Array.isArray(userRole)) {
            isAdmin = userRole.includes("Admin") || userRole.includes("admin");
          } else {
            isAdmin = userRole === "Admin" || userRole === "admin";
          }

          if (isAdmin) {
            navigate("/admin", { replace: true });
          } else {
            navigate("/", { replace: true });
          }
        }
      } else {
        setError(
          actionResult.payload?.value ||
            actionResult.payload ||
            "حدث خطأ في بيانات الدخول",
        );
      }
    } catch (err) {
      console.error("Login Error:", err);
      setError(err.message || "حدث خطأ ما حاول لاحقا");
    } finally {
      setLoading(false);
    }
  };

  const handlecreateAccount = () => {
    navigate("/Auth/Registration");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "radio" ? value : type === "checkbox" ? checked : value,
    }));
  };

  // --- UI RENDER ---
  return (
    <>
      <section className="hero-image">
        <img src={authImage} alt="الحرم الجامعي" />
      </section>
      <section className="registration-form">
        <div className="logo-container" onClick={() => navigate("/")}>
          {/* 2. Apply the style filter to the logo */}
          <img
            src={logo}
            alt="شعار الجامعة"
            style={{
              filter:
                theme === "dark"
                  ? "invert(1) hue-rotate(180deg) brightness(1.2)"
                  : "none",
              transition: "filter 0.3s ease",
            }}
          />
        </div>

        <h2>{t("auth.loginTitle")}</h2>
        <form onSubmit={handleFormSubmit}>
          {/* Email Field */}
          <div>
            <label
              className="label-cont"
              htmlFor="email"
              style={{ position: "relative" }}
            >
              {t("auth.universityAccount")}

              <input
                type="text"
                name="email"
                id="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="120220@st.ahu.edo.jo"
                style={{
                  // Add padding so text doesn't hit the icon
                  [isRTL ? "paddingRight" : "paddingLeft"]: "45px",
                }}
              />
            </label>
          </div>

          {/* Password Field */}
          <div>
            <label
              className="label-cont"
              htmlFor="password"
              style={{ position: "relative" }}
            >
              {t("auth.password")}

              {/* Toggle Password Icon */}
              {passVisiple ? (
                <VisibilityIcon
                  onClick={() => setPassVisiple(false)}
                  style={{
                    position: "absolute",
                    top: "50%",
                    // Place eye at the END of input (Left for Arabic, Right for English)
                    [isRTL ? "left" : "right"]: "15px",
                    transform: "translateY(25%)",
                    cursor: "pointer",
                    zIndex: 10,
                    color: "var(--text-color)",
                  }}
                />
              ) : (
                <VisibilityOffIcon
                  onClick={() => setPassVisiple(true)}
                  style={{
                    position: "absolute",
                    top: "50%",
                    // Place eye at the END of input (Left for Arabic, Right for English)
                    [isRTL ? "left" : "right"]: "15px",
                    transform: "translateY(25%)",
                    cursor: "pointer",
                    zIndex: 10,
                    color: "var(--text-color)",
                  }}
                />
              )}

              <input
                name="password"
                id="password"
                required
                type={passVisiple ? "text" : "password"} // Switches between text and password
                value={formData.password}
                onChange={handleChange}
                style={{
                  // Add padding so text doesn't hit the eye icon
                  [isRTL ? "paddingLeft" : "paddingRight"]: "45px",
                }}
              />
            </label>
          </div>

          <div className="form-row">
            <label htmlFor="rememberMe" className="RememberMe">
              <input
                type="checkbox"
                name="rememberMe"
                id="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <span>{t("auth.rememberMe")}</span>
            </label>
            <Link to="/Auth/ForgetPassword" style={{ textAlign: "left" }}>
              {t("auth.forgotPassword")}
            </Link>
          </div>

          {error && (
            <p className="Error" style={{ color: "red" }}>
              {error}
            </p>
          )}

          <button type="submit" className="submit-button" disabled={loading}>
            {!loading ? t("common.login") : t("common.loading")}
          </button>
        </form>

        <div className="seprater">
          <span>{t("auth.orLoginWith")}</span>
        </div>

        {/* Create Account Button Section */}
        <div
          className="Login-option"
          style={{
            width: "100%",
            marginTop: "15px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <button
            className="create-account"
            onClick={handlecreateAccount}
            style={{
              width: "100%",
              maxWidth: "100%",
              padding: "12px 20px",
              fontSize: "1rem",
              cursor: "pointer",
              boxSizing: "border-box",
              display: "block",
              textAlign: "center",
            }}
          >
            {t("auth.createNewAccount")}
          </button>
        </div>
      </section>
    </>
  );
}

export default LoginPage;
