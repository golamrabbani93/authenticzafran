import Link from 'next/link';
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
			title: 'Fast Shipping',
			description: 'Fast & Reliable Delivery',
		},
		{
			imgSrc: '/assets/images/feature-card/whatsapp.png', // top-up icon
			title: 'Order via WhatsApp',
			description: 'Shop smarter & get instant support on WhatsApp',
		},
	];

	return (
		<div className="container my-4 d-none d-lg-block">
			<div className="row">
				{features.map((feature, index) => (
					<div key={index} className="col-lg-4 mb-3">
						{feature.title === 'Order via WhatsApp' ? (
							<Link
								className="d-flex"
								href="https://api.whatsapp.com/send?phone=8801905050505&app_absent=0"
								target="_blank"
							>
								<SingleCard
									key={index}
									imgSrc={feature.imgSrc}
									title={feature.title}
									description={feature.description}
								/>
							</Link>
						) : (
							<SingleCard
								key={index}
								imgSrc={feature.imgSrc}
								title={feature.title}
								description={feature.description}
							/>
						)}
					</div>
				))}
			</div>
		</div>
	);
};

export default FeatureCard;
