import Link from 'next/link';
import styles from './styles.module.css';

export default function Cabecalho() {
  return (
    <aside className={styles.sidebar}>
      {/* Seção NAVEGAR */}
      <nav className={styles.navGroup}>
        <p className={styles.sectionTitle}>NAVEGAR</p>
        <ul>
          <li>
            <Link href="/discover" className={styles.activeLink}>
              <span className={styles.icon}>🔍</span> Descubra
            </Link>
          </li>
          <li>
            <Link href="/discover/generos">
              <span className={styles.icon}>🎵</span> Gêneros
            </Link>
          </li>
          <li>
            <Link href="/top">
              <span className={styles.icon}>🎧</span> Mais Tocadas
            </Link>
          </li>
          <li>
            <Link href="/discover/podcast">
              <span className={styles.icon}>🎙️</span> Podcast
            </Link>
          </li>
        </ul>
      </nav>

      {/* Seção BIBLIOTECA */}
      <nav className={styles.navGroup}>
        <p className={styles.sectionTitle}>BIBLIOTECA</p>
        <ul>
          <li>
            <Link href="/favoritos">
              <span className={styles.icon}>⭐</span> Favoritos
            </Link>
          </li>
          <li>
            <Link href="/playlist">
              <span className={styles.icon}>📄</span> Playlist
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}