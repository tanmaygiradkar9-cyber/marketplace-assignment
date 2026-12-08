package marketplace.demo;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import lombok.RequiredArgsConstructor;

@Component 
@RequiredArgsConstructor 
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final SubcategoryRepository subcategoryRepository;

    @Override
    public void run(String... args) {
        if (categoryRepository.count() > 0) return;

        Category electronics = new Category();
        electronics.setName("Electronics");
        categoryRepository.save(electronics);

        Subcategory mobiles = new Subcategory();
        mobiles.setName("Mobiles");
        mobiles.setCategory(electronics);
        subcategoryRepository.save(mobiles);
        // Add more categories and subcategories the same way
    }
}
