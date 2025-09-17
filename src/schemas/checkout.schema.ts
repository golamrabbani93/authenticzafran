import {z} from 'zod';

export const checkoutSchema = z.object({
	name: z
		.string('Name is required')
		.min(2, 'Name is required')
		.max(100, 'Name must be under 100 characters'),
	email: z.string('email is required').email('Invalid email address'),
	phone: z
		.string('phone is required')
		.min(10, 'Phone number too short')
		.max(15, 'Phone number too long'),
	address: z
		.string('address is required')
		.min(5, 'Address is required')
		.max(200, 'Address must be under 200 characters'),
});
