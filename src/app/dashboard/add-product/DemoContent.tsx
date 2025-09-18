'use client';

import React, {useState} from 'react';
import Image from 'next/image';
import ZForm from '@/components/form/ZForm';
import ZInput from '@/components/form/ZInput';
import ZTextArea from '@/components/form/ZTextArea';
import {FieldValues} from 'react-hook-form';
import ImageUploader, {UploadedImage} from './ImageUploader';
import {toast} from 'react-toastify';

const AddProductPage = () => {
	const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
	console.log('🚀🚀 ~ AddProductPage ~ uploadedImages:', uploadedImages);
	const handleSubmit = async (data: FieldValues) => {
		// get images name images like : image1:file1 , image2:file2
		if (uploadedImages.length < 1) {
			toast.error('Please upload at least 1 images');
			return;
		}
		if (uploadedImages.length > 4) {
			toast.error('You can upload maximum 4 images');
			return;
		}

		uploadedImages.forEach((image, index) => {
			data[`image${index + 1}`] = image.file;
		});

		const formData = new FormData();
		for (const key in data) {
			formData.append(key, data[key]);
		}
		console.log(formData);
		console.log('Form submitted:', data);
	};

	return (
		<div className="body-root-inner">
			<div className="transection">
				<div className="vendor-list-main-wrapper product-wrapper add-product-page">
					<div className="card-body table-product-select">
						<div className="header-two show right-collups-add-product">
							<div className="right-collups-area-top">
								<h6 className="title" style={{fontSize: '32px'}}>
									Add New Product
								</h6>
								<p>Add information and add new product</p>
							</div>

							<div className="input-main-wrapper">
								<ZForm onSubmit={handleSubmit}>
									<div className="single-input">
										<label htmlFor="productName">Product Name</label>
										<ZInput name="name" label="Product Name" type="text" />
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

									<div className="single-input">
										<label htmlFor="productName">Short Description</label>
										<ZTextArea name="description" />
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

									<div className="button-area-botton-wrapper-p-list">
										<button type="submit" className="rts-btn btn-primary">
											Save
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
