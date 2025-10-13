'use client';

import {selectLanguage} from '@/redux/features/language/languageSlice';
import {useAppSelector} from '@/redux/hooks';
import Link from 'next/link';
import {useEffect} from 'react';

const page = () => {
	const language = useAppSelector(selectLanguage);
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
				<h1 className="text-success">
					{language === 'en' ? '🎉 Payment Successful!' : '🎉 পেমেন্ট সফল!'}
				</h1>

				<p className="mt-3">
					{language === 'en'
						? 'Thank you for your payment. Your transaction was completed successfully.'
						: 'আপনার পেমেন্টের জন্য ধন্যবাদ। আপনার লেনদেন সফলভাবে সম্পন্ন হয়েছে।'}
				</p>
				<Link href="/" className="btn btn-success mt-3">
					{language === 'en' ? 'Go Back Home' : 'ফিরে যান'}
				</Link>
			</div>
		</div>
	);
};

export default page;
