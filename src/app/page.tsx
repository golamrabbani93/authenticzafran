import {CartProvider} from '@/components/header/CartContext';
import {WishlistProvider} from '@/components/header/WishlistContext';
import {ToastContainer, toast} from 'react-toastify';
import {ThemeProvider} from '@/components/header/ThemeContext';
import HeaderFive from '@/components/header/HeaderFive';
import BannerFive from '@/components/banner/BannerFive';
import BlogFive from '@/components/blog/BlogFive';
import FooterThree from '@/components/footer/FooterThree';
import FeatureCategory from '@/components/feature/FeatureCategory';
import BestDiscount from '@/components/product/BestDiscount';
import BestSellingWrap from '@/components/product/BestSellingWrap';
import RecentlyAddedTwo from '@/components/product/RecentlyAddedTwo';
import ShortService from '@/components/service/ShortService';
import BackToTop from '@/components/common/BackToTop';
import FeatureCard from '@/components/FeatureCard/FeatureCard';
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
						<FeatureCategory />
						<BestDiscount />

						<BestSellingWrap />

						<RecentlyAddedTwo />
						<BlogFive />

						<ShortService />
						<FooterThree />
						<BackToTop />
					</div>
				</CartProvider>
			</WishlistProvider>
		</ThemeProvider>
	);
}
