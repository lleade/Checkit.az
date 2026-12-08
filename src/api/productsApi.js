const API_URL = "https://rocky-encounter-varsity.ngrok-free.dev";
const API_HEADERS = { "ngrok-skip-browser-warning": "true" };
const PRODUCTS_COUNT = 88;

async function fetchProduct(id) {

  const response = await fetch(`${API_URL}/${id}`, { headers: API_HEADERS });

  if (!response.ok) {

    throw new Error(`Товар ${id}: ${response.status}`);
  }

  return response.json();
}

export async function getProducts() {

  const ids = Array.from({ length: PRODUCTS_COUNT }, (_, id) => id);

  const results = await Promise.allSettled(ids.map(fetchProduct));

  return (
    results
      .filter((result) => result.status === "fulfilled")

      .map((result) => result.value)
  );
}

export function getProductById(id) {

  return fetchProduct(id);
}
