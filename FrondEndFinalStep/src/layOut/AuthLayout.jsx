import React from 'react'
import { Outlet } from 'react-router-dom'
import LanguageSwitcher from '../components/LanguageSwitcher'
import useLanguage from '../hooks/useLanguage';

export const AuthLayout = () => {
    const { isRTL } = useLanguage();
    return (
        <div className="auth-container overflow-hidden" style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
            <div style={{ position: "fixed", top: "20px", [isRTL ? "left" : "right"]: "20px", zIndex: "1000" }}>
                <LanguageSwitcher />
            </div>
            <Outlet />
        </div>
    )
}

export default AuthLayout
