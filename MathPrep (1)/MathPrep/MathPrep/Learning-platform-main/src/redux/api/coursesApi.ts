import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Course } from "../../types/course";
export const coursesApi = createApi({
  reducerPath: "coursesApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/" }),
  tagTypes: ["Courses", "Purchased"],
  endpoints: (builder) => ({
    getCourses: builder.query<Course[], void>({
      query: () => "courses",
      providesTags: ["Courses"],
    }),
    getPurchasedCourses: builder.query<Course[], void>({
      query: () => "purchasedCourses",
      providesTags: ["Purchased"],
    }),
    addPurchasedCourse: builder.mutation<void, Course>({
      query: (course) => ({
        url: "purchasedCourses",
        method: "POST",
        body: course,
      }),
      invalidatesTags: ["Purchased"],
    }),
  }),
});

export const {
  useGetCoursesQuery,
  useGetPurchasedCoursesQuery,
  useAddPurchasedCourseMutation,
} = coursesApi;
