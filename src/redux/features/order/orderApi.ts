import {baseApi} from '@/redux/baseApi';

const orderManagementApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		createOrder: builder.mutation({
			query: (data) => {
				return {
					url: `zafran3Order/new`,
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
					url: `zafran3Order`,
					method: 'GET',
				};
			},
			transformResponse: (response) => response,
		}),
		getSingleOrder: builder.query({
			query: (id) => {
				return {
					url: `zafran3Order/${id}`,
					method: 'GET',
				};
			},
			transformResponse: (response) => response,
		}),
		updateOrderStatus: builder.mutation({
			query: ({id, data}) => ({
				url: `zafran3Order/${id}`,
				method: 'PUT',
				body: data,
			}),
			invalidatesTags: ['order'],
			transformResponse: (response) => response,
		}),
	}),
});

export const {
	useCreateOrderMutation,
	useGetAllOrdersQuery,
	useGetSingleOrderQuery,
	useUpdateOrderStatusMutation,
} = orderManagementApi;
