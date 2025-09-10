import SingleCard from './SingleCard';

const FeatureCard = () => {
	const features = [
		{
			imgSrc: '/assets/images/feature-card/brand.png', // LazMall logo or similar
			title: 'Zafran Brands',
			description: '100% Authentic Brands',
		},
		{
			imgSrc: '/assets/images/feature-card/free.jpg', // truck / free shipping icon
			title: 'Free Shipping',
			description: 'Free & Fast Delivery',
		},
		{
			imgSrc: '/assets/images/feature-card/topup.jpg', // top-up icon
			title: 'Convenient Payment',
			description: 'Pay Bills, Grab Coupons & Shop Online',
		},
	];

	return (
		<div className="container my-4 d-none d-lg-block">
			<div className="row">
				{features.map((feature, index) => (
					<SingleCard
						key={index}
						imgSrc={feature.imgSrc}
						title={feature.title}
						description={feature.description}
					/>
				))}
			</div>
		</div>
	);
};

export default FeatureCard;
