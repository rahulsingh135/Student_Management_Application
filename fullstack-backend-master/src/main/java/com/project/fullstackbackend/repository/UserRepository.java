package com.project.fullstackbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.fullstackbackend.model.User;

public interface UserRepository extends JpaRepository<User,Long> {
}
