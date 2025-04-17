import React, { useContext } from 'react';
import { PhotoInputContext } from '../../contexts/PhotoInputContext';
import SelectedPhoto from './SelectedPhoto';
import PhotoInputs from './PhotoInputs';

const PhotoSection: React.FC = () => {
  const { photoUrl, photoFile } = useContext(PhotoInputContext);
  return (
    <>
      {photoUrl.length > 0 || photoFile ? <SelectedPhoto /> : <PhotoInputs />}
    </>
  );
};

export default PhotoSection;
