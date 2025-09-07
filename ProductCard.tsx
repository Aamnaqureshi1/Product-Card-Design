import { Card, CardContent, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductCardProps {
  image: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category?: string;
  rating?: number;
  onBuyNow?: () => void;
  onCardClick?: () => void;
}

export function ProductCard({
  image,
  name,
  price,
  originalPrice,
  description,
  category,
  rating,
  onBuyNow,
  onCardClick
}: ProductCardProps) {
  const isOnSale = originalPrice && originalPrice > price;

  return (
    <Card 
      className="w-full max-w-sm mx-auto overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer" 
      onClick={onCardClick}
    >
      <div className="relative overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
        />
        {isOnSale && (
          <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground">
            Sale
          </Badge>
        )}
        {category && (
          <Badge variant="secondary" className="absolute top-3 right-3">
            {category}
          </Badge>
        )}
      </div>
      
      <CardContent className="p-6">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <h3 className="line-clamp-2">{name}</h3>
            {rating && (
              <div className="flex items-center gap-1 text-muted-foreground shrink-0 ml-2">
                <span className="text-yellow-500">★</span>
                <span className="text-sm">{rating}</span>
              </div>
            )}
          </div>
          
          <p className="text-muted-foreground line-clamp-3">{description}</p>
          
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary">PKR {price.toFixed(2)}</span>
            {isOnSale && originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                PKR {originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Button 
          className="w-full" 
          onClick={(e) => {
            e.stopPropagation();
            onBuyNow?.();
          }}
        >
          Buy Now
        </Button>
      </CardFooter>
    </Card>
  );
}