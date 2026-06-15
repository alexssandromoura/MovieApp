const API_KEY = 'ed46b07f';

const API = `https://www.omdbapi.com/?apikey=${API_KEY}`;

export async function getMovie(title: string) {
  try {
    const response = await fetch(
      `${API}&t=${encodeURIComponent(title.trim())}`
    );

    return await response.json();
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function searchMovies(title: string) {
  try {
    const response = await fetch(
      `${API}&s=${encodeURIComponent(title.trim())}`
    );

    return await response.json();
  } catch (error) {
    console.log(error);
    return null;
  }
}