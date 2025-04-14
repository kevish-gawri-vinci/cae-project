import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import be.vinci.ipl.cae.models.dtos.NewProductDetails;
import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.models.entities.ProductType;
import be.vinci.ipl.cae.models.entities.Unit;
import be.vinci.ipl.cae.repositories.ProductRepository;
import be.vinci.ipl.cae.repositories.ProductTypeRepository;
import be.vinci.ipl.cae.repositories.UnitRepository;
import be.vinci.ipl.cae.services.ProductService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private ProductTypeRepository productTypeRepository;

    @Mock
    private UnitRepository unitRepository;

    @InjectMocks
    private ProductService productService;

    private NewProductDetails productDetails;
    private ProductType productType;
    private Unit unit;


    @Test
    void searchProductByName_ShouldReturnProductIfExists() {
        Product product = new Product();
        product.setName("Tomates");
        product.setDescription("Tomates rouges venant d'Espagne");
        productType = new ProductType();
        productType.setType("fruit");
        unit = new Unit();
        unit.setUnit("kg");
        product.setUnit(unit);
        product.setType(productType);
        List<Product> products = new ArrayList<>();
        System.out.println(product);
        products.add(product);

        String searchParam = "tom";

        when(productRepository.findByNameContainingIgnoreCase(searchParam)).thenReturn(Optional.of(products));

        List<ProductDto> result = productService.searchProductsByName(searchParam);

        assertEquals(result.size(), products.size());
        assertEquals(result.getFirst().getName(), products.getFirst().getName());
        assertEquals(result.getFirst().getDescription(), products.getFirst().getDescription());
        assertEquals(result.getFirst().getUnit(), products.getFirst().getUnit().getUnit());
        assertEquals(result.getFirst().getType(), products.getFirst().getType().getType());
    }

    @Test
    void searchProductByName_ShouldThrowExceptionIfProductNotFound() {
        String searchParam = "tom";
        when(productRepository.findByNameContainingIgnoreCase(searchParam)).thenReturn(Optional.empty());
        assertThrows(ResponseStatusException.class, () -> productService.searchProductsByName(searchParam), "Aucun produit trouvé");
    }
}
