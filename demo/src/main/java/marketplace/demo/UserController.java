package marketplace.demo;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;

@RestController 
@RequestMapping ("/api/users")
@RequiredArgsConstructor 
public class UserController {

    private final UserRepository userRepository;

    @PostMapping ("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        // Do not allow the same email twice
        if (userRepository.existsByEmail(user.getEmail())) {
            return ResponseEntity.badRequest().body("Email already registered");
        }
        return ResponseEntity.ok(userRepository.save(user));
    }
}
