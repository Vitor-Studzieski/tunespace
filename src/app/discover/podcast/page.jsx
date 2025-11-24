import styles from './page.module.css';
import { podcastsData } from '../../../data/podcastsData';

export default function PodcastPage() {
  return (
    <div className={styles.container}>
      
      {/* Banner Superior */}
      <div 
        className={styles.banner} 
        style={{ backgroundImage: "url('/paradas.png')" }}
      >
        {/* O texto já está na imagem, então deixamos a div vazia ou usamos para acessibilidade */}
        <span className={styles.srOnly}>Paradas de Podcast</span>
      </div>

      {/* Seção de Grid */}
      <div className={styles.content}>
        <h3 className={styles.sectionTitle}>DESTAQUES</h3>
        
        <div className={styles.grid}>
          {podcastsData.map((podcast) => (
            <div 
              key={podcast.id} 
              className={styles.card}
              style={{ backgroundImage: `url(${podcast.capa})` }}
            >
              <div className={styles.overlay}>
                <button className={styles.playBtn}>▶</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}