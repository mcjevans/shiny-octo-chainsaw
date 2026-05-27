package com.mcjevans.demo.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.mcjevans.demo.model.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Custom query method to look up a user by their username
    Optional<User> findByUsername(String username);
}
