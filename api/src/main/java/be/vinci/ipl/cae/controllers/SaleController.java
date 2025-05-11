package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.FinalizeSaleDto;
import be.vinci.ipl.cae.services.SaleService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * notificationController to handle all request.
 * related to notification.
 *
 */
@RestController
@RequestMapping("/sales")
public class SaleController {

  private final SaleService saleService;

  /**
   * constructor of sale controller.
   *
   * @param saleService is the injected saleService
   */
  public SaleController(SaleService saleService) {
    this.saleService = saleService;
  }

  /**
   * Creates a new sale.
   *
   * @param list request body containing an array
   * @return list of notificationDto
   */
  @PostMapping({"/", ""})
  @PreAuthorize("hasAnyRole('ROLE_MANAGER', 'ROLE_VOLUNTEER')")
  public void getNotifications(@Valid @RequestBody List<FinalizeSaleDto> list) {
    saleService.finalizeSale(list);
  }

}
