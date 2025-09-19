'use client';

import {useGetAllProductsQuery} from '@/redux/features/product/productApi';
import Link from 'next/link';
import React, {useState, useRef, useEffect} from 'react';
import DataTable, {TableColumn} from 'react-data-table-component';

interface Product {
	id: number;
	name: string;
	original_price: string;
	image1: string;
}

const ProductTable = () => {
	// Get all product data from database
	const {data: productsData, isLoading, isError} = useGetAllProductsQuery('');

	const [products, setProducts] = useState<Product[]>([]);
	const [filterText, setFilterText] = useState('');

	// Update products state when productsData changes
	useEffect(() => {
		if (productsData && Array.isArray(productsData)) {
			setProducts(productsData);
		}
	}, [productsData]);

	const handleDelete = (id: number) => {
		const updatedProducts = products.filter((product) => product.id !== id);
		setProducts(updatedProducts);
	};

	const columns: TableColumn<Product>[] = [
		{
			name: 'Product Name',
			selector: (row) => row.name,
			cell: (row) => (
				<div className="item-image-and-name editable">
					<img
						src={row.image1}
						alt="grocery"
						style={{width: '80px', height: '80px', objectFit: 'cover'}}
					/>

					<p>{row.name}</p>
				</div>
			),
		},

		{
			name: 'Price',

			selector: (row) => parseFloat(row.original_price).toFixed(2).split('.')[0],
			cell: (row) => (
				<>
					<span style={{fontWeight: 'bold', fontSize: '16px'}}>
						{parseFloat(row.original_price).toFixed(2).split('.')[0]}
					</span>
					৳
				</>
			),
		},
		{
			name: 'Action',
			cell: (row) => (
				<>
					<button
						className="edit-button btn btn-primary me-3 "
						style={{height: '36px', width: '100px', fontSize: '14px'}}
					>
						Edit{' '}
					</button>
					<button
						className="delete-button btn btn-danger"
						style={{height: '36px', width: '100px', fontSize: '14px'}}
					>
						Delete{' '}
					</button>
				</>
			),
		},
	];

	const filteredItems = products.filter((item) =>
		item.name.toLowerCase().includes(filterText.toLowerCase()),
	);

	if (isLoading) {
		return <div>Loading products...</div>;
	}

	if (isError) {
		return <div>Error loading products.</div>;
	}

	return (
		<div className="body-root-inner">
			<div className="transection">
				<div className="title-right-actioin-btn-wrapper-product-list">
					<h3 className="title">Product</h3>
					<div className="button-wrapper">
						<Link href="/dashboard/add-product">
							<button className="rts-btn btn-primary">+ Add Product</button>
						</Link>
					</div>
				</div>
				<div className="product-top-filter-area-l">
					<div className="left-area-button-fiulter">
						<div className="signle-product-single-button">
							<span>All {products.length}</span>
						</div>
					</div>
					<div className="right-area-search">
						<input
							type="text"
							placeholder="Search..."
							value={filterText}
							onChange={(e) => setFilterText(e.target.value)}
						/>
					</div>
				</div>
				<div className="vendor-list-main-wrapper product-wrapper">
					<div className="table-responsive">
						<DataTable columns={columns} data={filteredItems} noDataComponent="No products found" />
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProductTable;
