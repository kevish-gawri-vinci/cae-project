package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Client;
import org.springframework.data.repository.CrudRepository;

public interface ClientRepository extends CrudRepository<Client, Long> {
    boolean existsByUserId(Long userId);
}
