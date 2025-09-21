export interface IProduct {
	id: number;
	name: string;
	slug: string;
	offer?: string;
	discount_price?: any;
	original_price: string;
	image1?: string;
	image2?: string;
	image3?: any;
	image4?: any;
	image5?: any;
	video_link_list?: any[];
	weight: string;
	category?: string;
	type: string;
	product_details?: string;
	description: string;
	reviews?: any[];
	system_date?: string;
}
