import { useState } from "react";
import { ProductCard } from "./components/ProductCard";
import { ProductDetails } from "./components/ProductDetails";
import { CheckoutForm } from "./components/CheckoutForm";
import { OrderConfirmation } from "./components/OrderConfirmation";
import { Toaster } from "./components/ui/sonner";

type ViewType = 'home' | 'product' | 'checkout' | 'confirmation';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [wishlistItems, setWishlistItems] = useState<string[]>([]);
  const [orderDetails, setOrderDetails] = useState<any>(null);

  // Sample product data
  const product = {
    id: "prod-001",
    image: "https://images.unsplash.com/photo-1709077346031-5dd0ac6e0826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBwcm9kdWN0fGVufDF8fHx8MTc1NTYzMTk2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    name: "Premium Wireless Headphones",
    price: 14999.99,
    originalPrice: 22499.99,
    description: "Experience crystal-clear audio with our premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and premium comfort design. Perfect for music lovers, professionals, and anyone who values high-quality sound on the go.",
    category: "Audio",
    rating: 4.8,
  };

  const handleBuyNow = () => {
    setCurrentView('checkout');
  };

  const handleCardClick = () => {
    setCurrentView('product');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  const handleBackToProduct = () => {
    setCurrentView('product');
  };

  const handleWishlistToggle = () => {
    setWishlistItems(prev => {
      if (prev.includes(product.id)) {
        return prev.filter(id => id !== product.id);
      } else {
        return [...prev, product.id];
      }
    });
  };

  const handleOrderComplete = (details: any) => {
    setOrderDetails(details);
    setCurrentView('confirmation');
  };

  const isInWishlist = wishlistItems.includes(product.id);

  if (currentView === 'confirmation' && orderDetails) {
    return (
      <>
        <OrderConfirmation
          orderDetails={orderDetails}
          onBackToHome={handleBackToHome}
        />
        <Toaster />
      </>
    );
  }

  if (currentView === 'checkout') {
    return (
      <>
        <CheckoutForm
          product={product}
          onBack={handleBackToProduct}
          onOrderComplete={handleOrderComplete}
        />
        <Toaster />
      </>
    );
  }

  if (currentView === 'product') {
    return (
      <>
        <ProductDetails
          product={product}
          onBack={handleBackToHome}
          onBuyNow={handleBuyNow}
          isInWishlist={isInWishlist}
          onWishlistToggle={handleWishlistToggle}
        />
        <Toaster />
      </>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="mb-4">Product Card Design</h1>
            <p className="text-muted-foreground">
              A clean and modern product card design showcasing product information. Click on the card to view detailed information.
            </p>
          </div>
          
          <div className="flex justify-center">
            <ProductCard
              image={product.image}
              name={product.name}
              price={product.price}
              originalPrice={product.originalPrice}
              description={product.description}
              category={product.category}
              rating={product.rating}
              onBuyNow={handleBuyNow}
              onCardClick={handleCardClick}
            />
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              This product card includes all the essential elements: image, name, price, description, and call-to-action button.
              <br />
              Prices are now displayed in Pakistani Rupees (PKR). Click the card to view detailed information.
            </p>
          </div>
        </div>
      </div>
      <Toaster />
    </>
  );
}