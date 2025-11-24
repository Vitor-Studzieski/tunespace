import Cabecalho from '../../componentes/cabecalho';
import Rodape from '../../componentes/rodape';
import styles from './layout.module.css';

export default function DashboardLayout({ children }) {
  return (
    <div className={styles.dashboardContainer}>
      {/* O Menu Lateral Fixo (Sidebar) */}
      <Cabecalho />
      
      {/* A Área de Conteúdo que faz Scroll */}
      <main className={styles.mainContent}>
        {children}
      </main>

      {/* O Player Fixo embaixo */}
      <Rodape />
    </div>
  );
}