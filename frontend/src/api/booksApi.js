const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/books';

async function handleResponse(response) {
  if (!response.ok) {
    let message = `Request failed (${response.status})`;

    try {
      const data = await response.json();
      if (data?.error) {
        message = data.error;
      } else if (data?.fieldErrors) {
        message = Object.values(data.fieldErrors).join(', ');
      }
    } catch {
      // Keep default message when response body is not JSON.
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function getBooks() {
  const response = await fetch(BASE_URL);
  return handleResponse(response);
}

export async function getBookById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  return handleResponse(response);
}

export async function createBook(payload) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function updateBook(id, payload) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function deleteBook(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}

export async function searchBooks(keyword) {
  const response = await fetch(`${BASE_URL}/search?keyword=${encodeURIComponent(keyword)}`);
  return handleResponse(response);
}
