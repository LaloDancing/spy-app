
'use server';

import { MercadoPagoConfig, Preference } from 'mercadopago';

// NOTA: Es una mejor práctica guardar el Access Token en variables de entorno.
const accessToken = 'APP_USR-222466015227407-081201-6d5e42a3ff1516b917ed30f827f52444-403935839';

const client = new MercadoPagoConfig({ accessToken });

export async function createPreference(data: { name: string; email: string }) {
  try {
    const preference = new Preference(client);

    const result = await preference.create({
      body: {
        items: [
          {
            id: 'insight-now-app',
            title: 'Insight Now - Acceso a la Aplicación',
            quantity: 1,
            unit_price: 11990,
            currency_id: 'CLP',
            description: 'Acceso único y de por vida a la aplicación Insight Now.',
          },
        ],
        payer: {
          name: data.name,
          email: data.email,
        },
        back_urls: {
          success: 'https://controlchat.site/gracias',
          failure: 'https://insight-now-app.web.app/', 
          pending: 'https://insight-now-app.web.app/', 
        },
        auto_return: 'approved',
      },
    });

    return result.init_point;
  } catch (error) {
    console.error(error);
    return null;
  }
}
