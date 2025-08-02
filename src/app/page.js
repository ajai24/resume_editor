import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.welcome}>
          <h1>Welcome to the Resume Editor</h1>
          <p>Build your professional resume in minutes.</p>
          {/* This link now correctly points to the login page */}
          <Link href="/login" className={styles.primary}>
            Get Started
          </Link>
        </div>
      </main>
    </div>
  );
}
