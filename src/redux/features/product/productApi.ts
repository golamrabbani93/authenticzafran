import {baseApi} from '@/redux/baseApi';
import {toast} from 'react-toastify';

const productManagementApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		getSingleProduct: builder.query({
			query: (id) => {
				return {
					url: `zafran1Product/${id}`,
					method: 'GET',
				};
			},
			providesTags: ['product'],
			transformResponse: (response) => response,
		}),
		updateProduct: builder.mutation({
			query: ({id, ...data}) => {
				console.log(data);
				return {
					url: `zafran1Product/${id}`,
					method: 'PUT',
					body: data,
				};
			},
			invalidatesTags: ['product'],
			transformResponse: (response) => {
				if (response) {
					toast.success('Product updated successfully');
					return response;
				}
			},
		}),
		createProduct: builder.mutation({
			query: (data) => {
				return {
					url: `zafran1Product/new`,
					method: 'POST',
					body: data,
				};
			},
			invalidatesTags: ['product'],
			transformResponse: (response) => {
				toast.success('Product created successfully');
				return response;
			},
		}),
		getAllProducts: builder.query({
			query: () => {
				return {
					url: `zafran1Product`,
					method: 'GET',
				};
			},
			providesTags: ['product'],
			transformResponse: (response) => response,
		}),
	}),
});

export const {
	useGetSingleProductQuery,
	useUpdateProductMutation,
	useCreateProductMutation,
	useGetAllProductsQuery,
} = productManagementApi;
