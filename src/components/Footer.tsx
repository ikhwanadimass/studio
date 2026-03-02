
import React from 'react';
import { CreditCard, Wallet } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-secondary py-8 mt-12 border-t">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-widest">
          Metode Pembayaran
        </p>
        <div className="flex justify-center items-center gap-6 mb-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border">
            <Wallet className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold">DANA</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border">
            <CreditCard className="h-4 w-4 text-accent" />
            <span className="text-sm font-semibold">Seabank</span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} AdDigiAd. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
