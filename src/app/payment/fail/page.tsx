'use client';

export default function FailedPage() {
	return (
		<div className="container text-center mt-5 conformation">
			<div className="card shadow-lg p-4 border-danger">
				<h1 className="text-danger">❌ Payment Failed</h1>
				<p className="mt-3">
					Unfortunately, your transaction could not be completed. Please try again.
				</p>
				<a href="/" className="btn btn-danger mt-3">
					Try Again
				</a>
			</div>
		</div>
	);
}
