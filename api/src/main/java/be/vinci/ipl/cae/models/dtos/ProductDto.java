package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response DTO of products.
 * Used for response for products search, for request body of batch proposal
 * and for response of producer batches list.
 */
@Data
@NoArgsConstructor
public class ProductDto {
  private Long id;
  @NotBlank(message = "Nom du produit ne peut pas être vide")
  private String name;
  @NotBlank(message = "Le description du produit ne peut pas être vide")
  private String description;
  @NotBlank(message = "L'unité n'est pas remplie")
  private String unit;
  @NotBlank(message = "Le type n'est pas rempli")
  private String type;
}
