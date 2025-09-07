'use client';

import Link from 'next/link';
import {useState, useEffect} from 'react';
import ProductDetails from '@/components/modal/ProductDetails';
import {useCart} from '@/components/header/CartContext';
import {useWishlist} from '@/components/header/WishlistContext';
import {useCompare} from '@/components/header/CompareContext';
import {toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface IProduct {
	name: string;
	slug: string;
	offer: string;
	discountPrice: number;
	originalPrice: number;
	image: string;
	weight: string;
}

const BlogGridMain = ({product}: {product: IProduct}) => {
	const {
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

	const {addToCart} = useCart();
	const {addToWishlist} = useWishlist();
	const {addToCompare} = useCompare();

	const [added, setAdded] = useState(false);
	const [wishlisted, setWishlisted] = useState(false);

	const handleAdd = () => {
		addToCart({
			id: Date.now(),
			image: `/assets/images/grocery/${ProductImage}`,
			title: ProductTitle ?? 'Default Product Title',
			price: parseFloat(Price ?? 0),
			quantity: 1,
			active: true,
		});
		setAdded(true);
		setTimeout(() => setAdded(false), 5000);
	};

	const handleWishlist = () => {
		addToWishlist({
			id: Date.now(),
			image: `/assets/images/grocery/${ProductImage}`,
			title: ProductTitle ?? 'Default Product Title',
			price: parseFloat(Price ?? '0'),
			quantity: 1,
		});
		setWishlisted(true);
		setTimeout(() => setWishlisted(false), 3000);
	};

	const handleCompare = () => {
		addToCompare({
			image: `/assets/images/grocery/${ProductImage}`,
			name: ProductTitle ?? 'Default Product Title',
			price: Price ?? '0',
			description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
			rating: 5,
			ratingCount: 25,
			weight: '500g',
			inStock: true,
		});
	};

	useEffect(() => {
		const handleQuantityClick = (e: Event) => {
			const button = e.currentTarget as HTMLElement;
			const parent = button.closest('.quantity-edit') as HTMLElement | null;
			if (!parent) return;

			const input = parent.querySelector('.input') as HTMLInputElement | null;
			const addToCart = parent.querySelector('a.add-to-cart') as HTMLElement | null;
			if (!input) return;

			let oldValue = parseInt(input.value || '1', 10);
			let newVal = oldValue;

			if (button.classList.contains('plus')) {
				newVal = oldValue + 1;
			} else if (button.classList.contains('minus')) {
				newVal = oldValue > 1 ? oldValue - 1 : 1;
			}

			input.value = newVal.toString();
			if (addToCart) {
				addToCart.setAttribute('data-quantity', newVal.toString());
			}
		};

		const buttons = document.querySelectorAll('.quantity-edit .button');
		buttons.forEach((button) => {
			button.removeEventListener('click', handleQuantityClick);
			button.addEventListener('click', handleQuantityClick);
		});

		return () => {
			buttons.forEach((button) => {
				button.removeEventListener('click', handleQuantityClick);
			});
		};
	}, []);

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
				<span className="availability">{weight} Pack</span>
				<div className="price-area">
					{Price > 0 ? (
						<>
							<span className="current">{`TK:${Price}`}</span>
							<div className="previous">{`TK:${originalPrice}`}</div>
						</>
					) : (
						<div className="current">{`TK:${originalPrice}`}</div>
					)}
				</div>

				<div className="cart-counter-action">
					<div className="quantity-edit">
						<input type="text" className="input" defaultValue={1} />
						<div className="button-wrapper-action">
							<button className="button minus">
								<i className="fa-regular fa-chevron-down" />
							</button>
							<button className="button plus">
								+<i className="fa-regular fa-chevron-up" />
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
			<ProductDetails
				show={activeModal === 'two'}
				handleClose={handleClose}
				productImage={`/assets/images/grocery/${ProductImage}`}
				productTitle={ProductTitle ?? 'Default Product Title'}
				productPrice={Price ?? '0'}
			/>
		</>
	);
};

export default BlogGridMain;
