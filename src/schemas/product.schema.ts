import {z} from 'zod';

export const productSchema = z.object({
	name: z
		.string('Product English name is required')
		.min(2, 'Product English name must be at least 2 characters')
		.max(100, 'Product English name must be under 100 characters'),
	original_price: z.string().min(1, 'Original price is required'),
	type: z.string().min(1, 'Product type is required'),
	weight: z.string().min(1, 'Product weight is required'),
	description: z
		.string()
		.min(10, 'Product description must be at least 10 characters')
		.max(1000, 'Product description must be under 1000 characters'),
	b_name: z
		.string('Product Bangla name is required')
		.min(2, 'Product Bangla name must be at least 2 characters')
		.max(100, 'Product Bangla name must be under 100 characters'),
	b_description: z
		.string()
		.min(10, 'Product Bangla description must be at least 10 characters')
		.max(1000, 'Product Bangla description must be under 1000 characters'),
});
