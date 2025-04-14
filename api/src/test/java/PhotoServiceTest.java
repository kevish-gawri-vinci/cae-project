import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import be.vinci.ipl.cae.models.entities.Photo;
import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.repositories.PhotoRepository;
import be.vinci.ipl.cae.repositories.ProductRepository;
import be.vinci.ipl.cae.services.PhotoService;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;


@ExtendWith(MockitoExtension.class)
public class PhotoServiceTest {

  @Mock
  private PhotoRepository photoRepository;

  @Mock
  private ProductRepository productRepository;

  @InjectMocks
  private PhotoService photoService;

  @Test
  void getPhotoByProductName_ShouldReturnEmptyList_WhenNoProductFound() {
    String searchParam = "nonExistingProduct";

    when(productRepository.findByNameContainingIgnoreCase(searchParam)).thenReturn(Optional.empty());

    List<String> result = photoService.getPhotoByProductName(searchParam);

    assertEquals(0, result.size());

    verify(productRepository, times(1)).findByNameContainingIgnoreCase(any(String.class));
  }

  @Test
  void getPhotoByProductName_ShouldReturnList_WithOneProductFoundWithOnePhoto() {
    String searchParam = "product";
    Product product = new Product();
    List<Product> products = new ArrayList<>();
    products.add(product);
    String url = "https://fake-url.com/photo.jpg";
    Photo photo = new Photo();
    photo.setProduct(product);
    photo.setUrl(url);
    List<Photo> photoList = new ArrayList<>();
    photoList.add(photo);

    when(productRepository.findByNameContainingIgnoreCase(searchParam)).thenReturn(Optional.of(products));
    when(photoRepository.findAllByProduct(product)).thenReturn(Optional.of(photoList));

    List<String> result = photoService.getPhotoByProductName(searchParam);

    assertEquals(1, result.size());
    assertEquals(url, result.getFirst());

    verify(productRepository, times(1)).findByNameContainingIgnoreCase(any(String.class));
    verify(photoRepository, times(1)).findAllByProduct(any(Product.class));
  }

  @Test
  void getPhotoByProductName_ShouldReturnList_WithOneProductFoundWithoutPhoto() {
    String searchParam = "product";
    Product product = new Product();
    List<Product> products = new ArrayList<>();
    products.add(product);

    when(productRepository.findByNameContainingIgnoreCase(searchParam)).thenReturn(Optional.of(products));
    when(photoRepository.findAllByProduct(product)).thenReturn(Optional.empty());

    List<String> result = photoService.getPhotoByProductName(searchParam);

    assertEquals(0, result.size());

    verify(productRepository, times(1)).findByNameContainingIgnoreCase(any(String.class));
    verify(photoRepository, times(1)).findAllByProduct(any(Product.class));
  }
}
