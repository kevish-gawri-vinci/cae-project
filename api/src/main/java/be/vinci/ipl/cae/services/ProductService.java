package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.entities.Product;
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
   * @param productRepository     is an injected repository.
   * @param productTypeRepository is an injected repository.
   * @param unitRepository        is an injected repository.
   */
  public ProductService(ProductRepository productRepository,
      ProductTypeRepository productTypeRepository,
      UnitRepository unitRepository) {
    this.productRepository = productRepository;
    this.productTypeRepository = productTypeRepository;
    this.unitRepository = unitRepository;

  }

  /**
   * Get the products by name.
   *
   * @param name name of the product.
   * @return the products if found.
   * @throws ResponseStatusException if no product found.
   */
  public List<ProductDto> searchProductsByName(String name) {

    List<Product> products = searchByName(name);
    return buildProductsDto(products);
  }

  private List<ProductDto> buildProductsDto(List<Product> products) {
    List<ProductDto> list = new ArrayList<>();
    for (Product value : products) {
      ProductDto res = new ProductDto();
      res.setName(value.getName());
      res.setType(value.getType().getType());
      res.setUnit(value.getUnit().getUnit());
      res.setDescription(value.getDescription());
      list.add(res);
    }
    return list;
  }


  private List<Product> searchByName(String name) {
    // TODO CHANGE FOR ITERATION 3
    return productRepository.findByNameContainingIgnoreCase(name)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "Aucun produit trouvé"
        ));
  }
}
