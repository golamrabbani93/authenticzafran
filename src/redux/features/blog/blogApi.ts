import {baseApi} from '@/redux/baseApi';
import {toast} from 'react-toastify';

const blogManagementApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		createBlog: builder.mutation({
			query: (data) => ({
				url: `Zafran3Blog/new`,
				method: 'POST',
				body: data,
			}),
			invalidatesTags: ['blog'],
			transformResponse: (response) => {
				if (response) {
					return response;
				}
			},
		}),

		getAllBlogs: builder.query({
			query: () => ({
				url: `Zafran3Blog`,
				method: 'GET',
			}),
			transformResponse: (response) => response,
			providesTags: ['blog'],
		}),

		getSingleBlog: builder.query({
			query: (id) => ({
				url: `Zafran3Blog/${id}`,
				method: 'GET',
			}),
			transformResponse: (response) => response,
			providesTags: ['blog'],
		}),

		updateBlog: builder.mutation({
			query: ({id, data}) => ({
				url: `Zafran3Blog/${id}`,
				method: 'PUT',
				body: data,
			}),
			invalidatesTags: ['blog'],
			transformResponse: (response) => {
				if (response) {
					toast.success('Blog updated successfully');
					return response;
				}
			},
		}),

		deleteBlog: builder.mutation({
			query: (id) => ({
				url: `Zafran3Blog/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: ['blog'],
			transformResponse: (response) => {
				toast.success('Blog deleted successfully');
				return response;
			},
		}),
	}),
});

export const {
	useCreateBlogMutation,
	useGetAllBlogsQuery,
	useGetSingleBlogQuery,
	useUpdateBlogMutation,
	useDeleteBlogMutation,
} = blogManagementApi;
