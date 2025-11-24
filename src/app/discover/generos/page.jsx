import styles from './page.module.css';
import { generosData } from '../../../data/generosData';

export default function GenerosPage() {
  return (
    <div className={styles.container}>
      
      {/* Barra de Pesquisa Superior */}
      <header className={styles.header}>
        <button className={styles.homeIcon}>🏠</button>
        <div className={styles.searchBar}>
          <span className={styles.searchIcon}>💬</span> {/* Ícone de balão/busca */}
          <input 
            type="text" 
            placeholder="O QUE VOCÊ QUER OUVIR?" 
            className={styles.input}
          />
          <button className={styles.searchBtn}>🔍</button>
        </div>
      </header>

      {/* Listagem de Categorias */}
      <div className={styles.content}>
        {generosData.map((categoria, index) => (
          <section key={index} className={styles.section}>
            <h3 className={styles.title}>{categoria.titulo}</h3>
            
            <div className={styles.grid}>
              {categoria.artistas.map((item) => (
                <div 
                  key={item.id} 
                  className={styles.circle} 
                  style={{ backgroundImage: `url(${item.img})` }}
                >
                  {/* Overlay sutil para hover se quiser */}
                  <div className={styles.overlay}></div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}