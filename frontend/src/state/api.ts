import {
  createApi,
  fetchBaseQuery,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { RootState } from "./store";

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_HOST_API,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
  credentials: "include",
});

const baseQueryWithAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 401) {
    const refreshResult = await baseQuery("/auth/refresh", api, extraOptions);

    if (refreshResult.data) {
      const newToken = (refreshResult.data as { token: string }).token;
      api.dispatch({ type: "auth/setAccessToken", payload: newToken });

      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch({ type: "auth/deleteAuth" });
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "posts",
  baseQuery: baseQueryWithAuth,
  tagTypes: [
    "Criteria",
    "Employee",
    "Contract",
    "User",
    "Report",
    "Assess",
    "Performance",
  ],
  endpoints: (builder) => {
    return {
      // AUTH
      signIn: builder.mutation({
        query: (post) => ({
          url: "/auth/login",
          method: "POST",
          body: post,
        }),
      }),
      logout: builder.query({
        query: () => "/auth/logout",
      }),

      // Dashboard
      countEmployee: builder.query({
        query: () => `/employee/count`,
        providesTags: ["Employee"],
      }),
      countEmployeeByDepartment: builder.query({
        query: () => `/employee/count/department`,
        providesTags: ["Employee"],
      }),
      countReportByStatus: builder.query({
        query: () => `/report/count/status`,
        providesTags: ["Report"],
      }),

      // CRITERIA
      getCriteria: builder.query({
        query: () => `/criteria`,
        providesTags: ["Criteria"],
      }),
      getCriteriaById: builder.query({
        query: (id) => `/criteria/${id}`,
        transformResponse: (response: any) =>
          response.length > 0 ? response[0] : response,
        providesTags: ["Criteria"],
      }),
      updateCriteria: builder.mutation({
        query: ({ id, body }) => ({
          url: `/criteria/${id}`,
          method: "PUT",
          body: body,
        }),
        invalidatesTags: ["Criteria"],
      }),

      // Employee
      getEmployee: builder.query({
        query: () => `/employee`,
        providesTags: ["Employee"],
      }),
      getEmployeeById: builder.query({
        query: (id) => `/employee/${id}`,
        providesTags: ["Employee"],
        transformResponse: (response: any) =>
          response.length > 0 ? response[0] : response,
      }),
      createEmployee: builder.mutation({
        query: (body) => ({
          url: `/employee`,
          method: "POST",
          body: body,
        }),
        invalidatesTags: ["Employee"],
      }),
      updateEmployee: builder.mutation({
        query: ({ id, body }) => ({
          url: `/employee/${id}`,
          method: "PUT",
          body: body,
        }),
        invalidatesTags: ["Employee"],
      }),
      deleteEmployee: builder.mutation({
        query: (id) => ({
          url: `/employee/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Employee"],
      }),

      // Users
      getUser: builder.query({
        query: () => `/users`,
        providesTags: ["User"],
      }),
      getUserById: builder.query({
        query: (id) => `/users/${id}`,
        transformResponse: (response: any) =>
          response.length > 0 ? response[0] : response,
        providesTags: ["User"],
      }),
      createUser: builder.mutation({
        query: (body) => ({
          url: `/users`,
          method: "POST",
          body: body,
        }),
        invalidatesTags: ["User"],
      }),
      updateUser: builder.mutation({
        query: ({ id, body }) => ({
          url: `/users/${id}`,
          method: "PUT",
          body: body,
        }),
        invalidatesTags: ["User"],
      }),
      deleteUser: builder.mutation({
        query: (id) => ({
          url: `/users/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["User"],
      }),

      // Contract
      getContractEmployee: builder.query({
        query: (NIP) => `/employee/contract/list/${NIP}`,
        providesTags: ["Contract"],
      }),
      getContractById: builder.query({
        query: (id) => `/employee/contract/${id}`,
        transformResponse: (response: any) =>
          response.length > 0 ? response[0] : response,
        providesTags: ["Contract"],
      }),
      createContract: builder.mutation({
        query: (body) => ({
          url: `/employee/contract`,
          method: "POST",
          body: body,
        }),
        invalidatesTags: ["Contract", "Employee"],
      }),
      updateContract: builder.mutation({
        query: ({ id, body }) => ({
          url: `/employee/contract/${id}`,
          method: "PUT",
          body: body,
        }),
        invalidatesTags: ["Contract", "Employee"],
      }),
      deleteContract: builder.mutation({
        query: (id) => ({
          url: `/employee/contract/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Contract", "Employee"],
      }),

      // Report
      getReport: builder.query({
        query: () => `/report`,
        providesTags: ["Report"],
      }),
      getReportHumanResource: builder.query({
        query: () => `/report/human-resource`,
        providesTags: ["Report"],
      }),
      getReportHeadDepartment: builder.query({
        query: () => `/report/head-department`,
        providesTags: ["Report"],
      }),
      getReportManager: builder.query({
        query: () => `/report/manager`,
        providesTags: ["Report"],
      }),
      getReportGeneralManager: builder.query({
        query: () => `/report/general-manager`,
        providesTags: ["Report"],
      }),
      getReportCompleted: builder.query({
        query: () => `/report/completed`,
        providesTags: ["Report"],
      }),
      createReport: builder.mutation({
        query: (body) => ({
          url: `/report`,
          method: "POST",
          body: body,
        }),
        invalidatesTags: ["Report"],
      }),
      viewReport: builder.query({
        query: (id) => `/report/view/${id}`,
        providesTags: ["Report"],
      }),
      deleteReport: builder.mutation({
        query: (id) => ({
          url: `/report/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Report"],
      }),
      changeStatusReport: builder.mutation({
        query: ({ id, body }) => ({
          url: `/report/status/${id}`,
          method: "PUT",
          body: body,
        }),
        invalidatesTags: ["Report"],
      }),
      generatePDF: builder.mutation({
        query: (id) => ({
          url: `/report/generate/${id}`,
          method: "PUT",
        }),
      }),
      downloadPDF: builder.query({
        query: (filename) => ({
          url: `/report/download/${filename}`,
          method: "GET",
          // responseHandler: async (response) => {
          //   const blob = await response.blob();
          //   return { blob, filename };
          // },
        }),
      }),

      // Assess
      getAssess: builder.query({
        query: (id) => `/report/assessment/${id}`,
        providesTags: ["Assess"],
      }),
      updateAssess: builder.mutation({
        query: (body) => ({
          url: `/report/assessment`,
          method: "PUT",
          body: body,
        }),
        invalidatesTags: ["Assess"],
      }),

      getDataPerformance: builder.query({
        query: (id) => `/report/performance/${id}`,
        providesTags: ["Performance"],
      }),

      getEmployeePerformance: builder.query({
        query: () => `/performance`,
        providesTags: ["Performance"],
      }),
      createPerformance: builder.mutation({
        query: (body) => ({
          url: `/performance`,
          method: "POST",
          body: body,
        }),
        invalidatesTags: ["Performance"],
      }),
      getPerformanceByEmployee: builder.query({
        query: (id) => `/performance/employee/${id}`,
        providesTags: ["Performance"],
      }),
      getPerformanceById: builder.query({
        query: (id) => `/performance/${id}`,
        transformResponse: (response: any) =>
          response.length > 0 ? response[0] : response,
        providesTags: ["Performance"],
      }),
      updatePerformance: builder.mutation({
        query: ({ id, body }) => ({
          url: `/performance/${id}`,
          method: "PUT",
          body: body,
        }),
        invalidatesTags: ["Performance"],
      }),
      deletePerformance: builder.mutation({
        query: (id) => ({
          url: `/performance/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Performance"],
      }),
    };
  },
});

export const {
  useSignInMutation,
  useLazyLogoutQuery,

  useGetCriteriaQuery,
  useGetCriteriaByIdQuery,
  useUpdateCriteriaMutation,

  useGetEmployeeQuery,
  useGetEmployeeByIdQuery,
  useCreateEmployeeMutation,
  useUpdateEmployeeMutation,
  useDeleteEmployeeMutation,

  useGetContractEmployeeQuery,
  useGetContractByIdQuery,
  useCreateContractMutation,
  useUpdateContractMutation,
  useDeleteContractMutation,

  useGetUserQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,

  useCountEmployeeQuery,
  useCountEmployeeByDepartmentQuery,
  useCountReportByStatusQuery,

  useGetReportQuery,
  useGetReportHumanResourceQuery,
  useGetReportHeadDepartmentQuery,
  useGetReportManagerQuery,
  useGetReportGeneralManagerQuery,
  useGetReportCompletedQuery,
  useCreateReportMutation,
  useViewReportQuery,
  useChangeStatusReportMutation,
  useDeleteReportMutation,

  useGeneratePDFMutation,
  useLazyDownloadPDFQuery,

  useGetAssessQuery,
  useUpdateAssessMutation,
  useLazyGetDataPerformanceQuery,

  useGetEmployeePerformanceQuery,
  useCreatePerformanceMutation,
  useGetPerformanceByEmployeeQuery,
  useGetPerformanceByIdQuery,
  useUpdatePerformanceMutation,
  useDeletePerformanceMutation,
} = apiSlice;
