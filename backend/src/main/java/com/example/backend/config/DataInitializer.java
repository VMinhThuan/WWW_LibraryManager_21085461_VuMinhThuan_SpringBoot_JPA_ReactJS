package com.example.backend.config;

import com.example.backend.user.Role;
import com.example.backend.user.User;
import com.example.backend.user.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (!userRepository.existsByUsername("student")) {
            userRepository.save(new User("student", passwordEncoder.encode("student123"), Role.ROLE_STUDENT));
        }
        if (!userRepository.existsByUsername("bookkeeper")) {
            userRepository.save(new User("bookkeeper", passwordEncoder.encode("bookkeeper123"), Role.ROLE_BOOKKEEPER));
        }
    }
}
