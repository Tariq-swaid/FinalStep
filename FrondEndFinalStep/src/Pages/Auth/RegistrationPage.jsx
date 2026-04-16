import React, { useState } from "react";
import authImage from "./../../assets/Images/Tset.png";
import logo from "./../../assets/Images/logo/logo-finalstep-removebg-preview.png";
// 1. IMPORT useSelector
import { useDispatch, useSelector } from "react-redux";
import { Regerster } from "../../store/AuthActions";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../hooks/useLanguage";

import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

function RegistrationPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useLanguage();

  // 2. GET CURRENT THEME
  const theme = useSelector((state) => state?.theme?.theme);

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [studentRegister, setStudentRegister] = useState(true);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const getInitialFormData = () => {
    const prefix = studentRegister ? "" : "supervisor_";
    return {
      FirstName: localStorage.getItem(`${prefix}FirstName`) || "",
      LastName: localStorage.getItem(`${prefix}LastName`) || "",
      Email: localStorage.getItem(`${prefix}Email`) || "",
      PhoneNumber: localStorage.getItem(`${prefix}PhoneNumber`) || "",
      Gender: localStorage.getItem(`${prefix}Gender`) || "",
      Selectmajor: localStorage.getItem(`${prefix}Selectmajor`) || "",
      Password: "",
      Conformpassword: "",
      DataBarith: studentRegister
        ? localStorage.getItem("DataBarith") || ""
        : "",
      GraduationYear: studentRegister
        ? localStorage.getItem("GraduationYear") || ""
        : "",
      Graduationsemester: studentRegister
        ? localStorage.getItem("Graduationsemester") || ""
        : "",
      AcademicDegree: !studentRegister
        ? localStorage.getItem("supervisor_AcademicDegree") || ""
        : "",
      DateOfBirth: !studentRegister
        ? localStorage.getItem("supervisor_DateOfBirth") || ""
        : "",
      Bio: !studentRegister ? localStorage.getItem("supervisor_Bio") || "" : "",
      Picture: null,
      PicturePreview: null,
      GoogleScolerURL: !studentRegister
        ? localStorage.getItem("supervisor_GoogleScolerURL") || ""
        : "",
      LinkedInURL: !studentRegister
        ? localStorage.getItem("supervisor_LinkedInURL") || ""
        : "",
      ResearchGateURL: !studentRegister
        ? localStorage.getItem("supervisor_ResearchGateURL") || ""
        : "",
      GithubURL: !studentRegister
        ? localStorage.getItem("supervisor_GithubURL") || ""
        : "",
      AddressOffice: !studentRegister
        ? localStorage.getItem("supervisor_AddressOffice") || ""
        : "",
      TimeWork: !studentRegister
        ? localStorage.getItem("supervisor_TimeWork") || ""
        : "",
    };
  };

  const [registerData, setRegisterData] = useState(getInitialFormData());

  const validateForm = () => {
    if (registerData.Password !== registerData.Conformpassword) {
      setError(t("auth.passwordMismatch"));
      return false;
    }
    if (registerData.Password.length < 6) {
      setError(t("auth.passwordTooShort"));
      return false;
    }
    return true;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setError(null);
    if (!validateForm()) return;

    setLoading(true);
    try {
      const registerRes = await dispatch(
        Regerster({ registerData, studentRegister }),
      );
      if (!registerRes.error) {
        const prefix = studentRegister ? "" : "supervisor_";
        for (const key in registerData) {
          localStorage.removeItem(`${prefix}${key}`);
        }
        navigate("/", { state: { showWelcome: true } });
      } else {
        setError(registerRes.payload || "حدث خطأ ما، حاول لاحقاً");
      }
    } catch (err) {
      setError(err.message || "حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    const prefix =
      studentRegister && !["Password", "Conformpassword"].includes(name)
        ? ""
        : !studentRegister && !["Password", "Conformpassword"].includes(name)
          ? "supervisor_"
          : "";

    if (type === "file") {
      const file = files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setRegisterData((prev) => ({
            ...prev,
            Picture: file,
            PicturePreview: e.target.result,
          }));
        };
        reader.readAsDataURL(file);
      }
    } else {
      if (name !== "Conformpassword" && name !== "Password") {
        localStorage.setItem(`${prefix}${name}`, value);
      }
      setRegisterData((prev) => ({
        ...prev,
        [name]:
          type === "radio" ? value : type === "checkbox" ? checked : value,
      }));
    }
  };

  const renderError = (fieldName) => {
    if (error?.errors?.[fieldName]) {
      return <p className="Error">{error.errors[fieldName]}</p>;
    }
    return null;
  };

  const iconStyle = {
    position: "absolute",
    right: "15px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    color: "#6b7280",
    zIndex: 10,
    display: "flex",
    alignItems: "center",
  };

  return (
    <>
      <section className="hero-image">
        <img src={authImage} alt={t("auth.campusImage")} />
      </section>

      <section className="registration-form">
        <div className="logo-container" onClick={() => navigate("/")}>
          {/* 3. APPLY LOGO FILTER */}
          <img
            src={logo}
            alt={t("auth.finalStepLogo")}
            style={{
              filter:
                theme === "dark"
                  ? "invert(1) hue-rotate(180deg) brightness(1.2)"
                  : "none",
              transition: "filter 0.3s ease",
            }}
          />
        </div>
        <section>
          <section
            className="flex gap-4 justify-center items-center mt-6"
            style={{ marginTop: "24px" }}
          >
            <button
              className={`${studentRegister ? "bg-[var(--primary-color)] text-[var(--bg-color)]" : null} px-6 py-2 rounded-2xl shadow-md hover:bg-[var(--primary-color)] transition border border-[var(--primary-color)]`}
              onClick={() => setStudentRegister(true)}
            >
              {t("auth.registerAsStudent")}
            </button>
            <button
              className={`${!studentRegister ? "bg-[var(--primary-color)] text-[var(--bg-color)]" : null} px-6 py-2 rounded-2xl shadow-md hover:bg-[var(--primary-color)] transition border border-[var(--primary-color)]`}
              onClick={() => setStudentRegister(false)}
            >
              {t("auth.registerAsSupervisor")}
            </button>
          </section>
        </section>

        <form onSubmit={handleFormSubmit} className="my-4">
          <section
            className="min-h-102"
            style={
              !studentRegister
                ? { maxHeight: "500px", overflowY: "auto", paddingRight: "8px" }
                : {}
            }
          >
            <div className="form-row">
              <div className="input-group">
                <input
                  type="text"
                  name="FirstName"
                  required
                  value={registerData.FirstName}
                  onChange={handleChange}
                  placeholder={t("auth.firstName")}
                />
                {renderError("FirstName")}
              </div>
              <div className="input-group">
                <input
                  type="text"
                  name="LastName"
                  required
                  value={registerData.LastName}
                  onChange={handleChange}
                  placeholder={t("auth.lastName")}
                />
                {renderError("LastName")}
              </div>
            </div>

            <div className="input-group">
              <input
                type="email"
                name="Email"
                required
                value={registerData.Email}
                onChange={handleChange}
                placeholder={t("auth.email")}
              />
              {renderError("Email")}
            </div>

            <div className="input-group">
              <input
                type="tel"
                name="PhoneNumber"
                required
                value={registerData.PhoneNumber}
                onChange={handleChange}
                placeholder={t("auth.phoneNumber")}
              />
              {renderError("PhoneNumber")}
            </div>

            <div className="form-row">
              <div className="select-container">
                <label htmlFor="Selectmajor">{t("auth.major")}</label>
                <select
                  name="Selectmajor"
                  id="Selectmajor"
                  value={registerData.Selectmajor}
                  onChange={handleChange}
                  required
                >
                  <option value="">{t("common.selectMajor")}</option>
                  <option value="علم الحاسوب">
                    {t("common.computerScience")}
                  </option>
                  <option value="هندسة البرمجيات">
                    {t("common.softwareEngineering")}
                  </option>
                  <option value="نظم المعلومات">
                    {t("common.informationSystems")}
                  </option>
                  <option value="الذكاء الاصطناعي">
                    {t("common.artificialIntelligence")}
                  </option>
                  <option value="الشبكات وأمن المعلومات">
                    {t("common.networksAndSecurity")}
                  </option>
                </select>
                {renderError("Selectmajor")}
              </div>

              <div className="input-group">
                <div className="gender-selection">
                  <label>{t("auth.gender")}:</label>
                  <div className="radio-options">
                    <label>
                      <input
                        type="radio"
                        name="Gender"
                        value="Male"
                        onChange={handleChange}
                        checked={registerData.Gender === "Male"}
                      />
                      {t("auth.male")}
                    </label>
                    <label>
                      <input
                        type="radio"
                        name="Gender"
                        value="Female"
                        onChange={handleChange}
                        checked={registerData.Gender === "Female"}
                      />
                      {t("auth.female")}
                    </label>
                  </div>
                </div>
                {renderError("Gender")}
              </div>
            </div>

            {studentRegister && (
              <div className="form-row">
                <div className="date-input">
                  <label>{t("auth.dateOfBirth")}</label>
                  <input
                    type="date"
                    name="DataBarith"
                    required
                    value={registerData.DataBarith}
                    onChange={handleChange}
                  />
                  {renderError("DataBarith")}
                </div>
                <div className="date-input">
                  <label>{t("auth.graduationYear")}</label>
                  <input
                    type="number"
                    name="GraduationYear"
                    required
                    min="2025"
                    max="2100"
                    value={registerData.GraduationYear || ""}
                    onChange={handleChange}
                    placeholder={t("auth.graduationYearExample")}
                  />
                  {renderError("GraduationYear")}
                </div>
                <div className="date-input">
                  <label>{t("auth.graduationSemester")}</label>
                  <select
                    name="Graduationsemester"
                    required
                    value={registerData.Graduationsemester || ""}
                    onChange={handleChange}
                  >
                    <option value="">{t("auth.selectSemester")}</option>
                    <option value="1">{t("auth.firstSemester")}</option>
                    <option value="2">{t("auth.secondSemester")}</option>
                  </select>
                  {renderError("GraduationSemester")}
                </div>
              </div>
            )}

            {!studentRegister && (
              <div className="form-row">
                <div className="select-container">
                  <label htmlFor="AcademicDegree">
                    {t("auth.academicDegree")} *
                  </label>
                  <select
                    name="AcademicDegree"
                    id="AcademicDegree"
                    value={registerData.AcademicDegree}
                    onChange={handleChange}
                    required
                  >
                    <option value="">{t("auth.selectAcademicDegree")}</option>
                    <option value="Professor">{t("auth.professor")}</option>
                    <option value="Associate Professor">
                      {t("auth.associateProfessor")}
                    </option>
                    <option value="Assistant Professor">
                      {t("auth.assistantProfessor")}
                    </option>
                    <option value="Lecturer">{t("auth.lecturer")}</option>
                    <option value="Teaching Assistant">
                      {t("auth.teachingAssistant")}
                    </option>
                    <option value="Technical Specialist">
                      {t("auth.technicalSpecialist")}
                    </option>
                  </select>
                  {renderError("AcademicDegree")}
                </div>
                <div className="date-input">
                  <label>{t("auth.dateOfBirth")}</label>
                  <input
                    type="date"
                    name="DateOfBirth"
                    value={registerData.DateOfBirth}
                    onChange={handleChange}
                  />
                  {renderError("DateOfBirth")}
                </div>
              </div>
            )}

            <div className="form-row">
              <div className="input-group">
                <div style={{ position: "relative" }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="Password"
                    value={registerData.Password}
                    onChange={handleChange}
                    placeholder={t("auth.password")}
                    required
                    minLength={6}
                    style={{ paddingRight: "40px" }}
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    style={iconStyle}
                  >
                    {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </span>
                </div>
                {renderError("Password")}
              </div>

              <div className="input-group">
                <div style={{ position: "relative" }}>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="Conformpassword"
                    value={registerData.Conformpassword}
                    onChange={handleChange}
                    placeholder={t("auth.confirmPassword")}
                    required
                    minLength={6}
                    style={{ paddingRight: "40px" }}
                  />
                  <span
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={iconStyle}
                  >
                    {showConfirmPassword ? (
                      <VisibilityOffIcon />
                    ) : (
                      <VisibilityIcon />
                    )}
                  </span>
                </div>
                {renderError("Conformpassword")}
              </div>
            </div>

            {error?.title && <p className="Error">{error.title}</p>}
            {error && typeof error === "string" && (
              <p className="Error">{error}</p>
            )}
          </section>

          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? t("common.sending") : t("auth.createNewAccount")}
          </button>

          <p
            style={{
              textAlign: "center",
              fontSize: "0.9rem",
              color: "var(--text-color)",
            }}
          >
            {t("auth.alreadyHaveAccount") || "Already have an account?"}{" "}
            <span
              onClick={() => navigate("/Auth/Login")}
              style={{
                color: "var(--primary-color)",
                cursor: "pointer",
                fontWeight: "600",
                textDecoration: "none",
                transition: "text-decoration 0.2s ease",
              }}
              onMouseEnter={(e) =>
                (e.target.style.textDecoration = "underline")
              }
              onMouseLeave={(e) => (e.target.style.textDecoration = "none")}
            >
              {t("common.login") || "Login"}
            </span>
          </p>
        </form>
      </section>
    </>
  );
}

export default RegistrationPage;
