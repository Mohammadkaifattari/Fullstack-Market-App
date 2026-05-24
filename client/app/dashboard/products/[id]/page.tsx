"use client";

import axios from "axios";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  Star,
  Heart,
  Truck,
  ShieldCheck,
  RotateCcw,
  Minus,
  Plus,
} from "lucide-react";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  category: string;
  brand: string;
  thumbnail: string;
  images: string[];
  discountPercentage: number;
}

export default function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `https://dummyjson.com/products/${id}`
        );

        setProduct(response.data);
        setSelectedImage(response.data.thumbnail);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const increaseQty = () => setQuantity((prev) => prev + 1);

  const decreaseQty = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  // 🔐 ADD TO CART (FIXED AUTH LOGIC)
  const addToCart = () => {
    const isLoggedIn = localStorage.getItem("user");

    if (!isLoggedIn) {
      router.push("/login");
      return;
    }

    alert(`${product?.title} added to cart`);
  };

  // 🔐 BUY NOW (optional)
  const buyNow = () => {
    const isLoggedIn = localStorage.getItem("user");

    if (!isLoggedIn) {
      router.push("/login");
      return;
    }

    router.push("/checkout");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="h-10 w-10 rounded-full border-b-2 border-primary animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <div className="p-6 space-y-10">

      <div className="grid lg:grid-cols-2 gap-10">

        {/* LEFT SIDE */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border p-6 flex items-center justify-center h-[400px]">
            <img
              src={selectedImage}
              alt={product.title}
              className="max-h-full object-contain"
            />
          </div>

          <div className="flex gap-3 flex-wrap">
            {product.images?.map((img, index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`border rounded-xl p-2 cursor-pointer ${
                  selectedImage === img
                    ? "border-primary"
                    : "border-border"
                }`}
              >
                <img
                  src={img}
                  alt="product"
                  className="w-20 h-20 object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">

          <div>
            <p className="text-sm text-muted-foreground capitalize">
              {product.category}
            </p>

            <h1 className="text-4xl font-bold mt-2">
              {product.title}
            </h1>

            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                <Star className="w-4 h-4 fill-yellow-500" />
                {product.rating}
              </div>

              <div className="text-sm text-muted-foreground">
                Brand: {product.brand}
              </div>
            </div>
          </div>

          <p className="text-muted-foreground">
            {product.description}
          </p>

          {/* PRICE */}
          <div>
            <h2 className="text-4xl font-bold text-primary">
              ${product.price}
            </h2>

            <p className="text-sm text-muted-foreground">
              {product.stock} items in stock
            </p>
          </div>

          {/* QUANTITY */}
          <div className="flex items-center gap-4">
            <p>Quantity:</p>

            <div className="flex items-center border rounded-xl">
              <button onClick={decreaseQty} className="px-3 py-2">
                <Minus className="w-4 h-4" />
              </button>

              <span className="px-4">{quantity}</span>

              <button onClick={increaseQty} className="px-3 py-2">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4">
            <Button onClick={addToCart} className="gap-2">
              <ShoppingCart className="w-5 h-5" />
              Add To Cart
            </Button>

            <Button onClick={buyNow} variant="outline" className="gap-2">
              Buy Now
            </Button>
          </div>

          {/* DELIVERY */}
          <div className="grid sm:grid-cols-3 gap-4 pt-6">

            <div className="border p-4 rounded-xl">
              <Truck className="w-5 h-5 text-primary" />
              <p className="font-semibold">Free Delivery</p>
              <p className="text-sm text-muted-foreground">
                3-5 days
              </p>
            </div>

            <div className="border p-4 rounded-xl">
              <RotateCcw className="w-5 h-5 text-primary" />
              <p className="font-semibold">Easy Returns</p>
              <p className="text-sm text-muted-foreground">
                7 days policy
              </p>
            </div>

            <div className="border p-4 rounded-xl">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <p className="font-semibold">Secure Payment</p>
              <p className="text-sm text-muted-foreground">
                100% safe
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}