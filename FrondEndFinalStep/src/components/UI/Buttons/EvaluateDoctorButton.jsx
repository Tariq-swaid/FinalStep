import CreateProject from "../../Models/CreateProject";
import { useNavigate } from "react-router-dom";
import useLanguage from "../../../hooks/useLanguage";

import Button from "@mui/material/Button";

function EvaluateDoctorButton({ projectId }) {
    const { t } = useLanguage();
    const navigate = useNavigate();
    return (
        <>
            <button
                onClick={() => navigate(`/evaluate/${projectId}`)}
                className="px-4 py-2 rounded-lg"
                style={{
                    backgroundColor: "var(--btn-primary-bg)",
                    color: "var(--btn-primary-text)"
                }}
            >
                {t('buttons.evaluateDoctor')}
            </button>
        </>
    )
}

export default EvaluateDoctorButton;
