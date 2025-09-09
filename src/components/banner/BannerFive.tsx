'use client';

import React from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Autoplay} from 'swiper/modules';
import Link from 'next/link';
import {title} from 'process';
function BannerFive() {
	const bannerSliders = [
		{
			discount: 'Get up to 30% off on your first $150 purchase',
			title1: 'Amazing oil product',
			title2: 'offers available!',
			img: '/assets/images/banner/slider/1.png',
		},
		{
			discount: 'Get up to 50% off on your first $350 purchase',
			title1: 'Incredible facewash',
			title2: 'offers available!',
			img: '/assets/images/banner/slider/2.png',
		},
		{
			discount: 'Get up to 40% off on your first $250 purchase',
			title1: 'Fabulous serum',
			title2: 'deals available!',
			img: '/assets/images/banner/slider/3.png',
		},
		{
			discount: 'Get up to 60% off on your first $450 purchase',
			title1: 'Stunning cream',
			title2: 'deals now live!',
			img: '/assets/images/banner/slider/4.png',
		},
	];

	return (
		<div>
			<>
				{/* rts banner areaas tart */}
				<div className="rts-banner-area rts-section-gap pt_sm--10">
					<div className="container">
						<div className="row g-5 g-sm-4">
							<div className="col-lg-10">
								<div className="overflow-hidden">
									<Swiper
										modules={[Autoplay]}
										loop
										autoplay={{
											delay: 2000,
											disableOnInteraction: false,
										}}
										speed={1000}
									>
										{bannerSliders?.map((slider, index) => (
											<SwiperSlide key={index}>
												<div
													className="banner-left-five-area-start bg_image"
													style={{backgroundImage: `url(${slider.img})`}}
												>
													<div className="inner-content-banner-five">
														<span>{slider.discount}</span>
														<h1 className="title text-white">
															{slider.title1} <br /> {slider.title2}
														</h1>

														<a href="#" className="rts-btn btn-primary radious-sm with-icon">
															<div className="btn-text">Shop Now</div>
															<div className="arrow-icon">
																<i className="fa-light fa-arrow-right" />
															</div>
															<div className="arrow-icon">
																<i className="fa-light fa-arrow-right" />
															</div>
														</a>
													</div>
												</div>
											</SwiperSlide>
										))}
									</Swiper>
								</div>
							</div>
							<div className="col-lg-2">
								<div className="banner-five-right-content bg_image">
									{/* <div className="content-area">
										<a href="#" className="rts-btn btn-primary">
											Weekend Discount
										</a>
										<h3 className="title">
											Strawberry Water Drinks
											<span>Flavors Awesome</span>
										</h3>
										<a href="/shop" className="shop-now-goshop-btn">
											<span className="text">Shop Now</span>
											<div className="plus-icon">
												<i className="fa-sharp fa-regular fa-plus" />
											</div>
											<div className="plus-icon">
												<i className="fa-sharp fa-regular fa-plus" />
											</div>
										</a>
									</div> */}
								</div>
							</div>
						</div>
					</div>
				</div>
				{/* rts banner areaas end */}
			</>
		</div>
	);
}

export default BannerFive;
