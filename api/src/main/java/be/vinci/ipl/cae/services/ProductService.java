package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.models.dtos.NewProductDetails;
import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.models.entities.ProductType;
import be.vinci.ipl.cae.models.entities.Unit;
import be.vinci.ipl.cae.repositories.ProductRepository;
import be.vinci.ipl.cae.repositories.ProductTypeRepository;
import be.vinci.ipl.cae.repositories.UnitRepository;
import java.util.ArrayList;
import java.util.List;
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
  public ProductService(ProductRepository productRepository, ProductTypeRepository productTypeRepository, UnitRepository unitRepository) {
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
  public List<ProductDto> searchProductsByName(String name) {

    List<Product> products = productRepository.findByNameContainingIgnoreCase(name);
    List<ProductDto> list = new ArrayList<>();
    for (Product value : products) {
      ProductDto res = new ProductDto();
      res.setName(value.getName());
      res.setType(value.getType().getType());
      res.setUnit(value.getUnit().getUnit());
      res.setDescription(value.getDescription());
      list.add(res);
    }
    System.out.println(name);
    System.out.println(list);
    return list;
  }

  /**
 * Get the products by type.
 *
 * @param type type of the product.
 * @return the products of the given type.
 * @throws ResponseStatusException if no products found.
 */
public List<ProductDto> searchProductsByType(String type) {

  // Recherche des produits par type dans la base de données (en ignorant la casse)
  List<Product> products = productRepository.findByTypeContainingIgnoreCase(type);

  // Liste de résultats (DTO)
  List<ProductDto> list = new ArrayList<>();

  // Pour chaque produit trouvé, créer un DTO et l'ajouter à la liste
  for (Product value : products) {
      ProductDto res = new ProductDto();
      res.setName(value.getName());
      res.setType(value.getType().getType());
      res.setUnit(value.getUnit().getUnit());
      res.setDescription(value.getDescription());
      list.add(res);
  }

  // Affichage dans la console pour débogage
  System.out.println(type);
  System.out.println(list);

  // Retourne la liste des produits correspondants au type
  return list;
}


}
