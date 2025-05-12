package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;
import lombok.NoArgsConstructor;



/**
 * Response DTO of Manager refuse Batch.
 */
@Data
@NoArgsConstructor
public class BatchDecisionDto {

  private String reason;

  @NotBlank(message = "Veuillez donne votre decision")
  @Pattern(regexp = "accept|refuse", message = "Decision doit etre 'accept' ou 'refuse'")
  private String decision;

  @NotNull
  private Long version;
}
