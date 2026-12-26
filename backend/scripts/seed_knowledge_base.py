"""
Seeds the knowledge_chunks table with Any day's shipping policy, return
policy, sizing guide, fabric care, and FAQs for the support chatbot.
"""
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parents[1]))

from app.core.database import SessionLocal
from app.models.chat import KnowledgeChunk
from app.services.rag_service import embed_text

KNOWLEDGE_DOCS = [
    {
        "source": "shipping_policy",
        "metadata": {"category": "shipping", "title": "Shipping & Delivery Policy"},
        "content": """Shipping Policy — Any day Menswear
- Free shipping on all orders above ₹999 across India.
- Orders below ₹999 incur a flat shipping fee of ₹79.
- Standard delivery takes 3–6 business days for metro cities (Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Kolkata, Pune) and 5–8 business days for rest of India.
- Express delivery (1–3 business days) is available on select pin codes at checkout.
- Cash on Delivery (COD) is available for orders up to ₹15,000.
- All orders are dispatched within 24–48 hours of placement from our warehouse.
- Once shipped, customers receive a tracking link via email and can also track their order in real-time from the 'My Orders' page.""",
    },
    {
        "source": "return_policy",
        "metadata": {"category": "returns", "title": "Return, Exchange & Refund Policy"},
        "content": """Return & Refund Policy — Any day Menswear
- We offer a hassle-free 14-day return and exchange window from the date of delivery.
- Items must be unused, unwashed, unworn, with all original tags and packaging intact.
- To initiate a return: go to My Orders -> select the order -> click 'Request Return' and choose a reason.
- Reverse pickup is arranged within 2–3 business days at no extra cost for damaged, defective, or wrong items.
- Refunds are processed within 5–7 business days after the returned item passes quality inspection.
- For prepaid orders (Razorpay / UPI / Card), refunds are credited back to the original payment method.""",
    },
    {
        "source": "size_guide",
        "metadata": {"category": "sizing", "title": "Men's Size Guide"},
        "content": """Size Guide — Any day Menswear
- Standard apparel sizes available: S, M, L, XL, XXL.
- Chest measurements (inches): S (36–38), M (38–40), L (40–42), XL (42–44), XXL (44–46).
- Waist measurements for Jeans & Trousers (inches): S (28–30), M (30–32), L (32–34), XL (34–36), XXL (36–38).
- Oversized and Relaxed Fit styles are intentionally cut roomy; size down if you prefer a closer fit.""",
    },
    {
        "source": "fabric_care",
        "metadata": {"category": "care", "title": "Garment Care Instructions"},
        "content": """Garment Care Guide — Any day Menswear
- Supima & Organic Cotton T-Shirts: Machine wash cold inside out on gentle cycle. Do not bleach; dry in shade.
- European Linen Shirts: Cold hand wash or gentle machine wash; steam or iron while slightly damp.
- Selvedge Denim: Wash sparingly inside out in cold water; hang dry to preserve fade and structure.
- Suede & Tailored Outerwear: Spot clean or dry clean only. Store on wide-shoulder hangers.""",
    },
    {
        "source": "faq_general",
        "metadata": {"category": "faq", "title": "General & Ordering FAQ"},
        "content": """Frequently Asked Questions — Any day Menswear
Q: How do I track my order?
A: Log in to your account and visit 'My Orders' -> click on your order to see the live status timeline.

Q: Can I change my delivery address after placing an order?
A: Address changes are possible only if the order hasn't been packed yet. Contact support@anyday.in immediately.

Q: What payment methods do you accept?
A: We accept Credit/Debit cards, UPI (GPay, PhonePe, Paytm), Net Banking via Razorpay, and Cash on Delivery (COD).

Q: How do I contact customer support?
A: Email: support@anyday.in. You can also use the chat widget on our website.""",
    },
]


def seed_kb():
    db = SessionLocal()
    try:
        existing = db.query(KnowledgeChunk).count()
        if existing > 0:
            print(f"Clearing {existing} existing knowledge chunks...")
            db.query(KnowledgeChunk).delete()
            db.commit()

        print(f"Seeding {len(KNOWLEDGE_DOCS)} knowledge chunks with embeddings...")
        for i, doc in enumerate(KNOWLEDGE_DOCS):
            print(f"  [{i+1}/{len(KNOWLEDGE_DOCS)}] Embedding '{doc['source']}'...")
            try:
                emb = embed_text(doc["content"])
            except Exception as e:
                print(f"  [WARN] Could not generate embedding ({e}); storing chunk without embedding.")
                emb = None
            chunk = KnowledgeChunk(
                content=doc["content"],
                embedding=emb,
                source=doc["source"],
                meta=doc["metadata"],
            )
            db.add(chunk)

        db.commit()
        print("Knowledge base seeded successfully.")
    finally:
        db.close()


if __name__ == "__main__":
    seed_kb()
