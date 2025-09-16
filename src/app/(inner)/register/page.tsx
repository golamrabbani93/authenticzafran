'use client';
import ShortService from '@/components/service/ShortService';
import FooterOne from '@/components/footer/FooterThree';
import HeaderFive from '@/components/header/HeaderFive';
import Link from 'next/link';
import ZForm from '@/components/form/ZForm';
import ZInput from '@/components/form/ZInput';
import {FieldValues} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {registerSchema} from '@/schemas/register.schema';
import {catchAsync} from '@/utils/catchAsync';
import {useUserRegisterMutation} from '@/redux/features/auth/authApi';
import hashPassword from '@/utils/hashPassword';
import {toast} from 'react-toastify';
import {useRouter} from 'next/navigation';
export default function Home() {
	const [registerUser, {isLoading}] = useUserRegisterMutation();
	const router = useRouter();
	const handleSubmit = async (data: FieldValues) => {
		catchAsync(async () => {
			const hashedPassword = await hashPassword(data.password);
			const result = await registerUser({...data, password_hash: hashedPassword});
			if (result?.data?.id) {
				router.push('/login');
			} else {
				toast.error('Registration Failed');
			}
		});
	};

	return (
		<div className="demo-one">
			<HeaderFive />

			<>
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
									<h3 className="title">Register Into Your Account</h3>
									<div className="registration-form">
										<ZForm onSubmit={handleSubmit} resolver={zodResolver(registerSchema)}>
											<div className="input-wrapper">
												<label htmlFor="name">Name*</label>
												<ZInput type="text" label="Enter Name" name="name" />
											</div>
											<div className="input-wrapper">
												<label htmlFor="name">Email*</label>
												<ZInput type="text" label="Enter Email" name="email" />
											</div>
											<div className="input-wrapper">
												<label htmlFor="name">Phone*</label>
												<ZInput type="text" label="Enter Phone" name="phone" />
											</div>

											<div className="input-wrapper">
												<label htmlFor="email">Password*</label>
												<ZInput type="password" label="Enter Password" name="password" />
											</div>

											<button type="submit" className="rts-btn btn-primary" disabled={isLoading}>
												{isLoading ? 'Registering...' : 'Register Account'}
											</button>
										</ZForm>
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
												Already Have Account? <Link href="/login">Login</Link>
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				{/* rts register area end */}
			</>

			<ShortService />
			<FooterOne />
		</div>
	);
}
