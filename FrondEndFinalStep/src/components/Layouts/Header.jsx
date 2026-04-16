import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/Images/logo/logo-finalstep-removebg-preview.png";
import LoginButton from "../UI/Buttons/AuthButtons";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import SettingsIcon from "@mui/icons-material/Settings";
import { useSelector, useDispatch } from "react-redux";
import ThemeToggle from "../../components/ThemeToggle";
import NotificationMenu from "./NotificationMenu";
import LanguageSwitcher from "../LanguageSwitcher";
import { useLanguage } from "../../hooks/useLanguage";
import { logout } from "../../store/AuthActions";

export default function Header() {
  const { language, t, isRTL } = useLanguage();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [guestSettingsOpen, setGuestSettingsOpen] = useState(false);
  const defaultNavItems = [
    { path: "/", text: t("navigation.home", language) },
    { path: "/Projects", text: t("navigation.projects", language) },
    { path: "/HowToStartPage", text: t("navigation.howToStart", language) },
  ];

  const token = useSelector((state) => state?.auth?.token);
  const isLoggedIn = !!token;
  const userProfileImage = useSelector(
    (state) => state?.auth?.user?.pictureUrl,
  );
  const theme = useSelector((state) => state?.theme?.theme);

  const navItems = isLoggedIn
    ? [
        ...defaultNavItems,
        { path: "/chatbot", text: t("navigation.chat", language) },
      ]
    : defaultNavItems;

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    setProfileDropdownOpen(false);
    navigate("/Auth/Login");
  };

  const handleProfileClick = () => {
    navigate("/MyProfile");
    setProfileDropdownOpen(false);
  };

  return (
    <header className="w-full h-[15vh] content-center bg-[var(--bg-color)] shadow-sm border-b border-[var(--border-color)] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 h-full">
        {/* --- LOGO SECTION START --- */}
        <NavLink to="/" className="flex-shrink-0 cursor-pointer">
          {logo && (
            <img
              src={logo}
              alt="Final Step Logo"
              className="h-40 w-auto object-contain"
              style={{
                // FIX: This filter turns black text white, but keeps the blue icon blue
                filter:
                  theme === "dark"
                    ? "invert(1) hue-rotate(180deg) brightness(1.2)"
                    : "none",
                transition: "filter 0.3s ease",
              }}
            />
          )}
        </NavLink>
        {/* --- LOGO SECTION END --- */}

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center justify-center flex-1 mx-8"
          role="navigation"
          aria-label="القائمة الرئيسية"
        >
          <div className="flex items-center gap-6">
            {navItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) =>
                  `relative text-base font-medium text-[var(--text-color)] hover:text-[var(--primary-color)] transition-all duration-200
                  py-2 px-3 rounded-lg no-underline
                  ${
                    isActive
                      ? "text-[var(--primary-color)] bg-[var(--primary-color--overlay)] font-semibold"
                      : "hover:bg-[var(--hover-bg)]"
                  }`
                }
              >
                <div className="flex items-center gap-2">
                  {item.text}
                  {item.icon && <span>{item.icon}</span>}
                </div>
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Login Button (Desktop Only) */}
          {!isLoggedIn && (
            <div className="hidden sm:block">
              <LoginButton />
            </div>
          )}

          {/* Guest Settings Dropdown (Desktop Only) */}
          {!isLoggedIn && (
            <div className="hidden md:block" style={{ position: "relative" }}>
              <button
                onClick={() => setGuestSettingsOpen(!guestSettingsOpen)}
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  border: guestSettingsOpen
                    ? "2px solid var(--primary-color)"
                    : "2px solid var(--border-color)",
                  backgroundColor: "var(--bg-light)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s ease",
                  transform: guestSettingsOpen
                    ? "rotate(90deg)"
                    : "rotate(0deg)",
                }}
                title="Settings"
              >
                <SettingsIcon
                  sx={{
                    fontSize: "24px",
                    color: "var(--primary-color)",
                  }}
                />
              </button>

              {guestSettingsOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "60px",
                    [isRTL ? "left" : "right"]: "0",
                    backgroundColor: "var(--bg-color)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "12px",
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
                    minWidth: "200px",
                    zIndex: "1000",
                    animation: "slideIn 0.2s ease",
                  }}
                >
                  <style>{`@keyframes slideIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }`}</style>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      borderBottom: "1px solid var(--border-color)",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "0.95em",
                        fontWeight: "500",
                        color: "var(--text-color)",
                        margin: "0",
                        cursor: "pointer",
                      }}
                    >
                      {t("ui.theme")}
                    </label>
                    <ThemeToggle />
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "0.95em",
                        fontWeight: "500",
                        color: "var(--text-color)",
                        margin: "0",
                        cursor: "pointer",
                      }}
                    >
                      {t("ui.language")}
                    </label>
                    <LanguageSwitcher />
                  </div>
                </div>
              )}

              {guestSettingsOpen && (
                <div
                  onClick={() => setGuestSettingsOpen(false)}
                  style={{
                    position: "fixed",
                    top: "0",
                    left: "0",
                    right: "0",
                    bottom: "0",
                    zIndex: "999",
                  }}
                />
              )}
            </div>
          )}

          {/* Notification Menu */}
          {isLoggedIn && <NotificationMenu />}

          {/* User Profile Dropdown (Hidden on Mobile) */}
          {isLoggedIn && (
            <div className="hidden md:block" style={{ position: "relative" }}>
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  border: profileDropdownOpen
                    ? "2px solid var(--primary-color)"
                    : "2px solid var(--border-color)",
                  backgroundColor: "var(--bg-light)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                }}
                title="User Profile"
              >
                {userProfileImage ? (
                  <img
                    src={userProfileImage}
                    alt="Profile"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <AccountCircleIcon
                    sx={{
                      fontSize: "28px",
                      color: "var(--primary-color)",
                    }}
                  />
                )}
              </button>

              {profileDropdownOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "60px",
                    [isRTL ? "left" : "right"]: "0",
                    backgroundColor: "var(--bg-color)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "12px",
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
                    minWidth: "220px",
                    zIndex: "1000",
                    animation: "slideIn 0.2s ease",
                  }}
                >
                  <style>{`@keyframes slideIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }`}</style>

                  <button
                    onClick={handleProfileClick}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "none",
                      backgroundColor: "transparent",
                      textAlign: "left",
                      cursor: "pointer",
                      color: "var(--text-color)",
                      fontSize: "0.95em",
                      transition: "background-color 0.2s",
                      borderBottom: "1px solid var(--border-color)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.backgroundColor = "var(--hover-bg)")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.backgroundColor = "transparent")
                    }
                  >
                    <AccountCircleIcon sx={{ fontSize: "18px" }} />
                    {t("profile.myProfile")}
                  </button>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      borderBottom: "1px solid var(--border-color)",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "0.95em",
                        fontWeight: "500",
                        color: "var(--text-color)",
                        margin: "0",
                        cursor: "pointer",
                      }}
                    >
                      {t("ui.theme")}
                    </label>
                    <ThemeToggle />
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      borderBottom: "1px solid var(--border-color)",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "0.95em",
                        fontWeight: "500",
                        color: "var(--text-color)",
                        margin: "0",
                        cursor: "pointer",
                      }}
                    >
                      {t("ui.language")}
                    </label>
                    <LanguageSwitcher />
                  </div>

                  <button
                    onClick={handleLogout}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "none",
                      backgroundColor: "transparent",
                      textAlign: "left",
                      cursor: "pointer",
                      color: "var(--danger-color)",
                      fontSize: "0.95em",
                      transition: "background-color 0.2s",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.backgroundColor = "var(--hover-bg)")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.backgroundColor = "transparent")
                    }
                  >
                    <LogoutIcon sx={{ fontSize: "18px" }} />
                    {t("common.logout")}
                  </button>
                </div>
              )}

              {profileDropdownOpen && (
                <div
                  onClick={() => setProfileDropdownOpen(false)}
                  style={{
                    position: "fixed",
                    top: "0",
                    left: "0",
                    right: "0",
                    bottom: "0",
                    zIndex: "999",
                  }}
                />
              )}
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-[var(--text-color)] hover:text-[var(--primary-color)] hover:bg-[var(--hover-bg)] p-2 rounded-lg transition-colors"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? (
              <CloseIcon fontSize="medium" />
            ) : (
              <MenuIcon fontSize="medium" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[var(--bg-color)] border-t border-[var(--border-color)] shadow-lg">
          <div className="px-4 py-3">
            {/* Mobile Guest: Login/Register Buttons & Settings */}
            {!isLoggedIn && (
              <div
                style={{
                  marginBottom: "16px",
                  paddingBottom: "12px",
                  borderBottom: "1px solid var(--border-color)",
                }}
              >
                {/* Mobile Auth Buttons */}
                <div className="flex flex-col gap-3 mb-4">
                  <button
                    onClick={() => {
                      navigate("/Auth/Login");
                      closeMobileMenu();
                    }}
                    className="w-full py-2.5 rounded-lg border border-[var(--primary-color)] text-[var(--primary-color)] font-medium hover:bg-[var(--primary-color--overlay)] transition-colors"
                  >
                    {t("auth.loginTitle", "Login")}
                  </button>
                  <button
                    onClick={() => {
                      navigate("/Auth/Registration");
                      closeMobileMenu();
                    }}
                    className="w-full py-2.5 rounded-lg bg-[var(--primary-color)] text-white font-medium hover:opacity-90 transition-opacity"
                  >
                    {t("auth.registerTitle", "Register")}
                  </button>
                </div>

                {/* Theme & Language */}
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <label
                      style={{
                        fontSize: "0.85em",
                        display: "block",
                        marginBottom: "4px",
                        color: "var(--text-color)",
                      }}
                    >
                      Theme
                    </label>
                    <ThemeToggle />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label
                      style={{
                        fontSize: "0.85em",
                        display: "block",
                        marginBottom: "4px",
                        color: "var(--text-color)",
                      }}
                    >
                      Language
                    </label>
                    <LanguageSwitcher />
                  </div>
                </div>
              </div>
            )}

            {/* Mobile User Menu (if logged in) */}
            {isLoggedIn && (
              <div
                style={{
                  marginBottom: "16px",
                  paddingBottom: "12px",
                  borderBottom: "1px solid var(--border-color)",
                }}
              >
                <button
                  onClick={handleProfileClick}
                  style={{
                    width: "100%",
                    padding: "12px",
                    marginBottom: "8px",
                    border: "none",
                    backgroundColor: "var(--primary-color)",
                    color: "var(--bg-color)",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "0.95em",
                    fontWeight: "500",
                  }}
                >
                  My Profile
                </button>

                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    marginBottom: "8px",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <label
                      style={{
                        fontSize: "0.85em",
                        display: "block",
                        marginBottom: "4px",
                        color: "var(--text-color)",
                      }}
                    >
                      Theme
                    </label>
                    <ThemeToggle />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label
                      style={{
                        fontSize: "0.85em",
                        display: "block",
                        marginBottom: "4px",
                        color: "var(--text-color)",
                      }}
                    >
                      Language
                    </label>
                    <LanguageSwitcher />
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid var(--danger-color)",
                    backgroundColor: "transparent",
                    color: "var(--danger-color)",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "0.9em",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                  }}
                >
                  <LogoutIcon sx={{ fontSize: "16px" }} />
                  Logout
                </button>
              </div>
            )}

            <nav className="space-y-2">
              {navItems.map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `flex items-center gap-3 w-full text-base font-medium py-3 px-4 rounded-lg transition-all duration-200 no-underline
                    ${
                      isActive
                        ? "text-[var(--primary-color)] bg-[var(--primary-color--overlay)] font-semibold"
                        : "text-[var(--text-color)] hover:text-[var(--primary-color)] hover:bg-[var(--hover-bg)]"
                    }`
                  }
                >
                  {item.icon && <span>{item.icon}</span>}
                  {item.text}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
