from django.shortcuts import render
from rest_framework import generics, status, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth.models import User
from .models import reg_tbl, Doctor_tbl, dept_tbl, book_tbl
from .serializers import (
    RegisterSerializer, UserSerializer, DoctorSerializer, 
    BookingSerializer, RegTblSerializer, DeptSerializer,
    RegisteredDoctorSerializer
)
from .permissions import IsAdminUserCustom, IsDoctor, IsPatient

# Custom Token Serializer to add User Data to Response
class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        
        # Add extra responses
        user_obj = User.objects.get(username=self.user.username)
        # Find corresponding reg_tbl entry
        try:
            profile = reg_tbl.objects.get(email=user_obj.email)
            data['user'] = {
                'id': user_obj.id,
                'email': user_obj.email,
                'name': profile.name,
                'role': profile.usertype
            }
        except reg_tbl.DoesNotExist:
             data['user'] = {
                'id': user_obj.id,
                'email': user_obj.email,
                'role': 'admin' if user_obj.is_superuser else 'unknown'
            }
        return data

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

class DoctorListView(generics.ListAPIView):
    queryset = reg_tbl.objects.filter(usertype='doctor')
    serializer_class = RegisteredDoctorSerializer
    permission_classes = [permissions.AllowAny] # Patients need to see doctors to book

class PatientListView(generics.ListAPIView):
    queryset = reg_tbl.objects.filter(usertype__in=['patient', 'customer'])
    serializer_class = RegTblSerializer
    permission_classes = [IsAdminUserCustom]

class BookingListCreateView(generics.ListCreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_superuser:
            return book_tbl.objects.all()
        
        # Check profile
        try:
            profile = reg_tbl.objects.get(email=user.email)
            if profile.usertype == 'doctor':
                # Assuming doctor_name in book_tbl matches profile.name or we have to link them better.
                # For now using name match as per existing schema structure
                return book_tbl.objects.filter(doctor_name=profile.name)
            elif profile.usertype in ['patient', 'customer']:
                return book_tbl.objects.filter(user=profile)
        except reg_tbl.DoesNotExist:
            return book_tbl.objects.none()

    def perform_create(self, serializer):
        # Auto-attach user profile
        try:
            profile = reg_tbl.objects.get(email=self.request.user.email)
            serializer.save(user=profile)
        except reg_tbl.DoesNotExist:
             serializer.save() # Should validation fail? Or handle?

# Department List
class DepartmentListView(generics.ListAPIView):
    queryset = dept_tbl.objects.all()
    serializer_class = DeptSerializer
    permission_classes = [permissions.AllowAny]

# Legacy index view if needed, or remove. Keeping simple for now.
def index(request):
    from django.http import JsonResponse
    return JsonResponse({'message': 'Welcome to Hospital API'})
