'use client';

import ShortService from '@/components/service/ShortService';
import Accordion from './Accordion';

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
