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
  @GetMapping("/all")
  public String getAllProducts() {
    return "GET Products";
  }

  @GetMapping("/types")
  public String getTypes() {
    return "GET Types";
  }

  @PostMapping("/new")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public String createNewProduct () {
    return "Product created!";
  }
}


