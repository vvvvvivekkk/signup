package jar.controller;

import jar.model.User;
import jar.repo.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/signup")
    public String signup(@RequestParam("n") String name,
                         @RequestParam("e") String email,
                         @RequestParam("p") String password) {
        User user = new User(name, email, password);
        userRepository.save(user);
        return "Signup successful";
    }
}
