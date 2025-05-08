package be.vinci.ipl.cae.models.dtos;


import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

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
