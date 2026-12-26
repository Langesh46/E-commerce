"""
Seeds the Any day men's fashion catalog across 10 core categories.
Safe to re-run — clears and reseeds catalog tables only (never touches users/orders).
"""
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parents[1]))

from sqlalchemy import text
from app.core.database import SessionLocal
from app.models.product import (
    Category,
    Brand,
    Product,
    ProductVariant,
    ProductImage,
    ProductStatus,
    GenderCategory,
    Occasion,
)

db = SessionLocal()

# Ensure MySQL gender ENUM includes 'men'
try:
    db.execute(text("ALTER TABLE products MODIFY COLUMN gender ENUM('men', 'women', 'kids') NOT NULL"))
    db.commit()
except Exception:
    db.rollback()

# Clear existing catalog data (variants/images cascade via FK ondelete)
db.query(ProductImage).delete()
db.query(ProductVariant).delete()
db.query(Product).delete()
db.query(Category).delete()
db.query(Brand).delete()
db.commit()

categories_spec = [
    (
        "T-Shirts",
        "t-shirts",
        "Heavyweight crewnecks, polos, and relaxed everyday tees.",
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    ),
    (
        "Shirts",
        "shirts",
        "Crisp linen, Oxford button-downs, and tailored overshirts.",
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
    ),
    (
        "Jeans",
        "jeans",
        "Selvedge, slim-tapered, and relaxed straight-leg denim.",
        "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    ),
    (
        "Trousers",
        "trousers",
        "Pleated wool-blend, tailored chinos, and relaxedsmart trousers.",
        "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80",
    ),
    (
        "Hoodies & Sweatshirts",
        "hoodies-sweatshirts",
        "Brushed French terry hoodies and structured crew sweatshirts.",
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
    ),
    (
        "Jackets",
        "jackets",
        "Structured bombers, suede overshirts, and tailored coats.",
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
    ),
    (
        "Ethnic Wear",
        "ethnic-wear",
        "Modern bandhgalas, tailored kurtas, and festive Nehru jackets.",
        "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=900&q=80",
    ),
    (
        "Shorts",
        "shorts",
        "Tailored chino shorts and breathable summer drawstring shorts.",
        "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=80",
    ),
    (
        "Accessories",
        "accessories",
        "Full-grain leather belts, minimalist eyewear, and everyday carry.",
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
    ),
    (
        "Footwear",
        "footwear",
        "Minimalist leather sneakers, Chelsea boots, and suede loafers.",
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
    ),
]

cat_map = {}
for idx, (name, slug, desc, img) in enumerate(categories_spec, start=1):
    cat = Category(
        name=name,
        slug=slug,
        description=desc,
        image_url=img,
        display_order=idx,
        is_active=True,
    )
    db.add(cat)
    cat_map[slug] = cat
db.flush()

brand = Brand(name="Any day", slug="any-day")
db.add(brand)
db.flush()

APPAREL_SIZES = ["S", "M", "L", "XL", "XXL"]

products_data = [
    {
        "name": "Heavyweight Supima Crewneck T-Shirt",
        "slug": "heavyweight-supima-crewneck-tshirt",
        "sku": "AD-TS-001",
        "category": cat_map["t-shirts"],
        "occasion": Occasion.casual,
        "fabric": "100% Supima Cotton (260 GSM)",
        "fit": "Relaxed Fit",
        "description": "Cut from 260 GSM combed Supima cotton with a structured rib collar and dropped shoulders for an effortless everyday drape.",
        "price": 1499,
        "discount_price": 1199,
        "colors": [("Jet Black", "#141414"), ("Warm White", "#F5F3EE"), ("Sand Beige", "#D6C7B2")],
        "sizes": APPAREL_SIZES,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80",
        "is_new_arrival": True,
        "is_best_seller": True,
        "is_featured": True,
        "is_on_sale": True,
        "rating": 4.8,
        "reviews": 124,
    },
    {
        "name": "Oversized Drop-Shoulder Graphic Tee",
        "slug": "oversized-drop-shoulder-tee",
        "sku": "AD-TS-002",
        "category": cat_map["t-shirts"],
        "occasion": Occasion.casual,
        "fabric": "100% Organic Cotton Jersey",
        "fit": "Oversized Fit",
        "description": "Boxy streetwear silhouette crafted in enzyme-washed organic jersey with subtle tonal embroidery at the chest.",
        "price": 1699,
        "discount_price": 1299,
        "colors": [("Charcoal", "#2B2B2B"), ("Stone", "#B8B0A2")],
        "sizes": APPAREL_SIZES,
        "image": "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=80",
        "is_trending": True,
        "is_on_sale": True,
        "rating": 4.6,
        "reviews": 68,
    },
    {
        "name": "Breeze European Linen Resort Shirt",
        "slug": "european-linen-resort-shirt",
        "sku": "AD-SH-001",
        "category": cat_map["shirts"],
        "occasion": Occasion.casual,
        "fabric": "100% European Flax Linen",
        "fit": "Tailored Fit",
        "description": "Breathable long-staple European linen tailored with mother-of-pearl buttons and a clean spread collar for warm-weather sophistication.",
        "price": 2999,
        "discount_price": 2499,
        "colors": [("Ivory Beige", "#EDE6D8"), ("Obsidian", "#18181B"), ("Olive", "#4A5240")],
        "sizes": APPAREL_SIZES,
        "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80",
        "is_new_arrival": True,
        "is_best_seller": True,
        "is_featured": True,
        "is_on_sale": True,
        "rating": 4.9,
        "reviews": 96,
    },
    {
        "name": "Crisp Poplin Formal Dress Shirt",
        "slug": "crisp-poplin-formal-shirt",
        "sku": "AD-SH-002",
        "category": cat_map["shirts"],
        "occasion": Occasion.office,
        "fabric": "2-Ply Egyptian Cotton Poplin",
        "fit": "Slim Fit",
        "description": "Sharp, wrinkle-resistant 2-ply poplin engineered for boardrooms and formal evenings with clean French seams.",
        "price": 2799,
        "discount_price": None,
        "colors": [("Pure White", "#FAFAFA"), ("Midnight Navy", "#1B2432")],
        "sizes": APPAREL_SIZES,
        "image": "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=80",
        "is_best_seller": True,
        "is_trending": True,
        "rating": 4.7,
        "reviews": 54,
    },
    {
        "name": "Selvedge Slim Tapered Denim Jeans",
        "slug": "selvedge-slim-tapered-jeans",
        "sku": "AD-JN-001",
        "category": cat_map["jeans"],
        "occasion": Occasion.casual,
        "fabric": "13 oz Japanese Stretch Selvedge",
        "fit": "Slim Tapered",
        "description": "Raw-rinse 13 oz denim with 2% elastane for all-day mobility, finished with brushed gunmetal hardware.",
        "price": 3499,
        "discount_price": 2899,
        "colors": [("Deep Indigo", "#1E293B"), ("Washed Black", "#262626")],
        "sizes": APPAREL_SIZES,
        "image": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80",
        "is_new_arrival": True,
        "is_trending": True,
        "is_on_sale": True,
        "rating": 4.7,
        "reviews": 82,
    },
    {
        "name": "Pleated Tailored Wool-Blend Trousers",
        "slug": "pleated-tailored-trousers",
        "sku": "AD-TR-001",
        "category": cat_map["trousers"],
        "occasion": Occasion.office,
        "fabric": "Italian Wool-Viscose Blend",
        "fit": "Relaxed Tapered",
        "description": "Single-pleat tailored trousers inspired by Milanese menswear, featuring side-tab waist adjusters and clean ankle drape.",
        "price": 3999,
        "discount_price": 3299,
        "colors": [("Espresso", "#3B312B"), ("Charcoal", "#2A2B2E"), ("Sand", "#CFC4B4")],
        "sizes": APPAREL_SIZES,
        "image": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
        "is_new_arrival": True,
        "is_best_seller": True,
        "is_featured": True,
        "is_on_sale": True,
        "rating": 4.8,
        "reviews": 61,
    },
    {
        "name": "Heavyweight French Terry Hoodie",
        "slug": "heavyweight-french-terry-hoodie",
        "sku": "AD-HD-001",
        "category": cat_map["hoodies-sweatshirts"],
        "occasion": Occasion.casual,
        "fabric": "440 GSM Loopback French Terry",
        "fit": "Relaxed Fit",
        "description": "Double-lined hood without drawstrings for a clean minimalist profile, crafted in 440 GSM loopback cotton.",
        "price": 3299,
        "discount_price": 2699,
        "colors": [("Onyx Black", "#111111"), ("Oatmeal", "#DFD6C7"), ("Slate", "#4B5563")],
        "sizes": APPAREL_SIZES,
        "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=900&q=80",
        "is_trending": True,
        "is_best_seller": True,
        "is_on_sale": True,
        "rating": 4.9,
        "reviews": 112,
    },
    {
        "name": "Structured Suede Bomber Jacket",
        "slug": "structured-suede-bomber-jacket",
        "sku": "AD-JK-001",
        "category": cat_map["jackets"],
        "occasion": Occasion.party,
        "fabric": "Faux Micro-Suede & Satin Lining",
        "fit": "Regular Fit",
        "description": "Modern minimalist bomber jacket with matte two-way metal zip, welt pockets, and ribbed cuffs.",
        "price": 5999,
        "discount_price": 4999,
        "colors": [("Camel", "#B08968"), ("Jet Black", "#14120F")],
        "sizes": APPAREL_SIZES,
        "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=80",
        "is_new_arrival": True,
        "is_trending": True,
        "is_featured": True,
        "is_on_sale": True,
        "rating": 4.8,
        "reviews": 47,
    },
    {
        "name": "Tailored Raw Silk Kurta & Nehru Set",
        "slug": "tailored-raw-silk-kurta-set",
        "sku": "AD-ET-001",
        "category": cat_map["ethnic-wear"],
        "occasion": Occasion.festive,
        "fabric": "Textured Silk-Cotton Blend",
        "fit": "Tailored Fit",
        "description": "Understated festive kurta featuring a crisp mandarin collar and concealed placket for modern Indian celebrations.",
        "price": 4499,
        "discount_price": 3799,
        "colors": [("Ivory", "#F4EFE6"), ("Midnight", "#1A1E29")],
        "sizes": APPAREL_SIZES,
        "image": "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1610030469668-8e9f641aaf27?auto=format&fit=crop&w=900&q=80",
        "is_new_arrival": True,
        "is_on_sale": True,
        "rating": 4.7,
        "reviews": 39,
    },
    {
        "name": "Tailored Linen-Blend Chino Shorts",
        "slug": "tailored-linen-chino-shorts",
        "sku": "AD-SR-001",
        "category": cat_map["shorts"],
        "occasion": Occasion.casual,
        "fabric": "Linen-Cotton Twill",
        "fit": "Regular Fit",
        "description": "Clean 7-inch inseam chino shorts with concealed drawstring and breathable summer weave.",
        "price": 1999,
        "discount_price": 1599,
        "colors": [("Sandstone", "#D5CBB8"), ("Olive", "#4D5544"), ("Black", "#18181B")],
        "sizes": APPAREL_SIZES,
        "image": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?auto=format&fit=crop&w=900&q=80",
        "is_new_arrival": True,
        "is_on_sale": True,
        "rating": 4.5,
        "reviews": 33,
    },
    {
        "name": "Minimalist Chronograph & Leather Strap",
        "slug": "minimalist-chronograph-watch",
        "sku": "AD-AC-001",
        "category": cat_map["accessories"],
        "occasion": Occasion.office,
        "fabric": "Brushed 316L Steel & Italian Leather",
        "fit": "One Size",
        "description": "40mm brushed stainless steel case paired with a quick-release full-grain calfskin strap and sapphire-coated mineral glass.",
        "price": 5499,
        "discount_price": 4499,
        "colors": [("Black / Silver", "#18181B"), ("Tan / Gold", "#8C5A32")],
        "sizes": ["S", "M", "L", "XL", "XXL"],
        "image": "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
        "is_trending": True,
        "is_best_seller": True,
        "is_on_sale": True,
        "rating": 4.9,
        "reviews": 74,
    },
    {
        "name": "Minimalist Nappa Leather Low Sneakers",
        "slug": "minimalist-nappa-leather-sneakers",
        "sku": "AD-FW-001",
        "category": cat_map["footwear"],
        "occasion": Occasion.casual,
        "fabric": "Full-Grain Nappa Leather",
        "fit": "True to Size",
        "description": "Hand-stitched low-top court sneakers in supple Nappa leather with cushioned OrthoLite footbeds and Margom-style cupsoles.",
        "price": 4999,
        "discount_price": 4199,
        "colors": [("Triple White", "#F7F7F5"), ("Triple Black", "#141414")],
        "sizes": ["S", "M", "L", "XL", "XXL"],
        "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
        "hover_image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
        "is_new_arrival": True,
        "is_trending": True,
        "is_best_seller": True,
        "is_featured": True,
        "is_on_sale": True,
        "rating": 4.8,
        "reviews": 88,
    },
]

for data in products_data:
    product = Product(
        name=data["name"],
        slug=data["slug"],
        sku=data["sku"],
        description=data["description"],
        category_id=data["category"].id,
        brand_id=brand.id,
        gender=GenderCategory.men,
        occasion=data["occasion"],
        fabric=data["fabric"],
        fit=data["fit"],
        blouse_piece_included=False,
        blouse_stitched=True,
        care_instructions="Machine wash cold on gentle cycle or dry clean as per care label.",
        price=data["price"],
        discount_price=data.get("discount_price"),
        tax_percent=12,
        status=ProductStatus.active,
        is_new_arrival=data.get("is_new_arrival", False),
        is_best_seller=data.get("is_best_seller", False),
        is_featured=data.get("is_featured", False),
        is_trending=data.get("is_trending", False),
        is_on_sale=data.get("is_on_sale", False),
        average_rating=data.get("rating", 4.6),
        review_count=data.get("reviews", 24),
        tags=f"men,{data['category'].slug},{data['occasion'].value}",
    )
    db.add(product)
    db.flush()

    for idx, (color_name, color_hex) in enumerate(data["colors"]):
        for size in data["sizes"]:
            db.add(
                ProductVariant(
                    product_id=product.id,
                    sku=f"{data['sku']}-{idx + 1}-{color_name[:3].upper()}-{size}",
                    color=color_name,
                    color_hex=color_hex,
                    blouse_size=size,
                    stock_quantity=18,
                    reserved_quantity=0,
                )
            )

        db.add(
            ProductImage(
                product_id=product.id,
                image_url=data["image"],
                is_hover_image=False,
                display_order=idx * 2,
                color=color_name,
            )
        )
        db.add(
            ProductImage(
                product_id=product.id,
                image_url=data["hover_image"],
                is_hover_image=True,
                display_order=idx * 2 + 1,
                color=color_name,
            )
        )

db.commit()
print(f"Seeded {len(products_data)} men's fashion products across {len(categories_spec)} categories.")
db.close()
