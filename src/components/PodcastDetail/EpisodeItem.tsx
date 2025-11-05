import React from 'react';
import './EpisodeItem.css';
import { formatDate, formatMillisecondsToMMSS } from '../../utils/utils';
import { useNavigate } from 'react-router-dom';

interface Episode {
  collectionId: string;
  trackId: string;
  trackName: string;
  releaseDate: string;
  trackTimeMillis: number;
}

interface EpisodeItemProps {
  episode: Episode;
}

function EpisodeItem({ episode }: EpisodeItemProps) {

  const navigate = useNavigate();

  const handleOnClickTrack = () => {
    navigate(`/podcast/${episode.collectionId}/episode/${episode.trackId}`);
  }

  return (
    <React.Fragment>
      <td onClick={handleOnClickTrack} className='episode-link'>{episode.trackName}</td>
      <td>{formatDate(new Date(episode.releaseDate))}</td>
      <td>{formatMillisecondsToMMSS(episode.trackTimeMillis)}</td>
    </React.Fragment>
  );
}

export default EpisodeItem;