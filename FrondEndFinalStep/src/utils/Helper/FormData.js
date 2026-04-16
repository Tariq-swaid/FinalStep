export const formatDate = (dateString, lang = "ar") => {
    if (!dateString) return lang === "ar" ? 'غير محدد' : "Not specified";
    try {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat(lang === "ar" ? 'ar-EG' : 'en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(date);
    } catch {
        return dateString;
    }
};
export const formatDateSince = (dateString, lang = "ar") => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return lang === "ar" ? 'الآن' : "Now";
    if (diffInSeconds < 3600) return lang === "ar" ? `منذ ${Math.floor(diffInSeconds / 60)} دقائق` : `Since ${Math.floor(diffInSeconds / 60)} minutes`;
    if (diffInSeconds < 86400) return lang === "ar" ? `منذ ${Math.floor(diffInSeconds / 3600)} ساعات` : `Since ${Math.floor(diffInSeconds / 3600)} hours`;
    return lang === "ar" ? `منذ ${Math.floor(diffInSeconds / 86400)} أيام` : `Since ${Math.floor(diffInSeconds / 86400)} days`;
};
export const formatDateSinceDays = (dateString, lang = "ar") => {
    if (!dateString) return lang === "ar" ? 'غير معروف' : "Unknown";

    try {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return lang === "ar" ? 'اليوم' : "Today";
        if (diffDays === 1) return lang === "ar" ? 'الأمس' : "Yesterday";
        if (diffDays < 7) return lang === "ar" ? `منذ ${diffDays} أيام` : `Since ${diffDays} days`;
        if (diffDays < 30) return lang === "ar" ? `منذ ${Math.floor(diffDays / 7)} أسابيع` : `Since ${Math.floor(diffDays / 7)} weeks`;
        return lang === "ar" ? `منذ ${Math.floor(diffDays / 30)} أشهر` : `Since ${Math.floor(diffDays / 30)} months`;
    } catch {
        return dateString;
    }
};