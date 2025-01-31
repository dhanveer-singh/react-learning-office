import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const customFetchBaseQuery = ({ baseUrl }) => {
    const baseQuery = fetchBaseQuery({ baseUrl });

    return async (args, api, extraOptions) => {

        const token = api.getState().auth?.token;

        if (!args.headers) {
            args.headers = new Headers();
        }
        if (token) {
            args.headers.set('Authorization', `Bearer ${token}`);
        }

        try {
            const result = await baseQuery(args, api, extraOptions);

            if (result.meta?.response?.ok) {
                const customResponse = {
                    code: "",
                    data: result.data,
                    status: result.meta.response.status,
                    message: "Request successful",
                };
                return { ...result, data: customResponse };
            }

            const customErrorResponse = {
                success: false,
                status: result.error?.originalStatus || 500,
                message: result.error?.data?.message || "Something went wrong",
            };
            return { error: customErrorResponse };
        } catch (error) {
            console.error("Unexpected error:", error);
            return {
                error: {
                    success: false,
                    status: 500,
                    message: "Unexpected error occurred",
                    error,
                },
            };
        }
    };
};

export default customFetchBaseQuery;