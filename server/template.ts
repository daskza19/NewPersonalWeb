import type { ContactPayload } from '../src/types/contact.ts'

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const row = (label: string, value: string) => `
  <tr>
    <td style="padding:12px 0;color:#8b8b87;font-size:12px;text-transform:uppercase;letter-spacing:.08em;vertical-align:top;width:120px">${label}</td>
    <td style="padding:12px 0;color:#121212;font-size:15px;line-height:1.6">${value}</td>
  </tr>`

export function renderContactSubject(payload: ContactPayload) {
  return `Nuevo mensaje del portfolio · ${payload.name}`
}

export function renderContactHtml(payload: ContactPayload, sentAt = new Date()) {
  const message = escapeHtml(payload.message).replace(/\n/g, '<br>')

  return `<!DOCTYPE html>
<html lang="es">
  <body style="margin:0;padding:32px 16px;background:#eeeeec;font-family:Geist,Helvetica,Arial,sans-serif">
    <table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:20px;padding:32px">
      <tr>
        <td>
          <p style="margin:0 0 4px;color:#8b8b87;font-size:12px;text-transform:uppercase;letter-spacing:.08em">Portfolio · Contacto</p>
          <h1 style="margin:0 0 24px;color:#121212;font-size:24px;letter-spacing:-.02em">Nuevo mensaje de ${escapeHtml(payload.name)}</h1>
          <table role="presentation" width="100%" style="border-top:1px solid #e4e4e0">
            ${row('Nombre', escapeHtml(payload.name))}
            ${row('Email', `<a href="mailto:${escapeHtml(payload.email)}" style="color:#121212">${escapeHtml(payload.email)}</a>`)}
            ${row('Idioma', escapeHtml(payload.locale))}
            ${row('Mensaje', message)}
          </table>
          <p style="margin:24px 0 0;color:#8b8b87;font-size:12px">Enviado el ${sentAt.toISOString()} · Responde a este correo para contestar directamente.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

export function renderContactText(payload: ContactPayload) {
  return [
    `Nombre: ${payload.name}`,
    `Email: ${payload.email}`,
    `Idioma: ${payload.locale}`,
    '',
    payload.message,
  ].join('\n')
}
