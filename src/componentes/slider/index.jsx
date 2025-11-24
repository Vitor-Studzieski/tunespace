import styles from './styles.module.css';
import { destaquesHome } from '../../data/destaques';

export default function Slider() {
  const destaque = destaquesHome[0]; // Pegando o primeiro destaque

  return (
    <section className={styles.hero} style={{ background: destaque.cor }}>
      <div className={styles.content}>
        <span className={styles.tag}>NEW RELEASE</span>
        <h1 className={styles.title}>{destaque.titulo}</h1>
        <h2 className={styles.subtitle}>{destaque.subtitulo}</h2>
        <p className={styles.description}>
          {destaque.descricao}
        </p>
        
        <div className={styles.actions}>
          <button className={styles.btnPrimary}>Listen Now</button>
          <button className={styles.btnSecondary}>Add to favorites</button>
        </div>
      </div>

      <div className={styles.visual}>
        {/* Espaço para a imagem do artista/album */}
        <div className={styles.imagePlaceholder}></div>
      </div>
    </section>
  );
}