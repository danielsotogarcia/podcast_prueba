import React from 'react';
import './PodcastHeader.css';
import { useNavigate, useParams } from 'react-router-dom';
import { usePodcastDataContext } from '../Podcaster';
import { truncateText } from '../../utils/utils';

function PodcastHeader() {
  const contextPodcastData = usePodcastDataContext();
  const podcast = contextPodcastData.selectedPodcast;
  const { id } = useParams();
  const navigate = useNavigate();

  const handlePodcastHeaderClick = () => {
    navigate(`/podcast/${id}`);
  };
  return (
      <div onClick={handlePodcastHeaderClick} className="podcast-header-container">
        <img src={podcast['im:image'][2].label} alt={podcast['im:name'].label} className="podcast-header-image" />
        <hr/>
        <h3>{podcast['im:name'].label}</h3>
        <p>by {podcast['im:artist'].label}</p>
        <hr/>
        <p>{truncateText(podcast.summary.label, 150)}</p>
      </div>
  );
}

export default PodcastHeader;