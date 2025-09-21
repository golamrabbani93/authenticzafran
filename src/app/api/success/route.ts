import {NextRequest, NextResponse} from 'next/server';

export async function POST(req: NextRequest) {
	try {
		// get the query parameters
		const {searchParams} = new URL(req.url);
		const tran_id = searchParams.get('tran_id');
		const id = searchParams.get('id');
		const amount = searchParams.get('amount');
		const name = searchParams.get('name');
		const email = searchParams.get('email');
		const phone = searchParams.get('phone');
		const address = searchParams.get('address');
		const product = searchParams.get('product');
		const provider = searchParams.get('provider');
		//update order in database here
		const res = await fetch('https://fitback.shop/zafran1Order/new', {
			method: 'POST',
			headers: {'Content-Type': 'application/json'},
			body: JSON.stringify({
				user_id: id,
				customer_email: email,
				customer_name: name,
				payment_amount: amount,
				total_amount: amount, //60 is shipping cost
				customer_phone: phone,
				delivery_address: address,
				items_data: JSON.parse(decodeURIComponent(product || '[]')),
				order_status: 'pending',
				transaction_id: tran_id,
				payment_status: 'paid',
				paid_at: new Date().toISOString(),
				payment_method: 'sslcommerz',
				provider: provider,
			}),
		});
		const data = await res.json();
		// Redirect to success page
		if (data?.id) {
			return NextResponse.redirect(new URL('/payment/success', req.url), 303);
		} else {
			return NextResponse.redirect(new URL('/payment/failed', req.url), 303);
		}
	} catch (error) {
		console.log(error);
	}
}
