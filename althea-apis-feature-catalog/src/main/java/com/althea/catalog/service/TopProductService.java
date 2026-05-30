package com.althea.catalog.service;

import com.althea.catalog.dto.product.ProductWithImagesDto;
import com.althea.shared.model.TopProduct;
import com.althea.catalog.repository.TopProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TopProductService {

    private final TopProductRepository repository;
    private final ProductService productService;

    public List<ProductWithImagesDto> getTopProducts() {

        List<TopProduct> products = findActiveTopProducts();
        List<ProductWithImagesDto> finalProducts = new ArrayList<>();
        for (TopProduct topProduct : products) {
            // product_id du catalogue, pas l'id de la ligne top_product
            Integer productId = topProduct.getProduct().getId();
            finalProducts.add(productService.getProductWithImages(productId));
        }

        return finalProducts;
    }

    protected List<TopProduct> findActiveTopProducts() {
        return repository.findByActiveTrueOrderByDisplayOrderAsc();
    }
}