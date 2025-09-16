import {SignJWT, type JWTPayload} from 'jose';

//make token from jwt

const secretKey = new TextEncoder().encode(process.env.NEXT_PUBLIC_JWT_SECRET); // Replace with your actual secret key

const getToken = async (userdata: JWTPayload) => {
	const token = await new SignJWT({
		name: userdata.name,
		email: userdata.email,
		id: userdata.id,
		role: userdata.role,
	})
		.setProtectedHeader({alg: 'HS256'})
		.setExpirationTime('1h')
		.sign(secretKey);

	return token;
};

export default getToken;
