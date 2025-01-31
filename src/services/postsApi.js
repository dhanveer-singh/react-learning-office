import { createApi } from '@reduxjs/toolkit/query/react';

import customFetchBaseQuery from './customBaseQuery';


export const postApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: customFetchBaseQuery({
    baseUrl: 'http://localhost:3000/',
  }),
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: () => ({
        url: 'posts',
        method: 'GET',
      }),
      providesTags: ['Posts'],
    }),
    createPost: builder.mutation({
      query: (newPost) => ({
        url: 'posts',
        method: 'POST',
        body: newPost,
      }),
      onSuccess: (data, { dispatch }) => {
        dispatch(postApi.util.resetApiState());
      },
      invalidatesTags: ['Posts'],
    }),
    deletePost: builder.mutation({
      query: (id) => ({
        url: `posts/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Posts'],
    }),
    updatePost: builder.mutation({
      query: (updatedPost) => ({
        url: `posts/${updatedPost.id}`,
        method: 'PUT',
        body: updatedPost,
      }),
      invalidatesTags: ['Posts'],
    }),
  }),
});

export const {
  useGetPostsQuery,
  useCreatePostMutation,
  useDeletePostMutation,
  useUpdatePostMutation,
} = postApi;
