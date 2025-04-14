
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

import be.vinci.ipl.cae.services.BatchService;
import be.vinci.ipl.cae.services.ReservationService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

@ExtendWith(MockitoExtension.class)
class ReservationServiceTest {

    @Mock private ReservationRepository reservationRepository;
    @Mock private ProductReservationRepository productReservationRepository;
    @Mock private BatchRepository batchRepository;
    @Mock private BatchService batchService;

    @InjectMocks private ReservationService reservationService;

    private User client;
    private ReservationDetails details;
    private ProductReservation productReservation;
    private ReservationStatus status;
    private Batch batch;
    private Product product;
    private Unit unit;
    private ProductType productType;

    private ReservationProductLine productLine;

    @BeforeEach
    void setUp() {
        client = new User();
        client.setId(1L);

        unit = new Unit();
        unit.setUnit("kg");

        productType = new ProductType();
        productType.setType("fruit");

        product= new Product();
        product.setId(2L);
        product.setName("Pomme");
        product.setDescription("Une pomme toute verte bien croquante");
        product.setType(productType);
        product.setUnit(unit);

        productLine = new ReservationProductLine();
        productLine.setQuantity(10);
        productLine.setId(3L);

        status = new ReservationStatus();
        status.setStatus("created");

        batch = new Batch();
        batch.setId(3L); // BatchId == productLineId (
        batch.setAvailableQuantity(100);
        batch.setUnitPrice(5.0);
        BatchStatus batchStatus = new BatchStatus();
        batchStatus.setStatus("available");
        batch.setStatus(batchStatus);

        details = new ReservationDetails();
        details.setRetrievalDate(LocalDate.now().toString());
        details.setProducts(List.of(productLine));

    }

    @Test
    void finalizeReservation_ShouldThrowException_WhenBatchIsNotInSale() {
        Reservation reservation = new Reservation();
        reservation.setCustomer(client);
        BatchStatus refusedStatus = new BatchStatus();
        refusedStatus.setStatus("refused");
        batch.setStatus(refusedStatus);

        when(reservationRepository.save(any(Reservation.class))).thenReturn(reservation);
        when(batchRepository.findById(productLine.getId())).thenReturn(Optional.of(batch));

        ResponseStatusException exception = assertThrows(
            ResponseStatusException.class,
            () -> reservationService.finalizeReservation(details, client)
        );

        assertEquals("Le produit n'est pas en vente", exception.getReason());

        verify(reservationRepository, times(1)).save(any(Reservation.class));
        verify(reservationRepository, times(1)).delete(any(Reservation.class));
    }

    @Test
    void finalizeReservation_ShouldThrowException_WhenQuantityLessThanZero() {
        Reservation reservation = new Reservation();
        reservation.setCustomer(client);
        details.getProducts().getFirst().setQuantity(-1);

        when(reservationRepository.save(any(Reservation.class))).thenReturn(reservation);
        when(batchRepository.findById(productLine.getId())).thenReturn(Optional.of(batch));

        assertThrows(ResponseStatusException.class, () -> reservationService.finalizeReservation(details, client), "Quantité invalide");

        verify(reservationRepository, times(1)).save(any(Reservation.class));
        verify(reservationRepository, times(1)).delete(any(Reservation.class));
    }

    @Test
    void finalizeReservation_ShouldThrowException_WhenQuantityMoreThanAvailableQuantity() {
        Reservation reservation = new Reservation();
        reservation.setCustomer(client);
        details.getProducts().getFirst().setQuantity(101); // batch.getAvailableQuantity = 100

        when(reservationRepository.save(any(Reservation.class))).thenReturn(reservation);
        when(batchRepository.findById(3L)).thenReturn(Optional.of(batch));

        ResponseStatusException exception = assertThrows(
            ResponseStatusException.class,
            () -> reservationService.finalizeReservation(details, client)
        );

        assertEquals("Quantité invalide", exception.getReason());

        verify(reservationRepository, times(1)).save(any(Reservation.class));
        verify(reservationRepository, times(1)).delete(any(Reservation.class));
    }

    @Test
    void finalizeReservation_ShouldFinalize() {
        Reservation reservation = new Reservation();
        reservation.setCustomer(client);

        double totalPrice = batch.getUnitPrice() * productLine.getQuantity();

        when(reservationRepository.save(any(Reservation.class)))
            .thenAnswer(invocation -> invocation.getArgument(0)); // Returns the first argument in the save
        when(batchRepository.findById(productLine.getId())).thenReturn(Optional.of(batch));

        reservationService.finalizeReservation(details, client);

        // Capture the reservation as it changes many times
        ArgumentCaptor<Reservation> reservationCaptor = ArgumentCaptor.forClass(Reservation.class);
        verify(reservationRepository, times(2)).save(reservationCaptor.capture());

        Reservation saved = reservationCaptor.getValue();
        assertEquals(totalPrice, saved.getTotalPrice());

        System.out.println(reservationCaptor.getValue());

        verify(productReservationRepository, times(1)).save(any(ProductReservation.class));
        verify(batchRepository, times(1)).save(any(Batch.class));
        verify(reservationRepository, times(2)).save(any(Reservation.class));
    }

    @Test
    void finalizeReservation_ShouldFinalize_WhenAvailableQuantityBecomesZero() {
        Reservation reservation = new Reservation();
        reservation.setCustomer(client);
        details.getProducts().getFirst().setQuantity(100);
        BatchStatus soldOuStatus = new BatchStatus();
        soldOuStatus.setStatus("sold_out");

        double totalPrice = batch.getUnitPrice() * productLine.getQuantity();

        when(reservationRepository.save(any(Reservation.class)))
            .thenAnswer(invocation -> invocation.getArgument(0)); // Returns the first argument in the save
        when(batchRepository.findById(productLine.getId())).thenReturn(Optional.of(batch));
        when(batchService.getStatus("sold_out")).thenReturn(soldOuStatus);

        reservationService.finalizeReservation(details, client);

        // Capture the reservation as it changes many times
        ArgumentCaptor<Reservation> reservationCaptor = ArgumentCaptor.forClass(Reservation.class);
        verify(reservationRepository, times(2)).save(reservationCaptor.capture());

        Reservation saved = reservationCaptor.getValue();
        assertEquals(totalPrice, saved.getTotalPrice());

        System.out.println(batch);

        verify(productReservationRepository, times(1)).save(any(ProductReservation.class));
        verify(batchRepository, times(1)).save(any(Batch.class));
        verify(reservationRepository, times(2)).save(any(Reservation.class));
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


    /*@Test
    void finalizeReservation_ShouldCalculateTotalPriceCorrectly() {
        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(client));
        when(statusReservationRepository.findByStatus("created")).thenReturn(Optional.of(status));

        reservationService.finalizeReservation(details, 1L);

        verify(reservationRepository, times(2)).save(argThat(res -> res.getTotalPrice() == 10.0));
    }*/
}
