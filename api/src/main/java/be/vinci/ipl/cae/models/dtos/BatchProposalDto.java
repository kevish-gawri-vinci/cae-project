package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for batch proposals.
 */
@Data
@NoArgsConstructor
public class BatchProposalDto {
  @NotNull(message = "Champs du produit invalide")
  @Valid
  private ProductDto product;

  @NotBlank(message = "Champs de date de disponibilité invalide")
  private String availabilityDate;

  @NotEmpty(message = "Champs du prix invalide")
  @Min(value = 0, message = "Le prix unitaire doit être supérieur à 0")
  private double unitPrice;

  @NotBlank(message = "Champs de l'URL de l'image invalide")
  private String photoUrl;

  @NotEmpty(message = "Champs de quantité invalide")
  @Min(message = "La quantité doit être supérieur à 1", value = 1)
  private int quantity;
}
