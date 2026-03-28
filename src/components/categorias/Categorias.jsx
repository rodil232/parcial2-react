import { useState, useEffect } from 'react';
import api from '../../api/axios';

function Categorias() {
    const [categorias, setCategorias] = useState([]);
    const [form, setForm] = useState({ nombre: '', estado: true });
    const [editando, setEditando] = useState(null);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
     const cargar = async () => {
        try {
            setCargando(true);
            const res = await api.get('/categorias');
            setCategorias(res.data.data);
        } catch (_) {
            console.error('Error al cargar datos.');
        } finally {
            setCargando(false);
        }
    };
      useEffect(() => { cargar(); }, []);

    const guardar = async () => {
        if (!form.nombre) { setError('El nombre es obligatorio.'); return; }
        setError('');
        try {
            if (editando) {
                await api.put(`/categorias/${editando}`, form);
                setEditando(null);
            } else {
                await api.post('/categorias', form);
            }
            setForm({ nombre: '', estado: true });
            cargar();
        } catch (_) {
            setError('Error al guardar.');
        }
    };
    const editar = (cat) => {
        setEditando(cat.id);
        setForm({ nombre: cat.nombre, estado: cat.estado });
    };
      const eliminar = async (id) => {
        if (confirm('¿Deseas eliminar esta categoría?')) {
            try {
                await api.delete(`/categorias/${id}`);
                cargar();
            } catch (_) {
                console.error('Error al eliminar.');
            }
        }
    };
    return (
        <div>
            <h2 style={styles.titulo}>Categorías</h2>
            <div style={styles.card}>
                <h3>{editando ? 'Editar Categoría' : 'Nueva Categoría'}</h3>
                {error && <p style={styles.error}>{error}</p>}
                <div style={styles.fila}>
                    <input style={styles.input} placeholder="Nombre de la categoría" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} />
                    <select style={styles.input} value={form.estado} onChange={e => setForm({ ...form, estado: e.target.value === 'true' })}>
                        <option value="true">Activo</option>
                        <option value="false">Inactivo</option>
                    </select>
                    <button style={styles.btnGuardar} onClick={guardar}>{editando ? 'Actualizar' : 'Guardar'}</button>
                    {editando && <button style={styles.btnCancelar} onClick={() => { setEditando(null); setForm({ nombre: '', estado: true }); }}>Cancelar</button>}
                </div>
            </div>
            {cargando ? <p>Cargando...</p> : (
                <table style={styles.tabla}>
                    <thead>
                        <tr style={styles.thead}>
                            <th style={styles.th}>ID</th>
                            <th style={styles.th}>Nombre</th>
                            <th style={styles.th}>Estado</th>
                            <th style={styles.th}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categorias.map(c => (
                            <tr key={c.id} style={styles.tr}>
                                <td style={styles.td}>{c.id}</td>
                                <td style={styles.td}>{c.nombre}</td>
                                <td style={styles.td}>
                                    <span style={c.estado ? styles.activo : styles.inactivo}>{c.estado ? 'Activo' : 'Inactivo'}</span>
                                </td>
                                <td style={styles.td}>
                                    <button style={styles.btnEditar} onClick={() => editar(c)}>Editar</button>
                                    <button style={styles.btnEliminar} onClick={() => eliminar(c.id)}>Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

const styles = {
    titulo: { fontSize: '24px', marginBottom: '16px', color: '#1B3A6B' },
    card: { background: '#f9f9f9', padding: '20px', borderRadius: '8px', marginBottom: '24px', border: '1px solid #ddd' },
    fila: { display: 'flex', gap: '12px', marginTop: '12px', flexWrap: 'wrap' },
    input: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px', minWidth: '200px' },
    btnGuardar: { padding: '8px 20px', background: '#1B3A6B', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
    btnCancelar: { padding: '8px 20px', background: '#888', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
    tabla: { width: '100%', borderCollapse: 'collapse' },
    thead: { background: '#1B3A6B' },
    th: { padding: '12px 16px', color: 'white', textAlign: 'left' },
    tr: { borderBottom: '1px solid #eee' },
    td: { padding: '12px 16px' },
    btnEditar: { padding: '6px 14px', background: '#f0a500', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' },
    btnEliminar: { padding: '6px 14px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    activo: { background: '#d4edda', color: '#155724', padding: '4px 10px', borderRadius: '12px', fontSize: '12px' },
    inactivo: { background: '#f8d7da', color: '#721c24', padding: '4px 10px', borderRadius: '12px', fontSize: '12px' },
    error: { color: 'red', marginBottom: '8px' },
};

export default Categorias;
