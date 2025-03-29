package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Product;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends CrudRepository<Product, Long> {
  
}
