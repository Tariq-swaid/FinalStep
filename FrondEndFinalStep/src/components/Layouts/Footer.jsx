import { useEffect, useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  BookOpen,
  Folder,
  Home,
  AlertCircle,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import AboutUs from "../../utils/AboutUs";
import useLanguage from "../../hooks/useLanguage";
import ComplaintModal from "../Models/ComplaintModal";

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isComplaintModalOpen, setIsComplaintModalOpen] = useState(false);
  const footerRef = useRef(null);
  const { t } = useLanguage();
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const currentFooter = footerRef.current;

    if (currentFooter) {
      observer.observe(currentFooter);
    }

    return () => {
      if (currentFooter) {
        observer.unobserve(currentFooter);
      }
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="w-full relative bg-[var(--Footer-background-color)] pt-12 pb-6 px-4 border-t border-[var(--card-border-color)]"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[var(--text-light)] mb-4">
              {t("footer.contact")}
            </h3>
            <div className="space-y-3">
              {/* Added gap-3 to parent, removed mr-3 from icon */}
              <div className="flex items-start gap-3">
                <Mail className="text-[var(--primary-color)] mt-1" size={18} />
                <span className="text-[var(--text-light)]">
                  {AboutUs.Email}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-[var(--primary-color)] mt-1" size={18} />
                <span className="text-[var(--text-light)]">
                  {AboutUs.Phone}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin
                  className="text-[var(--primary-color)] mt-1"
                  size={18}
                />
                <span className="text-[var(--text-light)]">
                  {AboutUs.Location}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[var(--text-light)] mb-4">
              {t("footer.sections")}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/projects"
                  // Added gap-3 here
                  className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition-colors duration-300 flex items-center mt-1.5 gap-3"
                >
                  <Folder size={16} className="mt-1.5" />
                  {t("footer.displayedProjects")}
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  // Added gap-3 here
                  className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition-colors duration-300 flex items-center mt-1.5 gap-3"
                >
                  <BookOpen size={16} />
                  {t("footer.studentsSearchingProject")}
                </Link>
              </li>
              <li>
                <Link
                  to="/chatbot"
                  // Added gap-3 here
                  className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition-colors duration-300 flex items-center mt-1.5 gap-3"
                >
                  <MessageCircle size={16} />
                  {t("footer.askAI")}
                </Link>
              </li>
              <li>
                <Link
                  to="/HowToStartPage"
                  className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition-colors duration-300 block mt-1.5"
                >
                  {t("footer.startMyProject")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[var(--text-light)] mb-4">
              {t("footer.quickLinks")}
            </h3>
            <div className="flex flex-col">
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/"
                    // Added gap-3 here
                    className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition-colors duration-300 flex items-center gap-3"
                  >
                    <Home size={16} />
                    {t("footer.home")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/aboutUS"
                    className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition-colors duration-300"
                  >
                    {t("footer.about")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/projects"
                    className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition-colors duration-300 mt-1.5 block"
                  >
                    {t("footer.projectsLink")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/HowToStartPage"
                    className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition-colors duration-300 mt-1.5 block"
                  >
                    {t("footer.howToStartLink")}
                  </Link>
                </li>
                {token && (
                  <li>
                    <button
                      onClick={() => setIsComplaintModalOpen(true)}
                      // Added gap-3 here
                      className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition-colors duration-300 flex items-center mt-1.5 bg-transparent border-none cursor-pointer gap-3"
                    >
                      <AlertCircle size={16} />
                      {t("footer.submitComplaint", "تقديم شكوى")}
                    </button>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* About FinalStep */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[var(--text-light)] mb-4">
              FinalStep
            </h3>
            <p className="text-[var(--text-light)] leading-relaxed">
              {t("footer.aboutDescription")}
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              {/* Social media icons would go here */}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          className={`border-t border-[var(--card-border-color)] pt-6 text-center text-[var(--text-light)] text-sm transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          © {new Date().getFullYear()} {t("footer.copyright")}
        </div>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-entrance {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>

      {/* Complaint Modal */}
      <ComplaintModal
        isOpen={isComplaintModalOpen}
        onClose={() => setIsComplaintModalOpen(false)}
      />
    </footer>
  );
};

export default Footer;
