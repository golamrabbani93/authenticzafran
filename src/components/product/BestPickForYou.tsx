'use client';
import WeeklyBestSellingMain from '@/components/product-main/WeeklyBestSellingMain';
import {useGetAllProductsQuery} from '@/redux/features/product/productApi';

import BestPickSkeleton from '../Loader/Skeleton/BestPickSkeleton/BestPickSkeleton';
import {useGetAllWebsiteTitlesQuery} from '@/redux/features/companyTitle/companyTitle';
import {useAppSelector} from '@/redux/hooks';
import {selectLanguage} from '@/redux/features/language/languageSlice';
import {IProduct} from '@/types/product.types';
import Link from 'next/link';
interface BestPickForYouProps {
	data: IProduct[];
	title: any[];
}

const BestPickForYou = ({data, title}: BestPickForYouProps) => {
	const language = useAppSelector(selectLanguage);
	// 1️⃣ Filter pinned hair products
	// 1️⃣ Filter pinned hair products
	const hairProducts = data.filter(
		(product) => product.pin && product.name?.toLowerCase().includes('hair'),
	);

	// 2️⃣ Get first Zafran Hair Growth Therapy products
	const hairGrowthProducts = hairProducts
		.filter((product) => product.name?.includes('Zafran Hair Growth Therapy'))
		.slice(0, 6);

	// 3️⃣ Build mixed products: Zafran first, then other hair products
	const mixedProducts: IProduct[] = [...hairGrowthProducts];

	// Add other pinned hair products
	for (const product of hairProducts) {
		if (mixedProducts.length >= 6) break;
		if (!mixedProducts.some((p) => p.id === product.id)) {
			mixedProducts.push(product);
		}
	}

	// 4️⃣ Add other pinned products (non-hair)
	const otherPinnedProducts = data.filter(
		(product) => product.pin && !mixedProducts.some((p) => p.id === product.id),
	);

	for (const product of otherPinnedProducts) {
		if (mixedProducts.length >= 6) break;
		mixedProducts.push(product);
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
											<h2 className="title-left m-0 mb-4 d-flex flex-wrap justify-content-between align-items-center w-100">
												{language === 'en' ? title?.[0]?.title : title?.[0]?.b_title}
												<Link
													href="/shop"
													className=" d-block text-decoration-underline me-lg-3"
													style={{fontSize: '13px'}}
												>
													{language === 'en' ? 'See All Products' : 'সব প্রোডাক্ট দেখুন'}
												</Link>
											</h2>
										</div>
									</div>
								</div>
								<div className="row">
									<div className="col-lg-12">
										<div>
											<div className="row">
												{mixedProducts?.map((product, index) => (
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
