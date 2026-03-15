from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Student

class RegisterSerializer(serializers.ModelSerializer):
    """Serializer used during user registration."""

    class Meta:
        model = User
        fields = ('username', 'email', 'password')
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user
    
class StudentSerializer(serializers.ModelSerializer):
    """Serializer for the Student model."""

    class Meta:
        model = Student
        fields = '__all__'  