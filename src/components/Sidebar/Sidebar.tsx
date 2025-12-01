'use client';

import {selectLanguage} from '@/redux/features/language/languageSlice';
import {useGetAllProductsQuery} from '@/redux/features/product/productApi';
import {useAppSelector} from '@/redux/hooks';
import {IProduct} from '@/types/product.types';
import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import Skeleton, {SkeletonTheme} from 'react-loading-skeleton';

interface SidebarProps {
	collapsed: boolean;
	setCollapsed: (collapsed: boolean) => void;
	text: string;
}
const Sidebar = ({collapsed, setCollapsed, text}: SidebarProps) => {
	const sidebarRef = useRef<HTMLDivElement | null>(null);
	const language = useAppSelector(selectLanguage);
	const {data: products, isLoading} = useGetAllProductsQuery('');
	const [searchResult, setSearchResult] = useState<IProduct[]>([]);
	// normalize slug to a string and get first segment before '-'
	const slugStr = (Array.isArray(text) ? text[0] : text)?.split('-')[0] ?? '';
	const str = slugStr.toLowerCase();

	//click any where else close sidebar
	// ⭐ CLOSE SIDEBAR WHEN CLICK OUTSIDE
	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (collapsed && sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
				setCollapsed(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, [collapsed, setCollapsed]);
	useEffect(() => {
		const allProducts = Array.isArray(products) ? products : [];

		let filtered: IProduct[] = [];

		if (text) {
			// 🔍 Search text is entered
			filtered = allProducts.filter((item: IProduct) => {
				return (
					item.slug === slugStr ||
					item.category?.toLowerCase() === str ||
					item.tags?.some((tag: string) => tag.toLowerCase().includes(str)) ||
					item.name?.toLowerCase().includes(str) ||
					item.b_name?.toLowerCase().includes(str) ||
					item.description?.toLowerCase().includes(str) ||
					item.b_description?.toLowerCase().includes(str)
				);
			});

			// 🔥 PRIORITIZE "Zafran Hair Growth Therapy"
			const hairGrowth = filtered.filter((p: IProduct) =>
				p.name?.toLowerCase().includes('zafran hair growth therapy'),
			);

			filtered = [
				...hairGrowth,
				...filtered.filter((p: IProduct) => !hairGrowth.some((hg: IProduct) => hg.id === p.id)),
			];
			// Put SOAP products at the end
			const soapLast = [
				// first: everything that is NOT soap
				...filtered.filter((p: IProduct) => !p.name?.toLowerCase().includes('soap')),
				// last: all soap products
				...filtered.filter((p: IProduct) => p.name?.toLowerCase().includes('soap')),
			];

			filtered = soapLast;
		} else {
			// 🟢 No text: prioritize pinned products and category rules
			const mixedProducts: IProduct[] = [];

			// Convert all names to lowercase once for easier matching
			const productsWithLowerNames = allProducts.map((p) => ({
				...p,
				lowerName: p.name?.toLowerCase() || '',
			}));

			// 1️⃣ Zafran Hair Growth Therapy first
			const hairGrowthTherapyProducts = productsWithLowerNames.filter((p) =>
				p.lowerName.includes('zafran hair growth therapy'),
			);
			mixedProducts.push(...hairGrowthTherapyProducts);

			// 2️⃣ Hair-related products (excluding already added)
			const hairKeywords = ['hair', 'conditioner', 'shampoo', 'oil'];
			const hairProducts = productsWithLowerNames.filter(
				(p) =>
					!mixedProducts.some((m) => m.id === p.id) &&
					hairKeywords.some((kw) => p.lowerName.includes(kw)),
			);
			mixedProducts.push(...hairProducts);

			// 3️⃣ Skin-related products (excluding already added)
			const skinKeywords = [
				'skin',
				'face',
				'glow',
				'fairness',
				'serum',
				'cream',
				'lotion',
				'moisturizer',
				'lightening',
			];
			const skinProducts = productsWithLowerNames.filter(
				(p) =>
					!mixedProducts.some((m) => m.id === p.id) &&
					skinKeywords.some((kw) => p.lowerName.includes(kw)),
			);
			mixedProducts.push(...skinProducts);

			// 4️⃣ All remaining products (excluding already added)
			const otherProducts = productsWithLowerNames.filter(
				(p) => !mixedProducts.some((m) => m.id === p.id),
			);
			mixedProducts.push(...otherProducts);

			filtered = mixedProducts;
		}

		setSearchResult(filtered);
	}, [text, products]);
	return (
		<div className="d-flex ">
			{/* Sidebar */}
			<div
				className={`bg-white text-white p-3 vh-100 position-fixed shadow-lg ${
					collapsed ? 'sidebar-collapsed d-block' : 'sidebar-expanded d-none'
				}`}
				ref={sidebarRef}
				id="sidebar"
				style={{
					width: '290px',
					transition: '0.3s',
					overflowY: 'scroll',
					scrollbarWidth: 'none',
					right: 0,
				}}
			>
				<button className="btn btn-sm btn-primary mb-3" onClick={() => setCollapsed(!collapsed)}>
					{collapsed ? (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							className="lucide lucide-circle-x-icon lucide-circle-x"
						>
							<circle cx="12" cy="12" r="10" />
							<path d="m15 9-6 6" />
							<path d="m9 9 6 6" />
						</svg>
					) : (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							className="lucide lucide-circle-x-icon lucide-circle-x"
						>
							<circle cx="12" cy="12" r="10" />
							<path d="m15 9-6 6" />
							<path d="m9 9 6 6" />
						</svg>
					)}
				</button>

				{collapsed && (
					<>
						<h4 className="text-black text-center">
							{text === 'hair-care-products'
								? language === 'en'
									? 'Hair Care Products'
									: 'হেয়ার কেয়ার প্রোডাক্ট'
								: text === 'skin-care-products'
								? language === 'en'
									? 'Skin Care Products'
									: 'স্কিন কেয়ার প্রোডাক্ট'
								: text === ''
								? language === 'en'
									? 'All Products'
									: 'সমস্ত প্রোডাক্ট'
								: null}
						</h4>
						<ul className="list-unstyled" style={{paddingBottom: '100px'}}>
							{isLoading ? (
								<SkeletonTheme baseColor="#e6e6e6ae" highlightColor="#f5f5f5cb">
									<Skeleton height={24} count={5} style={{marginBottom: 12}} />
								</SkeletonTheme>
							) : searchResult.length === 0 ? (
								<p>{language === 'en' ? 'No products found.' : 'কোন প্রোডাক্ট পাওয়া যায়নি।'}</p>
							) : (
								searchResult.map((item: IProduct) => (
									<li key={item.id}>
										<Link href={`/shop/${item.slug}`} className="">
											{language === 'en' ? item.name : item.b_name}
										</Link>
									</li>
								))
							)}
						</ul>
					</>
				)}
			</div>

			{/* Page content */}
		</div>
	);
};

export default Sidebar;
