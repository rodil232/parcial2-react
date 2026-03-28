import { useState } from 'react';
import Marcas from './components/marcas/Marcas';
import Categorias from './components/categorias/Categorias';
import Proveedores from './components/proveedores/Proveedores';
import './App.css';
function App() {
    const [seccion, setSeccion] = useState('marcas');

    return (
        <div>
            <nav style={styles.nav}>
                <h1 style={styles.titulo}>Panel de Administración</h1>
                <div style={styles.botones}>
                    <button style={seccion === 'marcas' ? styles.btnActivo : styles.btn} onClick={() => setSeccion('marcas')}>Marcas</button>
                    <button style={seccion === 'categorias' ? styles.btnActivo : styles.btn} onClick={() => setSeccion('categorias')}>Categorías</button>
                    <button style={seccion === 'proveedores' ? styles.btnActivo : styles.btn} onClick={() => setSeccion('proveedores')}>Proveedores</button>
                </div>
            </nav>
            <div style={styles.contenido}>
                {seccion === 'marcas' && <Marcas />}
                {seccion === 'categorias' && <Categorias />}
                {seccion === 'proveedores' && <Proveedores />}
            </div>
        </div>
    );
}
const styles = {
    nav: { background: '#1B3A6B', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
    titulo: { color: 'white', margin: 0, fontSize: '20px' },
    botones: { display: 'flex', gap: '12px' },
    btn: { padding: '8px 20px', background: 'transparent', color: 'white', border: '1px solid white', borderRadius: '6px', cursor: 'pointer' },
    btnActivo: { padding: '8px 20px', background: 'white', color: '#1B3A6B', border: '1px solid white', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
    contenido: { padding: '32px' },
};
export default App;