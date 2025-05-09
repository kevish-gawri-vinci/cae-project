package be.vinci.ipl.cae.models.dtos;

import java.time.LocalDate;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * dto for the notification.
 */
@Data
@NoArgsConstructor
public class NotificationDto {

  private Long id;
  private InSaleBatchDto inSaleBatchDto;
  private String message;
  private String reason;
  private LocalDate dateTime;
  private Boolean isRead;
}
