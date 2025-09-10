'use client';
import HeaderOne from '@/components/header/HeaderOne';
import ShortService from '@/components/service/ShortService';
import Accordion from './Accordion';
import FooterOne from '@/components/footer/FooterOne';
import HeaderFive from '@/components/header/HeaderFive';
import FooterThree from '@/components/footer/FooterThree';

export default function Home() {
	return (
		<div className="demo-one">
			<HeaderFive />

			<>
				<Accordion />
			</>

			<ShortService />
			<FooterThree />
		</div>
	);
}
