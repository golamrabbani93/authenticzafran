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

export default function CheckOutMain() {
	const currentUser = useAppSelector(selectUser);
	const {data: userData, isLoading} = useGetMyProfileQuery(currentUser?.id);
	const [updateProfile, {isLoading: updatingProfile}] = useUpdateMyProfileMutation();
	const [DEFAULT_SHIPPING_COST, setShippingCost] = useState<number | null>(null);

	useEffect(() => {
		const storedValue = localStorage.getItem('deliveryOption');
		setShippingCost(Number(storedValue));
	}, []);

	// get localstorage delivery option
	const {cartItems} = useCart();

	const checkIfPlaceOrderShouldBeDisabled = () => {
		if (!userData?.name || !userData?.email || !userData?.phone || !userData?.address) {
			toast.error('Please fill in all billing details before placing the order.');
		}
	};
	const handleInputChange = (data: FieldValues) => {
		catchAsync(async () => {
			const result = await updateProfile({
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
								<button type="submit" className="rts-btn btn-primary" onClick={toggleCouponInput}>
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
									<li>
										<input type="radio" id="bank" name="payment" />
										<label htmlFor="bank">Direct Bank Transfer</label>
									</li>
									<li>
										<input type="radio" id="check" name="payment" />
										<label htmlFor="check">Check Payments</label>
									</li>
									<li>
										<input type="radio" id="cod" name="payment" />
										<label htmlFor="cod">Cash On Delivery</label>
									</li>
									<li>
										<input type="radio" id="paypal" name="payment" />
										<label htmlFor="paypal">Paypal</label>
									</li>
								</ul>
								<div className="single-category mb--30">
									<input id="terms" type="checkbox" required />
									<label htmlFor="terms"> I have read and agree to terms and conditions *</label>
								</div>
								<button
									type="submit"
									className="rts-btn btn-primary"
									onClick={checkIfPlaceOrderShouldBeDisabled}
								>
									Place Order
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
