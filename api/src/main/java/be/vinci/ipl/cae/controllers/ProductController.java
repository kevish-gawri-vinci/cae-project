package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.EditProducTypeDto;
import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.dtos.ProductSale;
import be.vinci.ipl.cae.models.entities.ProductType;
import be.vinci.ipl.cae.services.ProductService;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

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
   * Fetches a product by its name.
   *
   * @return the product
   */
  @GetMapping("/search")
  @PreAuthorize("hasAnyRole('ROLE_PRODUCER', 'ROLE_MANAGER')")
  public List<ProductDto> getProductByName(@NotBlank @RequestParam(required = true) String name) {
    return productService.searchProductsByName(name);
  }

  /**
   * Fetches the sales in the year (if present) or all time.
   *
   * @param id id of the product
   * @param year filter parameter of year, optionnal
   * @return product sale object containing sales by months.
   */
  @GetMapping("/{id}/sales")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public ProductSale getSalesForProduct(
      @NotNull @PathVariable Long id,
      @RequestParam(required = false, defaultValue = "0") int year
  ) {
    int currentYear = java.time.Year.now().getValue();
    if (year > 2020 && year <= currentYear) {
      return productService.getSalesForProductAndYear(id, year);
    } else if (year == 0) {
      return productService.getSalesForProductAllTime(id);
    } else {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
    }
  }

  /**
   * Gets all the types in the database.
   *
   * @return list of types (strings)
   */
  @GetMapping("/types")
  @PreAuthorize("hasAnyRole('ROLE_PRODUCER', 'ROLE_MANAGER')")
  public List<ProductType> getTypes() {
    return productService.getAllProductTypes();
  }

  /**
   * get request to creat a new product type.
   *
   * @param productType is the new product type
   */
  @PostMapping("/type")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public void createProductType(@RequestBody Map<String, String> productType) {
    productService.createNewProductType(productType.get("productType"));
  }

  /**
   * change the type of one old productType.
   *
   * @param editProductTypeDto contain new and old product type
   */
  @PostMapping("/type/edit")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public void editProductType(@RequestBody EditProducTypeDto editProductTypeDto) {
    productService.editProductType(editProductTypeDto);
  }
}


