import apiEndpoint from "./api/apiEndpoints";
import { api, TokenApi } from "./api/apiClint";
import { Update } from "@mui/icons-material";

export const AuthService = {
  login: async (data) => {
    try {
      const res = await api.post(apiEndpoint.Auth.Login, data);
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  studentRegestartion: async (data) => {
    try {
      const res = await api.post(apiEndpoint.Auth.StudentRegestartion, data);
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  doctorRegestartion: async (data) => {
    try {
      const res = await api.post(apiEndpoint.Supervisor.Register, data);
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  LogOut: async (RefreshToken) => {
    try {
      const res = await TokenApi.post(apiEndpoint.Auth.Logout(RefreshToken));
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err;
    }
  },
  ForgotPassword: async (email) => {
    try {
      const res = await api.post(
        apiEndpoint.Auth.ForgotPassword,
        JSON.stringify(email),
        {
          headers: { "Content-Type": "application/json-patch+json" },
        }
      );
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  ResetPassword: async (data, email) => {
    try {
      const res = await api.post(apiEndpoint.Auth.ResetPassword(email), data);
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  GetUserInfo: async (token) => {
    try {
      const res = await api.get(apiEndpoint.Auth.GetCurrentUserInfo, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  UpdateAccountPicture: async (picture, pictureUrl = null) => {
    try {
      const formData = new FormData();
      if (!picture || !(picture instanceof File)) {
        throw new Error("Picture file is required");
      }
      formData.append("Picture", picture);
      if (pictureUrl) {
        formData.append("PictureUrl", pictureUrl);
      }
      const res = await TokenApi.put(
        apiEndpoint.Auth.UpdateAccountPicture,
        formData
      );
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  UpdateAccountBio: async (data) => {
    try {
      const res = await TokenApi.put(apiEndpoint.Auth.UpdateAccountBio, {
        bio: data.bio,
      });
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
    }
  },
  UpdateAccountBase: async (data) => {
    try {
      const payload = {
        firstName: data.firstName,
        lastName: data.lastName,
        phoneNumber: data.phoneNumber,
        selectMajor: data.selectMajor,
        gender: data.gender,
      };
      const res = await TokenApi.put(
        apiEndpoint.Auth.UpdateAccountBase,
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/json-patch+json" },
        }
      );
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },

  // services/AuthService.js

  // In services/AuthService.js

  ActivateUser: async (statusBoolean) => {
    try {
      // 1. تحويل القيمة لنص صريح
      const val = String(statusBoolean);

      // 2. بناء الرابط يدوياً ليطابق Swagger
      // ?AvaliableUser=true
      const url = `${apiEndpoint.Auth.ActivateUser}?AvaliableUser=${val}`;


      // 3. إرسال الطلب بدون أي Body (زي Swagger)
      // عدم وضع معامل ثاني يخلي Axios يرسل الطلب نظيف
      const res = await TokenApi.put(url);

      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },

  UpdateGraduationDate: async (data) => {
    try {
      const res = await TokenApi.put(
        apiEndpoint.Auth.UpdateGraduationDate,
        data
      );
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },

  EditStudentLinks: async (data) => {
    try {
      // 1. Log the data to make sure it's not empty before sending
      console.log("Sending Links Data:", data);

      const res = await TokenApi.put(
        apiEndpoint.Auth.EditStudentLinks,
        JSON.stringify(data), // 2. Convert to JSON string explicitly
        {
          headers: {
            "Content-Type": "application/json-patch+json", // 3. Set this specific header
          },
        }
      );
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  UpdateStudentSkills: async (data) => {
    try {
      const res = await TokenApi.put(
        apiEndpoint.Auth.UpdateStudentSkills,
        JSON.stringify(data),
        {
          headers: { "Content-Type": "application/json-patch+json" },
        }
      );
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },

  EditSupervisorLinks: async (data) => {
    try {
      // 1. Log the data to make sure it's not empty before sending
      console.log("Sending Links Data:", data);

      const res = await TokenApi.put(
        apiEndpoint.Auth.EditSupervisorLinks,
        JSON.stringify(data), // 2. Convert to JSON string explicitly
        {
          headers: {
            "Content-Type": "application/json-patch+json", // 3. Set this specific header
          },
        }
      );
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  UpdateSupervisorAcademicInfo: async (data) => {
    try {
      // 1. Log the data to make sure it's not empty before sending
      console.log("Sending Links Data:", data);

      const res = await TokenApi.put(
        apiEndpoint.Auth.UpdateSupervisorAcademicInfo,
        JSON.stringify(data), // 2. Convert to JSON string explicitly
        {
          headers: {
            "Content-Type": "application/json-patch+json", // 3. Set this specific header
          },
        }
      );
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  SetLanguage: async (lang) => {
    try {
      const res = await TokenApi.put(
        apiEndpoint.Auth.SetLanguage,
        { culture: lang },
        {
          headers: {
            "Content-Type": "application/json-patch+json",
          },
        }
      );
      return res.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  }
};
