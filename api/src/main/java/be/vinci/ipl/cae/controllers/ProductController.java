package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.NewProductDetails;
import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.services.ProductService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


/**
 * Controller to handle requests related to users.
 */
@RestController
@RequestMapping("/products")
public class ProductController {

  private final ProductService productService;

  /**
   * Constructor of the BatchController.
   *
   * @param productService is the injected service.
   */
  public ProductController(ProductService productService) {
    this.productService = productService;
  }

  /**
   * Gets all the products currently in sale.
   *
   * @return list of products
   */
  @GetMapping("/all")
  public String getAllProducts() {
    return "GET Products";
  }

  /**
   * Gets all the types in the database.
   *
   * @return list of types (strings)
   */
  @GetMapping("/types")
  public String getTypes() {
    return "GET Types";
  }

  /**
   * Creates a new product (in add a batch page).
   *
   * @return the id of the newly created product.
   * @role Producer
   */
  @PostMapping("/new")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public Product createNewProduct(@Valid @RequestBody NewProductDetails details) {
    return productService.addProduct(details);
  }

  /**
   * Fetches a product by its name.
   *
   * @return the product
   * @role Producer
   */
  @GetMapping("/search")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public List<ProductDto> createNewProduct(@NotBlank @RequestParam(required = true) String name) {
    return productService.searchProductsByName(name);
  }

//  /**
//   * Fetches a product by its name.
//   *
//   * @return the product
//   */
//  @GetMapping("/search")
//  public ResponseEntity<List<ProductDto>> searchProducts(@RequestParam String name) {
//    List<ProductDto> products = productService.searchProductsByName(name);
//    return ResponseEntity.ok(products);
//  }
}


