import { Metadata } from "next";
import { ProductDetailLayout } from "@/components/product/ProductDetailLayout";
import { headers } from "next/headers";

// Mock data fetcher
async function getProduct(slug: string) {
    return {
        name: slug.replace(/-/g, " ").replace(/^\w/, c => c.toUpperCase()),
        price: "₹12,999",
        description: "Experience the pinnacle of comfort and style with our premium collection. Handcrafted from Italian leather and designed for the modern connoisseur.",
        image: "/images/shoe-texture.jpg", // Placeholder
        slug
    };
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const product = await getProduct(params.slug);

    return {
        title: `${product.name} | The Shoe Room`,
        description: product.description,
        openGraph: {
            title: product.name,
            description: product.description,
            images: [product.image],
        }
    };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
    const product = await getProduct(params.slug);
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": product.name,
        "image": product.image,
        "description": product.description,
        "brand": {
            "@type": "Brand",
            "name": "The Shoe Room"
        },
        "offers": {
            "@type": "Offer",
            "url": `https://theshoeroom.com/product/${product.slug}`,
            "priceCurrency": "INR",
            "price": "12999",
            "availability": "https://schema.org/InStock"
        }
    };

    return (
        <div className="pt-20 min-h-screen bg-[#1a1a1a]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="max-w-7xl mx-auto h-[calc(100vh-80px)]">
                <ProductDetailLayout product={product} />
            </div>
        </div>
    );
}
