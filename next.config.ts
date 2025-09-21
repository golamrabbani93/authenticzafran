import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
	/* config options here */
	// fitback.shop domain
	images: {
		domains: ['fitback.shop', 'localhost', 'res.cloudinary.com', 'images.unsplash.com'],
	},
};

export default nextConfig;
