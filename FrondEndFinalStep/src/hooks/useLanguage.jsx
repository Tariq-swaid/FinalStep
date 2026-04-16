import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLanguage, toggleLanguage } from '../store/LanguageSlice';
import en from '../locales/en.json';
import ar from '../locales/ar.json';
export const useLanguage = () => {
    const dispatch = useDispatch();
    const language = useSelector((state) => state?.language?.language || 'en');

    // Initialize language on mount - detect browser language
    useEffect(() => {
        const savedLanguage = localStorage.getItem('language');
        if (!savedLanguage) {
            const browserLanguage = navigator.language.split('-')[0];
            const defaultLanguage = browserLanguage === 'ar' ? 'ar' : 'en';
            dispatch(setLanguage(defaultLanguage));
        }
    }, [dispatch]);

    // Update HTML attributes whenever language changes
    useEffect(() => {
        const htmlElement = document.documentElement;
        const newIsRTL = language === 'ar';

        htmlElement.lang = language;
        htmlElement.dir = newIsRTL ? 'rtl' : 'ltr';
        document.body.dir = newIsRTL ? 'rtl' : 'ltr';
    }, [language]);

    const handleSetLanguage = (lang) => {
        if (['en', 'ar'].includes(lang)) {
            dispatch(setLanguage(lang));
        }
    };

    const handleToggleLanguage = () => {
        dispatch(toggleLanguage());
    };
    const translations = {
        en,
        ar,
    };
    const t = (key, language = 'en', params = {}) => {
        try {
            const keys = key.split('.');
            let value = translations[language] || translations.en;

            for (const k of keys) {
                if (value && typeof value === 'object') {
                    value = value[k];
                } else {
                    console.warn(`Translation key not found: ${key}`);
                    return key;
                }
            }

            if (typeof value === 'string') {
                // Replace parameters if any
                let result = value;
                Object.keys(params).forEach((param) => {
                    result = result.replace(`{${param}}`, params[param]);
                });
                return result;
            }

            console.warn(`Translation key not found: ${key}`);
            return key;
        } catch (error) {
            console.error(`Error translating key: ${key}`, error);
            return key;
        }
    };


    const getNamespace = (namespace, language = 'en') => {
        return translations[language]?.[namespace] || {};
    };


    return {
        language,
        setLanguage: handleSetLanguage,
        toggleLanguage: handleToggleLanguage,
        isRTL: language === 'ar',
        t: (key) => t(key, language),
        getNamespace: (namespace) => getNamespace(namespace, language),

    };
};

export default useLanguage;
