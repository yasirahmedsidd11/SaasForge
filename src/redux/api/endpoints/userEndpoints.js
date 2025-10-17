/**
 * User API Endpoints using RTK Query
 */

import { baseApi } from '../baseApi';
import { API_ENDPOINTS } from '../../../config';

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get user profile
    getProfile: builder.query({
      query: () => ({
        url: API_ENDPOINTS.USERS.PROFILE,
        method: 'GET',
      }),
      providesTags: ['User'],
    }),

    // Update user profile
    updateProfile: builder.mutation({
      query: (profileData) => ({
        url: API_ENDPOINTS.USERS.UPDATE_PROFILE,
        method: 'PUT',
        data: profileData,
      }),
      invalidatesTags: ['User'],
    }),

    // Get users list (admin)
    getUsers: builder.query({
      query: (params) => ({
        url: API_ENDPOINTS.USERS.BASE,
        method: 'GET',
        params,
      }),
      providesTags: ['User'],
    }),

    // Get user by ID
    getUserById: builder.query({
      query: (id) => ({
        url: API_ENDPOINTS.USERS.BY_ID(id),
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'User', id }],
    }),

    // Change password
    changePassword: builder.mutation({
      query: (passwords) => ({
        url: API_ENDPOINTS.USERS.CHANGE_PASSWORD,
        method: 'POST',
        data: passwords,
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetUsersQuery,
  useGetUserByIdQuery,
  useChangePasswordMutation,
} = userApi;

