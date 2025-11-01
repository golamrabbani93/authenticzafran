import CheckOutMain from './CheckOutMain';
import HeaderFive from '@/components/header/HeaderFive';
import FooterThree from '@/components/footer/FooterThree';
import BottomNav from '@/components/BottomNav/BottomNav';

export default function Home() {
	return (
		<div className="demo-one">
			<HeaderFive />
			<CheckOutMain />
			<BottomNav />
			<FooterThree />
		</div>
	);
}
