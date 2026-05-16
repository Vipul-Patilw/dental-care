from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets
from .models import Product, CartItem, Order,Review
from .serializers import ProductSerializer, CartItemSerializer, OrderSerializer, ReviewSerializer

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer