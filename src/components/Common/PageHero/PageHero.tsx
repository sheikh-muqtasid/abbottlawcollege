'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import styles from './PageHero.module.css';

interface PageHeroProps {
  title: string;
  image: string;
}

const PageHero = ({ title, image }: PageHeroProps) => {
  return (
    <section className={styles.hero}>
      <div className={styles.imageWrapper}>
        <Image 
          key={image}
          src={image} 
          alt={title} 
          fill 
          className={styles.image}
          priority
        />
        <div className={styles.overlay} />
      </div>
      
      <div className="container">
        <div className={styles.content}>
          <h1>{title}</h1>
          <div className={styles.breadcrumbs}>
            <Link href="/">Home</Link>
            <ChevronRight size={16} />
            <span>{title}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
