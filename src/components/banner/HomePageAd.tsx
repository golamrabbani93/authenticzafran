import Image from 'next/image';

const HomePageAd = () => {
	return (
		<div className="container  rounded-lg overflow-hidden">
			<Image
				src="/assets/images/ad-banner.png"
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
