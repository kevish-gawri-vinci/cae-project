import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import be.vinci.ipl.cae.models.dtos.BatchDecisionDto;
import be.vinci.ipl.cae.models.dtos.BatchProposalDto;
import be.vinci.ipl.cae.models.dtos.BatchResponse;
import be.vinci.ipl.cae.models.dtos.InSaleBatchDto;
import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.entities.*;
import be.vinci.ipl.cae.repositories.*;
import be.vinci.ipl.cae.services.BatchService;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import be.vinci.ipl.cae.services.NotificationService;
import be.vinci.ipl.cae.services.PhotoService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.web.multipart.MultipartFile;

@ExtendWith(MockitoExtension.class)
class BatchServiceTest {

    @Mock
    private BatchRepository batchRepository;

    @Mock
    private ProducerRepository producerRepository;

    @Mock
    private ProductRepository productRepository;

    @Mock
    private ProductTypeRepository productTypeRepository;

    @Mock
    private UnitRepository unitRepository;

    @Mock
    private PhotoRepository photoRepository;

    @Mock
    private PhotoService photoService;

    @Mock
    private NotificationRepository notificationRepository;

    @Mock
    private NotificationService notificationService;

    @Mock
    private ManagerRepository managerRepository;

    @InjectMocks
    private BatchService batchService;

    private String email = "johndoe@example.com";

    @BeforeEach
    void setUp() {

    }

    private Batch createMockBatch(String statusName, Long id) {
        Batch batch = new Batch();

        BatchStatus status = new BatchStatus();
        status.setStatus(statusName);
        batch.setStatus(status);

        batch.setId(id);
        batch.setUnitPrice(Math.random() * 10 + 1);
        batch.setSoldQuantity((int) (Math.random() * 20));
        batch.setAvailableQuantity((int) (Math.random() * 100));
        batch.setReservedQuantity((int) (Math.random() * 50));

        Product product = new Product();
        product.setName("Product " + id);
        product.setDescription("Description");

        Unit unit = new Unit();
        unit.setUnit("kg");
        product.setUnit(unit);

        ProductType type = new ProductType();
        type.setType("Fruit");
        product.setType(type);

        batch.setProduct(product);

        Photo photo = new Photo();
        photo.setUrl("http://fake-url.com/" + id);
        batch.setPhoto(photo);

        return batch;
    }

    @Test
    void shouldReturnPastBatches_WhenTheyExist() {
        // Arrange
        int size = 2;
        List<Batch> batchList = new ArrayList<>();
        Long id = 1L;
        for(int i = 0; i < size; i++) {
            batchList.add(createMockBatch("sold_out", id));
            id++;
        }
        User user = new User();
        Producer producer = new Producer();
        user.setId(1L);
        producer.setId(1L);
        BatchStatus batchStatus = new BatchStatus();
        batchStatus.setStatus("sold_out");

        when(producerRepository.getProducerById(1L)).thenReturn(Optional.of(producer));
        when(batchRepository.findByProducerAndStatus(producer, batchStatus)).thenReturn(batchList);

        List<BatchResponse> result = batchService.getPastBatches(user);

        assertEquals(result.size(), batchList.size());

        verify(batchRepository).findByProducerAndStatus(any(Producer.class), any(BatchStatus.class));
    }

    @Test
    void shouldReturnAllBatches() {
        int size = 2;
        List<Batch> batchList = new ArrayList<>();
        Long id = 1L;
        for(int i = 0; i < size; i++) {
            batchList.add(createMockBatch("sold_out", id));
            id++;
        }
        for(int i = 0; i < size; i++) {
            batchList.add(createMockBatch("available", id));
            id++;
        }
        for(int i = 0; i < size; i++) {
            batchList.add(createMockBatch("proposed", id));
            id++;
        }
        for(int i = 0; i < size; i++) {
            batchList.add(createMockBatch("refused", id));
            id++;
        }
        User user = new User();
        Producer producer = new Producer();
        user.setId(1L);
        producer.setId(1L);

        when(producerRepository.getProducerById(1L)).thenReturn(Optional.of(producer));
        when(batchRepository.findByProducer(producer)).thenReturn(batchList);

        List<BatchResponse> result = batchService.getAllBatches(user);

        assertEquals(result.size(), batchList.size());

        verify(batchRepository).findByProducer(producer);
    }

    @Test
    void shouldReturnActiveBatches_WhenTheyExist() {
        // Arrange
        int size = 2;
        List<Batch> batchList = new ArrayList<>();
        Long id = 1L;
        for(int i = 0; i < size; i++) {
            batchList.add(createMockBatch("available", id));
            id++;
        }
        User user = new User();
        Producer producer = new Producer();
        user.setId(1L);
        producer.setId(1L);
        BatchStatus batchStatus = new BatchStatus();
        batchStatus.setStatus("available");

        when(producerRepository.getProducerById(1L)).thenReturn(Optional.of(producer));
        when(batchRepository.findByProducerAndStatus(producer, batchStatus)).thenReturn(batchList);

        List<BatchResponse> result = batchService.getActiveBatches(user);

        assertEquals(result.size(), batchList.size());

        verify(batchRepository).findByProducerAndStatus(any(Producer.class), any(BatchStatus.class));
    }

    @Test
    void shouldAddBatch_WithExistingProduct() {
        String productName = "tomates";
        Product product = new Product();
        product.setName(productName);
        BatchProposalDto details = new BatchProposalDto();
        ProductDto productDto = new ProductDto();
        productDto.setName(productName);
        details.setProduct(productDto);
        details.setUnitPrice(23.45);
        details.setAvailabilityDate("2025-04-20");
        details.setQuantity(20);
        Producer producer = new Producer();
        User requester = new User();
        requester.setId(1L);
        MultipartFile image = new MockMultipartFile("filename.jpg", (byte[]) null);
        String photoUrl = "https://uploaded-image/filename.jpg";
        Photo photo = new Photo();
        photo.setUrl(photoUrl);
        photo.setProduct(product);

        when(productRepository.findByNameIgnoreCase(productName)).thenReturn(Optional.of(product));
        when(producerRepository.getProducerById(1L)).thenReturn(Optional.of(producer));
        when(photoService.uploadImageToBlob(image)).thenReturn(photoUrl);
        when(photoRepository.save(any(Photo.class))).thenReturn(photo);

        batchService.addBatch(details, requester, image);

        verify(productRepository, times(0)).save(any(Product.class));
    }

    @Test
    void shouldAddBatch_WithNewProduct() {
        String productName = "tomates";
        Product product = new Product();
        product.setName(productName);
        BatchProposalDto details = new BatchProposalDto();
        ProductDto productDto = new ProductDto();
        productDto.setName(productName);
        productDto.setDescription("Tomates rouges de Belgique");
        productDto.setUnit("kg");
        productDto.setType("vegetable");
        details.setProduct(productDto);
        details.setUnitPrice(23.45);
        details.setAvailabilityDate("2025-04-20");
        details.setQuantity(20);
        Producer producer = new Producer();
        User requester = new User();
        requester.setId(1L);
        MultipartFile image = new MockMultipartFile("filename.jpg", (byte[]) null);
        String photoUrl = "https://uploaded-image/filename.jpg";
        Photo photo = new Photo();
        photo.setUrl(photoUrl);
        photo.setProduct(product);

        Unit unit = new Unit();
        unit.setUnit("kg");
        ProductType type = new ProductType();
        type.setType("vegetable");

        when(productRepository.findByNameIgnoreCase(productName)).thenReturn(Optional.empty());
        when(producerRepository.getProducerById(1L)).thenReturn(Optional.of(producer));
        when(photoService.uploadImageToBlob(image)).thenReturn(photoUrl);
        when(photoRepository.save(any(Photo.class))).thenReturn(photo);
        when(unitRepository.findByUnit("kg")).thenReturn(unit);
        when(productTypeRepository.findByType("vegetable")).thenReturn(type);

        batchService.addBatch(details, requester, image);

        verify(productRepository, times(1)).save(any(Product.class));
    }

    @Test
    void shouldGetAllInSaleBatches() {
        BatchStatus availableStatus = new BatchStatus();
        availableStatus.setStatus("available");
        int size = 2;
        List<Batch> batchList = new ArrayList<>();
        Long id = 1L;
        for(int i = 0; i < size; i++) {
            batchList.add(createMockBatch("available", id));
            id++;
        }
        when(batchRepository.findByStatus(availableStatus)).thenReturn(batchList);

        List<InSaleBatchDto> result = batchService.getInSaleBatches();
        assertEquals(result.size(), batchList.size());
    }

    @Test
    void shouldUpdateWithExistingPhoto() {
        Batch batch = createMockBatch("available", 1L);
        Producer producer = new Producer();
        producer.setId(1L);
        User user = new User();
        user.setId(1L);
        String oldUrl = batch.getPhoto().getUrl();
        producer.setUser(user);
        batch.setProducer(producer);
        String newUrl = "new-image-url";
        Photo photo = new Photo();

        when(batchRepository.findById(batch.getId())).thenReturn(Optional.of(batch));
        when(photoRepository.findByProductAndUrl(batch.getProduct(), newUrl)).thenReturn(Optional.of(photo));

        batchService.updatePhotoWithExistingOne(batch.getId(), newUrl, batch.getProducer().getUser());

        assertNotEquals(batch.getPhoto().getUrl(), oldUrl);
        verify(batchRepository, times(1)).save(any(Batch.class));
    }

    @Test
    void shouldUpdateWithNewPhoto() {
        Batch batch = createMockBatch("available", 1L);
        Producer producer = new Producer();
        producer.setId(1L);
        User user = new User();
        user.setId(1L);
        producer.setUser(user);
        batch.setProducer(producer);
        MultipartFile file = new MockMultipartFile("file", new byte[12]);

        when(photoService.uploadImageToBlob(any(MultipartFile.class))).thenReturn("dummy-url");
        when(batchRepository.findById(batch.getId())).thenReturn(Optional.of(batch));

        batchService.updatePhotoWithNewOne(batch.getId(), file, user);

        verify(batchRepository, times(1)).save(any(Batch.class));
        verify(photoRepository, times(1)).save(any(Photo.class));
    }

    @Test
    void shouldAcceptBatchProposal() {
        Long batchId = 1L;
        Batch batch = createMockBatch("proposed", batchId);
        batch.setVersion(0L);
        Manager acceptedBy = new Manager();
        User user = new User();
        Long userId = 4L;
        user.setId(userId);
        acceptedBy.setId(userId);
        BatchDecisionDto reqData = new BatchDecisionDto();
        reqData.setVersion(0L);
        reqData.setReason("Reason of refusal x");

        when(batchRepository.findById(batchId)).thenReturn(Optional.of(batch));
        when(managerRepository.findManagerById(any(Long.class))).thenReturn(acceptedBy);

        batchService.acceptBatch(batchId, user.getId(), reqData);

        assertEquals("accepted", batch.getStatus().getStatus());

        verify(batchRepository, times(1)).save(any(Batch.class));
    }

    @Test
    void shouldRefuseBatchProposal() {
        Long batchId = 1L;
        Batch batch = createMockBatch("proposed", batchId);
        batch.setVersion(0L);
        Manager acceptedBy = new Manager();
        User user = new User();
        Long userId = 4L;
        user.setId(userId);
        acceptedBy.setId(userId);
        BatchDecisionDto reqData = new BatchDecisionDto();
        reqData.setVersion(0L);
        reqData.setReason("Reason of refusal x");


        when(batchRepository.findById(batchId)).thenReturn(Optional.of(batch));
        when(managerRepository.findManagerById(any(Long.class))).thenReturn(acceptedBy);
        doNothing().when(notificationService).createNotification(any(Batch.class), anyString(), anyString());

        batchService.refuseBatch(batchId, user.getId(), reqData);

        assertEquals("refused", batch.getStatus().getStatus());

        verify(batchRepository, times(1)).save(any(Batch.class));
        // verify(notificationRepository, times(1)).save(any(Notification.class));
    }

    @Test
    void shouldSetABatchAsDelivered() {
        Batch batch = createMockBatch("accepted", 1L);
        batch.setVersion(0L);
        when(batchRepository.findById(batch.getId())).thenReturn(Optional.of(batch));

        batchService.deliveredBatch(batch.getId(), 0L);

        verify(batchRepository, times(1)).save(any(Batch.class));
    }
}
