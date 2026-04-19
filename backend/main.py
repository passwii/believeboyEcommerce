from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

app = FastAPI(title="Nexgrill API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Product(BaseModel):
    id: int
    sku: str
    name: str
    image: str
    rating: float
    review_count: int
    price: Optional[float] = None


class NewsletterEmail(BaseModel):
    email: str


PRODUCTS = [
    Product(id=1, sku="#720-0925PG", name="4-Burner Propane Gas Grill in Black With Stainless Steel Main Lid",
            image="https://nexgrill.com/cdn/shop/files/720-0925PG-Front_ba881d07-0136-40b5-a548-55e819fe7c9f.png?v=1750089333&width=920", rating=4.5, review_count=6687),
    Product(id=2, sku="#720-0830X", name="4-Burner Gas Grill With Side Burner",
            image="https://nexgrill.com/cdn/shop/files/720-0830X-Front_bf87495d-6f7f-44b8-94be-830c38c26451.png?v=1759175962&width=920", rating=4.6, review_count=3117),
    Product(id=3, sku="#720-0830XM", name="4-Burner Gas Grill With Side Burner In Black",
            image="https://nexgrill.com/cdn/shop/files/720-0830XM_Front.png?v=1735661386&width=920", rating=4.7, review_count=180),
    Product(id=4, sku="#720-1126B", name="Gourmet Pro 4-Burner Gas Grill With Side Burner In Black With Cover",
            image="https://nexgrill.com/cdn/shop/files/720-1126BwCoverMainTrans.png?v=1761156280&width=920", rating=4.6, review_count=111),
    Product(id=5, sku="#720-1136", name="Gourmet Pro 6-Burner Stainless Steel Gas Grill With Searing Side Burner",
            image="https://nexgrill.com/cdn/shop/files/720-1136-Front.png?v=1735587504&width=920", rating=4.7, review_count=670),
    Product(id=6, sku="#820-02003", name="Ora 12 Propane Gas Pizza Oven",
            image="https://nexgrill.com/cdn/shop/files/820-02003-Op.png?v=1727826588&width=920", rating=4.3, review_count=58, price=269.00),
    Product(id=7, sku="#720-1057", name="Daytona 3-Burner Propane Gas Grill With Griddle Top",
            image="https://nexgrill.com/cdn/shop/files/720-1057Front2_1131x792_ad3d1fe4-c41e-457b-9d67-474e405bcaea.png?v=1737161663&width=920", rating=4.5, review_count=842, price=379.00),
    Product(id=8, sku="#720-1058", name="Stainless Steel Nexgrill Daytona 4-Burner Flat Top Griddle Grill",
            image="https://nexgrill.com/cdn/shop/files/Daytona720-1058Front_44ab89e2-f556-4b26-87db-2505b63ffbe5.png?v=1760114334&width=920", rating=4.5, review_count=555),
    Product(id=9, sku="#720-1075B", name="Daytona 2-Burner Propane Gas Griddle With Foldable Cart",
            image="https://nexgrill.com/cdn/shop/products/720-1075B_1000x1000_21ea00ca-9b94-4bd1-9423-fa387862bd21.png?v=1674591692&width=920", rating=4.4, review_count=314),
    Product(id=10, sku="#910-0013", name="Oakford 1400 Vertical Pellet Smoker",
            image="https://nexgrill.com/cdn/shop/products/910-0013_1000x1000_front.png?v=1674239370&width=920", rating=4.3, review_count=770),
    Product(id=11, sku="#730-0896GH", name="Deluxe 6-Burner Natural Gas Grill In Black With Ceramic Searing Side Burner",
            image="https://nexgrill.com/cdn/shop/files/730-0896GH-Front_a588f0cb-7e2e-4cad-a79f-1691f8c77037.png?v=1727882564&width=920", rating=4.4, review_count=234),
    Product(id=12, sku="#810-0071", name="Oakford 1150 Reverse Flow Offset Smoker",
            image="https://nexgrill.com/cdn/shop/files/810-0071_1000x1000_cdb2f040-abe9-4c8f-9f9d-69fa31087fa6.png?v=1759249678&width=920", rating=4.3, review_count=380),
]

ACCESSORIES = [
    Product(id=13, sku="#700-0902", name="Daytona Griddle Tools Starter Pack - 7 Pieces",
            image="https://nexgrill.com/cdn/shop/files/7piecekit-leftupdatedPSFINAL5-25-231000x1000_c41699b5-a83c-4ec9-a757-b52623ae3d9a.png?v=1733411525&width=920", rating=4.9, review_count=22),
    Product(id=14, sku="#530-0025N", name="Black And Red Heat Resistant Grilling Gloves",
            image="https://nexgrill.com/cdn/shop/files/530-0025N_1000x1000_PNG.png?v=1687989272&width=920", rating=4.8, review_count=4),
    Product(id=15, sku="#520-1050B", name="Daytona Smash Burger Kit",
            image="https://nexgrill.com/cdn/shop/files/BurgerKitPS7-24-231000x1000_eca56a63-1a28-426e-a83c-3249c35ba8b4.png?v=1733411482&width=920", rating=4.9, review_count=18),
    Product(id=16, sku="#530-0045G", name="Premium 5-Piece Pizza Kit",
            image="https://nexgrill.com/cdn/shop/files/530-0045G.png?v=1688054815&width=920", rating=2.3, review_count=6),
    Product(id=17, sku="#530-0033A", name="Grill Tool Set (3-Piece)",
            image="https://nexgrill.com/cdn/shop/files/530-0033A_4_1000x1000_transp.png?v=1699299743&width=920", rating=4.8, review_count=4, price=16.10),
    Product(id=18, sku="#530-0037", name="Stainless Steel Locking Tongs",
            image="https://nexgrill.com/cdn/shop/products/stainless-steel-locking-tongs.png?v=1510089325&width=920", rating=5.0, review_count=2, price=7.99),
    Product(id=19, sku="#700-0709N", name="75 IN. Grill Cover",
            image="https://nexgrill.com/cdn/shop/products/75-inch-grill-cover.png?v=1510165385&width=920", rating=4.7, review_count=18, price=43.10),
]

TESTIMONIALS = [
    {"quote": "MAKES AN AMATEUR LOOK LIKE A PRO FOR HALF THE PRICE OF TREAGER.", "author": "STEVE R."},
    {"quote": "NEXGRILL DAYTONA GRIDDLES ARE THE BEST VALUE IN THE MARKET.", "author": "IAN L."},
    {"quote": "FORTRESS IS THE PERFECT GRILL FOR RV CAMPING, MY WIFE LOVES IT.", "author": "MANUEL H."},
    {"quote": "THE ORA PIZZA OVEN GETS REALLY HOT AND CAN COOK A PIZZA IN MINUTES.", "author": "TRACY N."},
]

RECIPES = [
    {"category": "Beverages", "title": "Pendleton Whisky Smoked Peach Cocktail",
     "image": "https://nexgrill.com/cdn/shop/articles/Oakford_Pendleton_Grilled_Peach_Smash_colored_800px.jpg?v=1691163216&width=800"},
    {"category": "Chicken, Grilling", "title": "Beer Can Chicken",
     "image": "https://nexgrill.com/cdn/shop/articles/BeerCan_Chicken_edited.jpg?v=1655238419&width=800"},
    {"category": "Beef", "title": "Low & Slow Brisket Sliders",
     "image": "https://nexgrill.com/cdn/shop/articles/low-and-slow-brisket-01.jpg?v=1586216273&width=800"},
    {"category": "Pizza", "title": "Carnitas Pizza With Avocado Cilantro Sauce",
     "image": "https://nexgrill.com/cdn/shop/articles/Recipe-Carnitas-Pizza-01.jpg?v=1586459945&width=800"},
]


@app.get("/")
def root():
    return {"message": "Nexgrill API is running"}


@app.get("/api/products")
def get_products():
    return PRODUCTS


@app.get("/api/products/accessories")
def get_accessories():
    return ACCESSORIES


@app.get("/api/testimonials")
def get_testimonials():
    return TESTIMONIALS


@app.get("/api/recipes")
def get_recipes():
    return RECIPES


@app.post("/api/newsletter")
def subscribe_newsletter(data: NewsletterEmail):
    return {"message": f"Successfully subscribed {data.email}"}
