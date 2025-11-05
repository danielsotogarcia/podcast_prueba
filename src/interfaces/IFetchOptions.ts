interface IFetchOptions {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    headers: { [key: string]: string };
    body?: string | object;
  }