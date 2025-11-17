import {baseApi} from '@/redux/baseApi';
import {toast} from 'react-toastify';

export const videoManagementApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		getAllVideos: builder.query({
			query: () => ({
				url: `Zafran3Video`,
				method: 'GET',
			}),
			providesTags: ['video'],
			transformResponse: (response) => response,
		}),
		deleteVideo: builder.mutation({
			query: (id) => ({
				url: `Zafran3Video/${id}`,
				method: 'DELETE',
			}),
			invalidatesTags: ['video'],
			transformResponse: (response) => {
				toast.success('Video deleted successfully');
				return response;
			},
		}),
		createVideo: builder.mutation({
			query: (data) => ({
				url: `Zafran3Video/new`,
				method: 'POST',
				body: data,
			}),
			invalidatesTags: ['video'],
			transformResponse: (response) => {
				if (response) {
					toast.success('Video created successfully');
					return response;
				}
			},
		}),
		updateVideo: builder.mutation({
			query: ({id, ...data}) => ({
				url: `Zafran3Video/${id}`,
				method: 'PUT',
				body: data,
			}),
			invalidatesTags: ['video'],
			transformResponse: (response) => {
				if (response) {
					toast.success('Video Pin successfully');
					return response;
				}
			},
		}),
	}),
});

export const {
	useGetAllVideosQuery,
	useDeleteVideoMutation,
	useCreateVideoMutation,
	useUpdateVideoMutation,
} = videoManagementApi;
