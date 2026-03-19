// app/track/[id].jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TrackOrderScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);
  const [riderLocation, setRiderLocation] = useState({
    latitude: 51.0447,
    longitude: -114.0719,
  });

  // 模拟加载订单数据
  useEffect(() => {
    setTimeout(() => {
      setOrder({
        id: id,
        status: 'delivering',
        estimatedTime: '18:30',
        rider: {
          name: '李明',
          phone: '403-555-0123',
          rating: 4.8,
          orders: 2341,
        },
        steps: [
          { key: 'confirmed', label: '订单确认', time: '18:00', completed: true },
          { key: 'preparing', label: '商家备餐', time: '18:05', completed: true },
          { key: 'pickedup', label: '骑手取餐', time: '18:15', completed: true },
          { key: 'delivering', label: '配送中', time: '18:20', completed: true },
          { key: 'delivered', label: '已送达', time: '预计 18:45', completed: false },
        ],
        updates: [
          { time: '18:20', text: '骑手已取餐，正在前往' },
          { time: '18:15', text: '骑手已到达餐厅' },
          { time: '18:05', text: '商家已开始备餐' },
          { time: '18:00', text: '订单已确认' },
        ],
      });
      setLoading(false);
    }, 1500);
  }, [id]);

  const getStatusInfo = (status) => {
    const statusMap = {
      'confirmed': { icon: 'checkmark-circle', color: '#4CAF50', text: '已确认' },
      'preparing': { icon: 'restaurant', color: '#FF9800', text: '备餐中' },
      'pickedup': { icon: 'bicycle', color: '#2196F3', text: '已取餐' },
      'delivering': { icon: 'map', color: '#9C27B0', text: '配送中' },
      'delivered': { icon: 'home', color: '#4CAF50', text: '已送达' },
    };
    return statusMap[status] || { icon: 'help', color: '#999', text: status };
  };

  const contactRider = () => {
    if (order?.rider?.phone) {
      Linking.openURL(`tel:${order.rider.phone}`);
    }
  };

  const openMaps = () => {
    const url = `https://maps.google.com/?q=${riderLocation.latitude},${riderLocation.longitude}`;
    Linking.openURL(url);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B6B" />
        <Text style={styles.loadingText}>加载订单信息...</Text>
      </SafeAreaView>
    );
  }

  const statusInfo = getStatusInfo(order.status);

  return (
    <SafeAreaView style={styles.container}>
      {/* 头部 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>跟踪订单</Text>
          <Text style={styles.orderNumber}>#{order.id}</Text>
        </View>
        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share-outline" size={22} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 状态卡片 */}
        <View style={[styles.statusCard, { backgroundColor: statusInfo.color + '15' }]}>
          <Ionicons name={statusInfo.icon} size={40} color={statusInfo.color} />
          <View style={styles.statusTextContainer}>
            <Text style={styles.statusLabel}>当前状态</Text>
            <Text style={[styles.statusValue, { color: statusInfo.color }]}>
              {statusInfo.text}
            </Text>
          </View>
        </View>

        {/* 预计时间 */}
        <View style={styles.estimatedCard}>
          <Ionicons name="time-outline" size={24} color="#FF6B6B" />
          <View style={styles.estimatedTextContainer}>
            <Text style={styles.estimatedLabel}>预计送达时间</Text>
            <Text style={styles.estimatedValue}>{order.estimatedTime}</Text>
          </View>
        </View>

        {/* 骑手信息 */}
        {order.rider && (
          <View style={styles.riderCard}>
            <View style={styles.riderHeader}>
              <View style={styles.riderAvatar}>
                <Ionicons name="person" size={24} color="#666" />
              </View>
              <View style={styles.riderInfo}>
                <Text style={styles.riderName}>{order.rider.name}</Text>
                <View style={styles.riderStats}>
                  <Ionicons name="star" size={14} color="#FFB800" />
                  <Text style={styles.riderRating}>{order.rider.rating}</Text>
                  <Text style={styles.riderOrders}>· {order.rider.orders} 单</Text>
                </View>
              </View>
            </View>
            <View style={styles.riderActions}>
              <TouchableOpacity style={styles.riderAction} onPress={contactRider}>
                <Ionicons name="call" size={20} color="#FF6B6B" />
                <Text style={styles.riderActionText}>联系</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.riderAction} onPress={openMaps}>
                <Ionicons name="navigate" size={20} color="#FF6B6B" />
                <Text style={styles.riderActionText}>查看位置</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* 进度跟踪条 */}
        <View style={styles.timelineCard}>
          <Text style={styles.timelineTitle}>订单进度</Text>
          <View style={styles.timeline}>
            {order.steps.map((step, index) => (
              <View key={step.key} style={styles.stepContainer}>
                <View style={styles.stepLeft}>
                  <View style={[
                    styles.stepCircle,
                    step.completed && styles.stepCompleted
                  ]}>
                    {step.completed ? (
                      <Ionicons name="checkmark" size={14} color="#fff" />
                    ) : (
                      <View style={styles.stepDot} />
                    )}
                  </View>
                  {index < order.steps.length - 1 && (
                    <View style={[
                      styles.stepLine,
                      step.completed && styles.lineCompleted
                    ]} />
                  )}
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepLabel}>{step.label}</Text>
                  <Text style={styles.stepTime}>{step.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* 实时动态 */}
        <View style={styles.updatesCard}>
          <Text style={styles.updatesTitle}>实时动态</Text>
          {order.updates.map((update, index) => (
            <View key={index} style={styles.updateItem}>
              <Text style={styles.updateTime}>{update.time}</Text>
              <Text style={styles.updateText}>{update.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 8,
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  orderNumber: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  shareButton: {
    padding: 8,
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  statusTextContainer: {
    marginLeft: 16,
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
  },
  statusValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  estimatedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  estimatedTextContainer: {
    marginLeft: 12,
  },
  estimatedLabel: {
    fontSize: 12,
    color: '#999',
  },
  estimatedValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 2,
  },
  riderCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  riderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  riderAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  riderInfo: {
    marginLeft: 12,
  },
  riderName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  riderStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  riderRating: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  riderOrders: {
    fontSize: 14,
    color: '#999',
    marginLeft: 4,
  },
  riderActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 16,
  },
  riderAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  riderActionText: {
    fontSize: 14,
    color: '#FF6B6B',
    marginLeft: 8,
    fontWeight: '500',
  },
  timelineCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  timeline: {
    marginLeft: 8,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  stepLeft: {
    width: 30,
    alignItems: 'center',
  },
  stepCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  stepCompleted: {
    backgroundColor: '#4CAF50',
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
  },
  stepLine: {
    position: 'absolute',
    top: 20,
    width: 2,
    height: 40,
    backgroundColor: '#f0f0f0',
  },
  lineCompleted: {
    backgroundColor: '#4CAF50',
  },
  stepContent: {
    flex: 1,
    marginLeft: 12,
  },
  stepLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  stepTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  updatesCard: {
    marginHorizontal: 16,
    marginBottom: 30,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  updatesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  updateItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  updateTime: {
    width: 50,
    fontSize: 12,
    color: '#999',
  },
  updateText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
});