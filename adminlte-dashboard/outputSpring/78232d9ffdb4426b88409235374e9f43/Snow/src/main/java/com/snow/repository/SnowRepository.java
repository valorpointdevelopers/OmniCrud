package com.snow.repository;




import com.snow.entities.SnowEntity;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SnowRepository extends JpaRepository<SnowEntity, Integer> {
}
