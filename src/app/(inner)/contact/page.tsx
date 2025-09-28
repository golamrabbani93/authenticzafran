'use client';
import ShortService from '@/components/service/ShortService';
import HeaderFive from '@/components/header/HeaderFive';
import FooterThree from '@/components/footer/FooterThree';
import ZForm from '@/components/form/ZForm';
import ZInput from '@/components/form/ZInput';
import ZTextArea from '@/components/form/ZTextArea';
import {zodResolver} from '@hookform/resolvers/zod';
import {messageSchema} from '@/schemas/message.schema';
import {FieldValues} from 'react-hook-form';
import {useCreateMessageMutation} from '@/redux/features/message/messageApi';
import {useGetAllCompanyContactsQuery} from '@/redux/features/companyContact/companyContact';
import {ICompanyContact} from '@/types/companyContact.types';
import Skeleton from 'react-loading-skeleton';

export default function Home() {
	const {data, isLoading: contactInfoLoading} = useGetAllCompanyContactsQuery('');

	const [createMessage, {isLoading}] = useCreateMessageMutation();
	const handleSubmit = async (data: FieldValues) => {
		await createMessage(data);
	};
	return (
		<div className="demo-one">
			<HeaderFive />

			<>
				{/* rts contact main wrapper */}
				<div className="rts-contact-main-wrapper-banner bg_image">
					<div className="container">
						<div className="row">
							<div className="co-lg-12">
								<div className="contact-banner-content">
									<h1 className="title">Ask Us Question</h1>
									{/* <p className="disc">
										Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque pretium mollis
										ex, vel interdum augue faucibus sit amet. Proin tempor purus ac suscipit...
									</p> */}
								</div>
							</div>
						</div>
					</div>
				</div>
				{/* rts contact main wrapper end */}

				<div className="rts-map-contact-area rts-section-gap2">
					<div className="container">
						<div className="row">
							<div className="col-lg-4">
								<div className="contact-left-area-main-wrapper">
									<h2 className="title">You can ask us questions !</h2>
									<p className="disc">
										Contact us for all your questions and opinions, or you can solve your problems
										in a shorter time with our contact offices.
									</p>
									{contactInfoLoading ? (
										<>
											<Skeleton
												className=" w-full h-40 rounded-md d-block mb-3"
												style={{height: '150px', width: '100%', backgroundColor: '#f3f4f6'}}
											/>
											<Skeleton
												className="w-full h-40 rounded-md  d-block mb-3"
												style={{height: '150px', width: '100%', backgroundColor: '#f3f4f6'}}
											/>
										</>
									) : data && data.length > 0 ? (
										<>
											{data.map((contact: ICompanyContact) => (
												<div key={contact.id} className="location-single-card">
													<div className="icon">
														<i className="fa-light fa-location-dot" />
													</div>
													<div className="information">
														<h3 className="title">{contact.company_name} </h3>
														<p>{contact.address}</p>
														<a href={`tel:${contact.phone}`} className="number">
															{contact.phone}
														</a>
														<a href={`mailto:${contact.email}`} className="email">
															{contact.email}
														</a>
													</div>
												</div>
											))}
										</>
									) : (
										<p>No contact information available.</p>
									)}
								</div>
							</div>
							<div className="col-lg-8 pl--50 pl_sm--5 pl_md--5">
								<iframe
									src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d467297.4282741894!2d90.348517!3d23.791518!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c0ec6bd8f501%3A0xecb20b6904793773!2sMazar%20Rd%2C%20Dhaka%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1757508448039!5m2!1sen!2sus"
									width={600}
									height={540}
									style={{border: 0}}
									allowFullScreen={true} // Fixed here: Set to true or omitted if not needed
									loading="lazy"
									referrerPolicy="no-referrer-when-downgrade"
								/>
							</div>
						</div>
					</div>
				</div>
				{/* rts contact-form area start */}
				<div className="rts-contact-form-area rts-section-gapBottom">
					<div className="container">
						<div className="row">
							<div className="col-lg-12">
								<div className="bg_light-1 contact-form-wrapper-bg">
									<div className="row">
										<div className="col-lg-7 pr--30 pr_md--10 pr_sm--5">
											<div className="contact-form-wrapper-1">
												<h3 className="title mb--50">Fill Up The Form If You Have Any Question</h3>
												<div className="contact-form-1">
													<ZForm onSubmit={handleSubmit} resolver={zodResolver(messageSchema)}>
														<div className="contact-form-wrapper--half-area">
															<div className="single">
																<ZInput name="name" label="Name" type="text" />
															</div>
															<div className="single">
																<ZInput name="email" label="Email" type="email" />
															</div>
														</div>
														<div className="single-select">
															<ZInput name="subject" label="Subject" type="text" />
														</div>
														<ZTextArea name="message" />
														<button type="submit" className="rts-btn btn-primary mt--20">
															{isLoading ? 'Sending...' : 'Send Message'}
														</button>
													</ZForm>
												</div>
											</div>
										</div>
										<div className="col-lg-5 mt_md--30 mt_sm--30">
											<div className="thumbnail-area">
												<img src="assets/images/contact/04.png" alt="contact_form" />
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				{/* rts contact-form area end */}
			</>

			<ShortService />
			<FooterThree />
		</div>
	);
}
