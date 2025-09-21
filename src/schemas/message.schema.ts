import {z} from 'zod';

export const messageSchema = z.object({
	name: z
		.string('Name is required')
		.min(2, 'Name is required')
		.max(100, 'Name must be under 100 characters'),
	email: z.string().email('Invalid email address'),
	subject: z
		.string()
		.min(2, 'Subject is required')
		.max(100, 'Subject must be under 100 characters'),
	message: z
		.string('message is required')
		.min(2, 'message is required')
		.max(1000, 'Message is too long'),
});
