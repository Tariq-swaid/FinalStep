import { useDispatch, useSelector } from 'react-redux';
import { setLanguage } from '../store/LanguageSlice';

export default function LanguageSwitcher() {
    const dispatch = useDispatch();
    const language = useSelector((state) => state?.language?.language || 'en');

    const handleLanguageChange = (lang) => {
        dispatch(setLanguage(lang));
    };

    return (
        <div className="flex items-center gap-2">
            <button
                onClick={() => handleLanguageChange('en')}
                className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${language === 'en'
                    ? 'bg-[var(--primary-color)] text-white'
                    : 'bg-[var(--hover-bg)] text-[var(--text-color)] hover:bg-[var(--primary-color)] hover:text-white'
                    }`}
                title="Switch to English"
            >
                EN
            </button>
            <button
                onClick={() => handleLanguageChange('ar')}
                className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${language === 'ar'
                    ? 'bg-[var(--primary-color)] text-white'
                    : 'bg-[var(--hover-bg)] text-[var(--text-color)] hover:bg-[var(--primary-color)] hover:text-white'
                    }`}
                title="التبديل إلى العربية"
            >
                AR
            </button>
        </div>
    );
}
