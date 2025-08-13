
'use server';

import { MercadoPagoConfig, Preference } from 'mercadopago';
import { redirect } from 'next/navigation';

const client = new MercadoPagoConfig({ 
  accessToken: 'APP_USR-2008909586216526-081301-6332e80eef85f5c0690e941e03ff8170-403935839',
});

export async function createPreference({ title, price, payerEmail, payerName }: { title: string; price: number; payerEmail: string; payerName: string; }) {
  const preference = new Preference(client);

  try {
    const result = await preference.create({
      body: {
        items: [
          {
            id: 'insight-now-app',
            title: title,
            quantity: 1,
            unit_price: price,
          },
        ],
        payer: {
          name: payerName,
          email: payerEmail,
        },
        back_urls: {
          success: 'https://controlchat.site/gracias',
        },
        auto_return: 'approved',
        external_reference: `insight-now-${Date.now()}`,
        notification_url: "https://controlchat.site/api/webhooks"
      },
    });
    return { id: result.id };
  } catch (error) {
    console.error(error);
    throw new Error("Failed to create payment preference.");
  }
}
