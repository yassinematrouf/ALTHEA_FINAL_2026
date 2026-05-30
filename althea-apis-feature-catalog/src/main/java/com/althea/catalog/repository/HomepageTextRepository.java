package com.althea.catalog.repository;

import com.althea.shared.model.HomepageText;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HomepageTextRepository extends JpaRepository<HomepageText, Integer> {

    List<HomepageText> findByActiveTrue();
}