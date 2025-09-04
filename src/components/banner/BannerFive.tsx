'use client';

import React from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Autoplay, Navigation} from 'swiper/modules';
import Link from 'next/link';
function BannerFive() {
	const bannerSliders = [
		{
			img: '/assets/images/banner/slider/3.png',
		},
		{
			img: '/assets/images/banner/slider/2.png',
		},
		{
			img: '/assets/images/banner/slider/4.png',
		},
		{
			img: '/assets/images/banner/slider/1.png',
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
								{/* <div className="inner-content-banner-five">
										<span>Get up to 30% off on your first $150 purchase</span>
										<h1 className="title">
											Do not miss our amazing <br />
											grocery deals
										</h1>
										<p>
											We have prepared special discounts for you on grocery products. Don't miss
											these opportunities...
										</p>
										<a href="/shop" className="rts-btn btn-primary radious-sm with-icon">
											<div className="btn-text">Shop Now</div>
											<div className="arrow-icon">
												<i className="fa-light fa-arrow-right" />
											</div>
											<div className="arrow-icon">
												<i className="fa-light fa-arrow-right" />
											</div>
										</a>
									</div> */}
								<div>
									<Swiper
										modules={[Navigation, Autoplay]}
										navigation={{
											nextEl: '.swiper-button-next',
											prevEl: '.swiper-button-prev',
										}}
										loop={true}
										autoplay={{
											delay: 3000,
											disableOnInteraction: false,
										}}
										speed={2000}
									>
										{bannerSliders?.map((slider, index) => (
											<SwiperSlide key={index}>
												<Link href={'/shop'}>
													<div
														className="banner-left-five-area-start bg_image"
														style={{backgroundImage: `url(${slider.img})`}}
													></div>
												</Link>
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
