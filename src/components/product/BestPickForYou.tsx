'use client';
import WeeklyBestSellingMain from '@/components/product-main/WeeklyBestSellingMain';
import {useGetAllProductsQuery} from '@/redux/features/product/productApi';

import BestPickSkeleton from '../Loader/Skeleton/BestPickSkeleton/BestPickSkeleton';
import {useGetAllWebsiteTitlesQuery} from '@/redux/features/companyTitle/companyTitle';
import {useAppSelector} from '@/redux/hooks';
import {selectLanguage} from '@/redux/features/language/languageSlice';

const BestPickForYou = () => {
	const {data: allTitle, isLoading: titleLoading} = useGetAllWebsiteTitlesQuery(undefined);
	const {data: allProducts, isLoading} = useGetAllProductsQuery(undefined);
	const language = useAppSelector(selectLanguage);
	const limit = 6;
	const hairProducts = Array.isArray(allProducts)
		? allProducts.filter((product) => product.type.toLowerCase() === 'hair')
		: [];
	const additionalProducts = Array.isArray(allProducts)
		? allProducts.filter((product) => !hairProducts.includes(product))
		: [];
	const products = [
		...hairProducts.slice(0, limit),
		...additionalProducts.slice(0, Math.max(0, limit - hairProducts.length)),
	];

	if (isLoading) {
		return <BestPickSkeleton title="" />;
	}
	return (
		<div className="popular-product-col-7-area rts-section-gapBottom container pt-5 pe-xl-0">
			<div className="container cover-card-main-over-white">
				<div className="row">
					<div className="col-lg-12  p-xl-0">
						<div className="cover-card-main-over-1">
							<div className="container add-shadow p-xl-0">
								<div className="row">
									<div className="col-lg-12  p-xl-0">
										<div className="title-area-between">
											<h2 className="title-left m-0 mb-4">
												{language === 'en' ? allTitle?.[0]?.title : allTitle?.[0]?.b_title}
											</h2>
										</div>
									</div>
								</div>
								<div className="row">
									<div className="col-lg-12">
										<div>
											<div className="row">
												{products?.map((product, index) => (
													<div className="col-xl-2 col-lg-3 col-md-4 col-6 p-xl-0" key={index}>
														<div className="single-shopping-card-one m-0 mb-4">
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
