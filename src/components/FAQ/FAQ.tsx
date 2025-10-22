import {useState} from 'react';

// Sample JSON data - you can replace this with your actual data source
export const faqData = [
	{
		title: 'Zafran Whitening Face Wash',
		items: [
			{
				question: 'এটা কী সব ধরনের স্কিনে ব্যাবহার করা যাবে?',
				answer:
					'হ্যাঁ, এটা তৈলাক্ত, শুষ্ক, কম্বিনেশন, সব ধরনের স্কিনে ব্যবহার করা যাবে। সংবেদনশীল ত্বকের জন্যও নিরাপদ।',
			},
			{
				question: 'ব্রণ আর দাগ কি সত্যি কমায়?',
				answer:
					'হ্যাঁ, এতে থাকা জাফরানের নির্যাস, কজিক অ্যাসিড এবং এজেলিক অ্যাসিড ব্রণ কমাতে ও দাগ হালকা করতে সাহায্য করে।',
			},
			{
				question: 'কতদিন ব্যবহার করলে ফল পাওয়া যাবে?',
				answer: 'নিয়মিত ব্যবহার করলে কয়েক সপ্তাহের মধ্যেই পরিবর্তন বুঝতে পারবেন।',
			},
			{
				question: 'ছেলেরা কি ব্যবহার করতে পারে?',
				answer: 'অবশ্যই ছেলে-মেয়ে উভয়ের জন্য উপযুক্ত।',
			},
		],
	},
	{
		title: 'Zafran Lightening Lip Balm',
		items: [
			{
				question: 'এই লিপ বাম কি সত্যি ঠোঁট গোলাপি ও স্মুথ করে?',
				answer:
					'হ্যাঁ, নিয়মিত ব্যবহার করলে ঠোঁটের ডার্কস্পট কমে যায় এবং ঠোঁট স্বাভাবিকভাবে গোলাপি ও কোমল হয়।',
			},
			{
				question: 'দিনে কয়বার ব্যবহার করা ভালো?',
				answer: 'দিনে ২–৩ বার ব্যবহার করলে সর্বোত্তম ফলাফল পাওয়া যায়।',
			},
			{
				question: 'স্মোকিং এর কারণে ঠোঁট কালো হলে কি দূর হবে?',
				answer: 'হ্যাঁ, নিয়মিত ব্যবহারে ডার্কস্পট ও কালো ভাব ধীরে ধীরে কমে যাবে।',
			},
		],
	},
	{
		title: 'Zafran Face Skin Therapy (Cream)',
		items: [
			{
				question: 'এই ক্রিম কি সব ধরনের ত্বকে ব্যবহার করা যাবে?',
				answer:
					'হ্যাঁ, এটি সম্পূর্ণ হারবাল ও সেফ ফর্মুলায় তৈরি, তাই সব ধরনের ত্বকে ব্যবহার করা যায়।',
			},
			{
				question: 'কোনো সাইড ইফেক্ট আছে কি?',
				answer: 'না, যেহেতু এটি হারবাল ফর্মুলায় তৈরি, তাই এর কোনো সাইড ইফেক্ট নেই।',
			},
			{
				question: 'এই ক্রিমটি কখন ব্যবহার করতে হয়?',
				answer:
					'রাতে ব্যবহার করা উত্তম। ব্যবহারের আগে মুখ ভালোভাবে পরিষ্কার করে নিন এবং দিনে সানস্ক্রিন ব্যবহার করুন।',
			},
		],
	},
	{
		title: 'Zafran Advanced Whitening Serum',
		items: [
			{
				question: 'এই সিরাম কি সত্যি স্কিন ফর্সা করে?',
				answer:
					'হ্যাঁ, এতে থাকা ৪ ধরনের উচ্চমানের অ্যাকটিভ উপাদান ত্বক উজ্জ্বল ও দাগমুক্ত করতে সাহায্য করে।',
			},
			{
				question: 'কতদিন পর ফলাফল পাওয়া যাবে?',
				answer: '২–৩ সপ্তাহ পর পরিবর্তন দেখা যাবে, তবে স্থায়ী ফলাফলের জন্য নিয়মিত ব্যবহার জরুরি।',
			},
			{
				question: 'সাইড ইফেক্ট আছে কি?',
				answer: 'না, এটি সম্পূর্ণ হারবাল ও অর্গানিক ফর্মুলায় তৈরি, তাই সাইড ইফেক্ট নেই।',
			},
		],
	},
	{
		title: 'Zafran Soap',
		items: [
			{
				question: 'সব ধরনের ত্বকে ব্যবহার করা যাবে?',
				answer:
					'হ্যাঁ, সব ধরনের ত্বকের জন্য উপযুক্ত। অতিরিক্ত সেনসিটিভ স্কিন হলে আগে টেস্ট করে নিন।',
			},
			{
				question: 'মুখ ও শরীর—কোথায় ব্যবহার করা যাবে?',
				answer: 'এটি মুখ ও পুরো শরীরে ব্যবহার করা যাবে।',
			},
			{
				question: 'প্রতিদিন কয়বার ব্যবহার করতে হবে?',
				answer: 'প্রতিদিন সকাল ও রাতে ২ বার ব্যবহার করা ভালো।',
			},
			{
				question: 'গর্ভবতী বা স্তন্যদানকারী মায়েরা ব্যবহার করতে পারবে?',
				answer: 'হ্যাঁ, তবে প্রয়োজনে ডাক্তারের পরামর্শ নিতে পারেন।',
			},
			{
				question: 'এটি কি স্কিন ফর্সা করে?',
				answer: 'এটি ব্রণ ও দাগ কমায় এবং ত্বকের উজ্জ্বলতা বৃদ্ধি করে।',
			},
			{
				question: 'শুষ্ক ত্বকে ব্যবহার করা যাবে?',
				answer: 'হ্যাঁ, তবে ব্যবহার শেষে ময়েশ্চারাইজার লাগালে আরও ভালো ফল পাবেন।',
			},
		],
	},
	{
		title: 'Zafran Moringa & Bhringraj Conditioner',
		items: [
			{
				question: 'চুল পড়া কমায়?',
				answer: 'হ্যাঁ, মরিঙ্গা ও ভৃঙ্গরাজ চুলের গোড়া মজবুত করে এবং চুল পড়া কমায়।',
			},
			{
				question: 'কিভাবে ব্যবহার করতে হবে?',
				answer: 'শ্যাম্পুর পর ভেজা চুলে লাগিয়ে ২–৩ মিনিট পরে ধুয়ে ফেলতে হবে।',
			},
			{
				question: 'এটা কি খুশকি দূর করে?',
				answer: 'হ্যাঁ, এতে থাকা হারবাল উপাদান খুশকি নিয়ন্ত্রণে সাহায্য করে।',
			},
			{
				question: 'কতদিন ব্যবহার করলে ফল পাওয়া যাবে?',
				answer: '২–৩ সপ্তাহ নিয়মিত ব্যবহার করলে ফল বুঝতে পারবেন।',
			},
			{
				question: 'চুল লম্বা করে?',
				answer: 'হ্যাঁ, এটি চুল লম্বা করতে এবং নতুন চুল গজাতে সহায়তা করে।',
			},
			{
				question: 'সাইড ইফেক্ট আছে কি?',
				answer: 'না, এটি হারবাল ফর্মুলায় তৈরি, ক্ষতিকর কেমিক্যাল নেই।',
			},
			{
				question: 'ছেলেরা ব্যবহার করতে পারবে?',
				answer: 'হ্যাঁ, ছেলে-মেয়ে সবার জন্য উপযোগী।',
			},
		],
	},
	{
		title: 'How to Identify Original Zafran Product',
		items: [
			{
				question: 'আসল Zafran Product চিনবেন কীভাবে?',
				answer:
					'হোলোগ্রাফিক ল্যামিনেশন, BSTI স্ক্যানার কোড, এবং হোলোগ্রাম স্টিকার দেখে যাচাই করুন।',
			},
			{
				question: 'অরিজিনাল কে তৈরি করে?',
				answer: 'Bangladesh-এ Zafran ব্র্যান্ডের আসল পণ্য তৈরি করে M.I. Enterprise।',
			},
			{
				question: 'কাস্টমার কেয়ার নম্বর কী?',
				answer: '০১৯-০৫০৫০৫০৫ — নিশ্চিত হওয়ার জন্য প্রোডাক্টের ছবি পাঠিয়ে যাচাই করতে পারবেন।',
			},
		],
	},
];

const FAQ = () => {
	const [activeId, setActiveId] = useState<number | null>(null);

	const toggleAccordion = (id: number) => {
		setActiveId(id === activeId ? null : id);
	};

	return (
		<div className="container">
			<div className="accordion-container">
				{faqData.map((product, index) => (
					<div key={index} className="accordion-item">
						<button
							className={`accordion-header ${activeId === index ? 'active' : ''}`}
							onClick={() => toggleAccordion(index)}
						>
							{product.title}
							<span className="icon">{activeId === index ? '-' : '+'}</span>
						</button>

						<div className={`accordion-content  ${activeId === index ? 'open' : ''}`}>
							{product.items.map((item, i) => (
								<div key={i} className="faq-item">
									<p className="question">
										<strong>Q:</strong> {item.question}
									</p>
									<p className="answer">
										<strong>A:</strong> {item.answer}
									</p>
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default FAQ;
