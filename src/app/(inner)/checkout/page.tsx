import CheckOutMain from './CheckOutMain';
import HeaderFive from '@/components/header/HeaderFive';
import FooterThree from '@/components/footer/FooterThree';

export default function Home() {
	return (
		<div className="demo-one">
			<HeaderFive />
			<CheckOutMain />
			<FooterThree />
		</div>
	);
}
