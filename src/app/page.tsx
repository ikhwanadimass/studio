
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const products = [
    {
      id: 'canva-prod',
      name: 'Canva 1 Bulan (Sharing)',
      price: 3000,
      description: 'Akses fitur premium desain tanpa batas dengan akun sharing yang stabil.',
    },
    {
      id: 'applemusic-prod',
      name: 'Apple Music 1 Bulan (Sharing Family)',
      price: 7000,
      description: 'Streaming musik kualitas tinggi tanpa iklan dalam satu bulan penuh.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8 md:py-16">
        <section className="max-w-4xl mx-auto text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Digital Solution for <span className="text-primary">Young Creators</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto px-4">
            Dapatkan akses layanan premium dengan harga pelajar. Proses kilat dan garansi penuh.
          </p>
        </section>

        <section className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {products.map((product) => {
              const imageData = PlaceHolderImages.find(img => img.id === product.id);
              return (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  price={product.price}
                  description={product.description}
                  imageUrl={imageData?.imageUrl || 'https://placehold.co/600x400'}
                  imageHint={imageData?.imageHint || 'product placeholder'}
                />
              );
            })}
          </div>
        </section>

        <section className="mt-20 md:mt-32 max-w-3xl mx-auto">
          <div className="bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/10 text-center">
            <h3 className="text-xl md:text-2xl font-bold mb-4">Butuh Bantuan?</h3>
            <p className="text-muted-foreground mb-8">
              CS kami siap membantu 24/7 jika ada kendala dalam aktivasi produk digital Anda.
            </p>
            <a 
              href="https://wa.me/6285722008640" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 bg-white border-2 border-primary text-primary font-bold rounded-full hover:bg-primary hover:text-white transition-all"
            >
              Hubungi WhatsApp
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
