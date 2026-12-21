const demoUsers = [
  { email: 'admin@demo.com', role: 'Administrador' },
  { email: 'approver@demo.com', role: 'Gerente comercial (ve todo el equipo)' },
  { email: 'user@demo.com', role: 'Vendedor (ve solo lo suyo)' },
]

export function DemoUsers() {
  return (
    <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
      <p className="mb-1 font-medium">Usuarios de prueba (contraseña Demo123!)</p>
      <ul>
        {demoUsers.map((user) => (
          <li key={user.email}>
            {user.email} · {user.role}
          </li>
        ))}
      </ul>
    </div>
  )
}
