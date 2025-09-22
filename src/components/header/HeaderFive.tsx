'use client';
import {useState, useEffect, useRef} from 'react';
import Nav from './Nav';
import CategoryMenu from './CategoryMenu';
import Cart from './Cart';
import WishList from './WishList';
import BackToTop from '@/components/common/BackToTop';
import Sidebar from './Sidebar';
import {useCompare} from '@/components/header/CompareContext';
import {useRouter} from 'next/navigation';
import Link from 'next/link';
import products from '@/data/products.json';
import {useAppSelector} from '@/redux/hooks';
import {selectUser} from '@/redux/features/user/userSlice';
import {useGetAllProductsQuery} from '@/redux/features/product/productApi';
import {IProduct} from '@/types/product.types';

function HeaderFive() {
	const {compareItems} = useCompare();
	const [user, setUser] = useState<any>(null);
	const userdata = useAppSelector(selectUser);
	const {data: products} = useGetAllProductsQuery(undefined);
	// Countdown setup
	useEffect(() => {
		// const countDownElements = document.querySelectorAll<HTMLElement>('.countDown');
		// const endDates: Date[] = [];

		// countDownElements.forEach((el) => {
		// 	const match = el.innerText.match(
		// 		/([0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2})/,
		// 	);
		// 	if (!match) return;

		// 	const end = new Date(+match[3], +match[1] - 1, +match[2], +match[4], +match[5], +match[6]);
		// 	if (end > new Date()) {
		// 		endDates.push(end);
		// 		const next = calcTime(end.getTime() - new Date().getTime());
		// 		el.innerHTML = renderDisplay(next);
		// 	} else {
		// 		el.innerHTML = `<p class="end">Sorry, your session has expired.</p>`;
		// 	}
		// });

		// const interval = setInterval(() => {
		// 	countDownElements.forEach((el, i) => {
		// 		const end = endDates[i];
		// 		if (!end) return;
		// 		const now = new Date();
		// 		const diff = end.getTime() - now.getTime();

		// 		if (diff <= 0) {
		// 			el.innerHTML = `<p class="end">Sorry, your session has expired.</p>`;
		// 		} else {
		// 			const next = calcTime(diff);
		// 			el.innerHTML = renderDisplay(next);
		// 		}
		// 	});
		// }, 1000);

		setUser(userdata);

		// return () => clearInterval(interval);
	}, [userdata]);

	const calcTime = (milliseconds: number) => {
		const secondsTotal = Math.floor(milliseconds / 1000);
		const days = Math.floor(secondsTotal / 86400);
		const hours = Math.floor((secondsTotal % 86400) / 3600);
		const minutes = Math.floor((secondsTotal % 3600) / 60);
		const seconds = secondsTotal % 60;
		return [days, hours, minutes, seconds].map((v) => v.toString().padStart(2, '0'));
	};

	const renderDisplay = (timeArr: string[]) => {
		return timeArr
			.map((item) => `<div class='container'><div class='a'><div>${item}</div></div></div>`)
			.join('');
	};
	// header sticky
	const [isSticky, setIsSticky] = useState(false);
	useEffect(() => {
		const handleScroll = () => {
			if (window.scrollY > 150) {
				setIsSticky(true);
			} else {
				setIsSticky(false);
			}
		};

		window.addEventListener('scroll', handleScroll);

		// Clean up the event listener on component unmount
		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}, []);

	const handleMenuClick = () => {
		const sidebar = document.querySelector('.side-bar.header-two');
		if (sidebar) {
			sidebar.classList.toggle('show');
		}
	};

	const handleSearchOpen = () => {
		const sidebar = document.querySelector('.search-input-area');
		if (sidebar) {
			sidebar.classList.toggle('show');
		}
	};

	// filter search action js start
	const router = useRouter();
	const [searchTerm, setSearchTerm] = useState('');
	type Product = (typeof products)[number];
	const [suggestions, setSuggestions] = useState<Product[]>([]);
	const [showSuggestions, setShowSuggestions] = useState(false);
	const inputRef = useRef<HTMLInputElement>(null);
	useEffect(() => {
		if (searchTerm.trim().length > 0) {
			const filtered = products.filter((item: IProduct) =>
				item.name.toLowerCase().includes(searchTerm.toLowerCase()),
			);
			setSuggestions(filtered.slice(0, 5).map((item: IProduct) => item));
			setShowSuggestions(true);
		} else {
			setSuggestions([]);
			setShowSuggestions(false);
		}
	}, [searchTerm]);

	const handleSuggestionClick = (suggestion: Product) => {
		// setSearchTerm(suggestion.name);
		setShowSuggestions(false);
		// router.push(`/shop/${suggestion.slug}`);
	};

	// useEffect(() => {
	// 	const handleClickOutside = (event: MouseEvent) => {
	// 		if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
	// 			setShowSuggestions(false);
	// 		}
	// 	};
	// 	document.addEventListener('mousedown', handleClickOutside);
	// 	return () => document.removeEventListener('mousedown', handleClickOutside);
	// }, []);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (searchTerm.trim()) {
			router.push(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
			setShowSuggestions(false);
		} else {
			router.push('/shop');
		}
	};

	// filter search action js end

	return (
		<div>
			<>
				{/* rts header area start */}
				<div className="rts-header-one-area-one">
					{/* <div className="header-top-area ">
						<div className="container">
							<div className="row">
								<div className="col-lg-12">
									<div className="bwtween-area-header-top header-top-style-four">
										<div className="hader-top-menu text-center">
											<Link href="/login">LOGIN</Link>
											<Link href="/register">SIGNUP</Link>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div> */}
					<div className="header-top-area">
						<div className="container">
							<div className="row">
								<div className="col-lg-12">
									<div className="bwtween-area-header-top">
										<div className="discount-area">
											<p className="disc">
												Place your first order today and see what’s waiting for your next 3 orders!
											</p>
											{/* <div className="countdown">
												<div className="countDown">10/05/2025 10:20:00</div>
											</div> */}
										</div>
										<div className="contact-number-area">
											<p>
												<Link
													className="me-3"
													href="https://api.whatsapp.com/send?phone=8801905050505&app_absent=0"
													target="_blank"
												>
													WHATSAPP
												</Link>
												<Link className="me-3" href="/contact">
													SUPPORT
												</Link>
												<Link className="me-3" href="/blog">
													BLOGS
												</Link>
												<Link className="me-3" href="/login">
													LOGIN
												</Link>
												<Link href="/register">SIGNUP</Link>
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div
						className={`rts-header-nav-area-one  header-four header--sticky  ${
							isSticky ? 'sticky' : ''
						}`}
					>
						<div className="search-header-area-main-1">
							<div className="container">
								<div className="row">
									<div className="col-lg-12">
										<div className="search-header-area-main bg_white without-category">
											<div className="container">
												<div className="row">
													<div className="col-lg-12">
														<div className="logo-search-category-wrapper style-five-call-us">
															<Link href="/" className="logo-area">
																<img
																	src="/assets/images/logo/zafran-logo.png"
																	alt="logo-main"
																	className="logo"
																/>
															</Link>
															<div className="category-search-wrapper style-five">
																<form className="search-header" autoComplete="off">
																	<input
																		ref={inputRef}
																		type="text"
																		placeholder="Search in Zafran"
																		required
																		value={searchTerm}
																		onChange={(e) => setSearchTerm(e.target.value)}
																		onFocus={() =>
																			searchTerm.length > 0 && setShowSuggestions(true)
																		}
																	/>
																	<button
																		type="submit"
																		className="rts-btn btn-primary radious-sm with-icon border-0"
																	>
																		{/* <div className="btn-text">Search</div> */}
																		<div className="arrow-icon">
																			<i className="fa-light fa-magnifying-glass" />
																		</div>
																	</button>
																	{/* Autocomplete dropdown */}
																	{showSuggestions && suggestions.length > 0 && (
																		<ul
																			className="autocomplete-suggestions"
																			style={{
																				position: 'absolute',
																				backgroundColor: '#fff',
																				border: '1px solid #ccc',
																				marginTop: '4px',
																				width: '100%',
																				maxHeight: '200px',
																				overflowY: 'auto',
																				zIndex: 1000,
																				listStyleType: 'none',
																				padding: 0,
																				borderRadius: '4px',
																			}}
																		>
																			{suggestions.map((suggestion, index) => (
																				<Link
																					href={`/shop/${suggestion.slug}`}
																					key={index}
																					style={{
																						padding: '8px 12px',
																						cursor: 'pointer',
																						display: 'block',
																					}}
																					onClick={() => handleSuggestionClick(suggestion)}
																					// onMouseDown={(e) => e.preventDefault()} // prevent input blur
																				>
																					{suggestion.name}
																				</Link>
																			))}
																		</ul>
																	)}
																</form>
															</div>
															<div className="accont-wishlist-cart-area-header">
																{user?.role === 'admin' ? (
																	<Link
																		className="btn-border-only account"
																		href="/dashboard"
																		target="_blank"
																	>
																		<i className="fas fa-user-cog"></i>
																	</Link>
																) : (
																	<Link href="/account" className="btn-border-only account">
																		<i className="fa-light fa-user" />
																		{/* Account */}
																	</Link>
																)}

																{/* <a
																	href="/shop-compare"
																	className="btn-border-only account compare-number"
																>
																	<i className="fa-regular fa-code-compare"></i>
																	<span className="number">{compareItems.length}</span>
																</a> */}

																<WishList />
																<Cart />
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div
						className={`rts-header-nav-area-one  header-four header--sticky border-0  ${
							isSticky ? 'sticky' : ''
						}`}
					>
						<div className="container">
							<div className="row mt-1">
								{/* <div className="col-lg-12"> */}
								<form className="searchForm">
									<span className="icon">
										<i className="fa-light fa-magnifying-glass" />
									</span>
									<input
										className="mobile-search-input"
										ref={inputRef}
										type="text"
										placeholder="Search in Zafran"
										required
										value={searchTerm}
										onChange={(e) => setSearchTerm(e.target.value)}
										onFocus={() => searchTerm.length > 0 && setShowSuggestions(true)}
									/>
									<button type="submit" className="button">
										Search
									</button>
									{showSuggestions && suggestions.length > 0 && (
										<ul
											className="autocomplete-suggestions"
											style={{
												position: 'absolute',
												backgroundColor: '#fff',
												border: '1px solid #ccc',
												marginTop: '255px',
												width: '100%',
												maxHeight: '200px',
												overflowY: 'auto',
												zIndex: 1000,
												listStyleType: 'none',
												padding: 0,
												borderRadius: '4px',
											}}
										>
											{suggestions.map((suggestion, index) => (
												<Link
													href={`/shop/${suggestion.slug}`}
													key={index}
													style={{
														padding: '8px 12px',
														cursor: 'pointer',
														display: 'block',
													}}
													onClick={() => handleSuggestionClick(suggestion)}
													// onMouseDown={(e) => e.preventDefault()} // prevent input blur
												>
													{suggestion.name}
												</Link>
											))}
										</ul>
									)}
								</form>
							</div>
						</div>
					</div>
				</div>
				{/* rts header area end */}
			</>
			<BackToTop />
			<Sidebar />
		</div>
	);
}

export default HeaderFive;
