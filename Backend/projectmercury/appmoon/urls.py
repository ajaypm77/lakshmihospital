from django.urls import path
from .views import (
    index, DepartmentListView, RegisterView, CustomTokenObtainPairView,
    DoctorListView, BookingListCreateView, PatientListView
)

urlpatterns = [
    path('', index, name="index"),
    path('department/', DepartmentListView.as_view(), name="department"),
    path('register/', RegisterView.as_view(), name="register"),
    path('login/', CustomTokenObtainPairView.as_view(), name="login"),
    path('doctor/', DoctorListView.as_view(), name="doctor"),
    path('book/', BookingListCreateView.as_view(), name="book"), 
    path('patients/', PatientListView.as_view(), name="patients"),
]