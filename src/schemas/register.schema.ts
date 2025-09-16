import {z} from 'zod';

export const registerSchema = z.object({
	name: z
		.string('Name is required')
		.min(2, 'Name is required')
		.max(100, 'Name must be under 100 characters'),
	email: z.string().email('Invalid email address'),
	phone: z.string().min(10, 'Phone number too short').max(15, 'Phone number too long'),
	password: z
		.string()
		.min(6, 'Password must be at least 6 characters')
		.max(100, 'Password too long'),
});
