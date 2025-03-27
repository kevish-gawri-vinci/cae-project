package be.vinci.ipl.cae.controllers;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Controller to handle requests related to users.
 */
@RestController
@RequestMapping("/products")
public class ProductController {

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
   * @role Manager
   * @return the id of the newly created product.
   */
  @PostMapping("/new")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public String createNewProduct() {
    return "Product created!";
  }
}


