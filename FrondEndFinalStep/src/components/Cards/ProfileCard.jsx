import React, { useEffect, useState } from "react";
import useLanguage from "../../hooks/useLanguage";
import { formatDate } from "../../utils/Helper";
import { useNavigate } from "react-router-dom";
const ProfileCard = ({ id, name, university, specialization, description, semester, skills }) => {
    const [hoveredTech, setHoveredTech] = useState(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const { t, language } = useLanguage();
    const navigate = useNavigate();
    useEffect(() => {
        // Trigger animation when component mounts
        const timer = setTimeout(() => setIsLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);
    return (
        <div className="card min-w-full">

            <div className="bg-[var(--bg-color)] h-fit text-xs w-full overflow-hidden max-w-xs mx-auto p-2">
                <div
                    className={`
          bg-[var(--bg-color)] rounded-lg shadow-sm overflow-hidden
          transform transition-all duration-700 ease-out
          hover:shadow-md hover:scale-105
          ${isLoaded
                            ? "opacity-100 translate-y-0 rotate-0"
                            : "opacity-0 translate-y-8 -rotate-3"
                        }
        `}
                >
                    <div className="p-2 sm:p-3">
                        {/* Header section with slide-in animation */}
                        <div
                            className={`
            pb-2 transform transition-all duration-500 delay-200
            ${isLoaded ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
                                }
          `}
                        >
                            <div className="p-2 border-b border-gray-200">
                                <h2 className="text-xs sm:text-sm font-bold text-[var(--text-color)] transition-colors duration-300 hover:text-[var(--primary-color)] line-clamp-2">
                                    {name}</h2>
                                <p className="text-xs text-[var(--text-color)] mt-0.5 leading-tight line-clamp-1">
                                    {university}</p>
                            </div>
                        </div>
                        {/* التخصص */}
                        <div className="p-2 ">
                            <h2 className="text-xs sm:text-sm font-bold text-[var(--primary-color)] mb-1 line-clamp-1">
                                {specialization}</h2>
                            <p className="text-xs text-[var(--text-color)] leading-tight line-clamp-2">
                                {description}</p>
                        </div>
                        {/* الفصل الدراسي */}
                        <div
                            className={`
            py-2 flex flex-col sm:flex-row justify-between gap-1 sm:gap-2 text-xs
            transform transition-all duration-600 delay-500
            ${isLoaded
                                    ? "translate-x-0 opacity-100"
                                    : "-translate-x-4 opacity-0"
                                }
          `}
                        >
                            <h4 className="text-xs text-[var(--text-color)] transition-transform duration-300 hover:scale-105 cursor-default">
                                ⏰ {formatDate(semester, language)}
                            </h4>
                        </div>

                        {/* المهارات */}
                        <div
                            className={`
            py-2 transform transition-all duration-600 delay-600
            ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                                }
          `}
                        >
                            <h4 className="text-xs text-[var(--text-color)] mb-1">

                                {t("profile.technicalRequirements")}
                            </h4>
                            <div className="flex flex-wrap gap-1">

                                {skills?.slice(0, 3).map((tech, index) => (
                                    <div
                                        key={index}
                                        className={`
                    bg-[var(--card-teq-color)] text-[var(--text-light)] 
                    px-2 py-0.5 rounded-full text-xs
                    transform transition-all duration-500 cursor-pointer
                    hover:scale-110 hover:shadow-lg
                    ${isLoaded ? "scale-100 opacity-100" : "scale-0 opacity-0"}
                    ${hoveredTech === index ? "rotate-3" : "rotate-0"}
                    line-clamp-1
                  `}
                                        style={{
                                            transitionDelay:
                                                `${index * 100}ms`
                                        }}
                                        onMouseEnter={() => setHoveredTech(index)}
                                        onMouseLeave={() => setHoveredTech(null)}
                                    >
                                        {tech}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* زر التواصل */}
                    <div className="p-2 border-t border-gray-200">
                        <button className="w-full py-1 text-xs rounded-lg border border-[var(--primary-color)] text-[var(--primary-color)] font-medium hover:bg-[var(--primary-color)] hover:text-[var(--text-color)] transition"
                            onClick={() => navigate(`/Students/${id}`)}
                        >

                            {t("profile.contactButton")}
                        </button>
                    </div>
                </div>
                <div
                    className={`
          absolute inset-0 rounded-lg pointer-events-none
          transition-opacity duration-1000
          ${isLoaded ? "opacity-0" : "opacity-100"}
          bg-gradient-to-br from-transparent via-white/5 to-transparent
        `}
                />
            </div>

        </div>
    );
};

export default ProfileCard;
