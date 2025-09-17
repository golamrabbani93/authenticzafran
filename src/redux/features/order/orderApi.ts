import {baseApi} from '@/redux/baseApi';

const orderManagementApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		createOrder: builder.mutation({
			query: (data) => {
				console.log(data);
				return {
					url: `zafran1Order/new`,
					method: 'POST',
					body: data,
				};
			},
			invalidatesTags: ['order'],
			transformResponse: (response) => {
				if (response) {
					return response;
				}
			},
		}),
		getAllOrders: builder.query({
			query: () => {
				return {
					url: `zafran1Order/`,
					method: 'GET',
				};
			},
			transformResponse: (response) => response,
		}),
	}),
});

export const {useCreateOrderMutation, useGetAllOrdersQuery} = orderManagementApi;
