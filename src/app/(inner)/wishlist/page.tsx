'use client';
import HeaderOne from '@/components/header/HeaderOne';
import ShortService from '@/components/service/ShortService';
import CartMain from './CartMain';
import FooterOne from '@/components/footer/FooterOne';
import HeaderFive from '@/components/header/HeaderFive';
import FooterThree from '@/components/footer/FooterThree';

export default function Home() {
	return (
		<div className="demo-one wishlist-page">
			<HeaderFive />
			<>
				<div className="section-seperator bg_light-1">
					<div className="container">
						<hr className="section-seperator" />
					</div>
				</div>
			</>

			<CartMain />
			<ShortService />
			<FooterThree />
		</div>
	);
}
