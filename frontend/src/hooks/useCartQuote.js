import { useEffect, useState } from 'react';

import { api } from '../api/client.js';

const EMPTY_KEY = '[]';

// the API does the maths, we just render it. Debounced so holding the +
// button doesn't fire a request per click.
export function useCartQuote(orderPayload) {
  const key = JSON.stringify(orderPayload);
  const [result, setResult] = useState({ key: null, quote: null, error: null });

  useEffect(() => {
    if (key === EMPTY_KEY) {
      return undefined;
    }

    const controller = new AbortController();
    let active = true;

    const timer = window.setTimeout(() => {
      api
        .quoteCart(JSON.parse(key), controller.signal)
        .then((quote) => {
          if (active) {
            setResult({ key, quote, error: null });
          }
        })
        .catch((error) => {
          if (active && error.name !== 'AbortError') {
            setResult({ key, quote: null, error });
          }
        });
    }, 180);

    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [key]);

  const isEmpty = key === EMPTY_KEY;
  const isCurrent = result.key === key;

  return {
    quote: isEmpty ? null : result.quote,
    loading: !isEmpty && !isCurrent,
    error: isCurrent ? result.error : null,
  };
}
