package com.althea.catalog.service;

import com.althea.shared.model.Footer;
import com.althea.catalog.repository.FooterRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class FooterService {

    private final FooterRepository repository;

    public Footer getActiveFooter() {
        return findActiveFooter();
    }

    protected Footer findActiveFooter() {
        return repository.findFirstByActiveTrue();
    }
}