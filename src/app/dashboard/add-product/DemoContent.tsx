'use client';

import React, {useState} from 'react';
import Image from 'next/image';
import ZForm from '@/components/form/ZForm';
import ZInput from '@/components/form/ZInput';
import ZTextArea from '@/components/form/ZTextArea';
import {FieldValues} from 'react-hook-form';
import ImageUploader, {UploadedImage} from './ImageUploader';

const AddProductPage = () => {
	const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
	console.log('🚀🚀 ~ AddProductPage ~ uploadedImages:', uploadedImages);
	const handleSubmit = async (data: FieldValues) => {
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
									<div className="single-input">
										<label htmlFor="productName">Price </label>
										<ZInput name="original_price" label="Price" type="text" />
									</div>
									<div className="single-input">
										<label htmlFor="productName">Product weight </label>
										<ZInput name="weight" label="Product weight" type="text" />
									</div>
									<div className="single-input">
										<label htmlFor="productName">Product Type </label>
										<ZInput name="type" label="Product Type" type="text" />
									</div>

									<div className="single-input">
										<label htmlFor="productName">Short Description</label>
										<ZTextArea name="description" />
									</div>

									<ImageUploader
										uploadedImages={uploadedImages}
										setUploadedImages={setUploadedImages}
									/>
									{/* <CustomImageUploader /> */}
									{/* button  */}
									<div className="button-area-botton-wrapper-p-list">
										<button type="submit" className="rts-btn btn-primary">
											Save
										</button>
									</div>
								</ZForm>

								{/* <div className="single-input">
									<div className="file-upload-add-product">
										<div className="profile-left">
											<div className="profile-image mb--30">
												<Image
													src={formData.previewImage}
													alt="Product Preview"
													width={100}
													height={100}
													id="rts_image"
												/>
												<span>Drag and drop Image</span>
											</div>
											<div className="button-area">
												<div className="brows-file-wrapper">
													<input
														name="rts_images1"
														id="rts_images1"
														type="file"
														accept="image/*"
														onChange={handleImageChange}
													/>
													<label
														htmlFor="rts_images1"
														className="rts-btn btn-primary opacity-none"
													></label>
												</div>
											</div>
										</div>
									</div>
								</div> */}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AddProductPage;
