import React from 'react';
import { useNavigate } from 'react-router-dom';
import './PodcasterTitle.css';

const PodcasterTitle: React.FC = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/');
  };

  return (
    <h1 onClick={handleNavigate} className='title'>
      Podcaster
    </h1>
  );
};

export default PodcasterTitle;