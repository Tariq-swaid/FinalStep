import apiEndpoint from "./api/apiEndpoints";
import { TokenApi } from "./api/apiClint";

export const RatingService = {
    /**
     * Send a new rating or update existing one
     * @param {Object} ratingData - CreateOrUpdateRatingDto
     * @returns {Promise<Object>}
     */
    sendRating: async (ratingData) => {
        try {
            const response = await TokenApi.post(
                apiEndpoint.Rating.SendRating(),
                ratingData
            );
            return response.data;
        } catch (error) {
            console.error("Error sending rating:", error);
            throw error;
        }
    },

    /**
     * Get all ratings for a supervisor with pagination
     * @param {number} pageNumber - Default: 1
     * @param {number} pageSize - Default: 15
     * @returns {Promise<Object>}
     */
    getAllRatingsForSupervisor: async (pageNumber = 1, pageSize = 15, supervisorId = null) => {
        try {
            const response = await TokenApi.get(
                apiEndpoint.Rating.GetAllRatingsForSupervisor(pageNumber, pageSize),
                { params: supervisorId ? { supervisorId } : {} }
            );
            return response.data;
        } catch (error) {
            console.error("Error fetching supervisor ratings:", error);
            throw error;
        }
    },

    /**
     * Get average rating for a supervisor
     * @returns {Promise<Object>}
     */
    getAverageRatingForSupervisor: async (supervisorId = null) => {
        try {
            const response = await TokenApi.get(
                apiEndpoint.Rating.GetAverageRatingForSupervisor(),
                { params: supervisorId ? { supervisorId } : {} }
            );
            return response.data;
        } catch (error) {
            console.error("Error fetching average rating:", error);
            throw error;
        }
    },

    /**
     * Delete a rating by ID
     * @param {string} ratingId
     * @returns {Promise<Object>}
     */
    deleteRating: async (ratingId) => {
        try {
            const response = await TokenApi.delete(
                apiEndpoint.Rating.DeleteRating(ratingId)
            );
            return response.data;
        } catch (error) {
            console.error("Error deleting rating:", error);
            throw error;
        }
    },

    /**
     * Update a rating by ID
     * @param {string} ratingId
     * @param {Object} ratingData - CreateOrUpdateRatingDto
     * @returns {Promise<Object>}
     */
    updateRating: async (ratingId, ratingData) => {
        try {
            const response = await TokenApi.put(
                apiEndpoint.Rating.UpdateRating(ratingId),
                ratingData
            );
            return response.data;
        } catch (error) {
            console.error("Error updating rating:", error);
            throw error;
        }
    },

    /**
     * Get all ratings for a student with pagination
     * @param {number} pageNumber - Default: 1
     * @param {number} pageSize - Default: 15
     * @returns {Promise<Object>}
     */
    getAllRatingsForStudent: async (pageNumber = 1, pageSize = 15) => {
        try {
            const response = await TokenApi.get(
                apiEndpoint.Rating.GetAllRatingsForStudent(pageNumber, pageSize)
            );
            return response.data;
        } catch (error) {
            console.error("Error fetching student ratings:", error);
            throw error;
        }
    },
};

export default RatingService;
