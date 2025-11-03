'use client';

import React, {useEffect, useState} from 'react';
import Image from 'next/image';
import ZForm from '@/components/form/ZForm';
import ZInput from '@/components/form/ZInput';
import ZTextArea from '@/components/form/ZTextArea';
import {FieldValues} from 'react-hook-form';
import ImageUploader, {UploadedImage} from './ImageUploader';
import {toast} from 'react-toastify';
import {zodResolver} from '@hookform/resolvers/zod';
import {productSchema} from '@/schemas/product.schema';
import {
	useCreateProductMutation,
	useGetSingleProductQuery,
	useUpdateProductMutation,
} from '@/redux/features/product/productApi';
import {useParams} from 'next/navigation';
import DashboardLoader from '@/components/Loader/DashboardLoader/DashboardLoader';
import {useRouter} from 'next/navigation';

const AddProductPage = () => {
	const {id} = useParams();
	const router = useRouter();
	const {data: getSingleProduct, isLoading: productDataLoading} = useGetSingleProductQuery(id);
	const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
	const [updateProduct, {isLoading}] = useUpdateProductMutation();
	const [defaultValues, setDefaultValues] = useState({});
	//set images link to uploaded images and update images

	useEffect(() => {
		if (!getSingleProduct) return;
		// Set default values for the form fields
		setDefaultValues({
			original_price: getSingleProduct?.original_price.split('.')[0] || '',
			name: getSingleProduct?.name || '',
			weight: getSingleProduct?.weight || '',
			type: getSingleProduct?.type || '',
			description: getSingleProduct?.description || '',
			b_name: getSingleProduct?.b_name || '',
			b_description: getSingleProduct?.b_description || '',
			meta_description: getSingleProduct?.meta_description || '',
			b_meta_description: getSingleProduct?.b_meta_description || '',
			tags: getSingleProduct?.tags?.join(',') || '',
		});
		const fetchImages = async () => {
			const images: UploadedImage[] = [];

			for (let i = 1; i <= 4; i++) {
				const imageUrl = getSingleProduct[`image${i}`];
				if (imageUrl) {
					try {
						const response = await fetch(imageUrl);
						const blob = await response.blob();
						const blobUrl = URL.createObjectURL(blob);

						images.push({
							id: Math.random().toString(36).substr(2, 9),
							file: new File([blob], `image${i}.jpg`, {type: blob.type}),
							previewUrl: blobUrl,
						});
					} catch (error) {
						console.error(`Failed to fetch image ${imageUrl}`, error);
					}
				}
			}

			setUploadedImages(images);
		};

		fetchImages();

		// Optional: cleanup blob URLs on unmount or when getSingleProduct changes
		return () => {
			uploadedImages.forEach((img) => URL.revokeObjectURL(img.previewUrl));
		};
	}, [getSingleProduct]);

	const handleSubmit = async (data: FieldValues) => {
		console.log('🚀🚀 ~ handleSubmit ~ data:', data);
		// get images name images like : image1:file1 , image2:file2
		if (uploadedImages.length < 1) {
			toast.error('Please upload at least 1 images');
			return;
		}
		if (uploadedImages.length > 4) {
			toast.error('You can upload maximum 4 images');
			return;
		}

		//make slug from name
		const slug = data.name
			.toLowerCase()
			.replace(/ /g, '-')
			.replace(/[^\w-]+/g, '');
		data.slug = slug;
		const tag = data.tags as string;
		data.tags = JSON.stringify(tag.split(','));
		// append images to data
		uploadedImages.forEach((image, index) => {
			data[`image${index + 1}`] = image.file;
		});

		const formData = new FormData();
		for (const key in data) {
			formData.append(key, data[key]);
		}
		const result = await updateProduct({id, data: formData});
		if (result.data?.id) {
			router.push('/dashboard/product-list');
		}
	};
	if (productDataLoading) {
		return <DashboardLoader />;
	}
	return (
		<div className="body-root-inner">
			<div className="transection">
				<div className="vendor-list-main-wrapper product-wrapper add-product-page">
					<div className="card-body table-product-select">
						<div className="header-two show right-collups-add-product">
							<div className="right-collups-area-top">
								<h6 className="title" style={{fontSize: '32px'}}>
									Update Product
								</h6>
							</div>

							<div className="input-main-wrapper">
								<ZForm
									onSubmit={handleSubmit}
									resolver={zodResolver(productSchema)}
									defaultValues={defaultValues}
								>
									<div className="row">
										<div className="single-input col-md-6 col-12">
											<label htmlFor="productName">Product English Name</label>
											<ZInput name="name" label="Product English Name" type="text" />
										</div>
										<div className="single-input col-md-6 col-12">
											<label htmlFor="productName">Product Bangla Name</label>
											<ZInput name="b_name" label="Product Bangla Name" type="text" />
										</div>
									</div>
									<div className="row">
										<div className="single-input col-md-4">
											<label htmlFor="productName">Price </label>
											<ZInput name="original_price" label="Price" type="text" />
										</div>
										<div className="single-input col-md-4">
											<label htmlFor="productName">Product weight </label>
											<ZInput name="weight" label="Product weight" type="text" />
										</div>
										<div className="single-input col-md-4">
											<label htmlFor="productName">Product Type </label>
											<ZInput name="type" label="Product Type" type="text" />
										</div>
									</div>

									<div className="row">
										<div className="single-input col-md-6 col-12">
											<label htmlFor="productName">English Short Description</label>
											<ZTextArea name="description" />
										</div>
										<div className="single-input col-md-6 col-12">
											<label htmlFor="productName">Bangla Short Description</label>
											<ZTextArea name="b_description" />
										</div>
									</div>
									<h2 className="title">
										Image Uploader
										<p style={{fontSize: '12px', color: '#666'}}>
											At least 1 image and maximum 4 image
										</p>
									</h2>
									<ImageUploader
										uploadedImages={uploadedImages}
										setUploadedImages={setUploadedImages}
										maxImages={4}
									/>
									<div className="row">
										<div className="single-input col-md-6 col-12">
											<label htmlFor="productName">English Meta Description</label>
											<ZTextArea name="meta_description" />
										</div>
										<div className="single-input col-md-6 col-12">
											<label htmlFor="productName">Bangla Meta Description</label>
											<ZTextArea name="b_meta_description" />
										</div>
										<div className="single-input ol-12">
											<label htmlFor="productName">Product Tags</label>
											<ZInput label="Product Tags" name="tags" type="text" />
										</div>
									</div>
									<div className="button-area-botton-wrapper-p-list">
										<button type="submit" className="rts-btn btn-primary" disabled={isLoading}>
											{isLoading ? 'Updating...' : 'Update Product'}
										</button>
									</div>
								</ZForm>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AddProductPage;
