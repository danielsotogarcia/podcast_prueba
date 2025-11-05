import React, { useState, useEffect } from 'react';
import { getAllOriginsApiPodcastDetails } from '../../api/apiApple';
import EpisodeList from './EpisodeList';
import './PodcastDetails.css';
import PodcastHeader from './PodcastHeader';
import { useParams } from 'react-router-dom';
import { usePodcastDataContext } from '../Podcaster';


export function PodcastDetails() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const contextPodcastData = usePodcastDataContext();
  const { id } = useParams();

  const fetchEpisodes = async () => {
    setLoading(true);
    setError(null);

    if (contextPodcastData?.episodesSelectedPodcast && contextPodcastData.episodesSelectedPodcast[0]?.collectionId.toString() === id) {
      setLoading(false);
      return;
    }

    try {
      if (!id) {
        console.error("Podcast ID is undefined");
        return;
      }
      const fetchedEpisodes = await getAllOriginsApiPodcastDetails(id);
      contextPodcastData.setEpisodesSelectedPodcast(fetchedEpisodes.results);
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }

  };

  useEffect(() => {
    fetchEpisodes();
  }, []);


  return (
    <div>
      {loading ? (
        <p>Cargando...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <div className="podcast-details-wrapper">
          <PodcastHeader />
          <EpisodeList episodes={contextPodcastData.episodesSelectedPodcast} />
        </div>
      )}
    </div>
  );
}