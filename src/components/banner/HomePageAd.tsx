import Image from 'next/image';

const HomePageAd = () => {
	return (
		<div className="container my-4">
			<Image
				src="/assets/images/add/home.png"
				alt="Home Page Ad"
				layout="responsive"
				width={1200}
				height={300}
			/>
		</div>
	);
};

export default HomePageAd;
