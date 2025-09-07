import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowLeft, ShoppingCart, Heart, Share2 } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface ProductDetailsProps {
  product: {
    image: string;
    name: string;
    price: number;
    originalPrice?: number;
    description: string;
    category?: string;
    rating?: number;
  };
  onBack: () => void;
  onBuyNow?: () => void;
  isInWishlist?: boolean;
  onWishlistToggle?: () => void;
}

export function ProductDetails({ product, onBack, onBuyNow, isInWishlist, onWishlistToggle }: ProductDetailsProps) {
  const isOnSale = product.originalPrice && product.originalPrice > product.price;
  const savings = isOnSale ? product.originalPrice! - product.price : 0;

  const handleShare = async () => {
    const shareData = {
      title: product.name,
      text: `Check out this amazing product: ${product.name}`,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        toast.success("Product shared successfully!");
      } else {
        // Fallback to copying to clipboard
        await navigator.clipboard.writeText(
          `${shareData.title} - ${shareData.text} ${shareData.url}`
        );
        toast.success("Product link copied to clipboard!");
      }
    } catch (error) {
      toast.error("Failed to share product");
    }
  };

  const handleWishlistClick = () => {
    onWishlistToggle?.();
    toast.success(
      isInWishlist ? "Removed from wishlist" : "Added to wishlist"
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-background/80 backdrop-blur-sm border-b p-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onBack}
            className="shrink-0"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="truncate">{product.name}</h1>
        </div>
      </div>

      {/* Product Details */}
      <div className="max-w-4xl mx-auto p-4 md:p-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="space-y-4">
            <Card className="overflow-hidden">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-96 md:h-[500px] object-cover"
              />
            </Card>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {product.category && (
                  <Badge variant="secondary">{product.category}</Badge>
                )}
                {isOnSale && (
                  <Badge className="bg-destructive text-destructive-foreground">
                    Sale
                  </Badge>
                )}
              </div>
              
              <h2 className="mb-4">{product.name}</h2>
              
              {product.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span 
                        key={i} 
                        className={`text-lg ${
                          i < Math.floor(product.rating!) 
                            ? 'text-yellow-500' 
                            : 'text-gray-300'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({product.rating}/5.0)
                  </span>
                </div>
              )}
            </div>

            {/* Pricing */}
            <div className="border-y py-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl font-bold text-primary">
                  PKR {product.price.toFixed(2)}
                </span>
                {isOnSale && product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    PKR {product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              {isOnSale && (
                <p className="text-sm text-green-600">
                  You save PKR {savings.toFixed(2)} ({Math.round((savings / product.originalPrice!) * 100)}% off)
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="mb-3">About this product</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h3 className="mb-3">Features</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  Premium build quality with durable materials
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  1-year manufacturer warranty included
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  Free shipping and easy returns
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  Customer support available 24/7
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button 
                className="w-full" 
                size="lg"
                onClick={onBuyNow}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Buy Now - PKR {product.price.toFixed(2)}
              </Button>
              
              <div className="flex gap-2">
                <Button 
                  variant={isInWishlist ? "default" : "outline"} 
                  className="flex-1" 
                  onClick={handleWishlistClick}
                >
                  <Heart className={`w-4 h-4 mr-2 ${isInWishlist ? "fill-current" : ""}`} />
                  {isInWishlist ? "In Wishlist" : "Add to Wishlist"}
                </Button>
                <Button variant="outline" className="flex-1" onClick={handleShare}>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* Additional Info */}
            <Card>
              <CardContent className="p-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery:</span>
                    <span>Free shipping in 3-5 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Return Policy:</span>
                    <span>30 days return</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Warranty:</span>
                    <span>1 year manufacturer warranty</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}