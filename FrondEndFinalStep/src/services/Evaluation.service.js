import apiEndpoint from "./api/apiEndpoints";
import { TokenApi } from "./api/ApiClint";

export const EvaluationService = {
    // Get evaluation for a specific project
    GetProjectEvaluation: async (projectId) => {
        try {
            const res = await TokenApi.get(
                apiEndpoint.Evaluation.GetProjectEvaluation(projectId)
            );
            return res.data;
        } catch (err) {
            if (err.response) throw err.response.data;
            else throw err.message;
        }
    },

    // Get all supervisor evaluations with pagination
    GetSupervisorEvaluations: async (pageNumber = 1, pageSize = 15) => {
        try {
            const res = await TokenApi.get(
                apiEndpoint.Evaluation.GetSupervisorEvaluations(pageNumber, pageSize)
            );
            return res.data;
        } catch (err) {
            if (err.response) throw err.response.data;
            else throw err.message;
        }
    },

    // Create a new evaluation
    CreateEvaluation: async (evaluationData) => {
        try {
            const res = await TokenApi.post(
                apiEndpoint.Evaluation.CreateEvaluation,
                evaluationData
            );
            return res.data;
        } catch (err) {
            if (err.response) throw err.response.data;
            else throw err.message;
        }
    },

    // Update an existing evaluation
    UpdateEvaluation: async (evaluationId, evaluationData) => {
        try {
            const res = await TokenApi.put(
                apiEndpoint.Evaluation.UpdateEvaluation(evaluationId),
                evaluationData
            );
            return res.data;
        } catch (err) {
            if (err.response) throw err.response.data;
            else throw err.message;
        }
    },

    // Delete an evaluation
    DeleteEvaluation: async (evaluationId) => {
        try {
            const res = await TokenApi.delete(
                apiEndpoint.Evaluation.DeleteEvaluation(evaluationId)
            );
            return res.data;
        } catch (err) {
            if (err.response) throw err.response.data;
            else throw err.message;
        }
    },
};
