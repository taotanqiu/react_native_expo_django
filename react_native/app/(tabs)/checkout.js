// app/checkout.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../contexts/CartContext';

export default function CheckoutScreen() {
  const router = useRouter();
  const { cartItems, getTotalPrice, clearCart } = useCart();
  
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [selectedAddress, setSelectedAddress] = useState('home');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [isSavingCard, setIsSavingCard] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = getTotalPrice();
  const deliveryFee = 4.99;
  const tax = subtotal * 0.05;
  const total = subtotal + deliveryFee + tax;

  const addresses = [
    { id: 'home', label: 'Home', address: '123 8th Ave SW, Calgary, AB', isDefault: true },
    { id: 'work', label: 'Work', address: '456 Centre St, Calgary, AB', isDefault: false },
  ];

  // 获取当前选中的地址
  const currentAddress = addresses.find(addr => addr.id === selectedAddress) || addresses[0];

  const paymentMethods = [
    { id: 'card', label: 'Credit Card', icon: 'card-outline' },
    { id: 'apple', label: 'Apple Pay', icon: 'logo-apple' },
    { id: 'google', label: 'Google Pay', icon: 'logo-google' },
    { id: 'cash', label: 'Cash on Delivery', icon: 'cash-outline' },
  ];



// app/checkout.jsx
const handlePlaceOrder = async () => {
  if (isProcessing) {
    console.log("正在处理中，忽略重复点击");
    return;
  }
  
  console.log("========== 开始下单流程 ==========");
  setIsProcessing(true);
  
  try {
    const subtotalValue = Number(getTotalPrice().toFixed(2));
    const taxValue = Number((subtotalValue * 0.05).toFixed(2));
    const deliveryFeeValue = 4.99;
    const totalValue = Number((subtotalValue + deliveryFeeValue + taxValue).toFixed(2));
    
    const orderData = {
      items: cartItems,
      subtotal: subtotalValue,
      delivery_fee: deliveryFeeValue,
      tax: taxValue,
      total_amount: totalValue,
      shipping_address: currentAddress.address,
      customer_phone: "403-555-0123",
      customer_name: "Customer Name",
      customer_email: "customer@example.com",
      payment_method: selectedPayment,
      status: "pending",
      created_at: new Date().toISOString(),
      delivery_instructions: deliveryInstructions,
    };
    
    console.log("发送订单数据:", orderData);
    
    const response = await fetch('http://10.0.0.80:8000/api/orders/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });
    
    const responseText = await response.text();
    console.log('响应状态:', response.status);
    console.log('响应内容:', responseText);
    
    let result;
    try {
      result = JSON.parse(responseText);
    } catch (e) {
      console.error('JSON解析错误:', e);
      throw new Error(`服务器返回非JSON格式: ${responseText}`);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP错误 ${response.status}: ${JSON.stringify(result)}`);
    }
    
    console.log("✅ 订单创建成功:", result);
    
    // 清空购物车
    clearCart();
    
    // 获取订单ID
    const orderId = result.order?.id || result.id;
    console.log("订单ID:", orderId);
    
    // 直接跳转到 Track Order 页面，并传递成功参数
    router.push({
      pathname: `/track/${orderId}`,
      params: { 
        success: 'true',
        message: 'Order placed successfully!'
      }
    });
    
  } catch (error) {
    console.error("❌ 下单失败:", error);
    
    // 错误提示用 Alert
    Alert.alert(
      '❌ Order Failed',
      error.message || '无法连接到服务器，请检查网络后重试',
      [
        {
          text: 'OK',
          onPress: () => console.log("错误提示已关闭"),
        }
      ]
    );
    
  } finally {
    setIsProcessing(false);
  }
};

  return (
    <ScrollView style={styles.container}>
      {/* Delivery Address */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Delivery Address</Text>
        {addresses.map(addr => (
          <TouchableOpacity
            key={addr.id}
            style={[
              styles.addressCard,
              selectedAddress === addr.id && styles.selectedCard
            ]}
            onPress={() => setSelectedAddress(addr.id)}
          >
            <View style={styles.addressLeft}>
              <Ionicons 
                name={addr.isDefault ? "home" : "business"} 
                size={24} 
                color={selectedAddress === addr.id ? "#FF6B6B" : "#333"} 
              />
              <View style={styles.addressInfo}>
                <View style={styles.addressLabelContainer}>
                  <Text style={styles.addressLabel}>{addr.label}</Text>
                  {addr.isDefault && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultText}>Default</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.addressText}>{addr.address}</Text>
              </View>
            </View>
            {selectedAddress === addr.id && (
              <Ionicons name="checkmark-circle" size={24} color="#FF6B6B" />
            )}
          </TouchableOpacity>
        ))}
        
        {/* Delivery Instructions */}
        <TextInput
          style={styles.instructionsInput}
          placeholder="Add delivery instructions (optional)"
          value={deliveryInstructions}
          onChangeText={setDeliveryInstructions}
          multiline
          numberOfLines={3}
        />
      </View>

      {/* Payment Method */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        {paymentMethods.map(method => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.paymentCard,
              selectedPayment === method.id && styles.selectedCard
            ]}
            onPress={() => setSelectedPayment(method.id)}
          >
            <View style={styles.paymentLeft}>
              <Ionicons 
                name={method.icon} 
                size={24} 
                color={selectedPayment === method.id ? "#FF6B6B" : "#333"} 
              />
              <Text style={[
                styles.paymentLabel,
                selectedPayment === method.id && { color: "#FF6B6B" }
              ]}>
                {method.label}
              </Text>
            </View>
            {selectedPayment === method.id && (
              <Ionicons name="checkmark-circle" size={24} color="#FF6B6B" />
            )}
          </TouchableOpacity>
        ))}

        {/* Credit Card Form (shown only when card is selected) */}
        {selectedPayment === 'card' && (
          <View style={styles.cardForm}>
            <TextInput
              style={styles.cardInput}
              placeholder="Card Number"
              keyboardType="numeric"
            />
            <View style={styles.cardRow}>
              <TextInput
                style={[styles.cardInput, styles.cardHalf]}
                placeholder="MM/YY"
                keyboardType="numeric"
              />
              <TextInput
                style={[styles.cardInput, styles.cardHalf]}
                placeholder="CVV"
                keyboardType="numeric"
              />
            </View>
            <TextInput
              style={styles.cardInput}
              placeholder="Cardholder Name"
            />
            <View style={styles.saveCardRow}>
              <Switch
                value={isSavingCard}
                onValueChange={setIsSavingCard}
                trackColor={{ false: "#767577", true: "#FF6B6B" }}
              />
              <Text style={styles.saveCardText}>Save card for future orders</Text>
            </View>
          </View>
        )}
      </View>

      {/* Order Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Summary</Text>
        {cartItems.map(item => (
          <View key={item.id} style={styles.orderItem}>
            <Text style={styles.orderItemName}>
              {item.name} x{item.quantity}
            </Text>
            <Text style={styles.orderItemPrice}>
              ${(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}
        
        <View style={styles.divider} />
        
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Subtotal</Text>
          <Text style={styles.priceValue}>${subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Delivery Fee</Text>
          <Text style={styles.priceValue}>${deliveryFee.toFixed(2)}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Tax (5%)</Text>
          <Text style={styles.priceValue}>${tax.toFixed(2)}</Text>
        </View>
        <View style={[styles.priceRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
        </View>
      </View>

      {/* Estimated Delivery Time */}
      <View style={[styles.section, styles.estimatedSection]}>
        <Ionicons name="time-outline" size={24} color="#FF6B6B" />
        <View style={styles.estimatedTextContainer}>
          <Text style={styles.estimatedLabel}>Estimated Delivery Time</Text>
          <Text style={styles.estimatedValue}>30-45 minutes</Text>
        </View>
      </View>

      {/* Place Order Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.placeOrderButton,
            isProcessing && styles.processingButton
          ]}
          onPress={handlePlaceOrder}
          disabled={isProcessing}
        >
          <Text style={styles.placeOrderText}>
            {isProcessing ? 'Processing...' : 'Place Order'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  selectedCard: {
    backgroundColor: '#FFF9F9',
  },
  addressLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  addressInfo: {
    marginLeft: 12,
    flex: 1,
  },
  addressLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  addressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginRight: 8,
  },
  defaultBadge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  defaultText: {
    fontSize: 10,
    color: '#666',
    fontWeight: '500',
  },
  addressText: {
    fontSize: 13,
    color: '#666',
  },
  instructionsInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#333',
    textAlignVertical: 'top',
    minHeight: 80,
    marginTop: 12,
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentLabel: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
  },
  cardForm: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  cardInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardHalf: {
    width: '48%',
  },
  saveCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  saveCardText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 8,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  orderItemName: {
    fontSize: 14,
    color: '#333',
  },
  orderItemPrice: {
    fontSize: 14,
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
  },
  priceValue: {
    fontSize: 14,
    color: '#333',
  },
  totalRow: {
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  estimatedSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  estimatedTextContainer: {
    marginLeft: 12,
  },
  estimatedLabel: {
    fontSize: 13,
    color: '#666',
  },
  estimatedValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginTop: 2,
  },
  footer: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    marginBottom: 20,
  },
  placeOrderButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  processingButton: {
    backgroundColor: '#ccc',
  },
  placeOrderText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});