export async function fetchDogApi(path) {
  try {
    const res = await fetch(`https://dog.ceo/api/${path}`);
    if (!res.ok) throw new Error(`Bad response: ${res.status}`);
    const data = await res.json();
    if (data.status !== "success") throw new Error("API returned error");
    return data.message;
  } catch (error) {
    console.error(`fetchDogApi(${path}) failed:`, error);
    return null;
  }
}
