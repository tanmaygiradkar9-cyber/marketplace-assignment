package marketplace.demo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ListingRepository extends JpaRepository<Listing,Long> {
    List<Listing>findByCategoryId(Long categoryId);
    List<Listing>findByCityIgnoreCase(String city);
    List<Listing>findByCityIgnoreCaseAndCategoryId(String city, Long categoryId);
    
}
