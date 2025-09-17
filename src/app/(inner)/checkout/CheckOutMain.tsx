'use client';
import React, {useEffect, useState} from 'react';
import {useCart} from '@/components/header/CartContext';
import {useAppSelector} from '@/redux/hooks';
import {selectUser} from '@/redux/features/user/userSlice';
import {useGetMyProfileQuery, useUpdateMyProfileMutation} from '@/redux/features/user/userApi';
import ZForm from '@/components/form/ZForm';
import ZInput from '@/components/form/ZInput';
import {FieldValues} from 'react-hook-form';
import {toast} from 'react-toastify';
import {catchAsync} from '@/utils/catchAsync';
import {useRouter} from 'next/navigation';
import MainLoader from '@/components/Loader/MainLoader/MainLoader';

export default function CheckOutMain() {
	const currentUser = useAppSelector(selectUser);
	const {data: userData, isLoading} = useGetMyProfileQuery(currentUser?.id);
	const [updateProfile, {isLoading: updatingProfile}] = useUpdateMyProfileMutation();
	const [DEFAULT_SHIPPING_COST, setShippingCost] = useState<number | null>(null);
	const [onlinePaymentSelected, setOnlinePaymentSelected] = useState(false);
	const router = useRouter();
	useEffect(() => {
		const storedValue = localStorage.getItem('deliveryOption');
		setShippingCost(Number(storedValue));
	}, []);

	// get localstorage delivery option
	const {cartItems} = useCart();

	const checkIfPlaceOrderShouldBeDisabled = () => {
		if (!userData?.name || !userData?.email || !userData?.phone || !userData?.address) {
			toast.error('Please fill in all billing details before placing the order.');
		} else handlePayment();
	};
	const handleInputChange = (data: FieldValues) => {
		catchAsync(async () => {
			await updateProfile({
				id: userData?.id,
				password_hash: userData?.password_hash,
				name: data.name,
				email: data.email,
				phone: data.phone,
				address: data.address,
			}).unwrap();
		});
	};

	const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
	const shippingCost = DEFAULT_SHIPPING_COST || 0;
	const total = subtotal + shippingCost;

	const [showCoupon, setShowCoupon] = useState(false);
	const toggleCouponInput = () => {
		setShowCoupon((prev) => !prev);
	};
	const [loading, setLoading] = useState(false);
	const handlePayment = async () => {
		setLoading(true);
		try {
			const res = await fetch('/api/payment/', {
				method: 'POST',
				headers: {'Content-Type': 'application/json'},
				body: JSON.stringify({
					amount: total,
					currency: 'BDT',
					customerName: userData?.name,
					customerEmail: userData?.email,
					customerPhone: userData?.phone,
					customerAddress: userData?.address,
				}),
			});

			const data = await res.json();
			if (data.GatewayPageURL) {
				window.location.href = data.GatewayPageURL; // redirect to SSLCommerz checkout
			} else {
				console.error('Payment initiation failed', data);
			}
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
		}
	};

	// Cash on delivery function
	const caseOnDelivery = () => {
		if (!userData.id || !userData.name || !userData.email || !userData.phone || !userData.address) {
			toast.error('Please fill in all billing details before placing the order.');
			return;
		}
		if (!onlinePaymentSelected) {
			// Handle cash on delivery case
			toast.success('Order placed successfully! Please prepare the payment upon delivery.');
			localStorage.removeItem('cart');
			window.location.href = '/account';
		}
	};

	if (isLoading) return <MainLoader />;
	return (
		<div className="checkout-area rts-section-gap">
			<div className="container">
				<div className="row">
					{/* Left: Billing Details */}
					<div className="col-lg-8 pr--40 order-1 order-xl-1">
						{/* Billing Form */}
						<div className="rts-billing-details-area">
							<h3 className="title">Billing Details</h3>
							<ZForm onSubmit={handleInputChange} defaultValues={userData}>
								<div className="single-input">
									<label>Name</label>
									<ZInput name="name" type="text" label="Your Name" />
								</div>

								<div className="single-input">
									<label>Email</label>
									<ZInput name="email" type="email" label="Your Email" />
								</div>
								<div className="single-input">
									<label>Phone</label>
									<ZInput name="phone" type="tel" label="Your Phone" />
								</div>
								<div className="single-input">
									<label>Address</label>
									<ZInput name="address" type="text" label="Your Address" />
								</div>
								<button
									type="submit"
									className="rts-btn btn-primary mb-5 mb-md-0"
									onClick={toggleCouponInput}
								>
									Update Details
								</button>
							</ZForm>
						</div>
					</div>

					{/* Right: Order Summary */}
					<div className="col-lg-4 order-2 order-xl-2">
						<h3 className="title-checkout">Your Order</h3>
						<div className="right-card-sidebar-checkout">
							<div className="top-wrapper">
								<div className="product">Products</div>
								<div className="price">Price</div>
							</div>

							{cartItems.length === 0 ? (
								<p>Your cart is empty.</p>
							) : (
								cartItems.map((item) => (
									<div className="single-shop-list" key={item.id}>
										<div className="left-area">
											<img
												src={item.image}
												alt={item.title}
												style={{
													borderRadius: '8px',
													objectFit: 'cover',
													width: '50px',
													height: '50px',
												}}
											/>
											<span className="title">
												{item.title} × {item.quantity}
											</span>
										</div>
										<span className="price " style={{width: '80px', textAlign: 'right'}}>
											{item.price * item.quantity} ৳
										</span>
									</div>
								))
							)}

							<div className="single-shop-list">
								<div className="left-area">
									<span>Subtotal</span>
								</div>
								<span className="price">{subtotal + ' ৳'}</span>
							</div>

							<div className="single-shop-list">
								<div className="left-area">
									<span>Shipping</span>
								</div>
								<span className="price">{shippingCost} ৳</span>
							</div>

							<div className="single-shop-list">
								<div className="left-area">
									<span style={{fontWeight: 600, color: '#2C3C28'}}>Total Price:</span>
								</div>
								<span className="price" style={{color: '#629D23'}}>
									{total} ৳
								</span>
							</div>

							{/* Payment methods */}
							<div className="cottom-cart-right-area">
								<ul>
									<li onClick={() => setOnlinePaymentSelected(false)}>
										<input
											type="radio"
											id="cod"
											name="payment"
											checked={!onlinePaymentSelected}
											onChange={() => setOnlinePaymentSelected(false)}
										/>
										<label htmlFor="cod">Cash On Delivery</label>
									</li>
									<li onClick={() => setOnlinePaymentSelected(true)}>
										<input
											type="radio"
											id="online"
											name="payment"
											checked={onlinePaymentSelected}
											onChange={() => setOnlinePaymentSelected(true)}
										/>
										<label htmlFor="online">Online Payment</label>
									</li>
								</ul>

								{onlinePaymentSelected ? (
									<button
										type="submit"
										className="rts-btn btn-primary"
										onClick={checkIfPlaceOrderShouldBeDisabled}
									>
										Place Order
									</button>
								) : (
									<button
										onClick={() => caseOnDelivery()}
										type="submit"
										className="rts-btn btn-primary"
									>
										Place Order
									</button>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
