import React, { createContext, useContext, useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { getAllOriginsApiApple } from '../api/apiApple';
import PodcasterTitle from './PodcasterTitle';
import PodcastList from './PodcastsList/PodcastList';
import { PodcastDetails } from './PodcastDetail/PodcastDetails';
import { EpisodeDetails } from './PodcastDetail/EpisodeDetails';

export const PodcastContext = createContext<{
  podcasts: any;
  setPodcasts: React.Dispatch<any>;
  selectedPodcast: any;
  setSelectedPodcast: React.Dispatch<any>;
  episodesSelectedPodcast: any;
  setEpisodesSelectedPodcast: React.Dispatch<any>;
}>({
  podcasts: null,
  setPodcasts: () => { },
  selectedPodcast: null,
  setSelectedPodcast: () => { },
  episodesSelectedPodcast: null,
  setEpisodesSelectedPodcast: () => { },
});

const Podcaster: React.FC = () => {
  const [episodesSelectedPodcast, setEpisodesSelectedPodcast] = useState<any>(null);
  const [podcasts, setPodcasts] = useState<any>(null);
  const [selectedPodcast, setSelectedPodcast] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);

      try {
        const storedPodcasts = localStorage.getItem('podcasts');
        if (storedPodcasts) {
          setPodcasts(JSON.parse(storedPodcasts));
        }

        if (!storedPodcasts || Date.now() - Number(localStorage.getItem('lastFetchTime')) > 24 * 60 * 60 * 1000) {
          const refreshData = await getAllOriginsApiApple();
          setPodcasts(refreshData.feed.entry);
          localStorage.setItem('podcasts', JSON.stringify(refreshData.feed.entry));
          localStorage.setItem('lastFetchTime', Date.now().toString());
        }
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);


  const podcastContextValue = { podcasts, setPodcasts, selectedPodcast, setSelectedPodcast, episodesSelectedPodcast, setEpisodesSelectedPodcast };

  return (

    <div>
      {loading ? (
        <p>Cargando...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <div>
          <PodcastContext.Provider value={podcastContextValue}>
            <Router>
              <div>
                <PodcasterTitle />
                <Routes>
                  <Route path="/" element={
                    <PodcastList />} />
                  <Route path="/podcast/:id" element={
                    <PodcastDetails />} />
                  <Route path="/podcast/:id/episode/:episodeId" element={
                    <EpisodeDetails />} />
                </Routes>
              </div>
            </Router>
          </PodcastContext.Provider>
        </div>
      )}
    </div>
  );
};

export function usePodcastDataContext() {
  const context = useContext(PodcastContext)
  if (!context) {
    throw new Error("usePodcastDataContext must be used within a PodcastDataProvider")
  } else {
    return context;
  }
};

export default Podcaster;