
import React from 'react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 py-4 flex justify-center items-center">
        <h1 className="text-2xl font-bold tracking-tight text-primary font-headline">
          AdDigi<span className="text-accent">Ad</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
