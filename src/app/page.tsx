import {CartProvider} from '@/components/header/CartContext';
import {WishlistProvider} from '@/components/header/WishlistContext';
import {ToastContainer, toast} from 'react-toastify';
import {ThemeProvider} from '@/components/header/ThemeContext';
import HeaderFive from '@/components/header/HeaderFive';
import BannerFive from '@/components/banner/BannerFive';

import FooterThree from '@/components/footer/FooterThree';

import BestSellingWrap from '@/components/product/BestSellingWrap';
import ShortService from '@/components/service/ShortService';
import BackToTop from '@/components/common/BackToTop';
import FeatureCard from '@/components/FeatureCard/FeatureCard';
import BestPickForYou from '@/components/product/BestPickForYou';
import BestVideos from '@/components/product/BestVideos';
import HomePageAd from '@/components/banner/HomePageAd';
// import BottomNav from '@/components/BottomNav/BottomNav';
export default function Home() {
	return (
		<ThemeProvider>
			<WishlistProvider>
				<CartProvider>
					<div className="index-five">
						<ToastContainer position="top-right" autoClose={3000} />

						<HeaderFive />
						<BannerFive />
						<FeatureCard />
						<HomePageAd />
						<BestPickForYou />
						<BestVideos />
						{/* <FeatureCategory /> */}
						{/* <BestDiscount /> */}

						<BestSellingWrap />

						{/* <RecentlyAddedTwo /> */}
						{/* <BlogFive /> */}

						<ShortService />
						<FooterThree />
						<BackToTop />
						{/* <BottomNav /> */}
					</div>
				</CartProvider>
			</WishlistProvider>
		</ThemeProvider>
	);
}
