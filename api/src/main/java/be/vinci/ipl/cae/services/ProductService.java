package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.exceptions.ConflictingStateException;
import be.vinci.ipl.cae.exceptions.ResourceNotFoundException;
import be.vinci.ipl.cae.models.dtos.EditProducTypeDto;
import be.vinci.ipl.cae.models.dtos.MonthlySale;
import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.dtos.ProductSale;
import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.models.entities.ProductType;
import be.vinci.ipl.cae.models.entities.Sale;
import be.vinci.ipl.cae.models.entities.SaleLine;
import be.vinci.ipl.cae.repositories.BatchRepository;
import be.vinci.ipl.cae.repositories.ProductRepository;
import be.vinci.ipl.cae.repositories.ProductTypeRepository;
import be.vinci.ipl.cae.repositories.SaleLineRepository;
import be.vinci.ipl.cae.repositories.SaleRepository;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import org.springframework.stereotype.Service;

/**
 * Product service.
 */
@Service
public class ProductService {

  private final ProductRepository productRepository;
  private final SaleRepository saleRepository;
  private final SaleLineRepository saleLineRepository;
  private final BatchRepository batchRepository;
  private final ProductTypeRepository productTypeRepository;

  /**
   * Contructor of the service.
   *
   * @param productRepository     is an injected repository.
   */
  public ProductService(ProductRepository productRepository,
                        SaleRepository saleRepository,
                        SaleLineRepository saleLineRepository,
                        BatchRepository batchRepository,
                        ProductTypeRepository productTypeRepository) {
    this.productRepository = productRepository;
    this.saleRepository = saleRepository;
    this.saleLineRepository = saleLineRepository;
    this.batchRepository = batchRepository;
    this.productTypeRepository = productTypeRepository;
  }

  /**
   * Get the products by name.
   *
   * @param name name of the product.
   * @return the products if found.
   */
  public List<ProductDto> searchProductsByName(String name) {
    List<Product> products = searchByName(name);
    return buildProductsDto(products);
  }

  /**
   * creat a new product if not exist.
   *
   * @param productType is the new product type.
   */
  public void createNewProductType(String productType) {
    ProductType type = productTypeRepository.findByType(productType);
    if (type != null) {
      throw new ConflictingStateException();
    }
    ProductType newProductType = new ProductType();
    newProductType.setType(productType);
    productTypeRepository.save(newProductType);
  }

  /**
   * change the string of old productType.
   *
   * @param editProductTypeDto contain new and old produc type
   */
  public void editProductType(EditProducTypeDto editProductTypeDto) {
    ProductType productType = productTypeRepository
        .findByType(editProductTypeDto.getOldProductType());
    productType.setType(editProductTypeDto.getNewProductType());
    productTypeRepository.save(productType);
  }

  /**
   * get all product.
   *
   * @return list of ProductType
   */
  public List<ProductType> getAllProductTypes() {
    return productTypeRepository.findAll();
  }

  private List<ProductDto> buildProductsDto(List<Product> products) {
    List<ProductDto> list = new ArrayList<>();
    for (Product value : products) {
      ProductDto res = new ProductDto();
      res.setId(value.getId());
      res.setName(value.getName());
      res.setType(value.getType().getType());
      res.setUnit(value.getUnit().getUnit());
      res.setDescription(value.getDescription());
      list.add(res);
    }
    return list;
  }


  private List<Product> searchByName(String name) {
    return productRepository.findByNameContainingIgnoreCase(name)
        .orElse(new ArrayList<>());
  }

  private ProductSale buildProductSale(Product product) {
    ProductSale productSale = new ProductSale();
    productSale.setProductName(product.getName());
    productSale.setProductId(product.getId());
    productSale.setMonthlySales(new ArrayList<>());
    return productSale;
  }

  private MonthlySale findOrCreate(List<MonthlySale> monthlySales, int year, int month) {
    return monthlySales.stream()
        .filter(ms -> ms.getYear() == year && ms.getMonth() == month)
        .findFirst()
        .orElseGet(() -> {
          MonthlySale ms = new MonthlySale();
          ms.setYear(year);
          ms.setMonth(month);
          ms.setTotalSales(0);
          ms.setSoldQuantity(0);
          ms.setTotalNumberOfSales(0);
          ms.setAvgUnitPrice(0);
          ms.setReceivedQuantity(0);
          monthlySales.add(ms);
          return ms;
        });
  }

  private ProductSale populateMonthlySaleStats(ProductSale productSale, List<SaleLine> saleLines) {
    List<MonthlySale> monthlySales = productSale.getMonthlySales();
    for (SaleLine saleLine : saleLines) {
      Sale sale = saleLine.getSale();
      Calendar calendar = Calendar.getInstance();
      calendar.setTime(sale.getDateTime());
      int month = calendar.get(Calendar.MONTH) + 1;
      int year = calendar.get(Calendar.YEAR);
      MonthlySale monthlySale = findOrCreate(monthlySales, year, month);
      monthlySale.setTotalSales(monthlySale.getTotalSales() + saleLine.getLinePrice());
      monthlySale.setSoldQuantity(monthlySale.getSoldQuantity() + saleLine.getQuantity());
      monthlySale.setTotalNumberOfSales(monthlySale.getTotalNumberOfSales() + 1);
      monthlySale.setAvgUnitPrice(monthlySale.getTotalSales() / monthlySale.getSoldQuantity());
    }
    return productSale;
  }


  private ProductSale populateMonthlyReceivedQuantity(
      ProductSale productSale,
      List<Batch> batches) {
    List<MonthlySale> monthlySales = productSale.getMonthlySales();
    for (Batch batch : batches) {
      if (batch.getDeliveryDate() == null) {
        continue;
      }
      int month = batch.getDeliveryDate().getMonthValue();
      int year = batch.getDeliveryDate().getYear();
      MonthlySale monthlySale = findOrCreate(monthlySales, year, month);
      int receivedQty = batch.getAvailableQuantity()
          + batch.getReservedQuantity()
          + batch.getSoldQuantity();
      monthlySale.setReceivedQuantity(monthlySale.getReceivedQuantity() + receivedQty);
    }
    return productSale;
  }


  /**
   * Returns every sales made.
   *
   * @param productId id of the product.
   * @return list of sales
   */
  public ProductSale getSalesForProductAllTime(Long productId) {
    Product product = productRepository.findById(productId)
        .orElseThrow(() -> new ResourceNotFoundException());
    List<SaleLine> saleLines = saleLineRepository.findSaleLinesByBatch_Product(product);
    ProductSale emptyProductSale = buildProductSale(product);
    ProductSale saleProductSale = populateMonthlySaleStats(emptyProductSale, saleLines);
    List<Batch> batches = batchRepository.findAllByProduct(product);
    return populateMonthlyReceivedQuantity(saleProductSale, batches);
  }

  /**
   * Returns sales made during that year.
   *
   * @param year year
   * @param productId id of the product.
   * @return list of sales made
   */
  public ProductSale getSalesForProductAndYear(Long productId, int year) {
    Calendar calStart = Calendar.getInstance();
    calStart.set(year, Calendar.JANUARY, 1);
    calStart.set(Calendar.HOUR_OF_DAY, 0);
    calStart.set(Calendar.MINUTE, 0);
    calStart.set(Calendar.SECOND, 0);
    calStart.set(Calendar.MILLISECOND, 0);
    Date dateStart = calStart.getTime();

    Calendar calEnd = Calendar.getInstance();
    calEnd.set(year, Calendar.DECEMBER, 31);
    calEnd.set(Calendar.HOUR_OF_DAY, 23);
    calEnd.set(Calendar.MINUTE, 59);
    calEnd.set(Calendar.SECOND, 59);
    calEnd.set(Calendar.MILLISECOND, 999);
    Date dateEnd = calEnd.getTime();

    Product product = productRepository.findById(productId)
        .orElseThrow(() -> new ResourceNotFoundException());
    ProductSale productSale = buildProductSale(product);
    List<SaleLine> saleLines = saleLineRepository
        .findSaleLinesByBatch_ProductAndSale_DateTimeBetween(product, dateStart, dateEnd);
    ProductSale productSaleWithSaleStats = populateMonthlySaleStats(productSale, saleLines);

    LocalDate convertedStart = dateStart.toInstant().atZone(ZoneId.systemDefault()).toLocalDate();
    LocalDate convertedEnd = dateEnd.toInstant().atZone(ZoneId.systemDefault()).toLocalDate();
    List<Batch> batches = batchRepository
        .findAllByProductAndDeliveryDateBetween(product, convertedStart, convertedEnd);

    return populateMonthlyReceivedQuantity(productSaleWithSaleStats, batches);
  }



}
