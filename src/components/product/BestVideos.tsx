'use client';

import React, {useEffect, useState} from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Navigation, Autoplay} from 'swiper/modules';
import videos from '@/data/videos.json';
import VideoCard from './VideoCard';

const BestVideos = () => {
	return (
		<div className="popular-product-col-7-area rts-section-gapBottom container">
			<div className="container cover-card-main-over-white">
				<div className="row">
					<div className="col-lg-12">
						<div className="cover-card-main-over-1">
							<div className="container add-shadow">
								<div className="row">
									<div className="col-lg-12">
										<div className="title-area-between">
											<h2 className="title-left m-0 mb-2 ms-lg-4">Zafran Video Gallery</h2>
										</div>
									</div>
									{/* <div className="next-prev-swiper-wrapper">
										<div className="swiper-button-prev">
											<i className="fa-regular fa-chevron-left" />
										</div>
										<div className="swiper-button-next">
											<i className="fa-regular fa-chevron-right" />
										</div>
									</div> */}
								</div>
								<div className="row overflow-hidden">
									<div className="col-lg-12">
										<div>
											<div className="row  ms-lg-2">
												{/* {videos?.map((video, index) => (
													<div className="col-lg-3 col-md-4 col-sm-6 col-12" key={index}>
														<div className="single-video-card-one">
															<VideoCard video={video} />
														</div>
													</div>
												))} */}
												<Swiper
													// modules={[Navigation, Autoplay]}
													// scrollbar={{hide: true}}
													autoplay={{
														delay: 3000,
														disableOnInteraction: false,
														pauseOnMouseEnter: true,
													}}
													loop={true}
													navigation={{
														nextEl: '.swiper-button-next',
														prevEl: '.swiper-button-prev',
													}}
													className="mySwiper-category-1"
													breakpoints={{
														0: {slidesPerView: 1, spaceBetween: 30},
														320: {slidesPerView: 1, spaceBetween: 30},
														480: {slidesPerView: 2, spaceBetween: 30},
														640: {slidesPerView: 3, spaceBetween: 30},
														840: {slidesPerView: 4, spaceBetween: 30},
													}}
												>
													{videos.map((post, index) => (
														<SwiperSlide key={index}>
															<div className="single-video-card-one">
																<VideoCard video={post} />
															</div>
														</SwiperSlide>
													))}
												</Swiper>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default BestVideos;
