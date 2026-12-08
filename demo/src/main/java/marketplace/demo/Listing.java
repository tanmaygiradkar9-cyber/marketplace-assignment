package marketplace.demo;



import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;

@Entity 
@Data 
public class Listing {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type;

    private  String name;
    @Column(length = 2000)
    private String details;
    @ManyToOne 
    @JoinColumn(name = "category_id")
    private Category category;

    @ManyToOne 
    @JoinColumn(name = "subcategory_id")
    private Subcategory subcategory;
    private String country;
    private String state;
    private String city;
    private String area;
    private Double price; 

    @ManyToOne 
    @JoinColumn(name="user_id")
    private User user;
    
}
