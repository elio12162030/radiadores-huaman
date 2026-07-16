import nodemailer from 'nodemailer';

export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_PORT === '465',
      auth: {
        user: process.env.SMTP_USER || '',
        pass: process.env.SMTP_PASS || '',
      },
    });
  }

  async sendEmail(to: string, subject: string, html: string): Promise<void> {
    const from = process.env.EMAIL_FROM || 'Radiadores Huamán <noreply@radiadores-huaman.com>';
    try {
      await this.transporter.sendMail({
        from,
        to,
        subject,
        html,
      });
    } catch (error) {
      console.error('Email sending failed:', error);
      // Operational email sending errors shouldn't crash the entire request if it's not critical,
      // but we throw it so the use cases can capture it or log it.
    }
  }

  async sendPasswordResetEmail(to: string, token: string): Promise<void> {
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:7501';
    const resetUrl = `${frontendUrl}/auth/reset-password?token=${token}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
        <h2 style="color: #0c2340;">Recuperación de Contraseña — Radiadores Huamán</h2>
        <p>Has solicitado restablecer tu contraseña. Haz clic en el siguiente enlace para continuar:</p>
        <div style="margin: 30px 0; text-align: center;">
          <a href="${resetUrl}" style="background-color: #e55a1c; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold;">Restablecer Contraseña</a>
        </div>
        <p>Este enlace es de un solo uso y expirará en 1 hora.</p>
        <p>Si no solicitaste este cambio, puedes ignorar este correo de forma segura.</p>
        <hr style="border: 0; border-top: 1px solid #ddd; margin: 20px 0;" />
        <p style="font-size: 12px; color: #777;">Este es un correo automático, por favor no respondas a este mensaje.</p>
      </div>
    `;
    await this.sendEmail(to, 'Recuperación de Contraseña — Radiadores Huamán', html);
  }

  async sendOrderConfirmationEmail(to: string, orderNumber: string, totalAmount: number, shippingAddress: string, itemsHtml: string): Promise<void> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
        <h2 style="color: #0c2340; border-bottom: 2px solid #0c2340; padding-bottom: 10px;">¡Gracias por tu compra!</h2>
        <p>Tu pedido <strong>#${orderNumber}</strong> ha sido recibido con éxito y se encuentra en estado de aprobación.</p>
        
        <h3 style="color: #1a3a5c;">Detalles del Envío</h3>
        <p><strong>Dirección:</strong> ${shippingAddress}</p>
        
        <h3 style="color: #1a3a5c;">Resumen del Pedido</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <thead>
            <tr style="background-color: #f3f4f6; text-align: left;">
              <th style="padding: 8px; border: 1px solid #ddd;">Producto</th>
              <th style="padding: 8px; border: 1px solid #ddd;">Cant.</th>
              <th style="padding: 8px; border: 1px solid #ddd;">Precio</th>
              <th style="padding: 8px; border: 1px solid #ddd;">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="3" style="text-align: right; padding: 8px; font-weight: bold;">Total:</td>
              <td style="padding: 8px; font-weight: bold; color: #e55a1c;">S/ ${totalAmount.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
        
        <p>Te enviaremos actualizaciones a medida que tu pedido cambie de estado.</p>
        <hr style="border: 0; border-top: 1px solid #ddd; margin: 20px 0;" />
        <p style="font-size: 12px; color: #777;">© 2026 Radiadores Huamán. Todos los derechos reservados.</p>
      </div>
    `;
    await this.sendEmail(to, `Confirmación de Pedido #${orderNumber} — Radiadores Huamán`, html);
  }

  async sendAdminOrderAlertEmail(orderNumber: string, totalAmount: number, customerName: string): Promise<void> {
    const to = process.env.SMTP_USER || 'admin@radiadores-huaman.com';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px; border-left: 5px solid #e55a1c;">
        <h2 style="color: #0c2340;">Nuevo Pedido Recibido</h2>
        <p>Se ha registrado un nuevo pedido en la plataforma.</p>
        <p><strong>Número de Pedido:</strong> #${orderNumber}</p>
        <p><strong>Cliente:</strong> ${customerName}</p>
        <p><strong>Monto Total:</strong> S/ ${totalAmount.toFixed(2)}</p>
        <div style="margin: 20px 0;">
          <a href="${process.env.FRONTEND_URL || 'http://localhost:7501'}/admin/orders" style="background-color: #0c2340; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Ir al Panel de Administración</a>
        </div>
      </div>
    `;
    await this.sendEmail(to, `ALERTA: Nuevo Pedido #${orderNumber} Recibido`, html);
  }

  async sendQuoteStatusEmail(to: string, quoteId: string, status: string, notes?: string, price?: number): Promise<void> {
    let statusText = 'Procesada';
    let detailsHtml = '';

    if (status === 'APPROVED') {
      statusText = 'Aprobada';
      detailsHtml = `
        <p>Tu cotización ha sido aprobada con un precio especial:</p>
        <p style="font-size: 24px; color: #e55a1c; font-weight: bold;">S/ ${(price || 0).toFixed(2)}</p>
        <p><strong>Notas del administrador:</strong> ${notes || 'Ninguna'}</p>
        <p>Esta oferta es válida por un período de 7 días.</p>
      `;
    } else if (status === 'REJECTED') {
      statusText = 'Rechazada';
      detailsHtml = `
        <p>Lamentamos informarte que tu cotización ha sido rechazada.</p>
        <p><strong>Motivo indicado:</strong> ${notes || 'No especificado'}</p>
      `;
    } else if (status === 'REVIEWED') {
      statusText = 'Valorada y en Revisión';
      detailsHtml = `
        <p>Tu cotización ha sido respondida con la siguiente valoración:</p>
        <p><strong>Precio estimado:</strong> S/ ${(price || 0).toFixed(2)}</p>
        <p><strong>Notas:</strong> ${notes || 'Ninguna'}</p>
      `;
    }

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
        <h2 style="color: #0c2340; border-bottom: 2px solid #0c2340; padding-bottom: 10px;">Tu Cotización ha sido ${statusText}</h2>
        <p>Hola, te informamos sobre una actualización en el estado de tu cotización en Radiadores Huamán.</p>
        
        <div style="background-color: #f9fafb; padding: 15px; border-radius: 5px; margin: 20px 0;">
          ${detailsHtml}
        </div>
        
        <p>Puedes ver el detalle completo en tu panel de usuario:</p>
        <div style="margin: 20px 0;">
          <a href="${process.env.FRONTEND_URL || 'http://localhost:7501'}/account/quotes" style="background-color: #0c2340; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Ver Mis Cotizaciones</a>
        </div>
        <hr style="border: 0; border-top: 1px solid #ddd; margin: 20px 0;" />
        <p style="font-size: 12px; color: #777;">© 2026 Radiadores Huamán. Todos los derechos reservados.</p>
      </div>
    `;
    await this.sendEmail(to, `Actualización de Cotización — Radiadores Huamán`, html);
  }
}
