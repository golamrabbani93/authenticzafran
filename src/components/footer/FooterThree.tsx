'use client';
import {useGetAllCompanyContactsQuery} from '@/redux/features/companyContact/companyContact';
import React from 'react';
import Skeleton from 'react-loading-skeleton';
import {toast} from 'react-toastify';

function FooterThree() {
	const {data: companyContact, isLoading} = useGetAllCompanyContactsQuery('');
	return (
		<div>
			<div className="rts-footer-area pt--80 bg_blue-footer">
				<div className="container">
					<div className="row">
						<div className="col-lg-12">
							<div className="footer-main-content-wrapper pb--70">
								{/* single footer area wrapper */}
								<div className="single-footer-wized">
									<h3 className="footer-title animated fadeIn"> Company Contact</h3>
									<div className="call-area">
										<div className="icon">
											<i className="fa-solid fa-phone-rotary" />
										</div>
										<div className="info">
											<span>Have Question? Call Us 24/7</span>
											<a href="#" className="number">
												{isLoading ? 'Loading...' : companyContact[1]?.phone || '01905050505'}
											</a>
										</div>
									</div>
									<div className="opening-hour">
										<div className="single">
											{isLoading ? (
												<Skeleton className="w-full h-4 rounded-md d-block" />
											) : (
												<p style={{width: '80%'}}>{companyContact[1]?.address || 'Loading...'}</p>
											)}
										</div>
										<div className="single">
											{isLoading ? (
												<Skeleton className="w-full h-4 rounded-md d-block bg-white" />
											) : (
												<p> Email: {companyContact[1]?.email || 'Loading...'}</p>
											)}
										</div>
									</div>
								</div>

								{/* single footer area wrapper */}
								<div className="single-footer-wized">
									<h3 className="footer-title animated fadeIn">Pages</h3>
									<div className="footer-nav">
										<ul>
											<li>
												<a href="/login">Login</a>
											</li>
											<li>
												<a href="/register">Register</a>
											</li>
											<li>
												<a href="#">Blogs</a>
											</li>
											<li>
												<a href="/contact">Contact Us</a>
											</li>
										</ul>
									</div>
								</div>

								<div className="single-footer-wized">
									<h3 className="footer-title animated fadeIn">Useful Links</h3>
									<div className="footer-nav">
										<ul>
											<li>
												<a href="/cart">Cart</a>
											</li>
											<li>
												<a href="/wishlist">Wishlist</a>
											</li>
										</ul>
									</div>
								</div>
								{/* single footer area wrapper */}
								{/* single footer area wrapper */}
								<div className="single-footer-wized">
									<h3 className="footer-title animated fadeIn">Our Newsletter</h3>
									<p className="disc-news-letter">
										Subscribe to the mailing list to receive updates one <br /> the new arrivals and
										other discounts
									</p>
									<form
										className="footersubscribe-form"
										onSubmit={(e) => {
											e.preventDefault();
											toast.success('Subscribed Successfully');
											(e.target as HTMLFormElement).reset();
										}}
									>
										<input type="email" placeholder="Your email address" className="text-white" />
										<button className="rts-btn btn-primary">Subscribe</button>
									</form>
									<p className="dsic">I would like to receive news and special offer</p>
								</div>
								{/* single footer area wrapper */}
							</div>
							<div className="social-and-payment-area-wrapper">
								<div className="social-one-wrapper">
									<span>Follow Us:</span>
									<ul>
										<li>
											<a
												href={companyContact && !isLoading ? companyContact[1]?.instagram : '#'}
												target="_blank"
											>
												<i className="fa-brands fa-instagram" />
											</a>
										</li>
										<li>
											<a href="https://twitter.com/zafran_hair" target="_blank">
												<i className="fa-brands fa-twitter" />
											</a>
										</li>
										<li>
											<a
												href={companyContact && !isLoading ? companyContact[1]?.youtube : '#'}
												target="_blank"
											>
												<i className="fa-brands fa-youtube" />
											</a>
										</li>
										<li>
											<a
												href={companyContact && !isLoading ? companyContact[1]?.facebook : '#'}
												target="_blank"
											>
												<i className="fa-brands fa-whatsapp" />
											</a>
										</li>
										<li>
											<a
												href={companyContact && !isLoading ? companyContact[1]?.linkedin : '#'}
												target="_blank"
											>
												<i className="fa-brands fa-pinterest" />
											</a>
										</li>
									</ul>
								</div>
								<div className="payment-access">
									<span>Copyright © 2025 Zafran</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default FooterThree;
