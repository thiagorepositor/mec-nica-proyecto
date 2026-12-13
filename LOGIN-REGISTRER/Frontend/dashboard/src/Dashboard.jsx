// Dashboard: muestra tres números y una tabla con los usuarios
function Dashboard({ usuarios, mensaje, onActualizar, onCerrarSesion }) {
  // Calculamos los números a partir de la lista de usuarios
  const total = usuarios.length
  const activos = usuarios.filter((u) => u.estado).length
  const inactivos = total - activos

  return (
    <div className="dashboard">
      <header>
        <h1>Dashboard de usuarios</h1>
        <div>
          <button onClick={onActualizar}>Actualizar</button>
          <button onClick={onCerrarSesion}>Cerrar sesión</button>
        </div>
      </header>

      {/* Tarjetas con los números */}
      <div className="tarjetas">
        <div className="tarjeta">
          <p>Total</p>
          <strong>{total}</strong>
        </div>
        <div className="tarjeta">
          <p>Activos</p>
          <strong>{activos}</strong>
        </div>
        <div className="tarjeta">
          <p>Inactivos</p>
          <strong>{inactivos}</strong>
        </div>
      </div>

      {mensaje && <p className="error">{mensaje}</p>}

      {/* Tabla con cada usuario */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Documento</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.idUsuario}>
              <td>{u.idUsuario}</td>
              <td>{u.nombre}</td>
              <td>{u.apellido}</td>
              <td>{u.documento}</td>
              <td>{u.correo}</td>
              <td>{u.idRol}</td>
              <td>{u.estado ? 'Activo' : 'Inactivo'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {usuarios.length === 0 && !mensaje && <p>No hay usuarios para mostrar.</p>}
    </div>
  )
}

export default Dashboard
