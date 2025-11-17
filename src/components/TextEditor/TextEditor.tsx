'use client';

import dynamic from 'next/dynamic';
import 'react-quill-new/dist/quill.snow.css';

interface TextEditorProps {
	value: string;
	onChange: (value: string) => void;
}

// 🚀 Dynamically import to avoid "document is not defined"
const ReactQuill = dynamic(() => import('react-quill-new'), {
	ssr: false,
});

const TextEditor = ({value, onChange}: TextEditorProps) => {
	const modules = {
		toolbar: [
			[{header: [1, 2, false]}],
			['bold', 'italic', 'underline', 'strike', 'blockquote'],
			[{list: 'ordered'}, {list: 'bullet'}, {indent: '-1'}, {indent: '+1'}],
			['link', 'image'],
			['clean'],
		],
	};

	return (
		<div>
			<ReactQuill
				theme="snow"
				value={value}
				onChange={onChange}
				placeholder="Start typing..."
				modules={modules}
			/>
		</div>
	);
};

export default TextEditor;
