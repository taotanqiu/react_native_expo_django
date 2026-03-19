import React from 'react';
import { StyleSheet, View, Text, ScrollView, Image, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AboutScreen() {
  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  const openPhone = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  const openMaps = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    Linking.openURL(`https://maps.google.com/?q=${encodedAddress}`);
  };

  const openEmail = () => {
    Linking.openURL('mailto:info@calgarybeef.com');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header: Restaurant Logo and Name */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200' }} 
            style={styles.logo}
          />
        </View>
        <Text style={styles.restaurantName}>Calgary Beef & Poutine</Text>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={16} color="#FFB800" />
          <Ionicons name="star" size={16} color="#FFB800" />
          <Ionicons name="star" size={16} color="#FFB800" />
          <Ionicons name="star" size={16} color="#FFB800" />
          <Ionicons name="star-half" size={16} color="#FFB800" />
          <Text style={styles.ratingText}>4.5 (1,284 reviews)</Text>
        </View>
        <Text style={styles.cuisine}>Alberta Beef • Steakhouse • Poutine</Text>
      </View>

      {/* Restaurant Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏔️ About Us</Text>
        <Text style={styles.description}>
          Family-owned since 1995, serving the best Alberta beef and poutine in Calgary. 
          Our steaks are aged for 30 days and grilled to perfection. Each poutine is made 
          with fresh cheese curds, rich gravy, and crispy fries. We source all ingredients 
          from local Alberta farms and ranches.
        </Text>
        <View style={styles.badges}>
          <View style={styles.badge}>
            <Ionicons name="leaf" size={14} color="#4CAF50" />
            <Text style={styles.badgeText}>Local Ingredients</Text>
          </View>
          <View style={styles.badge}>
            <Ionicons name="flame" size={14} color="#FF6B6B" />
            <Text style={styles.badgeText}>30-Day Aged</Text>
          </View>
          <View style={styles.badge}>
            <Ionicons name="beer" size={14} color="#FFB800" />
            <Text style={styles.badgeText}>Craft Beer</Text>
          </View>
        </View>
      </View>

      {/* Hours of Operation */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🕒 Hours</Text>
        <View style={styles.hoursContainer}>
          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>Monday - Thursday</Text>
            <Text style={styles.hoursTime}>11:00 AM - 10:00 PM</Text>
          </View>
          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>Friday - Saturday</Text>
            <Text style={styles.hoursTime}>11:00 AM - 11:00 PM</Text>
          </View>
          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>Sunday</Text>
            <Text style={styles.hoursTime}>12:00 PM - 9:00 PM</Text>
          </View>
        </View>
      </View>

      {/* Location & Contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 Location & Contact</Text>
        
        <TouchableOpacity 
          style={styles.contactItem}
          onPress={() => openMaps('123 8th Ave SW, Calgary, AB')}
        >
          <Ionicons name="location-outline" size={22} color="#FF6B6B" />
          <View style={styles.contactTextContainer}>
            <Text style={styles.contactLabel}>Address</Text>
            <Text style={styles.contactValue}>123 8th Ave SW, Calgary, AB T2P 1B4</Text>
          </View>
          <Ionicons name="open-outline" size={18} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.contactItem}
          onPress={() => openPhone('4035550123')}
        >
          <Ionicons name="call-outline" size={22} color="#FF6B6B" />
          <View style={styles.contactTextContainer}>
            <Text style={styles.contactLabel}>Phone</Text>
            <Text style={styles.contactValue}>(403) 555-0123</Text>
          </View>
          <Ionicons name="open-outline" size={18} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.contactItem}
          onPress={openEmail}
        >
          <Ionicons name="mail-outline" size={22} color="#FF6B6B" />
          <View style={styles.contactTextContainer}>
            <Text style={styles.contactLabel}>Email</Text>
            <Text style={styles.contactValue}>info@calgarybeef.com</Text>
          </View>
          <Ionicons name="open-outline" size={18} color="#999" />
        </TouchableOpacity>
      </View>

      {/* Features & Amenities */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>✨ Features</Text>
        <View style={styles.featuresGrid}>
          <View style={styles.featureItem}>
            <Ionicons name="sunny" size={20} color="#FFB800" />
            <Text style={styles.featureText}>Patio</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="snow" size={20} color="#4A90E2" />
            <Text style={styles.featureText}>Winter Patio</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="car" size={20} color="#666" />
            <Text style={styles.featureText}>Free Parking</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="wifi" size={20} color="#666" />
            <Text style={styles.featureText}>Free WiFi</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="restaurant" size={20} color="#666" />
            <Text style={styles.featureText}>Takeout</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="bicycle" size={20} color="#666" />
            <Text style={styles.featureText}>Delivery</Text>
          </View>
        </View>
      </View>

      {/* Social Media Links */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🌐 Follow Us</Text>
        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialButton} onPress={() => openLink('https://instagram.com/calgarybeef')}>
            <Ionicons name="logo-instagram" size={28} color="#E4405F" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton} onPress={() => openLink('https://facebook.com/calgarybeef')}>
            <Ionicons name="logo-facebook" size={28} color="#1877F2" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton} onPress={() => openLink('https://twitter.com/calgarybeef')}>
            <Ionicons name="logo-twitter" size={28} color="#1DA1F2" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton} onPress={() => openLink('https://tiktok.com/@calgarybeef')}>
            <Ionicons name="logo-tiktok" size={28} color="#000000" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>© 2026 Calgary Beef & Poutine. All Rights Reserved.</Text>
      <Text style={styles.location}>Proudly serving Calgary since 1995 ❤️</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA' 
  },
  header: { 
    alignItems: 'center', 
    paddingVertical: 30, 
    backgroundColor: '#FFF',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  restaurantName: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#1A1A1A',
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  ratingText: {
    marginLeft: 5,
    fontSize: 14,
    color: '#666',
  },
  cuisine: {
    fontSize: 14,
    color: '#FF6B6B',
    fontWeight: '500',
  },
  section: { 
    padding: 20,
    backgroundColor: '#FFF',
    marginTop: 10,
    borderRadius: 16,
    marginHorizontal: 16,
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: '600', 
    marginBottom: 15, 
    color: '#333' 
  },
  description: { 
    fontSize: 15, 
    lineHeight: 22, 
    color: '#666',
    marginBottom: 15,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F7FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 5,
  },
  badgeText: {
    fontSize: 12,
    color: '#333',
    marginLeft: 4,
  },
  hoursContainer: {
    backgroundColor: '#F9F9F9',
    padding: 15,
    borderRadius: 12,
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  hoursDay: {
    fontSize: 14,
    color: '#666',
  },
  hoursTime: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  contactTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  contactLabel: {
    fontSize: 12,
    color: '#999',
  },
  contactValue: {
    fontSize: 14,
    color: '#333',
    marginTop: 2,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  featureItem: {
    width: '33%',
    alignItems: 'center',
    marginBottom: 15,
  },
  featureText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F9F9F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: { 
    textAlign: 'center', 
    color: '#AAA', 
    marginTop: 30, 
    fontSize: 12 
  },
  location: { 
    textAlign: 'center', 
    color: '#AAA', 
    marginTop: 5, 
    fontSize: 12, 
    marginBottom: 30 
  },
});