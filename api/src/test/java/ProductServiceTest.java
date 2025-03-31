package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.models.dtos.NewProductDetails;
import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.models.entities.ProductType;
import be.vinci.ipl.cae.models.entities.Unit;
import be.vinci.ipl.cae.repositories.ProductRepository;
import be.vinci.ipl.cae.repositories.ProductTypeRepository;
import be.vinci.ipl.cae.repositories.UnitRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository repositoryProduit;

    @Mock
    private ProductTypeRepository repositoryTypeProduit;

    @Mock
    private UnitRepository repositoryUnite;

    @InjectMocks
    private ProductService serviceProduit;

    private NewProductDetails detailsProduit;
    private Product produit;
    private ProductType typeProduit;
    private Unit unite;

    @BeforeEach
    void setUp() {
        detailsProduit = new NewProductDetails();
        detailsProduit.setName("Pomme");
        detailsProduit.setDescription("Une pomme rouge");
        detailsProduit.setType("Fruit");
        detailsProduit.setUnit("Kg");

        typeProduit = new ProductType();
        typeProduit.setType("Fruit");

        unite = new Unit();
        unite.setUnit("Kg");

        produit = new Product();
        produit.setName("Pomme");
        produit.setDescription("Une pomme rouge");
        produit.setType(typeProduit);
        produit.setUnit(unite);
    }

    @Test
    void addProduct_shouldReturnProductIfAllValid() {
        when(repositoryProduit.existsByName(detailsProduit.getName())).thenReturn(false);
        when(repositoryTypeProduit.findByType(detailsProduit.getType())).thenReturn(typeProduit);
        when(repositoryUnite.findByUnit(detailsProduit.getUnit())).thenReturn(unite);
        when(repositoryProduit.save(any(Product.class))).thenReturn(produit);

        Product resultat = serviceProduit.addProduct(detailsProduit);

        assertNotNull(resultat);
        assertEquals("Pomme", resultat.getName());
        verify(repositoryProduit).save(any(Product.class));
    }

    @Test
    void addProduct_ShouldThrowExceptionIfProductAlreadyExists() {
        when(repositoryProduit.existsByName(detailsProduit.getName())).thenReturn(true);

        assertThrows(ResponseStatusException.class, () -> serviceProduit.addProduct(detailsProduit));
    }

    @Test
    void addProduct_ShouldThrowExceptionIfUnitInvalid() {
        when(repositoryProduit.existsByName(detailsProduit.getName())).thenReturn(false);
        when(repositoryUnite.findByUnit(detailsProduit.getUnit())).thenReturn(null);

        assertThrows(ResponseStatusException.class, () -> serviceProduit.addProduct(detailsProduit));
    }

    @Test
    void addProduct_ShouldThrowExceptionIfProductTypeInvalid() {
        when(repositoryProduit.existsByName(detailsProduit.getName())).thenReturn(false);
        when(repositoryTypeProduit.findByType(detailsProduit.getType())).thenReturn(null);
        when(repositoryUnite.findByUnit(detailsProduit.getUnit())).thenReturn(unite);

        assertThrows(ResponseStatusException.class, () -> serviceProduit.addProduct(detailsProduit));
    }

    @Test
    void searchProductByName_ShouldReturnProductIfExists() {
        when(repositoryProduit.findByNameIgnoreCase("Pomme")).thenReturn(Optional.of(produit));

        ProductDto resultat = serviceProduit.searchProductByName("Pomme");

        assertNotNull(resultat);
        assertEquals("Pomme", resultat.getName());
    }

    @Test
    void searchProductByName_ShouldThrowExceptionIfProductNotFound() {
        when(repositoryProduit.findByNameIgnoreCase("Pomme")).thenReturn(Optional.empty());

        assertThrows(ResponseStatusException.class, () -> serviceProduit.searchProductByName("Pomme"));
    }
}
