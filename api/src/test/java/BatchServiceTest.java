import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import be.vinci.ipl.cae.models.dtos.BatchProposalDto;
import be.vinci.ipl.cae.models.dtos.BatchResponse;
import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.entities.*;
import be.vinci.ipl.cae.repositories.*;
import be.vinci.ipl.cae.services.BatchService;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

@ExtendWith(MockitoExtension.class)
class BatchServiceTest {

    @Mock
    private BatchRepository batchRepository;

    @Mock
    private ProducerRepository producerRepository;

    @Mock
    private BatchStatusRepository batchStatusRepository;

    @Mock
    private ProductRepository productRepository;

    @Mock
    private ProductTypeRepository productTypeRepository;

    @Mock
    private UnitRepository unitRepository;

    @Mock
    private PhotoRepository photoRepository;

    @InjectMocks
    private BatchService batchService;

    private Producer producer;
    private BatchStatus status;
    private Product product;
    private Batch batch;
    private Photo photo;
    private Unit unit;
    private ProductType type;

    @BeforeEach
    void setUp() {
        producer = new Producer();
        producer.setId(1L);

        unit = new Unit();
        unit.setUnit("Kg");

        type = new ProductType();
        type.setType("Fruit");

        status = new BatchStatus();
        status.setStatus("sold_out");

        product = new Product();
        product.setName("Pomme Golden");
        product.setUnit(unit);
        product.setType(type);
        product.setDescription("Pomme Golden de qualité supérieure");

        photo = new Photo();
        photo.setUrl("http://example.com/photo.jpg");

        batch = new Batch();
        batch.setId(1L);
        batch.setProducer(producer);
        batch.setStatus(status);
        batch.setProduct(product);
        batch.setPhoto(photo);
    }

    @Test
    void shouldGetPastReservations() {
        when(producerRepository.getProducerById(1L)).thenReturn(Optional.of(producer));
        when(batchStatusRepository.findByStatus("sold_out")).thenReturn(status);
        System.out.println("status: " + status.getStatus());
        System.out.println(batchStatusRepository.findByStatus(("sold_out")));
        when(batchRepository.findByProducerAndStatus(producer, status)).thenReturn(Collections.singletonList(batch));
        List<BatchResponse> result = batchService.getPastReservations(1L);

        assertFalse(result.isEmpty());
        assertEquals(1, result.size());
        verify(batchRepository, times(1)).findByProducerAndStatus(producer, status);
    }

    @Test
    void shouldThrowExceptionWhenProducerNotFound() {
        when(producerRepository.getProducerById(1L)).thenReturn(Optional.empty());

        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () ->
                batchService.getPastReservations(1L));

        assertEquals("401 UNAUTHORIZED \"Accès interdit\"", exception.getMessage());
    }

    @Test
    void shouldAddBatch() {
        BatchProposalDto proposal = new BatchProposalDto();
        ProductDto productDto = new ProductDto();
        productDto.setName("Pomme Golden");
        proposal.setProduct(productDto);
        proposal.setAvailabilityDate("2025-04-01");
        proposal.setQuantity(100);
        proposal.setUnitPrice(5.0);

        when(producerRepository.getProducerById(1L)).thenReturn(Optional.of(producer));
        when(productRepository.findByNameIgnoreCase("Pomme Golden")).thenReturn(Optional.of(product));
        when(batchStatusRepository.findByStatus("proposed")).thenReturn(status);

        batchService.addBatch(proposal, 1L);

        verify(batchRepository, times(1)).save(any(Batch.class));
    }

    @Test
    void souldAddBatchWithNewProduct() {
        BatchProposalDto proposal = new BatchProposalDto();
        ProductDto productDto = new ProductDto();
        productDto.setName("Pomme Golden");
        proposal.setProduct(productDto);
        proposal.setAvailabilityDate("2025-04-01");
        proposal.setQuantity(100);
        proposal.setUnitPrice(5.0);

        when(producerRepository.getProducerById(1L)).thenReturn(Optional.of(producer));
        when(productRepository.findByNameIgnoreCase("Pomme Golden")).thenReturn(Optional.empty());
        when(batchStatusRepository.findByStatus("proposed")).thenReturn(status);

        batchService.addBatch(proposal, 1L);

        verify(batchRepository, times(1)).save(any(Batch.class));
        verify(productRepository, times(1)).save(any(Product.class));
    }

    @Test
    void shouldGetActiveBatches() {
        Producer requester = new Producer();
        requester.setId(1L);
        when(producerRepository.getProducerById(requester.getId())).thenReturn(Optional.of(requester));
        BatchStatus availableStatus = new BatchStatus();
        availableStatus.setStatus("available");
        when(batchStatusRepository.findByStatus("available")).thenReturn(availableStatus);
        ArrayList<Batch> batches = new ArrayList<>();
        Batch item = new Batch();
        item.setStatus(availableStatus);
        item.setProducer(producer);
        Photo itemPhoto = new Photo();
        item.setPhoto(itemPhoto);
        Product product = new Product();
        Unit unit = new Unit();
        product.setUnit(unit);
        ProductType type = new ProductType();
        product.setType(type);
        item.setProduct(product);


        batches.add(item);
        when(batchRepository.findByProducerAndStatus(requester, availableStatus)).thenReturn(batches);

        List<BatchResponse> response = batchService.getActiveBatches(1L);

        assertNotNull(response);
        assertNotEquals(0, response.size());
        assertEquals(response.getFirst().getStatus(), batches.getFirst().getStatus().getStatus());
    }

    @Test
    void getActiveBatches_shouldThrowException_nonExistentProducer() {
        when(producerRepository.getProducerById(0L)).thenReturn(Optional.empty());

        assertThrows(ResponseStatusException.class, () -> {
            batchService.getActiveBatches(0L);
        });
    }
}
