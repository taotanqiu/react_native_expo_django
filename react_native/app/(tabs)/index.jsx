// app/(tabs)/home.jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
 
  StatusBar,
  RefreshControl,
  StyleSheet,Pressable
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StackRouter } from 'expo-router/build/layouts/StackClient';
import { Stack } from 'expo-router'; // 导入路由工具
import { useCart } from '../../contexts/CartContext';  // 导入购物车 Hook
const HomeScreen = () => {
  const router = useRouter();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

   const { 
    cartItems,           // 购物车商品
    addToCart,           // 添加商品方法
    getTotalItems,       // 获取总数量方法
    getTotalPrice        // 获取总价方法
  } = useCart();


  // 模拟从 API 获取餐厅数据（带分页）
  const fetchRestaurants = async (pageNum = 1, refresh = false) => {
    try {
      // 模拟 API 请求延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 模拟数据 - 每页10条
      const pageSize = 10;
      const startIndex = (pageNum - 1) * pageSize;
      
      // 生成当前页的数据
      const newRestaurants = Array(pageSize).fill(null).map((_, i) => {
        const index = startIndex + i + 1;
        return {
          id: index,
          name: `Calgary Restaurant ${index}`,
          description: `Best Alberta beef in town`,
          cuisine: ['Alberta Beef', 'Poutine', 'Burgers', 'Seafood', 'Breakfast'][Math.floor(Math.random() * 5)],
          rating: (Math.random() * 2 + 3).toFixed(1),
          reviewCount: Math.floor(Math.random() * 200) + 50,
          deliveryTime: Math.floor(Math.random() * 20) + 25,
          deliveryFee: (Math.random() * 4 + 2).toFixed(2),
          minOrder: (Math.random() * 10 + 10).toFixed(2),
          image: `https://picsum.photos/400/200?random=${index}`,
          neighborhood: ['Downtown', 'Kensington', '17th Ave', 'Beltline', 'Mission'][Math.floor(Math.random() * 5)],
          hasPatio: Math.random() > 0.5,
          hasWinterPatio: Math.random() > 0.7,
        };
      });

      // 模拟总共有 50 家餐厅
      const total = 50;
      const hasMoreData = startIndex + pageSize < total;

      if (refresh) {
        setRestaurants(newRestaurants);
      } else {
        setRestaurants(prev => [...prev, ...newRestaurants]);
      }
      
      setHasMore(hasMoreData);
      setTotalCount(total);
      
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    }
  };

  // 初始加载
  useEffect(() => {
    const loadInitial = async () => {
      setLoading(true);
      await fetchRestaurants(1);
      setLoading(false);
    };
    loadInitial();
  }, []);

  // 下拉刷新
  const onRefresh = async () => {
    setRefreshing(true);
    setPage(1);
    await fetchRestaurants(1, true);
    setRefreshing(false);
  };

  // 加载更多
  const loadMore = async () => {
    if (!hasMore || loadingMore) return;
    
    setLoadingMore(true);
    const nextPage = page + 1;
    await fetchRestaurants(nextPage);
    setPage(nextPage);
    setLoadingMore(false);
  };

  // 过滤餐厅（在前端过滤，实际应用中应该在 API 层做）
  const filteredRestaurants = restaurants.filter(restaurant => 
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    restaurant.neighborhood.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderRestaurantCard = ({ item }) => (
    
    <TouchableOpacity 
      style={styles.card}
      onPress={() => router.push(`/restaurant/${item.id}`)}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.restaurantName}>{item.name}</Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={14} color="#FFB800" />
            <Text style={styles.rating}>{item.rating}</Text>
          </View>
        </View>
        
        <Text style={styles.cuisine}>{item.cuisine}</Text>
        
        <View style={styles.cardFooter}>
          <View style={styles.deliveryInfo}>
            <Ionicons name="time" size={14} color="#666" />
            <Text style={styles.deliveryText}>{item.deliveryTime} min</Text>
          </View>
          <View style={styles.deliveryInfo}>
            <Ionicons name="bicycle" size={14} color="#666" />
            <Text style={styles.deliveryText}>${item.deliveryFee}</Text>
          </View>
          <Text style={styles.neighborhood}>{item.neighborhood}</Text>
        </View>

        {/* Calgary special badges */}
        <View style={styles.badgeContainer}>
          {item.hasPatio && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>🌞 Patio</Text>
            </View>
          )}
          {item.hasWinterPatio && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>❄️ Winter Patio</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#FF6B6B" />
        <Text style={styles.footerText}>Loading more restaurants...</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#FF6B6B" />
        <Text style={styles.loadingText}>Loading Calgary's best...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} >
 
      <StatusBar 
  style="dark" 

/>
<Stack.Screen 
        options={{
          headerTitle: "YYC Eats",
          headerRight: () => (
            <Pressable 
              onPress={() => router.push('/cart')} 
              style={({ pressed }) => [{ opacity: pressed ? 0.5 : 1 }, styles.cartButton]}
            >
              <Ionicons name="cart-outline" size={26} color="#333" />
              
                <View style={cartStyle.badge}>
                  <Text style={cartStyle.badgeText}>{getTotalItems()}</Text>
                </View>
              
            </Pressable>
          ),
        }} 
      />

      <View style={styles.header}>

        <View>
          <Text style={styles.title}>YYC Eats</Text>
          <Text style={styles.subtitle}>Calgary Food Delivery</Text>
        </View>
        <TouchableOpacity style={styles.locationButton}>
          <Ionicons name="location-outline" size={24} color="#FF6B6B" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search restaurants..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {/* 显示结果数量 */}
      <View style={styles.resultInfo}>
        <Text style={styles.resultText}>
          Showing {filteredRestaurants.length} of {totalCount} restaurants
        </Text>
      </View>

      <FlatList
        data={filteredRestaurants}
        renderItem={renderRestaurantCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh} 
            colors={['#FF6B6B']}
          />
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="restaurant-outline" size={60} color="#ccc" />
            <Text style={styles.emptyText}>No restaurants found</Text>
          </View>
        }
      />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  locationButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  resultInfo: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  resultText: {
    fontSize: 14,
    color: '#666',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 150,
  },
  cardContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rating: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  cuisine: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  deliveryText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#666',
  },
  neighborhood: {
    fontSize: 12,
    color: '#999',
    marginLeft: 'auto',
  },
  badgeContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
  badge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  badgeText: {
    fontSize: 11,
    color: '#666',
  },
  footerLoader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
  },
  footerText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: '#999',
  },
});

const cartStyle = StyleSheet.create({
  cartButton: {
    marginRight: 15, // 给屏幕边缘留点呼吸空间
    padding: 5,
  },
  badge: {
    position: 'absolute',
    right: 15,
   
    backgroundColor: '#FF6B6B', // 呼应你 YYC Eats 的主色调
    borderRadius: 9,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'white', // 白色描边让红点更清晰
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default HomeScreen;