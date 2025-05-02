import React, { createContext, ReactNode } from 'react';

interface PhotoInputContextType {
  photoUrl: string;
  setPhotoUrl: (photoUrl: string) => void;
  photoFile: File | undefined;
  setPhotoFile: (photoFile: File | undefined) => void;
  defaultSearchParam?: string;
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
  defaultSearchParam?: string;
}> = ({
  children,
  photoUrl,
  setPhotoUrl,
  photoFile,
  setPhotoFile,
  defaultSearchParam = '',
}) => {
  return (
    <PhotoInputContext.Provider
      value={{
        photoUrl,
        photoFile,
        setPhotoFile,
        setPhotoUrl,
        defaultSearchParam,
      }}
    >
      {children}
    </PhotoInputContext.Provider>
  );
};

export { PhotoInputContext, PhotoInputProvider };
