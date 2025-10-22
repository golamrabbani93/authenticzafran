'use client';
import WeeklyBestSellingMain from '@/components/product-main/WeeklyBestSellingMain';
import {useGetAllProductsQuery} from '@/redux/features/product/productApi';
import {IProduct} from '@/types/product.types';
import BestPickSkeleton from '../Loader/Skeleton/BestPickSkeleton/BestPickSkeleton';
import {useGetAllWebsiteTitlesQuery} from '@/redux/features/companyTitle/companyTitle';
import {useAppSelector} from '@/redux/hooks';
import {selectLanguage} from '@/redux/features/language/languageSlice';
const WeeklyBestSelling = ({head}: {head?: boolean}) => {
	const {data: products, isLoading} = useGetAllProductsQuery(undefined);
	const {data: allTitle, isLoading: titleLoading} = useGetAllWebsiteTitlesQuery(undefined);
	const language = useAppSelector(selectLanguage);
	if (isLoading) {
		return <BestPickSkeleton title="Zafran Products" />;
	}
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
												<h2 className={`title-left m-0 mb-2 ms-lg-4 ${head ? '' : 'd-none'}`}>
													{' '}
													{language === 'en' ? allTitle?.[2]?.title : allTitle?.[2]?.b_title}
												</h2>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-lg-12">
											<div className="row ">
												{products?.map((product: IProduct, index: number) => (
													<div className="col-xl-2 col-lg-3 col-md-4 col-6" key={index}>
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
