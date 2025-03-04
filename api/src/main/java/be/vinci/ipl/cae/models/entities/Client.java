package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "clients")
@Data
@NoArgsConstructor
public class Client {

    @Id
    private Long id;

    @OneToOne
    @MapsId
    private User user;
}
