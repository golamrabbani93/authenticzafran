import {NextResponse} from 'next/server';

export async function POST(req: Request) {
	try {
		const body = await req.json();
		const url = req.headers.get('origin');
		// Required data
		const data = {
			store_id: process.env.NEXT_PUBLIC_SSLCOMMERZ_STORE_ID, // put your sandbox store id in .env
			store_passwd: process.env.NEXT_PUBLIC_SSLCOMMERZ_STORE_PASSWORD, // put your sandbox store password in .env
			total_amount: body.amount || '100',
			currency: 'BDT',
			tran_id: 'TEST_' + Date.now(), // unique transaction ID
			success_url: `${url}/api/success?tran_id=test_${Date.now()}`,
			fail_url: `${url}/api/failed?tran_id=test_${Date.now()}`,
			cancel_url: `${url}/api/failed?tran_id=test_${Date.now()}`,

			// Customer info
			cus_name: body.name || 'Test Customer',
			cus_email: body.email || 'test@test.com',
			cus_add1: body.address || 'Dhaka City',
			cus_city: 'Dhaka City',
			cus_postcode: '1200 ',
			cus_country: 'Bangladesh',
			cus_phone: body.phone || '01711111111',

			// Product info
			shipping_method: 'NO',
			product_name: body.product || 'Test Product',
			product_category: 'Electronic',
			product_profile: 'general',
		};

		// Send request to SSLCommerz
		const response = await fetch('https://sandbox.sslcommerz.com/gwprocess/v4/api.php', {
			method: 'POST',
			headers: {'Content-Type': 'application/x-www-form-urlencoded'},
			body: new URLSearchParams(data as any).toString(),
		});

		const result = await response.json();

		if (result?.status === 'FAILED') {
			console.error('SSLCommerz Payment Failed:', result);
			return NextResponse.json({error: result}, {status: 400});
		}

		return NextResponse.json(result);
	} catch (error) {
		console.error('SSLCommerz Init Error:', error);
		return NextResponse.json({error: 'Something went wrong'}, {status: 500});
	}
}
