package com.examportal.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "users")
@Data  // Lombok: auto-creates getters, setters, toString
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true)  // no two users with same email
    private String email;

    private String password;

    @Enumerated(EnumType.STRING)
    private Role role;  // ADMIN or STUDENT
}