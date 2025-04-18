import React, { createContext, ReactNode } from 'react';

interface PhotoInputContextType {
  photoUrl: string;
  setPhotoUrl: (photoUrl: string) => void;
  photoFile: File | undefined;
  setPhotoFile: (photoFile: File | undefined) => void;
}

const defaultPhotoInputContext: PhotoInputContextType = {
  photoUrl: '',
  setPhotoUrl: () => {},
  photoFile: undefined,
  setPhotoFile: () => {},
};

const PhotoInputContext = createContext<PhotoInputContextType>(
  defaultPhotoInputContext,
);

const PhotoInputProvider: React.FC<{
  children: ReactNode;
  photoUrl: string;
  setPhotoUrl: (photoUrl: string) => void;
  photoFile: File | undefined;
  setPhotoFile: (photoFile: File | undefined) => void;
}> = ({ children, photoUrl, setPhotoUrl, photoFile, setPhotoFile }) => {
  return (
    <PhotoInputContext.Provider
      value={{ photoUrl, photoFile, setPhotoFile, setPhotoUrl }}
    >
      {children}
    </PhotoInputContext.Provider>
  );
};

export { PhotoInputContext, PhotoInputProvider };
