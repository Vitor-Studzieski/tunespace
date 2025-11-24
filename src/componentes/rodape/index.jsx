import styles from './styles.module.css';

export default function Rodape() {
  return (
    <footer className={styles.player}>
      <div className={styles.trackInfo}>
        <div 
          className={styles.cover} 
          style={{ backgroundImage: "url('/matue.jpg')" }}
        ></div>
        <div className={styles.texts}>
          <h4>Malandragem Ofc</h4>
          <p>Martinho</p>
        </div>
        <button className={styles.likeBtn}>❤️</button>
      </div>

      <div className={styles.centerControls}>
        <div className={styles.buttons}>
          <button className={styles.controlBtn}>🔀</button>
          <button className={styles.controlBtn}>⏮️</button>
          <button className={styles.playBtn}>▶</button>
          <button className={styles.controlBtn}>⏭️</button>
          <button className={styles.controlBtn}>🔁</button>
        </div>
        
        <div className={styles.progressContainer}>
          <span className={styles.time}>0:00</span>
          <div className={styles.progressBar}>
             <div className={styles.progressFill}></div>
             <div className={styles.knob}></div>
          </div>
          <span className={styles.time}>3:45</span>
        </div>
      </div>

      <div className={styles.volumeControls}>
        <button className={styles.controlBtn}>🎤</button>
        <button className={styles.controlBtn}>🔈</button>
        <div className={styles.volumeBar}>
          <div className={styles.volumeFill}></div>
        </div>
      </div>
    </footer>
  );
}