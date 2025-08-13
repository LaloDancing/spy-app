
'use server';

import { MercadoPagoConfig, Preference } from 'mercadopago';

const client = new MercadoPagoConfig({ 
  accessToken: 'APP_USR-222466015227407-081201-6d5e42a3ff1516b917ed30f827f52444-403935839',
  options: { timeout: 5000 }
});

interface PayerInfo {
  name: string;
  email: string;
}

export async function createPreference({ name, email }: PayerInfo) {
  const preference = new Preference(client);

  try {
    const result = await preference.create({
      body: {
        items: [
          {
            id: 'insight-now-app',
            title: 'Insight Now App',
            quantity: 1,
            unit_price: 11990,
            currency_id: 'CLP',
          },
        ],
        payer: {
          email: email,
        },
        back_urls: {
          success: 'https://controlchat.site/gracias',
          failure: 'https://controlchat.site/failure', 
          pending: 'https://controlchat.site/pending',
        },
        auto_return: 'approved',
        external_reference: `insight-now-app-${Date.now()}`,
        notification_url: 'https://controlchat.site/api/webhooks',
      },
    });
    return result;
  } catch (error) {
    console.error(error);
    throw new Error('Failed to create payment preference');
  }
}
