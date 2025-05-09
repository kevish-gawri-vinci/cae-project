package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.Sale;
import be.vinci.ipl.cae.models.entities.SaleLine;
import be.vinci.ipl.cae.models.entities.SaleLineId;
import be.vinci.ipl.cae.repositories.SaleLineRepository;
import be.vinci.ipl.cae.repositories.SaleRepository;
import java.util.Date;
import org.springframework.stereotype.Service;


/**
 * Sale service.
 */
@Service
public class SaleService {
  private final SaleRepository saleRepository;
  private final SaleLineRepository saleLineRepository;

  /**
   * Constructor of sale service.
   *
   * @param saleRepository is the injected repository
   */
  public SaleService(SaleRepository saleRepository, SaleLineRepository saleLineRepository) {
    this.saleRepository = saleRepository;
    this.saleLineRepository = saleLineRepository;
  }

  /**
   * Method to create initiate a sale.
   *
   * @return the sale that has been saved
   */
  public Sale initiateSale() {
    Sale sale = new Sale();
    sale.setTotalPrice(0);
    sale.setDateTime(new Date());
    saleRepository.save(sale);
    return sale;
  }

  /**
   * To finalise the sale.
   *
   * @param totalPrice total price of the sale
   * @param sale sale to be saved
   */
  public void saveSale(double totalPrice, Sale sale) {
    sale.setTotalPrice(totalPrice);
    saleRepository.save(sale);
  }

  /**
   * To save the sale line.
   *
   * @param batch related batch
   * @param sale related sale
   * @param quantity quantity of the line
   * @param linePrice price of the line
   * @return the saved sale line
   */
  public SaleLine createSaleLine(Batch batch, Sale sale, int quantity, double linePrice) {
    SaleLine saleLine = new SaleLine();
    saleLine.setLinePrice(linePrice);
    saleLine.setQuantity(quantity);
    saleLine.setBatch(batch);
    saleLine.setSale(sale);
    SaleLineId id = buildSaleLineId(sale, batch);
    saleLine.setId(id);
    saleLineRepository.save(saleLine);
    return saleLine;
  }

  private SaleLineId buildSaleLineId(Sale s, Batch b) {
    SaleLineId id = new SaleLineId();
    id.setBatchId(b.getId());
    id.setSaleId(s.getId());
    return id;
  }
}
