// senderosamados.rsanjur.com sirve el sitio Astro (dist/) y, en /reservas, la app de
// reservas (Worker reserva-senderosamados) por service binding: una sola web, una ruta.
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname === '/reservas' || pathname.startsWith('/reservas/')) return env.RESERVAS.fetch(request)
    return env.ASSETS.fetch(request)
  },
}
