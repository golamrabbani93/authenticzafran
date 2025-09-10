'use client';

import {useState} from 'react';
import Modal from 'react-bootstrap/Modal';
import {useCart} from '@/components/header/CartContext';
import {ToastContainer, toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface ModalProps {
	show: boolean;
	handleClose: () => void;
	product: any;
}

const ProductDetails: React.FC<ModalProps> = ({show, handleClose, product}) => {
	const {
		id,
		name: ProductTitle,
		slug: Slug,
		discountPrice: Price,
		image: ProductImage,
		originalPrice,
		description,
		weight,
		offer,
	} = product;
	const [quantity, setQuantity] = useState(1);
	const [activeTab, setActiveTab] = useState<string>('tab1');
	const {addToCart} = useCart();

	const increaseQuantity = () => setQuantity((prev) => prev + 1);
	const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

	const priceNumber = parseFloat(Price) || 0;
	const totalPrice = (priceNumber * quantity).toFixed(2);

	const addcart = () => toast.success('Successfully Added To Cart!');

	const handleAdd = () => {
		const item = {
			id: Date.now(),
			image: ProductImage,
			title: ProductTitle,
			price: priceNumber,
			quantity: quantity,
			active: true,
		};

		addToCart(item);
		addcart();
	};

	return (
		<>
			<Modal
				show={show}
				onHide={handleClose}
				backdrop="static"
				keyboard={false}
				dialogClassName="modal-compare"
			>
				<div className="product-details-popup-wrapper popup">
					<div className="rts-product-details-section rts-product-details-section2 product-details-popup-section">
						<div className="product-details-popup">
							<button className="product-details-close-btn" onClick={handleClose}>
								<i className="fal fa-times" />
							</button>
							<div className="details-product-area">
								<div className="product-thumb-area">
									<div className="cursor" />
									<div className="thumb-wrapper one filterd-items figure">
										{activeTab === 'tab1' && (
											<div className="product-thumb zoom">
												<img src={ProductImage} alt="product-thumb" />
											</div>
										)}
										{activeTab === 'tab2' && (
											<div className="product-thumb zoom">
												<img src={ProductImage} alt="product-thumb" />
											</div>
										)}
										{activeTab === 'tab3' && (
											<div className="product-thumb zoom">
												<img src={ProductImage} alt="product-thumb" />
											</div>
										)}
									</div>
									<div className="product-thumb-filter-group">
										{['tab1', 'tab2', 'tab3'].map((tab) => (
											<div
												key={tab}
												onClick={() => setActiveTab(tab)}
												className={`thumb-filter filter-btn ${activeTab === tab ? 'active' : ''}`}
											>
												<img src={ProductImage} alt={`thumb-${tab}`} />
											</div>
										))}
									</div>
								</div>

								<div className="contents">
									<div className="product-status">
										<span className="product-catagory">Dress</span>
										{/* <div className="rating-stars-group">
											<div className="rating-star">
												<i className="fas fa-star" />
											</div>
											<div className="rating-star">
												<i className="fas fa-star" />
											</div>
											<div className="rating-star">
												<i className="fas fa-star-half-alt" />
											</div>
											<span>10 Reviews</span>
										</div> */}
									</div>

									{/* <h2 className="product-title">
                      {ProductTitle} <span className="stock">In Stock</span>
                    </h2> */}
									{/* {Price > 0 ? (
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
					)} */}

									<span className="product-price">
										{Price > 0 ? (
											<>
												<span className="old-price">{`${originalPrice}`}</span>
												<span className="tk">TK</span> {Price}
												<span className="tk">TK</span>
											</>
										) : (
											<>
												{`${originalPrice}`} <span className="tk">TK</span>
											</>
										)}
									</span>

									<p>{description}</p>

									<div className="product-bottom-action">
										<div className="cart-edit">
											<div className="quantity-edit action-item">
												<button className="button" onClick={decreaseQuantity}>
													<i className="fal fa-minus minus" />
												</button>
												<input type="text" className="input" value={quantity} readOnly />
												<button className="button plus" onClick={increaseQuantity}>
													<i className="fal fa-plus plus" />
												</button>
											</div>
										</div>

										<a
											href="#"
											className="rts-btn btn-primary radious-sm with-icon"
											onClick={(e) => {
												e.preventDefault();
												handleAdd();
											}}
										>
											<div className="btn-text">Add To Cart</div>
											<div className="arrow-icon">
												<i className="fa-regular fa-cart-shopping" />
											</div>
											<div className="arrow-icon">
												<i className="fa-regular fa-cart-shopping" />
											</div>
										</a>

										{/* <a href="javascript:void(0);" className="rts-btn btn-primary ml--20">
											<i className="fa-light fa-heart" />
										</a> */}
									</div>

									<div className="product-uniques">
										<span className="sku product-unipue">
											<span>ID: </span> {id}
										</span>
										<span className="catagorys product-unipue">
											<span>Categories: </span> {product.categories?.join(', ')}
										</span>
										<span className="tags product-unipue">
											<span>Tags: </span> {product.tags?.join(', ')}
										</span>
									</div>

									<div className="share-social">
										<span>Share:</span>
										<a className="platform" href="http://facebook.com" target="_blank">
											<i className="fab fa-facebook-f" />
										</a>
										<a className="platform" href="http://twitter.com" target="_blank">
											<i className="fab fa-twitter" />
										</a>
										<a className="platform" href="http://behance.com" target="_blank">
											<i className="fab fa-behance" />
										</a>
										<a className="platform" href="http://youtube.com" target="_blank">
											<i className="fab fa-youtube" />
										</a>
										<a className="platform" href="http://linkedin.com" target="_blank">
											<i className="fab fa-linkedin" />
										</a>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</Modal>
		</>
	);
};

export default ProductDetails;
