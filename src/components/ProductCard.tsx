import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating?: number;
  isNew?: boolean;
  isLimited?: boolean;
}

export function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  category,
  rating = 0,
  isNew = false,
  isLimited = false,
}: ProductCardProps) {
  return (
    <div className="group relative bg-card rounded-sm overflow-hidden hover-lift">
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gradient-product">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && (
            <span className="bg-gold text-gold-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
              New
            </span>
          )}
          {isLimited && (
            <span className="bg-luxury text-luxury-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
              Limited
            </span>
          )}
          {originalPrice && (
            <span className="bg-destructive text-destructive-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
              Sale
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gold hover:text-gold-foreground"
          aria-label="Add to wishlist"
        >
          <Heart className="h-4 w-4" />
        </button>

        {/* Quick add button */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full bg-luxury text-luxury-foreground py-2.5 text-sm font-medium tracking-wide uppercase hover:bg-luxury/90 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{category}</p>
        <Link to={`/shop`} className="block">
          <h3 className="font-heading text-base font-medium text-foreground group-hover:text-gold transition-colors line-clamp-1">
            {name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-1.5">
          {rating > 0 && (
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${i < Math.floor(rating) ? "fill-gold text-gold" : "text-muted-foreground"}`}
                />
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-base font-semibold text-foreground">${price.toFixed(2)}</span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">${originalPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
