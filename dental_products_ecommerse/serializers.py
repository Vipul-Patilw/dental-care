
from rest_framework import serializers
from .models import Product, CartItem, Order, Review

class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = '__all__'

class ProductSerializer(serializers.ModelSerializer):
    reviews = ReviewSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        fields = '__all__'

class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all(), source='product', write_only=True)

    class Meta:
        model = CartItem
        fields = ['id', 'product', 'product_id', 'quantity']

class OrderSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True)

    class Meta:
        model = Order
        fields = ['id', 'name', 'phone', 'address', 'items', 'created_at', 'basic_amount', 'gst_amount', 'total_amount']

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = Order.objects.create(**validated_data)
        basic_amount = 0
        for item_data in items_data:
            product = item_data['product']
            quantity = item_data['quantity']
            price = product.price * quantity
            cart_item = CartItem.objects.create(product=product, quantity=quantity)
            order.items.add(cart_item)
            basic_amount += price
        gst = round(float(basic_amount) * 0.18, 2)  # assuming 18% GST
        total = float(basic_amount) + gst
        order.basic_amount = basic_amount
        order.gst_amount = gst
        order.total_amount = total
        order.save()
        return order
