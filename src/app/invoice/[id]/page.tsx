import Invoice from '@/components/invoice/Invoice';
import HeaderFive from '@/components/header/HeaderFive';
import FooterThree from '@/components/footer/FooterThree';

export default async function InvoicePage({params}: {params: Promise<{id: string}>}) {
	const {id} = await params;
	return (
		<div>
			<HeaderFive />
			<Invoice id={id} />
			<FooterThree />
		</div>
	);
}
