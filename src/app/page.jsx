import Link from 'next/link';
import styles from './page.module.css';

export default function LandingPage() {
  return (
    <div className={styles.container}>
      
      {/* Elementos Gráficos de Fundo (Curvas) */}
      <div className={styles.bgCurveLarge}></div>
      <div className={styles.bgCurveSmall}></div>

      {/* COLUNA DA ESQUERDA: Texto */}
      <section className={styles.leftColumn}>
        <div className={styles.header}>
          <h1 className={styles.title}>
            TuneSpace
            <span className={styles.titleUnderline}></span>
          </h1>
          <h2 className={styles.subtitle}>Seu Novo Site De Música</h2>
        </div>

        <div className={styles.textContent}>
          <p>
            Um site para escapar da rotina da vida <br />
            <span className={styles.pinkText}>onde a música encontra sua essência.</span> <br />
            descubra sons que inspiram, <br />
            emocionam e fazem parte de você.
          </p>

          <Link href="/discover" className={styles.linkAcesse}>
            Acesse
          </Link>
        </div>
      </section>

      {/* COLUNA DA DIREITA: Imagens Inclinadas */}
      <section className={styles.rightColumn}>
        <div className={styles.imagesContainer}>
          
          {/* Foto Topo: Charlie Brown Jr */}
          <div 
            className={`${styles.cardImage} ${styles.imgTop}`}
            style={{ backgroundImage: "url('/charlie-brown-jr.jpg')" }}
          ></div>

          {/* Foto Meio: Matue (em estúdio) */}
          <div 
            className={`${styles.cardImage} ${styles.imgMiddle}`}
            style={{ backgroundImage: "url('/matue.jpg')" }}
          ></div>

          {/* Foto Baixo: Cabelinho (óculos) */}
          <div 
            className={`${styles.cardImage} ${styles.imgBottom}`}
            style={{ backgroundImage: "url('/cabelinho.png')" }}
          ></div>

        </div>
      </section>
    </div>
  );
}