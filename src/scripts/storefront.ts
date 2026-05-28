type Product = {
  id: string;
  name: string;
  description: string | null;
  image: string | null;
  priceId: string;
  unitAmount: number | null;
  currency: string;
  interval: string | null;
};

const productsEl = document.getElementById('products');
const statusEl = document.getElementById('status');
const customerIdEl = document.getElementById('customerId') as HTMLInputElement | null;
const portalButton = document.getElementById('portalButton');

if (!productsEl || !statusEl || !customerIdEl || !portalButton) {
  throw new Error('Elementi UI richiesti non trovati: products, status, customerId o portalButton');
}

const formatPrice = (amount: number | null, currency: string, interval: string | null) => {
  if (amount == null) return 'Prezzo non disponibile';
  const base = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: currency.toUpperCase()
  }).format(amount / 100);
  return interval ? `${base}/${interval}` : base;
};

const goToCheckout = async (priceId: string | null) => {
  if (!priceId) {
    statusEl.textContent = 'Prezzo non valido';
    return;
  }

  statusEl.textContent = 'Creazione checkout in corso...';
  const response = await fetch('/api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      priceId,
      customerId: customerIdEl.value || undefined
    })
  });

  const payload = await response.json();
  if (!response.ok) {
    statusEl.textContent = payload.error || 'Errore durante checkout';
    return;
  }

  if (payload.url) {
    window.location.href = payload.url;
  }
};

const openPortal = async () => {
  const customerId = customerIdEl.value;
  if (!customerId) {
    statusEl.textContent = 'Inserisci un customerId per aprire il portale.';
    return;
  }

  const response = await fetch('/api/portal', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ customerId })
  });

  const payload = await response.json();
  if (!response.ok) {
    statusEl.textContent = payload.error || 'Errore durante apertura portale';
    return;
  }

  if (payload.url) {
    window.location.href = payload.url;
  }
};

const renderProducts = (products: Product[]) => {
  if (!products.length) {
    productsEl.innerHTML = '<p>Nessun prodotto disponibile.</p>';
    return;
  }

  productsEl.innerHTML = products
    .map(
      (product) => `
        <article class="card">
          <h2>${product.name}</h2>
          <p>${product.description ?? 'Abbonamento digitale Asso360'}</p>
          <p class="price">${formatPrice(product.unitAmount, product.currency, product.interval)}</p>
          <button class="buy" data-price-id="${product.priceId}">Acquista ora</button>
        </article>
      `
    )
    .join('');

  productsEl.querySelectorAll('.buy').forEach((button) => {
    button.addEventListener('click', () => {
      goToCheckout(button.getAttribute('data-price-id'));
    });
  });
};

const loadProducts = async () => {
  statusEl.textContent = 'Caricamento prodotti...';
  const response = await fetch('/api/products');
  const payload = await response.json();

  if (!response.ok) {
    statusEl.textContent = payload.error || 'Errore nel caricamento prodotti';
    return;
  }

  renderProducts(payload.products || []);
  statusEl.textContent = '';
};

portalButton.addEventListener('click', openPortal);
loadProducts();
