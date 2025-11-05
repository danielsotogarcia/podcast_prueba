import React from 'react';
import './PodcastItem.css';
import { IPodcast } from '../../interfaces/IPodcast';
import { truncateText } from '../../utils/utils';

interface PodcastItemProps {
  podcast: IPodcast;
  onPodcastClick: (podcast: IPodcast) => void;
}

function PodcastItem({ podcast, onPodcastClick }: PodcastItemProps) {
  return (
    <div className="podcast-item" onClick={() => onPodcastClick(podcast)}>
      <img src={podcast["im:image"][2].label} alt={podcast["im:image"][2].label} className="podcast-image" />
      <div className="podcast-details">
        <h3>{truncateText(podcast["im:name"].label, 60)}</h3>
        <p className="podcast-author">Autor: {podcast["im:artist"].label}</p>
      </div>
    </div>
  );
}

export default PodcastItem;