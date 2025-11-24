import styles from './styles.module.css';

export default function Lista({ titulo, itens, tipo }) {
  return (
    <div className={styles.listaContainer}>
      <h3 className={styles.tituloSecao}>{titulo}</h3>
      
      <div className={styles.listaItems}>
        {itens.map((item, index) => (
          <div key={item.id} className={styles.item}>
            
            {/* O Índice (00, 01, 02...) */}
            <span className={styles.index}>
              {index < 10 ? `0${index}` : index}
            </span>

            {/* Botão Play (Aparece no Hover) */}
            <button className={styles.playBtn}>▶</button>

            {/* Imagem Pequena */}
            <div className={styles.thumb} style={{ backgroundImage: `url(${item.capa})` }}></div>

            {/* Textos */}
            <div className={styles.info}>
              <p className={styles.nome}>{item.nome}</p>
              <p className={styles.artista}>{item.artista}</p>
            </div>

            {/* Duração ou Botão Add (Opcional) */}
            <div className={styles.meta}>
              {tipo === 'musica' ? '3:45' : '+'}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}