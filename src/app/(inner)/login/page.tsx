import ShortService from '@/components/service/ShortService';

import FooterOne from '@/components/footer/FooterOne';
import HeaderFive from '@/components/header/HeaderFive';
import Link from 'next/link';
import FooterThree from '@/components/footer/FooterThree';

export default function Home() {
	return (
		<div className="demo-one">
			<HeaderFive />

			<>
				<div className="rts-navigation-area-breadcrumb bg_light-1">
					<div className="container">
						<div className="row">
							<div className="col-lg-12">
								<div className="navigator-breadcrumb-wrapper">
									<Link href="/">Home</Link>
									<i className="fa-regular fa-chevron-right" />
									<span className="current disabled">Login</span>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="section-seperator bg_light-1">
					<div className="container">
						<hr className="section-seperator" />
					</div>
				</div>
				{/* rts register area start */}
				<div className="rts-register-area rts-section-gap bg_light-1">
					<div className="container">
						<div className="row">
							<div className="col-lg-12">
								<div className="registration-wrapper-1">
									<div className="logo-area mb--0">
										<img className="mb--10" src="/assets/images/logo/zafran-logo.png" alt="logo" />
									</div>
									<h3 className="title">Login Into Your Account</h3>
									<form action="#" className="registration-form">
										<div className="input-wrapper">
											<label htmlFor="phone">Phone*</label>
											<input type="phone" id="phone" />
										</div>
										<div className="input-wrapper">
											<label htmlFor="password">Password*</label>
											<input type="password" id="password" />
										</div>
										<button className="rts-btn btn-primary">Login Account</button>
										<div className="another-way-to-registration">
											{/* <div className="registradion-top-text">
												<span>Or Register With</span>
											</div>
											<div className="login-with-brand">
												<a href="#" className="single">
													<img src="assets/images/form/google.svg" alt="login" />
												</a>
												<a href="#" className="single">
													<img src="assets/images/form/facebook.svg" alt="login" />
												</a>
											</div> */}
											<p>
												Don't have Account? <Link href="/register">Registration</Link>
											</p>
										</div>
									</form>
								</div>
							</div>
						</div>
					</div>
				</div>
				{/* rts register area end */}
			</>

			<ShortService />
			<FooterThree />
		</div>
	);
}
