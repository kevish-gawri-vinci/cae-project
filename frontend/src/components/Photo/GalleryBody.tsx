import {
  Box,
  TextField,
  Button,
  Typography,
  ImageList,
  ImageListItem,
} from '@mui/material';
import { useContext, useState } from 'react';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import SearchIcon from '@mui/icons-material/Search';
import { BatchContext } from '../../contexts/BatchContext';
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';
import CloseIcon from '@mui/icons-material/Close';
import { PhotoInputContext } from '../../contexts/PhotoInputContext';

const GalleryBody = ({
  handleGalleryClose,
}: {
  handleGalleryClose: () => void;
}) => {
  const { setPhotoUrl, setPhotoFile, defaultSearchParam } =
    useContext(PhotoInputContext);
  const [photos, setPhotos] = useState<string[]>([]);
  const [emptyBodyText, setEmptyBodyText] = useState(
    'Veuillez rechercher une image',
  );
  const [searchInput, setSearchInput] = useState(defaultSearchParam ?? '');
  const [canSelect, setCanSelect] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState('');

  const { getAllImages } = useContext(BatchContext);

  const isSearchDisabled = !defaultSearchParam
    ? false
    : defaultSearchParam?.length > 0;

  const handleSearchClick = async () => {
    setEmptyBodyText('Aucune image trouvée');
    const response = await getAllImages(searchInput);
    setPhotos(response);
  };

  const handleSelect = (e: React.MouseEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    setCanSelect(true);
    setSelectedPhoto(target.src);
  };

  const handleConfirmChoice = () => {
    setPhotoUrl(selectedPhoto);
    setPhotoFile(undefined);
    handleGalleryClose();
  };

  return (
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: 'white',
        borderRadius: 1,
        padding: '25px',
        width: '40%',
        height: '70%',
      }}
    >
      <CloseIcon
        sx={{ marginLeft: '95%', marginRight: 0, cursor: 'pointer' }}
        onClick={() => handleGalleryClose()}
      />
      <Box
        sx={{
          display: 'flex',
          width: '100%',
        }}
      >
        <TextField
          variant="outlined"
          value={
            (defaultSearchParam ?? '').length > 0
              ? defaultSearchParam
              : searchInput
          }
          data-testid="gallery-search"
          onChange={(e) => setSearchInput(e.target.value)}
          sx={{
            flexGrow: 1,
            cursor: isSearchDisabled ? 'not-allowed' : 'default',
          }}
          disabled={isSearchDisabled}
        ></TextField>
        <Button
          onClick={handleSearchClick}
          data-testid="gallery-search-button"
          disabled={searchInput.length == 0}
          sx={{
            // backgroundColor: searchParam.length == 0 ? 'gray' : 'green',
            marginLeft: 2,
            '&:disabled': {
              backgroundColor: 'gray',
              color: 'white',
            },
            '&:enabled': {
              backgroundColor: 'green',
            },
            marginRight: 0,
          }}
        >
          {searchInput.length == 0 ? <SearchOffIcon /> : <SearchIcon />}
        </Button>
      </Box>
      <Box
        sx={{
          flexGrow: 0.95,
          overflowY: 'scroll',
          marginLeft: 2,
          marginRight: 2,
          marginTop: 2,
          height: '60%',
        }}
      >
        <ImageList>
          {photos.length > 0 ? (
            photos.map((photoUrl) => {
              return (
                <ImageListItem
                  key={photoUrl}
                  sx={{
                    cursor: 'pointer',
                    border:
                      selectedPhoto == photoUrl ? '4px solid green' : '0px',
                  }}
                >
                  <img
                    src={photoUrl}
                    onClick={handleSelect}
                    data-testid="photo-thumbnail"
                  />
                </ImageListItem>
              );
            })
          ) : (
            <Typography>{emptyBodyText}</Typography>
          )}
        </ImageList>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginTop: 2,
        }}
      >
        <Button
          data-testid="confirm-photo"
          sx={{
            height: 50,
            width: 50,
            borderRadius: 1,
            display: canSelect ? 'inherit' : 'none',
            backgroundColor: canSelect ? 'green' : 'gray',
            color: canSelect ? 'black' : 'white',
            // marginBottom: 2,
          }}
          onClick={handleConfirmChoice}
        >
          {canSelect ? <CheckIcon /> : <ClearIcon />}
        </Button>
      </Box>
    </Box>
  );
};

export default GalleryBody;
