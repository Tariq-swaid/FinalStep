import HeroSection from "../../components/Home/HeroSection";
import HowToStart from "../../components/Home/HowToStart";
import StatisticsSection from "../../components/Home/statistics";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import useLanguage from "../../hooks/useLanguage";
import StudentProjectsSection from "../../components/Project Sections/StudentProjectsSection";
import DoctorProjectsSection from "../../components/Project Sections/DoctorProjectsSection";
import StudentsSearchingSection from "../../components/Project Sections/StudentsSearchingSection";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
export const HomePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const { t } = useLanguage();
  const userRole = useSelector((state) => state.auth.role);
  useEffect(() => {
    if (location.state?.showWelcome) {
      setShowPopup(true);
      // Clear the state so the popup doesn't show again on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <>
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-[var(--overlay-color)] z-50 animate-fadeIn">
          <div className="bg-[var(--bg-color)] rounded-xl shadow-2xl p-8 max-w-md w-full text-center relative animate-scaleUp">
            {/* Close Button */}
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
              onClick={() => setShowPopup(false)}
            >
              ✕
            </button>

            {/* Welcome Content - Different for Student and Supervisor */}
            {userRole === "Student" ? (
              <>
                <h2 className="text-2xl font-extrabold text-[var(--primary-color)] mb-3">
                  {t("welcome.welcomeStudent") || "Welcome Student!"}
                </h2>
                <p className="text-gray-600 mb-6">
                  {t("welcome.welcomeStudentDescription") ||
                    "Complete your profile to get started with finding projects and connecting with supervisors."}
                </p>
              </>
            ) : userRole === "Supervisor" ? (
              <>
                <h2 className="text-2xl font-extrabold text-[var(--primary-color)] mb-3">
                  {t("welcome.welcomeSupervisor") || "Welcome Supervisor!"}
                </h2>
                <p className="text-gray-600 mb-6">
                  {t("welcome.welcomeSupervisorDescription") ||
                    "Complete your profile to start supervising projects and guiding students."}
                </p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-extrabold text-[var(--primary-color)] mb-3">
                  {t("welcome.welcomeMessage") || "Welcome!"}
                </h2>
                <p className="text-gray-600 mb-6">
                  {t("welcome.welcomeDescription") || "Let's get you started!"}
                </p>
              </>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => navigate("/MyProfile")}
                className="flex-1 bg-[var(--primary-color)] text-[var(--bg-color)] py-2 px-4 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                {t("welcome.continueProfile") || "Continue Profile"}
              </button>
              <button
                onClick={() => setShowPopup(false)}
                className="flex-1 border border-[var(--primary-color)] text-[var(--primary-color)] py-2 px-4 rounded-lg font-semibold hover:bg-[var(--primary-color)] hover:text-[var(--bg-color)] transition-colors"
              >
                {t("common.later") || "Later"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="">
        <HeroSection />
        <div className="my-16">
          {/* Student-Proposed Projects */}
          <section className="my-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[var(--text-color)] mb-2">
                {t("pages.displayedProjects") || "Student-Proposed Projects"}
              </h2>
              <div className="h-1 w-24 bg-[var(--primary-color)] mx-auto rounded"></div>
            </div>
            <StudentProjectsSection />
          </section>

          {/* Doctor-Proposed Projects */}
          {/* <section className='my-4'>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[var(--text-color)] mb-2">
                {t('pages.doctorProposedProjects') || 'Doctor-Proposed Projects'}
              </h2>
              <div className="h-1 w-24 bg-[var(--primary-color)] mx-auto rounded"></div>
            </div>
            <DoctorProjectsSection />
          </section> */}

          {/* Students Searching for Project */}
          <section className="my-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[var(--text-color)] mb-2">
                {t("pages.studentsSearchingProject") ||
                  "Students Searching for Projects"}
              </h2>
              <div className="h-1 w-24 bg-[var(--primary-color)] mx-auto rounded"></div>
            </div>
            <StudentsSearchingSection />
          </section>
        </div>

        <HowToStart />
        {/* <StatisticsSection /> */}
      </div>
    </>
  );
};

export default HomePage;
