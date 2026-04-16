import apiEndpoint from "./api/apiEndpoints";
import { TokenApi } from "./api/apiClint";

export const SearchService = {
  SimpleSearch: async (searchTerm) => {
    try {
      const response = await TokenApi.get(apiEndpoint.Search.SimpleSearch, {
        params: {
          SearchTerm: searchTerm,
        },
      });
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  filterWithSearch: async (filters) => {
    try {
      const params = new URLSearchParams();

      if (filters.currentDate)
        params.append("CurrentDate", filters.currentDate);
      params.append("IsDeletedEntity", filters.isDeletedEntity ?? false);
      params.append("PageNumber", filters.pageNumber ?? 1);
      params.append("PageSize", filters.pageSize ?? 12);

      if (filters.searchTerm)
        params.append("SearchTerm", filters.searchTerm);

      if (filters.gender)
        params.append("Gender", filters.gender);

      if (filters.numberOfUsers)
        params.append("NumberOfUsers", filters.numberOfUsers);

      if (filters.ratingCount !== undefined && filters.ratingCount !== null)
        params.append("RatingCount", filters.ratingCount);

      // ✅ Arrays (IMPORTANT PART)
      filters.projectType?.forEach(v =>
        params.append("ProjectType", v)
      );

      filters.technologies?.forEach(v =>
        params.append("Technologies", v)
      );

      filters.supervisorIds?.forEach(v =>
        params.append("SupervisorIds", v)
      );

      const response = await TokenApi.get(
        apiEndpoint.Search.FilteringWithSearch + "?" + params.toString()
      );

      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },

};
export default SearchService;