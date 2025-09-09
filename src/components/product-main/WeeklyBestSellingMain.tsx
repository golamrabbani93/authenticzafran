'use client';

import Link from 'next/link';
import {useState, useEffect} from 'react';
import ProductDetails from '@/components/modal/ProductDetails';
import {useCart} from '@/components/header/CartContext';
import {useWishlist} from '@/components/header/WishlistContext';
import {toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface IProduct {
	id: number;
	name: string;
	slug: string;
	offer: string;
	discountPrice: number;
	originalPrice: number;
	image: string;
	weight: string;
}

const BlogGridMain = ({product}: {product: IProduct}) => {
	if (!product) {
		return null;
	}
	const {
		id,
		name: ProductTitle,
		slug: Slug,
		discountPrice: Price,
		image: ProductImage,
		originalPrice,
		weight,
		offer,
	} = product;
	type ModalType = 'one' | 'two' | 'three' | null;
	const [activeModal, setActiveModal] = useState<ModalType>(null);
	const handleClose = () => setActiveModal(null);
	const [quantity, setQuantity] = useState(1);

	const {addToCart} = useCart();
	const {addToWishlist} = useWishlist();
	const [added, setAdded] = useState(false);
	const [wishlisted, setWishlisted] = useState(false);

	const handleAdd = () => {
		addToCart({
			id,
			image: ProductImage,
			title: ProductTitle ?? 'Default Product Title',
			price: Price > 0 ? Price : originalPrice,
			quantity: quantity,
			active: true,
		});
		setAdded(true);
		setQuantity(1);
		setTimeout(() => setAdded(false), 5000);
	};

	const handleWishlist = () => {
		addToWishlist({
			id: id,
			image: ProductImage,
			title: ProductTitle ?? 'Default Product Title',
			price: Price > 0 ? Price : originalPrice,
			quantity: quantity,
		});
		setWishlisted(true);
		setQuantity(1);
		setTimeout(() => setWishlisted(false), 3000);
	};

	const addcart = () => toast('Successfully Add To Cart !');
	const wishList = () => toast('Successfully Add To Wishlist !');

	return (
		<>
			<div className="image-and-action-area-wrapper">
				<Link href={`/shop/${Slug}`} className="thumbnail-preview">
					{offer && (
						<div className="badge">
							<span>
								{offer} <br />
								Off
							</span>
							<i className="fa-solid fa-bookmark" />
						</div>
					)}
					<img src={`${ProductImage}`} alt="grocery" />
				</Link>
				<div className="action-share-option">
					<span
						className="single-action openuptip message-show-action"
						data-flow="up"
						title="Add To Wishlist"
						onClick={() => {
							handleWishlist();
							wishList();
						}}
					>
						<i className="fa-light fa-heart" />
					</span>
					<span
						className="single-action openuptip cta-quickview product-details-popup-btn ms-1"
						data-flow="up"
						title="Quick View"
						onClick={() => setActiveModal('two')}
					>
						<i className="fa-regular fa-eye" />
					</span>
				</div>
			</div>

			<div className="body-content">
				<a href={`/shop/${Slug}`}>
					<h4 className="title">{ProductTitle ?? 'How to growing your business'}</h4>
				</a>
				{/* <span className="availability">{weight} Pack</span> */}
				<div className="price-area">
					{Price > 0 ? (
						<>
							<span className="current">
								{`${Price}`}
								<span className="tk">TK</span>
							</span>
							<div className="previous">
								{`${originalPrice}`}
								<span className="tk">TK</span>
							</div>
						</>
					) : (
						<div className="current">
							{`${originalPrice}`} <span className="tk">TK</span>
						</div>
					)}
				</div>

				<div className="cart-counter-action">
					<div className="quantity-edit">
						<input
							type="text"
							className="input"
							value={quantity}
							onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
						/>
						<div className="button-wrapper-action  ">
							<button
								className="button minus border-0"
								onClick={() => setQuantity((prev) => Math.max(prev - 1, 1))}
							>
								<i className="fa-regular fa-chevron-down border-0" />
							</button>
							<button
								className="button plus border-0"
								onClick={() => setQuantity((prev) => prev + 1)}
							>
								+<i className="fa-regular fa-chevron-up border-0" />
							</button>
						</div>
					</div>
					<button
						className="rts-btn btn-primary add-to-card radious-sm with-icon border "
						onClick={(e) => {
							e.preventDefault();
							handleAdd();
							addcart();
						}}
					>
						<div className="btn-text">{added ? 'Added' : 'Add'}</div>
						<div className="arrow-icon">
							<i className={added ? 'fa-solid fa-check' : 'fa-regular fa-cart-shopping'} />
						</div>
						<div className="arrow-icon">
							<i className={added ? 'fa-solid fa-check' : 'fa-regular fa-cart-shopping'} />
						</div>
					</button>
				</div>
			</div>

			{/* <CompareModal show={activeModal === 'one'} handleClose={handleClose} /> */}
			{/* <ProductDetails
				show={activeModal === 'two'}
				handleClose={handleClose}
				productImage={`${ProductImage}`}
				productTitle={ProductTitle ?? 'Default Product Title'}
				productPrice={Price ?? '0'}
			/> */}
		</>
	);
};

export default BlogGridMain;
