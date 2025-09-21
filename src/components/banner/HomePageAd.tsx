'use client';
import {useGetAllBottomBannersQuery} from '@/redux/features/bottomBanner/bottomBannerApi';
import Image from 'next/image';

const HomePageAd = () => {
	const {data} = useGetAllBottomBannersQuery(undefined);

	return (
		<div className="container  rounded-lg overflow-hidden">
			<Image
				src={data?.[0]?.image || '/assets/images/ad-banner.png'}
				alt="Home Page Ad"
				layout="responsive"
				width={1200}
				height={300}
				style={{borderRadius: '10px'}}
			/>
		</div>
	);
};

export default HomePageAd;
