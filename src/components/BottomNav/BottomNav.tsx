'use client';

import styles from './BottomNav.module.css';

export default function BottomNav() {
	return (
		<nav className={styles.bottomNav}>
			<a href="/" className={styles.navItem}>
				<i className={`fas fa-heart ${styles.icon}`} style={{color: 'orangered'}}></i>
				<span className={styles.label}>Home</span>
			</a>
			<a href="#" className={styles.navItem}>
				<i className={`fas fa-list ${styles.icon}`}></i>
				<span className={styles.label}>Categories</span>
			</a>
			<a href="/cart" className={styles.navItem}>
				<i className={`fas fa-shopping-cart ${styles.icon}`}></i>
				<span className={styles.label}>Cart</span>
			</a>
			<a href="#" className={styles.navItem}>
				<i className={`fas fa-user ${styles.icon}`}></i>
				<span className={styles.label}>Account</span>
			</a>
		</nav>
	);
}
