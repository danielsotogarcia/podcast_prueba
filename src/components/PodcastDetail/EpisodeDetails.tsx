import React from 'react';
import './EpisodeDetails.css';
import { useParams } from 'react-router-dom';
import PodcastHeader from './PodcastHeader';
import { usePodcastDataContext } from '../Podcaster';


export function EpisodeDetails() {
  const { episodeId } = useParams();
  const contextPodcastData = usePodcastDataContext();
  const episode = contextPodcastData.episodesSelectedPodcast.find((ep: any) => ep.trackId.toString() === episodeId);

  return (
    <div className="episode-details-wrapper">
      <PodcastHeader />

      <div className="container-episode-header">
        <h2 className="episode-title">{episode.trackName}</h2>
        <div className="episode-description" dangerouslySetInnerHTML={{ __html: episode.description }} />
        <audio controls className="episode-player">
          <source src={episode.previewUrl} type="audio/mpeg" />
          Navegador no compatible con el audio de HTML5
        </audio>
      </div>
    </div>
  );
}