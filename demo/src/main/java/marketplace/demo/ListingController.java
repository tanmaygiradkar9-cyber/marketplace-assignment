package marketplace.demo;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;

@RestController 
@RequestMapping("/api/listings")
@RequiredArgsConstructor 
public class ListingController {

    private final ListingRepository listingRepository;

    // Add a new listing
    @PostMapping 
    public Listing addListing(@RequestBody Listing listing) {
        return listingRepository.save(listing);
    }

    // Listing page, Category page, City page and City + Category page
    @GetMapping 
    public List<Listing> getListings(@RequestParam (required = false) String city,
                                     @RequestParam(required = false) Long categoryId) {
        if (city != null && categoryId != null) {
            return listingRepository.findByCityIgnoreCaseAndCategoryId(city, categoryId);
        }
        if (city != null) {
            return listingRepository.findByCityIgnoreCase(city);
        }
        if (categoryId != null) {
            return listingRepository.findByCategoryId(categoryId);
        }
        return listingRepository.findAll();
    }

    // Single listing detail
    @GetMapping("/{id}")
    public ResponseEntity<Listing> getListing(@PathVariable Long id) {
        return listingRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
