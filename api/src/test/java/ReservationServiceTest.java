
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import be.vinci.ipl.cae.models.dtos.ReservationDetails;
import be.vinci.ipl.cae.models.dtos.ReservationProductLine;
import be.vinci.ipl.cae.models.entities.*;
import be.vinci.ipl.cae.repositories.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import be.vinci.ipl.cae.services.ReservationService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

@ExtendWith(MockitoExtension.class)
class ReservationServiceTest {

    @Mock private ReservationRepository reservationRepository;
    @Mock private ProductReservationRepository produitReservationRepository;
    @Mock private BatchRepository lotRepository;
    @Mock private UserRepository utilisateurRepository;
    @Mock private ReservationStatusRepository statutReservationRepository;

    @InjectMocks private ReservationService reservationService;

    private User client;
    private ReservationDetails details;
    private ReservationStatus statut;
    private Batch lot;

    @BeforeEach
    void setUp() {
        client = new User();
        client.setId(1L);

        statut = new ReservationStatus();
        statut.setStatus("created");

        lot = new Batch();
        lot.setId(1L);
        lot.setAvailableQuantity(100);
        lot.setUnitPrice(5.0);
        BatchStatus batchStatus = new BatchStatus();
        batchStatus.setStatus("available");
        lot.setStatus(batchStatus);

        details = new ReservationDetails();
        details.setRetrievalDate(LocalDate.now().toString());
        ReservationProductLine ligneProduit = new ReservationProductLine(1L, 2);
        details.setProducts(List.of(ligneProduit));
    }

   /* @Test
    void finalizeReservation_ShouldCreateReservation_WhenValid() {
        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(client));
        when(statutReservationRepository.findByStatus("created")).thenReturn(Optional.of(statut));


        reservationService.finalizeReservation(details, 1L);

        verify(reservationRepository, times(2)).save(any(Reservation.class));
        verify(produitReservationRepository, times(1)).save(any(ProductReservation.class));
        verify(lotRepository, times(1)).save(any(Batch.class));
    }*/

    @Test
    void finalizeReservation_ShouldThrowException_WhenClientNotFound() {
        when(utilisateurRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(ResponseStatusException.class, () -> reservationService.finalizeReservation(details, 1L));
    }

    @Test
    void finalizeReservation_ShouldThrowException_WhenLotNotAvailable() {
        BatchStatus batchStatus = new BatchStatus();
        batchStatus.setStatus("sold_out");
        lot.setStatus(batchStatus);

        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(client));
        when(statutReservationRepository.findByStatus("created")).thenReturn(Optional.of(statut));


        assertThrows(ResponseStatusException.class, () -> reservationService.finalizeReservation(details, 1L));
    }

    /*@Test
    void finalizeReservation_ShouldThrowException_WhenStockInsufficient() {
        details.getProducts().get(0).setQuantity(20);

        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(client));
        when(statutReservationRepository.findByStatus("created")).thenReturn(Optional.of(statut));
        when(lotRepository.findById(1L)).thenReturn(Optional.of(lot));

        assertThrows(ResponseStatusException.class, () -> reservationService.finalizeReservation(details, 1L));
    }*/

    /*@Test
    void finalizeReservation_ShouldCalculateTotalPriceCorrectly() {
        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(client));
        when(statutReservationRepository.findByStatus("created")).thenReturn(Optional.of(statut));

        reservationService.finalizeReservation(details, 1L);

        verify(reservationRepository, times(2)).save(argThat(res -> res.getTotalPrice() == 10.0));
    }*/
}
