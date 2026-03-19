# orders/views.py
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import Order
from .serializers import OrderSerializer

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [AllowAny]
    
    def create(self, request, *args, **kwargs):
        print("="*50)
        print("收到订单请求")
        print(f"数据: {request.data}")
        print("="*50)
        
        serializer = self.get_serializer(data=request.data)
        
        if serializer.is_valid():
            self.perform_create(serializer)
            return Response({
                'message': '订单创建成功',
                'order': serializer.data
            }, status=status.HTTP_201_CREATED)
        else:
            print(f"验证错误: {serializer.errors}")
            return Response({
                'error': '数据验证失败',
                'details': serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)