// components/Footer.js
import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <Footer className="h-16 bg-purple-700 flex w-full justify-between px-3 items-center text-white">
      <div className="logo font-bold text-2xl">
        Made With ❤️ by Karan
      </div>
      <div>
        <Link href="/about" className="hover:underline">About</Link>
      </div>
    </Footer>
  );
};

export default Footer;
