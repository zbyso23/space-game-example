const fetchDelayed = (input: RequestInfo, init?: RequestInit) => {
  return new Promise<Response>((resolve) => {
    setTimeout(() => {
      fetch(input, init).then(resolve);
    }, 0);
  })
}

export async function fetcher<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetchDelayed(input, init);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
