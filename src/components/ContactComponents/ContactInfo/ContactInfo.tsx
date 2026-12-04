'use client';

import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import styles from './ContactInfo.module.css';

const contactDetails = [
  {
    id: 1,
    icon: <MapPin size={32} />,
    title: 'Our Location',
    info: 'Opposite to WAPDA Grid station, Dhangri Chowk, Mansehra',
    link: 'https://maps.app.goo.gl/4azoKHaQwG8JygiU6'
  },
  {
    id: 2,
    icon: <Phone size={32} />,
    title: 'Phone & WhatsApp',
    info: '+92 371 5967227',
    link: 'tel:+92 371 5967227'
  },
  {
    id: 3,
    icon: <Mail size={32} />,
    title: 'Email Address',
    info: 'abbotlawcollagemansehra@gmail.com',
    link: 'mailto:abbotlawcollagemansehra@gmail.com'
  },
  {
    id: 4,
    icon: <Clock size={32} />,
    title: 'Office Hours',
    info: 'Mon - Sat: 8:30 AM - 4:00 PM',
    link: '#'
  }
];

const ContactInfo = () => {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.grid}>
          {contactDetails.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.iconWrapper}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.info}</p>
              {item.link !== '#' && (
                <a
                  href={item.link}
                  target={item.id === 1 ? '_blank' : '_self'}
                  rel={item.id === 1 ? 'noopener noreferrer' : ''}
                  className={styles.link}
                >
                  {item.id === 1 ? 'Get Directions' : item.id === 2 ? 'Call Now' : item.id === 3 ? 'Send Email' : ''}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
