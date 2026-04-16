import { createSlice } from '@reduxjs/toolkit';
import { AuthService } from '../services';

const initialState = {
    language: localStorage.getItem('language') || 'en',
};

const languageSlice = createSlice({
    name: 'language',
    initialState,
    reducers: {
        setLanguage: (state, action) => {
            const language = action.payload;
            if (['en', 'ar'].includes(language)) {
                state.language = language;
                localStorage.setItem('language', language);
                AuthService.SetLanguage(language);
                const htmlElement = document.documentElement;
                htmlElement.lang = language;
                htmlElement.dir = language === 'ar' ? 'rtl' : 'ltr';
                document.body.dir = language === 'ar' ? 'rtl' : 'ltr';
            }
        },
        toggleLanguage: (state) => {
            const newLanguage = state.language === 'en' ? 'ar' : 'en';
            state.language = newLanguage;
            localStorage.setItem('language', newLanguage);
            AuthService.SetLanguage(newLanguage);
            // Update HTML attributes
            const htmlElement = document.documentElement;
            htmlElement.lang = newLanguage;
            htmlElement.dir = newLanguage === 'ar' ? 'rtl' : 'ltr';
            document.body.dir = newLanguage === 'ar' ? 'rtl' : 'ltr';
        },
    },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;
