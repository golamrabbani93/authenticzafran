'use client';

import Link from 'next/link';
import {useEffect} from 'react';

const page = () => {
	const clearCart = () => {
		if (typeof window !== 'undefined') {
			localStorage.removeItem('cart');
		}
	};
	useEffect(() => {
		clearCart();
	}, []);

	return (
		<div className="container text-center mt-5 conformation">
			<div className="card shadow-lg p-4 border-success">
				<h1 className="text-success">🎉 Payment Successful!</h1>

				<p className="mt-3">
					Thank you for your payment. Your transaction was completed successfully.
				</p>
				<Link href="/" className="btn btn-success mt-3">
					Go Back Home
				</Link>
			</div>
		</div>
	);
};

export default page;
