package com.althea.catalog.service;

import com.althea.catalog.dto.common.CategoryDto;
import com.althea.catalog.dto.product.ProductWithImagesDto;
import com.althea.catalog.exception.ResourceNotFoundException;
import com.althea.catalog.mapper.CategoryMapper;
import com.althea.shared.model.Category;
import com.althea.shared.model.Product;
import com.althea.catalog.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final CategoryMapper categoryMapper;
    private final ProductService productService;

    public List<CategoryDto> findCategories() {
        List<Category> categories = findAllCategories();
        return categoryMapper.toDto(categories);
    }

    public CategoryDto getCategoryData(Integer categoryId) {
        Category category = getCategoryById(categoryId);
        return categoryMapper.toDto(category);
    }

    public List<ProductWithImagesDto> findCategoryProducts(Integer categoryId) {

        getCategoryById(categoryId);
        List<Product> products = productService.findProductsByCategoryId(categoryId);
        List<ProductWithImagesDto> productWithImagesDto = new ArrayList<>();
        for(Product product : products){
            productWithImagesDto.add(productService.getProductWithImages(product.getId()));
        }

        return productWithImagesDto;
    }

    protected List<Category> findAllCategories() {
        return categoryRepository.findAll();
    }

    protected Category getCategoryById(Integer id){
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("La catégorie n'existe pas."));
    }


}
