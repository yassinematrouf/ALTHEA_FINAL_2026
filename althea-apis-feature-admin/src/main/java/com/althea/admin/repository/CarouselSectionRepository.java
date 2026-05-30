package com.althea.admin.repository;

import com.althea.shared.model.CarouselSection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CarouselSectionRepository extends JpaRepository<CarouselSection, Integer> {

    List<CarouselSection> findByActiveTrueOrderByDisplayOrderAsc();

    CarouselSection findByDisplayOrder(Integer displayOrder);
}