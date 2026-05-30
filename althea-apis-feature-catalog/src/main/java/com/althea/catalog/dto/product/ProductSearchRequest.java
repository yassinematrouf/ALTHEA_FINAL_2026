package com.althea.catalog.dto.product;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
public class ProductSearchRequest {

    private String title;
    private String description;

    private BigDecimal minPrice;
    private BigDecimal maxPrice;

    private List<String> categories;

    private Boolean available;

    private Map<String, String> specs;

    private String sort;

    private Integer page = 0;
    private Integer size = 20;
}