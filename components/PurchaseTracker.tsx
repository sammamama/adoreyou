'use client';

// Sends one GA4 `purchase` event when a buyer lands back from Stripe Checkout
// and the song is confirmed paid. transaction_id = Checkout session id, so GA
// dedupes reloads; sessionStorage stops repeat sends within the tab.

import { sendGAEvent } from '@next/third-parties/google';
import { useEffect } from 'react';

export default function PurchaseTracker({
  sessionId,
  paid,
}: {
  sessionId: string | null;
  paid: boolean;
}) {
  useEffect(() => {
    if (!sessionId || !paid) return;
    const key = `ga_purchase_${sessionId}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');

    fetch(`/api/checkout/${sessionId}`)
      .then((res) => res.json())
      .then((json) => {
        if (!json.data) return;
        sendGAEvent('event', 'purchase', {
          transaction_id: sessionId,
          value: json.data.value,
          currency: json.data.currency,
          items: [{ item_name: 'Personalised song', quantity: 1 }],
        });
      })
      .catch(() => {
        // Analytics only — never block the song page.
      });
  }, [sessionId, paid]);

  return null;
}
