'use client';
import {useGetAllBottomBannersQuery} from '@/redux/features/bottomBanner/bottomBannerApi';
import Image from 'next/image';
import Skeleton from 'react-loading-skeleton';

const HomePageAd = () => {
	const {data, isLoading} = useGetAllBottomBannersQuery(undefined);

	if (isLoading) {
		return (
			<div className="container rounded-lg overflow-hidden  p-xl-0">
				<Skeleton height={150} width="100%" className=" rounded-lg" />
			</div>
		);
	}

	return (
		<div className="container  rounded-lg overflow-hidden p-xl-0">
			<Image
				src={data?.[0]?.image || '/assets/images/ad-banner.png'}
				alt="Home Page Ad"
				layout="responsive"
				width={1200}
				height={600}
				quality={100}
				style={{borderRadius: '10px'}}
			/>
		</div>
	);
};

export default HomePageAd;
