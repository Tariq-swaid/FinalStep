import apiEndpoint from "./api/apiEndpoints";
import { TokenApi } from "./api/apiClint";

const ExportService = {
  ExportUsersToExcel: async (role) => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Export.ExportUsersToExcel,
        {
          // 2. Add 'params' to send the role as a query string
          // This creates: /Export/Users?role=Student
          params: { role: role },

          responseType: "blob", // Important for file download
        }
      );
      return response.data;
    } catch (err) {
      // Error handling logic...
      if (err.response && err.response.data instanceof Blob) {
        const errorText = await err.response.data.text();
        try {
          const errorJson = JSON.parse(errorText);
          throw new Error(errorJson.message || "Export failed");
        } catch (e) {
          throw new Error(errorText || "Export failed");
        }
      }
      const errorMessage = err.message || "Connection failed";
      throw new Error(errorMessage);
    }
  },
  ExportSystemsToExcel: async () => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Export.ExportSystemsToExcel,
        {
          responseType: "blob", // Important for file downloads
        }
      );
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  // In services/ExportService.js

  ExportProjectsToExcel: async () => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Export.ExportProjectsToExcel,
        // OR Hardcode if needed: '/Admin/Export/Projects'
        {
          responseType: "blob", // We expect a file
        }
      );

      // 🔍 DEBUG: Log what we received
      console.log("Export Content-Type:", response.headers["content-type"]);

      // ✅ CHECK: Did the server send JSON instead of a File?
      // (Even with Status 200, it might be a logical error like "No projects found")
      const isJson =
        response.headers["content-type"]?.includes("application/json");

      if (isJson) {
        // Convert the Blob back to text to read the error message
        const textData = await response.data.text();
        const jsonData = JSON.parse(textData);
        throw new Error(
          jsonData.message || "Server returned a JSON error instead of a file"
        );
      }

      return response.data;
    } catch (err) {
      // 🛑 Handle Standard Errors (400/500) that are wrapped in Blobs
      if (err.response && err.response.data instanceof Blob) {
        const errorText = await err.response.data.text();
        try {
          const errorJson = JSON.parse(errorText);
          throw new Error(errorJson.message || "Export failed");
        } catch (e) {
          // If it's HTML (like a 404 page), show the first 50 chars
          throw new Error("Server Error: " + errorText.substring(0, 50));
        }
      }

      const errorMessage = err.message || "Connection failed";
      throw new Error(errorMessage);
    }
  },
};

export default ExportService;
