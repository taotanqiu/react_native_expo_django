# orders/models.py
from django.db import models
from django.utils import timezone

class Order(models.Model):
    STATUS_CHOICES = [
        ('pending', '待处理'),
        ('confirmed', '已确认'),
        ('preparing', '准备中'),
        ('delivering', '配送中'),
        ('delivered', '已送达'),
        ('cancelled', '已取消'),
    ]
    
    # 订单基本信息
    order_number = models.CharField(max_length=50, unique=True, blank=True)
    
    # 客户信息
    customer_name = models.CharField(max_length=100, blank=True, default='')
    customer_email = models.EmailField(blank=True, default='')
    customer_phone = models.CharField(max_length=20, blank=True, default='')
    
    # 订单内容
    items = models.JSONField(default=list, blank=True)
    subtotal = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    delivery_fee = models.DecimalField(max_digits=10, decimal_places=2, default=4.99)
    tax = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    
    # 配送信息
    shipping_address = models.TextField(blank=True, default='')
    payment_method = models.CharField(max_length=50, default='card', blank=True)
    
    # 状态和时间
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"订单 #{self.order_number}"
    
    def save(self, *args, **kwargs):
        if not self.order_number:
            # 生成订单号：ORD + 年月日时分秒
            self.order_number = f"ORD{timezone.now().strftime('%Y%m%d%H%M%S')}"
        super().save(*args, **kwargs)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = '订单'
        verbose_name_plural = '订单'