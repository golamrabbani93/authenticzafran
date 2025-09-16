'use client';
import WeeklyBestSellingMain from '@/components/product-main/WeeklyBestSellingMain';
import products from '@/data/products.json';

const WeeklyBestSelling = () => {
	return (
		<div>
			<div className="popular-product-col-7-area rts-section-gapBottom container">
				<div className="container cover-card-main-over-white ">
					<div className="row">
						<div className="col-lg-12">
							<div className="cover-card-main-over-1">
								<div className="container add-shadow">
									<div className="row">
										<div className="col-lg-12">
											<div className="title-area-between">
												<h2 className="title-left m-0 mb-2 ms-lg-4">Zafran Products</h2>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-lg-12">
											<div className="row ">
												{products?.map((product, index) => (
													<div className="col-lg-2 col-md-4 col-6 " key={index}>
														<div className="single-shopping-card-one">
															<WeeklyBestSellingMain product={product} />
														</div>
													</div>
												))}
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

export default WeeklyBestSelling;
