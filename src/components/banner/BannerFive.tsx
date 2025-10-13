'use client';

import React from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Autoplay} from 'swiper/modules';
import {useGetAllBannersQuery} from '@/redux/features/banner/bannerApi';
import BannerSkeleton from './BannerSkeleton';
function BannerFive() {
	const {data: allBanners, isLoading} = useGetAllBannersQuery('');

	const bannerSliders =
		allBanners && Array.isArray(allBanners)
			? allBanners.map((banner: {image: string | null}) => ({
					img: banner.image ?? '/assets/images/banner/slider/2.png',
			  }))
			: [{img: '/assets/images/banner/slider/1.png'}, {img: '/assets/images/banner/slider/2.png'}];
	if (isLoading) {
		return <BannerSkeleton />;
	}

	return (
		<div>
			<>
				{/* rts banner areaas tart */}
				<div className="rts-banner-area ">
					<div className="container">
						<div className="row  g-sm-4">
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
										{bannerSliders?.map((slider: {img: string}, index: number) => (
											<SwiperSlide key={index}>
												<div
													className="banner-left-five-area-start bg_image"
													style={{backgroundImage: `url(${slider?.img})`}}
												>
													{/* <div className="inner-content-banner-five ">
														<a href="#" className="rts-btn radious-sm with-icon">
															<div className="btn-text">Shop Now</div>
															<div className="arrow-icon">
																<i className="fa-light fa-arrow-right" />
															</div>
															<div className="arrow-icon">
																<i className="fa-light fa-arrow-right" />
															</div>
														</a>
													</div> */}
												</div>
											</SwiperSlide>
										))}
									</Swiper>
								</div>
							</div>
							<div className="col-lg-2">
								<div className="banner-five-right-content bg_image">
									<video autoPlay loop muted playsInline className="video-bg">
										<source src="/assets/images/banner/zafran-side-2.mp4" type="video/mp4" />
									</video>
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
