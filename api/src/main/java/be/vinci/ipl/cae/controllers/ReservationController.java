package be.vinci.ipl.cae.controllers;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/reservations")
public class ReservationController {
  @PostMapping("/finalize")
  @PreAuthorize("hasRole('ROLE_CUSTOMER')")
  public String finalizeReservation() {
    return "Reservation created! ";
  }
}
