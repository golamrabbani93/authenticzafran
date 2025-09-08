'use client';
import WeeklyBestSellingMain from '@/components/product-main/WeeklyBestSellingMain';
import products from '@/data/products.json';
import {SetStateAction, useEffect, useState} from 'react';

const BestPickForYou = () => {
	const [displayProducts, setDisplayProducts] = useState<any[]>([]);
	console.log('🚀🚀 ~ BestPickForYou ~ displayProducts:', displayProducts);

	useEffect(() => {
		//get 8 random products
		let result: SetStateAction<any[]> = [];
		while (result.length < 8 && products.length > 0) {
			const randomProduct = products[Math.floor(Math.random() * products.length)];
			if (!result.includes(randomProduct)) {
				result.push(randomProduct);
			}
		}
		setDisplayProducts(result);
	}, []);
	return (
		<div className="popular-product-col-7-area rts-section-gapBottom container">
			<div className="container cover-card-main-over-white mt--60 ">
				<div className="row">
					<div className="col-lg-12">
						<div className="cover-card-main-over-1">
							<div className="container">
								<div className="row">
									<div className="col-lg-12">
										<div className="title-area-between">
											<h2 className="title-left">Best Pick For You</h2>
										</div>
									</div>
								</div>
								<div className="row plr--30 plr_sm--5">
									<div className="col-lg-12">
										<div>
											<div className="row g-4">
												{displayProducts?.map((product, index) => (
													<div
														className="col-xxl-2 col-xl-3 col-lg-4 col-md-4 col-sm-6 col-12"
														key={index}
													>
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

export default BestPickForYou;
