package com.althea.catalog.service;

import com.althea.shared.model.CarouselSection;
import com.althea.catalog.repository.CarouselSectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CarouselSectionService {

    private final CarouselSectionRepository repository;

    public List<CarouselSection> getActiveSections() {
        List<CarouselSection> sections = findActiveSections();
        for (CarouselSection section : sections) {
            applyDerivedLinkUrlIfNeeded(section);
        }
        return sections;
    }

    protected List<CarouselSection> findActiveSections() {
        return repository.findByActiveTrueOrderByDisplayOrderAsc();
    }

    // Pas de linkUrl en base → on fabrique l'URL pour le front (/categories/x, /products/x)
    private void applyDerivedLinkUrlIfNeeded(CarouselSection section) {
        if (section.getLinkUrl() != null && !section.getLinkUrl().isBlank()) {
            return;
        }
        String type = section.getLinkTargetType();
        if (type == null || type.isBlank()) {
            type = CarouselSection.LINK_TARGET_CUSTOM;
        } else {
            type = type.trim().toUpperCase();
        }
        if (CarouselSection.LINK_TARGET_CATEGORY.equals(type)
                && section.getTargetCategoryId() != null) {
            section.setLinkUrl("/categories/" + section.getTargetCategoryId());
        } else if (CarouselSection.LINK_TARGET_PRODUCT.equals(type)
                && section.getTargetProductId() != null) {
            section.setLinkUrl("/products/" + section.getTargetProductId());
        }
    }
}