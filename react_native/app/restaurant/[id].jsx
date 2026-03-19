// app/restaurant/[id].jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  SectionList,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../contexts/CartContext';  // 导入购物车 Hook

const RestaurantDetailScreen = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  // 从购物车 Context 获取状态和方法
  const { 
    cartItems,           // 购物车商品
    addToCart,           // 添加商品方法
    getTotalItems,       // 获取总数量方法
    getTotalPrice        // 获取总价方法
  } = useCart();

  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMenu, setLoadingMenu] = useState(false);
  const [selectedTab, setSelectedTab] = useState('menu');
  const [menuPage, setMenuPage] = useState(1);
  const [hasMoreMenu, setHasMoreMenu] = useState(true);
  
  // 从 Context 计算购物车摘要
  const cartCount = getTotalItems();
  const cartTotal = getTotalPrice();

  const ITEMS_PER_PAGE = 3; // 每页显示3个分类

  useEffect(() => {
    // 模拟获取餐厅详情数据
    setTimeout(() => {
      const mockRestaurant = {
        id: id,
        name: `Calgary Restaurant ${id}`,
        description: "Family-owned since 1995, serving the best Alberta beef in Calgary. Our steaks are aged for 30 days and grilled to perfection. We source all our ingredients from local Alberta farms and ranches.",
        address: "123 8th Ave SW, Calgary, AB T2P 1B4",
        phone: "(403) 555-0123",
        hours: "Mon-Thu: 11:00 AM - 10:00 PM\nFri-Sat: 11:00 AM - 11:00 PM\nSun: 12:00 PM - 9:00 PM",
        cuisine: "Alberta Beef • Steakhouse • Canadian",
        rating: 4.5,
        reviewCount: 328,
        priceLevel: "$$",
        deliveryFee: 4.99,
        minOrder: 15,
        deliveryTime: "30-45 min",
        image: `https://picsum.photos/400/300?random=${id}`,
        logo: `https://picsum.photos/100/100?random=${id}`,
        features: [
          { icon: "🌞", text: "Patio", id: 'f1' },
          { icon: "❄️", text: "Winter Patio", id: 'f2' },
          { icon: "🍺", text: "Craft Beer", id: 'f3' },
          { icon: "🌱", text: "Gluten-Free", id: 'f4' },
          { icon: "🅿️", text: "Free Parking", id: 'f5' },
        ],
        menu: [
          {
            title: "🥩 Alberta Beef",
            data: [
              { id: 'm1', name: 'AAA Alberta Steak (8oz)', description: 'AAA Alberta beef, grilled to perfection, served with seasonal vegetables and choice of potato', price: 34.99, popular: true, image: `https://picsum.photos/100/100?random=1` },
              { id: 'm2', name: 'AAA Alberta Steak (12oz)', description: 'Larger cut for the big appetite', price: 42.99, popular: false, image: `https://picsum.photos/100/100?random=2` },
              { id: 'm3', name: 'Beef Ribs (Half Rack)', description: 'Slow-cooked beef ribs with house BBQ sauce', price: 24.99, popular: true, image: `https://picsum.photos/100/100?random=3` },
              { id: 'm4', name: 'Beef Ribs (Full Rack)', description: 'Double the ribs, double the pleasure', price: 38.99, popular: false, image: `https://picsum.photos/100/100?random=4` },
              { id: 'm5', name: 'Steak Sandwich', description: 'Grilled steak on artisan bread with caramelized onions and fries', price: 22.99, popular: true, image: `https://picsum.photos/100/100?random=5` },
              { id: 'm6', name: 'Beef Tenderloin Medallions', description: 'Three tender medallions with mushroom sauce', price: 36.99, popular: false, image: `https://picsum.photos/100/100?random=6` },
            ]
          },
          {
            title: "🍟 Poutine & Sides",
            data: [
              { id: 'm7', name: 'Classic Poutine', description: 'Fresh cheese curds, rich gravy, crispy fries', price: 12.99, popular: true, image: `https://picsum.photos/100/100?random=7` },
              { id: 'm8', name: 'Smoked Meat Poutine', description: 'Montreal-style smoked meat on classic poutine', price: 16.99, popular: true, image: `https://picsum.photos/100/100?random=8` },
              { id: 'm9', name: 'BBQ Pulled Pork Poutine', description: 'Slow-cooked pulled pork on poutine', price: 17.99, popular: false, image: `https://picsum.photos/100/100?random=9` },
              { id: 'm10', name: 'Sweet Potato Fries', description: 'With chipotle aioli dipping sauce', price: 8.99, popular: false, image: `https://picsum.photos/100/100?random=10` },
              { id: 'm11', name: 'Onion Rings', description: 'Beer-battered onion rings with ranch', price: 9.99, popular: false, image: `https://picsum.photos/100/100?random=11` },
              { id: 'm12', name: 'Garlic Mashed Potatoes', description: 'Creamy mashed potatoes with roasted garlic', price: 6.99, popular: false, image: `https://picsum.photos/100/100?random=12` },
            ]
          },
          {
            title: "🍔 Burgers",
            data: [
              { id: 'm13', name: 'Alberta Beef Burger', description: '6oz patty, lettuce, tomato, onion, pickles, special sauce', price: 18.99, popular: true, image: `https://picsum.photos/100/100?random=13` },
              { id: 'm14', name: 'Mushroom Swiss Burger', description: 'Sautéed mushrooms, Swiss cheese, garlic aioli', price: 20.99, popular: false, image: `https://picsum.photos/100/100?random=14` },
              { id: 'm15', name: 'Bacon Cheddar Burger', description: 'Crispy bacon, aged cheddar, BBQ sauce', price: 21.99, popular: true, image: `https://picsum.photos/100/100?random=15` },
              { id: 'm16', name: 'Veggie Burger', description: 'House-made black bean patty, avocado, salsa', price: 16.99, popular: false, image: `https://picsum.photos/100/100?random=16` },
            ]
          },
          {
            title: "🥗 Salads & Bowls",
            data: [
              { id: 'm17', name: 'Caesar Salad', description: 'Crisp romaine, parmesan, croutons, house Caesar dressing', price: 11.99, popular: false, image: `https://picsum.photos/100/100?random=17` },
              { id: 'm18', name: 'Steak Salad', description: 'Grilled steak strips on mixed greens with balsamic', price: 19.99, popular: true, image: `https://picsum.photos/100/100?random=18` },
              { id: 'm19', name: 'Harvest Bowl', description: 'Quinoa, roasted vegetables, chickpeas, tahini dressing', price: 14.99, popular: false, image: `https://picsum.photos/100/100?random=19` },
            ]
          },
          {
            title: "🍺 Drinks",
            data: [
              { id: 'm20', name: 'Calgary Craft Beer', description: 'Local rotating selection from Calgary breweries', price: 7.99, popular: true, image: `https://picsum.photos/100/100?random=20` },
              { id: 'm21', name: 'Caesar', description: 'Classic Canadian cocktail with Clamato, vodka, spices', price: 9.99, popular: true, image: `https://picsum.photos/100/100?random=21` },
              { id: 'm22', name: 'House Wine', description: 'Red or white, selected from BC vineyards', price: 8.99, popular: false, image: `https://picsum.photos/100/100?random=22` },
              { id: 'm23', name: 'Soft Drinks', description: 'Coca-Cola, Diet Coke, Sprite, Ginger Ale', price: 2.99, popular: false, image: `https://picsum.photos/100/100?random=23` },
              { id: 'm24', name: 'Fresh Lemonade', description: 'Made in-house with fresh lemons', price: 4.99, popular: false, image: `https://picsum.photos/100/100?random=24` },
            ]
          },
          {
            title: "🍰 Desserts",
            data: [
              { id: 'm25', name: 'Nanaimo Bars', description: 'Classic Canadian no-bake dessert', price: 6.99, popular: true, image: `https://picsum.photos/100/100?random=25` },
              { id: 'm26', name: 'Butter Tart', description: 'Traditional Canadian butter tart with raisins', price: 5.99, popular: true, image: `https://picsum.photos/100/100?random=26` },
              { id: 'm27', name: 'Cheesecake', description: 'New York style with berry compote', price: 7.99, popular: false, image: `https://picsum.photos/100/100?random=27` },
              { id: 'm28', name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with molten center', price: 8.99, popular: false, image: `https://picsum.photos/100/100?random=28` },
            ]
          }
        ],
        reviews: [
          { id: 1, user: 'Sarah M.', rating: 5, comment: 'Best steak in Calgary! Cooked perfectly and the service was excellent.', date: '2024-02-15' },
          { id: 2, user: 'Mike T.', rating: 4, comment: 'Great food, amazing atmosphere. The patio is lovely in summer.', date: '2024-02-10' },
          { id: 3, user: 'Jennifer L.', rating: 5, comment: 'The poutine is to die for! Will definitely come back.', date: '2024-02-05' },
          { id: 4, user: 'David W.', rating: 4, comment: 'Solid Alberta beef, good portions, fair prices.', date: '2024-01-28' },
          { id: 5, user: 'Lisa R.', rating: 5, comment: 'Our new favorite restaurant in Calgary!', date: '2024-01-20' },
        ]
      };
      setRestaurant(mockRestaurant);
      setLoading(false);
    }, 800);
  }, [id]);

  // 加载更多菜单分类
  const loadMoreMenu = () => {
    if (!hasMoreMenu || loadingMenu || !restaurant) return;
    
    setLoadingMenu(true);
    
    // 模拟加载延迟
    setTimeout(() => {
      const totalSections = restaurant.menu.length;
      const nextPage = menuPage + 1;
      
      if (nextPage * ITEMS_PER_PAGE >= totalSections) {
        setHasMoreMenu(false);
      }
      
      setMenuPage(nextPage);
      setLoadingMenu(false);
    }, 500);
  };

  // 处理添加到购物车
  const handleAddToCart = (item) => {
    // 使用 Context 的 addToCart 方法
    addToCart(item);
    
    // 显示提示
    Alert.alert(
      'Added to Cart', 
      `${item.name} has been added to your cart.`,
      [
        { text: '继续购物', style: 'cancel' },
        { text: '去购物车', onPress: () => router.push('/(tabs)/cart') }
      ]
    );
  };

  const renderMenuItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.menuItem} 
      onPress={() => handleAddToCart(item)}
      activeOpacity={0.7}
    >
      <Image source={{ uri: item.image }} style={styles.menuImage} />
      <View style={styles.menuContent}>
        <View style={styles.menuHeader}>
          <Text style={styles.menuName}>{item.name}</Text>
          {item.popular && (
            <View style={styles.popularBadge}>
              <Text style={styles.popularText}>🔥 Hot</Text>
            </View>
          )}
        </View>
        <Text style={styles.menuDescription} numberOfLines={2}>{item.description}</Text>
        <View style={styles.menuFooter}>
          <Text style={styles.menuPrice}>${item.price.toFixed(2)}</Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => handleAddToCart(item)}
          >
            <Ionicons name="add-circle" size={32} color="#FF6B6B" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <Text style={styles.sectionHeader}>{title}</Text>
  );

  const renderMenuFooter = () => {
    if (!restaurant) return null;
    
    const totalSections = restaurant.menu.length;
    const displayedCount = Math.min(menuPage * ITEMS_PER_PAGE, totalSections);
    
    if (displayedCount >= totalSections) {
      return (
        <Text style={styles.noMoreText}>✨ End of Menu ✨</Text>
      );
    }
    
    return (
      <TouchableOpacity 
        style={styles.loadMoreButton}
        onPress={loadMoreMenu}
        disabled={loadingMenu}
      >
        {loadingMenu ? (
          <ActivityIndicator size="small" color="#FF6B6B" />
        ) : (
          <>
            <Text style={styles.loadMoreText}>Load More Items</Text>
            <Ionicons name="arrow-down" size={16} color="#FF6B6B" />
          </>
        )}
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#FF6B6B" />
        <Text style={styles.loadingText}>Loading Calgary's finest...</Text>
      </View>
    );
  }

  const displayedMenu = restaurant.menu.slice(0, menuPage * ITEMS_PER_PAGE);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[2]} // 让 Tab 栏在滚动时黏在顶部
      >
        {/* Cover Image */}
        <Image source={{ uri: restaurant.image }} style={styles.coverImage} />

        {/* Restaurant Info */}
        <View style={styles.infoContainer}>
          <View style={styles.titleRow}>
            <View style={styles.titleContainer}>
              <Text style={styles.name}>{restaurant.name}</Text>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={16} color="#FFB800" />
                <Text style={styles.rating}>{restaurant.rating}</Text>
                <Text style={styles.reviewCount}>({restaurant.reviewCount}+ reviews)</Text>
              </View>
            </View>
            <Image source={{ uri: restaurant.logo }} style={styles.logo} />
          </View>

          <Text style={styles.cuisine}>{restaurant.cuisine}</Text>

          {/* Delivery Info */}
          <View style={styles.deliveryInfo}>
            <View style={styles.deliveryItem}>
              <Ionicons name="time" size={16} color="#666" />
              <Text style={styles.deliveryText}>{restaurant.deliveryTime}</Text>
            </View>
            <View style={styles.deliveryItem}>
              <Ionicons name="bicycle" size={16} color="#666" />
              <Text style={styles.deliveryText}>${restaurant.deliveryFee} delivery</Text>
            </View>
            <View style={styles.deliveryItem}>
              <Ionicons name="card" size={16} color="#666" />
              <Text style={styles.deliveryText}>${restaurant.minOrder} min</Text>
            </View>
          </View>

          {/* Features */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuresContainer}>
            {restaurant.features.map((feature) => (
              <View key={feature.id} style={styles.featureBadge}>
                <Text style={styles.featureText}>{feature.icon} {feature.text}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Tabs - This will stick */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, selectedTab === 'menu' && styles.activeTab]}
            onPress={() => setSelectedTab('menu')}
          >
            <Text style={[styles.tabText, selectedTab === 'menu' && styles.activeTabText]}>
              Menu
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, selectedTab === 'info' && styles.activeTab]}
            onPress={() => setSelectedTab('info')}
          >
            <Text style={[styles.tabText, selectedTab === 'info' && styles.activeTabText]}>
              Info & Reviews
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        {selectedTab === 'menu' ? (
          <View style={styles.menuContainer}>
            <SectionList
              sections={displayedMenu}
              renderItem={renderMenuItem}
              renderSectionHeader={renderSectionHeader}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              style={styles.menuList}
              ListFooterComponent={renderMenuFooter}
            />
          </View>
        ) : (
          <View style={styles.infoTab}>
            {/* Address */}
            <View style={styles.infoSection}>
              <Text style={styles.infoSectionTitle}>📍 Address</Text>
              <Text style={styles.infoText}>{restaurant.address}</Text>
              <TouchableOpacity style={styles.directionsButton}>
                <Ionicons name="navigate" size={16} color="#FF6B6B" />
                <Text style={styles.directionsText}>Get Directions</Text>
              </TouchableOpacity>
            </View>

            {/* Hours */}
            <View style={styles.infoSection}>
              <Text style={styles.infoSectionTitle}>🕒 Hours</Text>
              <Text style={styles.infoText}>{restaurant.hours}</Text>
            </View>

            {/* Phone */}
            <View style={styles.infoSection}>
              <Text style={styles.infoSectionTitle}>📞 Phone</Text>
              <Text style={styles.infoText}>{restaurant.phone}</Text>
              <TouchableOpacity style={styles.callButton}>
                <Ionicons name="call" size={16} color="#FF6B6B" />
                <Text style={styles.callText}>Call Now</Text>
              </TouchableOpacity>
            </View>

            {/* Description */}
            <View style={styles.infoSection}>
              <Text style={styles.infoSectionTitle}>📝 About</Text>
              <Text style={styles.infoText}>{restaurant.description}</Text>
            </View>

            {/* Reviews */}
            <View style={styles.infoSection}>
              <View style={styles.reviewsHeader}>
                <Text style={styles.infoSectionTitle}>⭐ Reviews</Text>
                <Text style={styles.reviewAverage}>{restaurant.rating} · {restaurant.reviewCount} reviews</Text>
              </View>
              {restaurant.reviews.map(review => (
                <View key={review.id} style={styles.reviewItem}>
                  <View style={styles.reviewHeader}>
                    <Text style={styles.reviewUser}>{review.user}</Text>
                    <View style={styles.reviewRating}>
                      {[1,2,3,4,5].map(star => (
                        <Ionicons 
                          key={star}
                          name={star <= review.rating ? "star" : "star-outline"} 
                          size={14} 
                          color="#FFB800" 
                        />
                      ))}
                    </View>
                  </View>
                  <Text style={styles.reviewComment}>{review.comment}</Text>
                  <Text style={styles.reviewDate}>{review.date}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Floating Cart Button - 使用从 Context 获取的数据 */}
      {cartCount > 0 && (
        <TouchableOpacity 
          style={styles.cartButton}
          onPress={() => router.push('/(tabs)/cart')}
        >
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{cartCount}</Text>
          </View>
          <Ionicons name="cart" size={24} color="#fff" />
          <Text style={styles.cartText}>View Cart</Text>
        
          <Text style={styles.cartTotal}>${cartTotal.toFixed(2)}</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 50,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverImage: {
    width: '100%',
    height: 250,
  },
  infoContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  titleContainer: {
    flex: 1,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  rating: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  reviewCount: {
    marginLeft: 4,
    fontSize: 14,
    color: '#999',
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: '#fff',
    marginLeft: 16,
  },
  cuisine: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    paddingHorizontal: 16,
  },
  deliveryInfo: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 12,
  },
  deliveryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  deliveryText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#666',
  },
  featuresContainer: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
  featureBadge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  featureText: {
    fontSize: 12,
    color: '#666',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingHorizontal: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#FF6B6B',
  },
  tabText: {
    fontSize: 16,
    color: '#999',
  },
  activeTabText: {
    color: '#FF6B6B',
    fontWeight: '600',
  },
  menuContainer: {
    backgroundColor: '#fff',
    paddingBottom: 20,
  },
  menuList: {
    paddingHorizontal: 16,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  menuItem: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
  },
  menuImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
  },
  menuContent: {
    flex: 1,
    marginLeft: 12,
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  popularBadge: {
    backgroundColor: '#FFE4E4',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginLeft: 8,
  },
  popularText: {
    fontSize: 10,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  menuDescription: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  menuFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  menuPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    padding: 0,
  },
  loadMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    marginVertical: 16,
  },
  loadMoreText: {
    color: '#FF6B6B',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
  },
  noMoreText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 14,
    marginVertical: 16,
  },
  infoTab: {
    backgroundColor: '#fff',
    padding: 16,
    paddingBottom: 80,
  },
  infoSection: {
    marginBottom: 24,
  },
  infoSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  directionsText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#FF6B6B',
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  callText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#FF6B6B',
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  reviewAverage: {
    fontSize: 14,
    color: '#666',
  },
  reviewItem: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  reviewUser: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  reviewRating: {
    flexDirection: 'row',
  },
  reviewComment: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  reviewDate: {
    fontSize: 12,
    color: '#999',
  },
  cartButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#FF6B6B',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    left: 30,
    backgroundColor: '#FFB800',
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  cartText: {
    flex: 1,
    marginLeft: 10,
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cartTotal: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

});

export default RestaurantDetailScreen;