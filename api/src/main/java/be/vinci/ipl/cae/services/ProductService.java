package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.models.dtos.NewProductDetails;
import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.models.entities.ProductType;
import be.vinci.ipl.cae.models.entities.Unit;
import be.vinci.ipl.cae.repositories.ProductRepository;
import be.vinci.ipl.cae.repositories.ProductTypeRepository;
import be.vinci.ipl.cae.repositories.UnitRepository;

import java.util.stream.Collectors;
import java.util.List;
import java.util.ArrayList;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

/**
 * Product service.
 */
@Service
public class ProductService {

  private final ProductRepository productRepository;
  private final ProductTypeRepository productTypeRepository;
  private final UnitRepository unitRepository;

  /**
   * Contructor of the service.
   *
   * @param productRepository is an injected repository.
   * @param productTypeRepository is an injected repository.
   * @param unitRepository is an injected repository.
   */
  public ProductService(
      ProductRepository productRepository,
      ProductTypeRepository productTypeRepository,
      UnitRepository unitRepository) {
    this.productRepository = productRepository;
    this.productTypeRepository = productTypeRepository;
    this.unitRepository = unitRepository;
  }

  /**
   * Create a new product.
   *
   * @param details are the details of the new product.
   * @return the newly created product.
   */
  public Product addProduct(NewProductDetails details) {
    // Check if product of the name already exists
    boolean existingProduct = productRepository.existsByName(details.getName());
    if (existingProduct) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "Un produit existe déjà avec ce nom");
    }

    Product newProduct = new Product();
    newProduct.setName(details.getName());
    newProduct.setDescription(details.getDescription());

    Unit unit = unitRepository.findByUnit(details.getUnit());
    if (unit == null) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unité invalide");
    }
    newProduct.setUnit(unit);

    ProductType type = productTypeRepository.findByType(details.getType());
    if (type == null) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Type de produit invalide");
    }
    newProduct.setType(type);
    productRepository.save(newProduct);
    return newProduct;
  }

  /**
   * Get the product by name.
   *
   * @param name name of the product.
   * @return the product if found.
   * @throws ResponseStatusException if no product found.
   */
  public ProductDto searchProductByName(String name) {
    ProductDto res = new ProductDto();
    Product product = productRepository.findByNameIgnoreCase(name)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "Produit n'existe pas"
        ));
    res.setName(product.getName());
    res.setType(product.getType().getType());
    res.setUnit(product.getUnit().getUnit());
    res.setDescription(product.getDescription());
    return res;
  }
  
  public List<ProductDto> publicSearchProducts(String keyword, String type) {
    List<Product> products;
    if (keyword == null || keyword.trim().isEmpty()) {
        // Si le mot-clé est vide ou null, recherche tous les produits
        if (type == null || type.trim().isEmpty()) {
            // Récupère tous les produits si le type est aussi vide
            Iterable<Product> productsIterable = productRepository.findAll();
            products = new ArrayList<>();
            productsIterable.forEach(products::add);
        } else {
            // Recherche par type uniquement
            products = productRepository.findByType_NameIgnoreCase(type);
        }
    } else {
        // Recherche par mot-clé
        if (type == null || type.trim().isEmpty()) {
            // Recherche uniquement par mot-clé
            products = productRepository.findByNameContainingIgnoreCase(keyword);
        } else {
            // Recherche par mot-clé ET par type
            products = productRepository.findByNameContainingIgnoreCaseAndType_NameIgnoreCase(keyword, type);
        }
    }
    
    return products.stream()
      .map(product -> {
        ProductDto dto = new ProductDto();
        dto.setName(product.getName());
        dto.setDescription(product.getDescription());
        dto.setType(product.getType().getType());
        dto.setUnit(product.getUnit().getUnit());
        return dto;
      })
      .collect(Collectors.toList());
}

public List<ProductDto> searchProductsByType(String type) {
  List<Product> products;
  
  if (type == null || type.trim().isEmpty()) {
      // Si aucun type n'est spécifié, on retourne une liste vide ou tous les produits
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Type de produit requis");
  } else {
      // Recherche par type uniquement
      products = productRepository.findByType_NameIgnoreCase(type);
  }

  return products.stream()
      .map(product -> {
          ProductDto dto = new ProductDto();
          dto.setName(product.getName());
          dto.setDescription(product.getDescription());
          dto.setType(product.getType().getType());
          dto.setUnit(product.getUnit().getUnit());
          return dto;
      })
      .collect(Collectors.toList());
}

}

