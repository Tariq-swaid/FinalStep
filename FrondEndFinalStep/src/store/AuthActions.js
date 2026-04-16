import { AuthService } from "../services";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const GetUser = createAsyncThunk('auth/GetCurrentUserInfo',
  async (token, { rejectWithValue }) => {
    try {
      const userResponse = await AuthService.GetUserInfo(token);
      if (!userResponse) {
        return rejectWithValue("Invalid Data");
      }
      else {
        return userResponse
      }
    } catch (err) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('RefreshToken');
      return rejectWithValue(err.message);
    }
  }
)
export const login = createAsyncThunk(
  "Auth/login",
  async (Data, { rejectWithValue, dispatch }) => {
    try {
      const LoginRes = await AuthService.login(Data);
      if (LoginRes.token) {
        localStorage.setItem("authToken", LoginRes.token);
        localStorage.setItem("refreshToken", LoginRes.refreshToken);
        const userInfo = await dispatch(GetUser(LoginRes.token));

        return {
          user: userInfo.payload,
          token: LoginRes.token,
        };
      } else return rejectWithValue(LoginRes);
    } catch (err) {
      console.log(err);
      return rejectWithValue(err);
    }
  }
);
export const Regerster = createAsyncThunk(
  "auth/signup",
  async (
    { registerData: Data, studentRegister },
    { rejectWithValue, dispatch }
  ) => {
    try {
      if (studentRegister) {
        const formData = new FormData();
        formData.append("Password", Data.Password);
        formData.append("ConfirmPassword", Data.Conformpassword);
        formData.append("PhoneNumber", Data.PhoneNumber);
        formData.append("Email", Data.Email);
        formData.append("FirstName", Data.FirstName);
        formData.append("LastName", Data.LastName);
        formData.append("DataBarith", Data.DataBarith);
        let graduationDate = new Date(
          Data.GraduationYear,
          Data.Graduationsemester === 1 ? 0 : 5,
          1
        ); // JS months are 0-based
        formData.append(
          "GraduationDate",
          graduationDate.toISOString().split("T")[0]
        );

        formData.append("Gender", Data.Gender);
        formData.append("Selectmajor", Data.Selectmajor);

        await AuthService.studentRegestartion(formData);
      } else {
        // Supervisor Registration with FormData
        const formData = new FormData();

        // Required fields
        formData.append("FirstName", Data.FirstName);
        formData.append("LastName", Data.LastName);
        formData.append("Email", Data.Email);
        formData.append("PhoneNumber", Data.PhoneNumber);
        formData.append("SelectMajor", Data.Selectmajor);
        formData.append("Password", Data.Password);
        formData.append("ConfirmPassword", Data.Conformpassword);
        formData.append("Gender", Data.Gender);
        formData.append("AcademicDegree", Data.AcademicDegree);
        formData.append("DateOfBirth", Data.DateOfBirth);

        await AuthService.doctorRegestartion(formData);
      }
      const loginRes = await dispatch(
        login({
          Email: Data.Email,
          Password: Data.Password,
        })
      );
      return loginRes.payload;
    } catch (err) {
      return rejectWithValue(err || "حدث خطأ في الاتصال بالخادم");
    }
  }
);
export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      if (refreshToken) {
        await AuthService.LogOut(refreshToken);
        localStorage.removeItem("authToken");
        localStorage.removeItem("refreshToken");
      }
    } catch (error) {
      console.log(error.message);
      localStorage.removeItem("authToken");
      localStorage.removeItem("refreshToken");
      return rejectWithValue(error.message);
    } finally {
      localStorage.removeItem("authToken");
      localStorage.removeItem("refreshToken");
    }

    return rejectWithValue(null);
  }
);
