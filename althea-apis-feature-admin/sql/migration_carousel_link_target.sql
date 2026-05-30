-- Migration carrousel : lien CUSTOM, CATEGORY ou PRODUCT (Neon, à lancer une fois)

ALTER TABLE carousel_section
    ADD COLUMN IF NOT EXISTS link_target_type VARCHAR(32) NOT NULL DEFAULT 'CUSTOM';

ALTER TABLE carousel_section
    ADD COLUMN IF NOT EXISTS target_category_id INTEGER;

ALTER TABLE carousel_section
    ADD COLUMN IF NOT EXISTS target_product_id INTEGER;

-- Rejouable sans erreur si les contraintes existent déjà
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'fk_carousel_section_target_category'
    ) THEN
        ALTER TABLE carousel_section
            ADD CONSTRAINT fk_carousel_section_target_category
            FOREIGN KEY (target_category_id) REFERENCES category (id)
            ON DELETE SET NULL;
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'fk_carousel_section_target_product'
    ) THEN
        ALTER TABLE carousel_section
            ADD CONSTRAINT fk_carousel_section_target_product
            FOREIGN KEY (target_product_id) REFERENCES product (id)
            ON DELETE SET NULL;
    END IF;
END $$;
