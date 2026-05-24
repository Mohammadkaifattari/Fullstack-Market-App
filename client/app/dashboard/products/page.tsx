"use client";

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  BadgeDollarSign,
  Star,
  Box,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function ProductsPage() {
  const router = useRouter();

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const limit = 12;

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const skip = (page - 1) * limit;

      const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const url = searchQuery.trim()
        ? `${base}/api/products?q=${searchQuery}&limit=${limit}&skip=${skip}`
        : `${base}/api/products?limit=${limit}&skip=${skip}`;

      const response = await axios.get(url);

      setProducts(response.data.products);
      setTotal(response.data.total);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, page]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchProducts();
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [fetchProducts]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setPage(1);
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-6 pb-10">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Products Catalog</h1>
          <p className="text-muted-foreground">
            Browse our product catalog
          </p>
        </div>

        {/* SEARCH */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            className="pl-9"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {/* LOADING */}
      {loading && products.length === 0 ? (
        <div className="flex justify-center p-10">
          <div className="animate-spin h-8 w-8 border-b-2 border-primary rounded-full"></div>
        </div>
      ) : (
        <>
          {/* EMPTY */}
          {products.length === 0 ? (
            <p className="text-center text-muted-foreground py-10">
              No products found
            </p>
          ) : (
            /* GRID */
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card
                  key={product.id}
                  onClick={() =>
                    router.push(`/dashboard/products/${product.id}`)
                  }
                  className="cursor-pointer hover:shadow-lg transition"
                >
                  <div className="h-48 flex items-center justify-center bg-white p-4">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="max-h-full object-contain"
                    />
                  </div>

                  <CardHeader>
                    <CardTitle className="text-lg line-clamp-1">
                      {product.title}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <Box className="w-3 h-3" />
                      {product.category}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1 font-bold text-primary">
                        <BadgeDollarSign className="w-4 h-4" />
                        {product.price}
                      </div>

                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        {product.rating}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* PAGINATION */}
          {total > limit && (
            <div className="flex justify-between items-center mt-8">
              <p className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </p>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1 || loading}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>

                <Button
                  variant="outline"
                  onClick={() =>
                    setPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={page === totalPages || loading}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}