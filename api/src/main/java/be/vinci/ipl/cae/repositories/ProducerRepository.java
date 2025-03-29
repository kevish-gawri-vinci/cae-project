package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Producer;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProducerRepository extends CrudRepository<Producer, Long> {
}
