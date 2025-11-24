import Lista from '../../componentes/lista';
import styles from './page.module.css';

export default function DiscoverPage() {
  
  const ultimosAlbuns = [
    { id: 1, nome: "333", artista: "Matuê", capa: "/333.jpeg" },
    { id: 2, nome: "Little Love", artista: "Cabelinho", capa: "/little-love.jpg" },
    { id: 3, nome: "Acústico MTV", artista: "Charlie Brown Jr", capa: "/mtv-cbj.jpg" },
    { id: 4, nome: "Máquina do Tempo", artista: "Matuê", capa: "/maquina.png" },
  ];

  const ultimasMusicas = [
    { id: 1, nome: "Vulcão", artista: "Wiu", capa: "/vulcao.jpg" },
    { id: 2, nome: "Duas Mulheres", artista: "Cjota, Vulgo FK", capa: "/dm.jpg" },
    { id: 3, nome: "Dias de Luta", artista: "CBJR", capa: "/dias-de-luta.jpg" },
    { id: 4, nome: "Essência", artista: "Wiu", capa: "/vulcao.jpg" },
  ];

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
             <h2>O QUE HÁ DE NOVO?</h2>
          </div>
          
          <div className={styles.carousel}>
             <button className={styles.navBtn}>❮</button>
             
             <div className={styles.circleItem} style={{backgroundImage: "url('/charlie-brown-jr.jpg')"}}></div>
             <div className={`${styles.circleItem} ${styles.active}`} style={{backgroundImage: "url('/matue.jpg')"}}></div>
             <div className={styles.circleItem} style={{backgroundImage: "url('/cabelinho.png')"}}></div>
             <div className={styles.circleItem} style={{backgroundImage: "url('/dm.jpg')"}}></div>
             <div className={styles.circleItem} style={{backgroundImage: "url('/maquina.png')"}}></div>
             
             <button className={styles.navBtn}>❯</button>
          </div>
        </div>
      </section>

      <div className={styles.contentGrid}>
        <section>
          <Lista titulo="Últimos Álbuns" itens={ultimosAlbuns} tipo="album" />
        </section>

        <section>
          <Lista titulo="Últimas Músicas" itens={ultimasMusicas} tipo="musica" />
        </section>
      </div>
    </div>
  );
}