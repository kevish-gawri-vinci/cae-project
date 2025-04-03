
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import be.vinci.ipl.cae.models.dtos.ReservationDetails;
import be.vinci.ipl.cae.models.dtos.ReservationProductLine;
import be.vinci.ipl.cae.models.entities.*;
import be.vinci.ipl.cae.repositories.*;
import java.time.LocalDate;
import java.util.ArrayList;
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
    @Mock private ProductReservationRepository productReservationRepository;
    @Mock private BatchRepository batchRepository;
    @Mock private UserRepository utilisateurRepository;
    @Mock private ReservationStatusRepository statusReservationRepository;

    @InjectMocks private ReservationService reservationService;

    private User client;
    private ReservationDetails details;
    private ProductReservation productReservation;
    private ReservationStatus status;
    private Batch batch;
    private Product product;
    private Unit unit;
    private ProductType typeproduct;

    private ReservationProductLine productLine;

    @BeforeEach
    void setUp() {
        client = new User();
        client.setId(1L);

        unit = new Unit();
        unit.setUnit("Kg");

        typeproduct = new ProductType();
        typeproduct.setType("Fruit");

        product= new Product();
        product.setId(2L);
        product.setName("Pomme");
        product.setDescription("Une pomme toute verte bien croquante");
        product.setType(typeproduct);
        product.setUnit(unit);

        productReservation = new ProductReservation();
        productReservation.setQuantity(10);

        productLine = new ReservationProductLine();
        productLine.setQuantity(10);
        productLine.setId(3L);

        status = new ReservationStatus();
        status.setStatus("created");

        batch = new Batch();
        batch.setId(1L);
        batch.setAvailableQuantity(100);
        batch.setUnitPrice(5.0);
        BatchStatus batchStatus = new BatchStatus();
        batchStatus.setStatus("available");
        batch.setStatus(batchStatus);

        details = new ReservationDetails();
        details.setRetrievalDate(LocalDate.now().toString());
        details.setProducts(List.of(productLine));

    }

    /*@Test
    void finalizeReservation_ShouldCreateReservation_WhenValid() {
        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(client));
        when(statusReservationRepository.findByStatus("created")).thenReturn(Optional.of(status));
        when(batchRepository.findById(1L)).thenReturn(Optional.of(batch));
        when(productReservationRepository.save(any(ProductReservation.class))).thenReturn(productReservation);
        reservationService.finalizeReservation( details, 1L);

        verify(reservationRepository, times(2)).save(any(Reservation.class));
        verify(productReservationRepository, times(1)).save(any(ProductReservation.class));
        verify(batchRepository, times(1)).save(any(Batch.class));
    }*/

    @Test
    void finalizeReservation_ShouldThrowException_WhenClientNotFound() {
        when(utilisateurRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(ResponseStatusException.class, () -> reservationService.finalizeReservation(details, 1L));
    }

    @Test
    void finalizeReservation_ShouldThrowException_WhenBatchNotAvailable() {
        BatchStatus soldOutStatus = new BatchStatus();
        soldOutStatus.setStatus("sold_out");

        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(client));
        ReservationStatus createdStatus = new ReservationStatus();
        when(statusReservationRepository.findByStatus("created")).thenReturn(Optional.of(createdStatus));
        Batch batch = new Batch();
        batch.setId(details.getProducts().getFirst().getId());
        BatchStatus availableStatus = new BatchStatus();
        availableStatus.setStatus("sold_out");
        batch.setStatus(availableStatus);
        when(batchRepository.findById(details.getProducts().getFirst().getId())).thenReturn(Optional.of(batch));

        ResponseStatusException e = assertThrows(ResponseStatusException.class, () -> reservationService.finalizeReservation(details, 1L));
        assertEquals("Le produit n'est pas en vente", e.getReason());
    }

    @Test
    void finalizeReservation_ShouldThrowException_WhenInvalidQuantity() {
        details.getProducts().getFirst().setQuantity(0);

        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(client));

        assertThrows(ResponseStatusException.class, () -> reservationService.finalizeReservation(details, 1L));
    }

    @Test
    void finalizeReservation_shouldThrowException_WhenBatchNotInSale() {
        // batchAvailableQuantity is 100
        details.getProducts().getFirst().setQuantity(101);

        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(client));
        ReservationStatus createdStatus = new ReservationStatus();
        when(statusReservationRepository.findByStatus("created")).thenReturn(Optional.of(createdStatus));
        Batch batch = new Batch();
        batch.setId(details.getProducts().getFirst().getId());
        BatchStatus availableStatus = new BatchStatus();
        availableStatus.setStatus("available");
        batch.setStatus(availableStatus);
        when(batchRepository.findById(details.getProducts().getFirst().getId())).thenReturn(Optional.of(batch));

        ResponseStatusException e = assertThrows(ResponseStatusException.class, () -> {
            reservationService.finalizeReservation(details, client.getId());
        });

        assertEquals("Stock insuffisant.", e.getReason());
    }

    @Test
    void shouldFinalizeReservation() {
        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(client));
        ReservationStatus createdStatus = new ReservationStatus();
        when(statusReservationRepository.findByStatus("created")).thenReturn(Optional.of(createdStatus));
        Batch batch = new Batch();
        batch.setId(details.getProducts().getFirst().getId());
        BatchStatus availableStatus = new BatchStatus();
        availableStatus.setStatus("available");
        batch.setStatus(availableStatus);
        batch.setAvailableQuantity(12);
        when(batchRepository.findById(details.getProducts().getFirst().getId())).thenReturn(Optional.of(batch));

        reservationService.finalizeReservation(details, client.getId());

        verify(batchRepository, times(details.getProducts().size())).save(any(Batch.class));
        verify(productReservationRepository, times(details.getProducts().size())).save(any(ProductReservation.class));
        verify(reservationRepository, times(2)).save(any(Reservation.class));
    }

    /*@Test
    void finalizeReservation_ShouldCalculateTotalPriceCorrectly() {
        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(client));
        when(statusReservationRepository.findByStatus("created")).thenReturn(Optional.of(status));

        reservationService.finalizeReservation(details, 1L);

        verify(reservationRepository, times(2)).save(argThat(res -> res.getTotalPrice() == 10.0));
    }*/
}
