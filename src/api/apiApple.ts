import { mockDataPodcastDetails } from "./mockPodcastDetails";
import { mockDataPodcastList } from "./mockPodcastList";


export const getAllOriginsApiApple = async () => {
  const ALL_ORIGINS_PODCASTS_LIST_URL = `https://api.allorigins.win/get?url=${encodeURIComponent('https://itunes.apple.com/us/rss/toppodcasts/limit=100/genre=1310/json')}`;
  //return mockDataPodcastList;
  try {
    const response = await fetch(ALL_ORIGINS_PODCASTS_LIST_URL);
    
    if (!response.ok) {
      throw new Error('Network response was not ok.');
    }
    
    const data = await response.json();
    const myObject = JSON.parse(data.contents);

    // *** IMPORTANTE ***
    // En este punto añadiria una comprobacion de la estructura que nos llega del API para asegurarme que es la esperada y manejar posibles errores.
    // Ademas haria una "normalizacion" de la estructura quedandome solo con los datos necesarios y con una estructura adaptada a lo que el front necesita.
    
    return myObject;
  } catch (error) {
    console.error('Error en la petición:', error);
    throw error;
  }
};


export const getAllOriginsApiPodcastDetails = async (id: string) => {
  const ALL_ORIGINS_PODCAST_DETAILS_URL = `https://api.allorigins.win/get?url=${encodeURIComponent('https://itunes.apple.com/lookup?id=' + id + '&media=podcast&entity=podcastEpisode&limit=20')}`;
  //return mockDataPodcastDetails;
  try {
    const response = await fetch(ALL_ORIGINS_PODCAST_DETAILS_URL);
    
    if (!response.ok) {
      throw new Error('Network response was not ok.');
    }
    
    const data = await response.json();    
    const myObject = JSON.parse(data.contents);
    
    return myObject;
  } catch (error) {
    console.error('Error en la petición:', error);
    throw error;
  }
};