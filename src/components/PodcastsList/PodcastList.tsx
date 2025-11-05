import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import PodcastItem from './PodcastItem';
import FilterInput from './FilterInput';
import './PodcastList.css';
import { IPodcast } from '../../interfaces/IPodcast';
import { usePodcastDataContext } from '../Podcaster';


function PodcastList() {
  const contextPodcastData = usePodcastDataContext();
  const [searchTerm, setSearchTerm] = useState<string>('');

  const navigate = useNavigate();

  const handlePodcastClick = (podcast: IPodcast) => {
    contextPodcastData.setSelectedPodcast(podcast);
    navigate(`/podcast/${podcast.id.attributes["im:id"]}`);
  };

  const filteredPodcasts: IPodcast[] = contextPodcastData.podcasts.filter((podcast: IPodcast) =>
    podcast.title.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    podcast["im:artist"].label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div>
        <FilterInput searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <div className="podcast-list">
          {filteredPodcasts.map(podcast => (
            <PodcastItem key={podcast.id.attributes["im:id"]} podcast={podcast} onPodcastClick={handlePodcastClick} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PodcastList;