'use client';

import {selectLanguage} from '@/redux/features/language/languageSlice';
import {useAppSelector} from '@/redux/hooks';
import Link from 'next/link';
import Sidebar from '../Sidebar/Sidebar';
import {useEffect, useState} from 'react';
import {useGetAllProductsQuery} from '@/redux/features/product/productApi';
import {IProduct} from '@/types/product.types';
import Skeleton, {SkeletonTheme} from 'react-loading-skeleton';

const DeskCategory = () => {
	const language = useAppSelector(selectLanguage);
	const {data: products, isLoading} = useGetAllProductsQuery('');

	const [collapsed, setCollapsed] = useState<boolean>(false);
	const [text, setText] = useState<string>('');
	const [hairDropdownOpen, setHairDropdownOpen] = useState<boolean>(false);
	const [skinDropdownOpen, setSkinDropdownOpen] = useState<boolean>(false);
	const [allDropdownOpen, setAllDropdownOpen] = useState<boolean>(false);
	const [searchResult, setSearchResult] = useState<IProduct[]>([]);
	// Improved search function: assumes 'text' is a search query string
	const slugStr = (Array.isArray(text) ? text[0] : text)?.split('-')[0] ?? '';
	const str = slugStr.toLowerCase();
	// if click any where else close all dropdowns
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			const target = event.target as HTMLElement;
			if (!target.closest('.dropdown')) {
				setHairDropdownOpen(false);
				setSkinDropdownOpen(false);
				setAllDropdownOpen(false);
			}
		};
		document.addEventListener('click', handleClickOutside);
		return () => {
			document.removeEventListener('click', handleClickOutside);
		};
	}, []);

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
		<div className="desktop-category-wrapper">
			<div className="container">
				<div className="d-flex align-items-center justify-content-center gap-5">
					{/* Hair Care Products Dropdown */}
					<div className="dropdown position-relative">
						<Link
							className="d-flex align-items-center"
							href="#"
							target="_self"
							onClick={() => {
								setText('hair-care-products');
								setSkinDropdownOpen(false);
								setAllDropdownOpen(false);
								setHairDropdownOpen(!hairDropdownOpen);
							}}
						>
							{language === 'en' ? 'Hair Care Products' : 'হেয়ার কেয়ার প্রোডাক্ট'}
							{hairDropdownOpen ? (
								<i className="fas fa-chevron-up ms-1"></i>
							) : (
								<i className="fas fa-chevron-down ms-1"></i>
							)}
						</Link>
						{hairDropdownOpen && (
							<div
								className="dp-menu show position-absolute bg-white border rounded shadow p-2 mt-1"
								style={{zIndex: '999'}}
							>
								{isLoading ? (
									<SkeletonTheme baseColor="#e6e6e6ae" highlightColor="#f5f5f5cb">
										<Skeleton width={200} height={24} count={5} style={{marginBottom: 12}} />
									</SkeletonTheme>
								) : searchResult.length === 0 ? (
									<p>{language === 'en' ? 'No products found.' : 'কোন প্রোডাক্ট পাওয়া যায়নি।'}</p>
								) : (
									searchResult.map((product: IProduct) => (
										<Link
											className="dropdown-item"
											href={`/shop/${product.slug}`}
											key={product.id}
											onClick={() => {
												setHairDropdownOpen(false);
											}}
										>
											{language === 'en' ? product.name : product.b_name}
										</Link>
									))
								)}
							</div>
						)}
					</div>

					{/* Skin Care Products Dropdown */}
					<div className="dropdown position-relative">
						<Link
							className="d-flex align-items-center"
							href="#"
							target="_self"
							onClick={() => {
								setText('skin-care-products');
								setAllDropdownOpen(false);
								setHairDropdownOpen(false);
								setSkinDropdownOpen(!skinDropdownOpen);
							}}
						>
							{language === 'en' ? 'Skin Care Products' : 'স্কিন কেয়ার প্রোডাক্ট'}
							{skinDropdownOpen ? (
								<i className="fas fa-chevron-up ms-1"></i>
							) : (
								<i className="fas fa-chevron-down ms-1"></i>
							)}
						</Link>
						{skinDropdownOpen && (
							<div
								className="dp-menu show position-absolute bg-white border rounded shadow p-2 mt-1"
								style={{zIndex: '999'}}
							>
								{isLoading ? (
									<SkeletonTheme baseColor="#e6e6e6ae" highlightColor="#f5f5f5cb">
										<Skeleton width={200} height={24} count={5} style={{marginBottom: 12}} />
									</SkeletonTheme>
								) : searchResult.length === 0 ? (
									<p>{language === 'en' ? 'No products found.' : 'কোন প্রোডাক্ট পাওয়া যায়নি।'}</p>
								) : (
									searchResult.map((product: IProduct) => (
										<Link
											className="dropdown-item"
											href={`/shop/${product.slug}`}
											key={product.id}
											onClick={() => {
												setSkinDropdownOpen(false);
											}}
										>
											{language === 'en' ? product.name : product.b_name}
										</Link>
									))
								)}
							</div>
						)}
					</div>

					{/* All Products Dropdown */}
					<div className="dropdown position-relative">
						<Link
							className="d-flex align-items-center"
							href="#"
							target="_self"
							onClick={() => {
								setText('');
								setHairDropdownOpen(false);
								setSkinDropdownOpen(false);
								setAllDropdownOpen(!allDropdownOpen);
							}}
						>
							{language === 'en' ? 'All Products' : 'সমস্ত প্রোডাক্ট'}
							{allDropdownOpen ? (
								<i className="fas fa-chevron-up ms-1"></i>
							) : (
								<i className="fas fa-chevron-down ms-1"></i>
							)}
						</Link>
						{allDropdownOpen && (
							<div
								className="dp-menu show position-absolute bg-white border rounded shadow p-2 mt-1"
								style={{zIndex: '999'}}
							>
								{isLoading ? (
									<SkeletonTheme baseColor="#e6e6e6ae" highlightColor="#f5f5f5cb">
										<Skeleton width={200} height={24} count={5} style={{marginBottom: 12}} />
									</SkeletonTheme>
								) : searchResult.length === 0 ? (
									<p>{language === 'en' ? 'No products found.' : 'কোন প্রোডাক্ট পাওয়া যায়নি।'}</p>
								) : (
									searchResult.map((product: IProduct) => (
										<Link
											className="dropdown-item"
											href={`/shop/${product.slug}`}
											key={product.id}
											onClick={() => setAllDropdownOpen(false)}
										>
											{language === 'en' ? product.name : product.b_name}
										</Link>
									))
								)}
							</div>
						)}
					</div>
				</div>
			</div>
			<Sidebar collapsed={collapsed} setCollapsed={setCollapsed} text={text} />
		</div>
	);
};

export default DeskCategory;
