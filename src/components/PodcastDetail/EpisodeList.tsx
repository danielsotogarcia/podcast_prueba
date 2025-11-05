import React from 'react';
import EpisodeItem from './EpisodeItem';
import './EpisodeList.css';

export interface Episode {
  collectionId: string;
  trackId: string;
  trackName: string;
  releaseDate: string;
  trackTimeMillis: number;
}

export interface EpisodeListProps {
  episodes: Episode[];
}

function EpisodeList({ episodes }: EpisodeListProps) {
  return (
    <div className="episode-list">
      <div className="episode-list-header">
        <p>Episodes: {episodes.length}</p>
      </div>

      <div className="container-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Duration</th>
            </tr>
          </thead>
          <tbody>
            {episodes.map((episode, index) => (
              index !== 0 && <tr className={`item ${index % 2 === 0 ? 'even' : 'odd'}`} key={index}>
                <EpisodeItem episode={episode} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default EpisodeList;