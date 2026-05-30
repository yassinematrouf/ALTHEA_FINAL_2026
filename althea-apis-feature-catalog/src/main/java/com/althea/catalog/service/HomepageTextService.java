package com.althea.catalog.service;

import com.althea.shared.model.HomepageText;
import com.althea.catalog.repository.HomepageTextRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HomepageTextService {

    private final HomepageTextRepository repository;

    public List<HomepageText> getActiveTexts() {
        return findActiveTexts();
    }

    protected List<HomepageText> findActiveTexts() {
        return repository.findByActiveTrue();
    }
}