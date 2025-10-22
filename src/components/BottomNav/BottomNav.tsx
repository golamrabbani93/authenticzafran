'use client';

import Link from 'next/link';
import styles from './BottomNav.module.css';

export default function BottomNav() {
	return (
		<nav className={styles.bottomNav}>
			<Link href="/" className={styles.navItem}>
				<i className={`fa fa-home  ${styles.icon}`}></i>
				<span className={styles.label}>Home</span>
			</Link>
			{/* <a href="/wishlist" className={styles.navItem}>
				<i className={`fa fa-heart ${styles.icon}`}></i>
				<span className={styles.label}>Wishlist</span>
			</a> */}
			<a href="/cart" className={styles.navItem}>
				<i className={`fas fa-shopping-cart ${styles.icon}`}></i>
				<span className={styles.label}>Cart</span>
			</a>
			<Link href="/account" className={styles.navItem}>
				<i className={`fas fa-user ${styles.icon}`}></i>
				<span className={styles.label}>Account</span>
			</Link>

			<Link
				target="_blank"
				href="https://profile.imo.im/profileshare/shr.AAAAAAAAAAAAAAAAAAAAAGVLK32bBSMC7Wr6Mp88t1wv7gDc3Nl9OXWYRC_0cNRz"
				className={styles.navItem}
			>
				<img style={{width: '18px'}} src="/assets/images/imo.png" alt="imo" />

				<span className={styles.label}>IMO</span>
			</Link>
			<Link
				target="_blank"
				href="https://api.whatsapp.com/send?phone=8801905050505&app_absent=0"
				className={styles.navItem}
			>
				<i className={`fa-brands fa-whatsapp ${styles.icon}`} style={{fontSize: '18px'}}></i>
				<span className={styles.label}>WhatsApp</span>
			</Link>
		</nav>
	);
}
