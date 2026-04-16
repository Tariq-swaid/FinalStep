import { useNavigate } from "react-router-dom";
import useLanguage from "../../../hooks/useLanguage";


function MarkProject({ projectId }) {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const handleMarkClick = (e) => {
        e.stopPropagation();
        navigate(`/mark/${projectId}`);
    };

    return (
        <>
            <button
                onClick={handleMarkClick}
                className="px-4 py-2 rounded-lg z-50"
                style={{
                    backgroundColor: "var(--btn-success-bg)",
                    color: "var(--btn-success-text)"
                }}
            >
                {t('buttons.markProject')}
            </button>
        </>
    )
}

export default MarkProject;
