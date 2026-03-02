
"use client";

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Timer } from 'lucide-react';

interface ProductCardProps {
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  imageHint: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  name,
  price,
  description,
  imageUrl,
  imageHint,
}) => {
  const handlePurchase = () => {
    const formattedPrice = price.toLocaleString('id-ID');
    const message = `Halo AdDigiAd, saya mau beli ${name} seharga ${formattedPrice}. Mohon instruksi pembayarannya.`;
    const whatsappUrl = `https://wa.me/6285722008640?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="group relative flex flex-col bg-white rounded-2xl border overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          data-ai-hint={imageHint}
        />
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-primary border-none shadow-sm flex items-center gap-1.5 px-3 py-1">
            <Timer className="h-3.5 w-3.5" />
            <span className="text-[10px] sm:text-xs font-semibold">Proses: 15m - 5j</span>
          </Badge>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <div className="mb-2">
          <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
            {name}
          </h3>
          <div className="text-xl font-bold text-primary mt-1">
            Rp {price.toLocaleString('id-ID')}
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
          {description}
        </p>

        <div className="flex flex-col gap-2">
          <div className="text-[10px] text-muted-foreground flex items-center gap-1 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Garansi Uang Kembali
          </div>
          <Button 
            onClick={handlePurchase}
            className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-6 rounded-xl transition-all active:scale-95 group-hover:shadow-lg group-hover:shadow-primary/30 flex gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            Beli Sekarang
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
