from rest_framework import permissions
from .models import reg_tbl

class IsAdminUserCustom(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_superuser)

class IsDoctor(permissions.BasePermission):
    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False
        # Check if Linked Profile is Doctor
        # Assuming email matches
        return reg_tbl.objects.filter(email=request.user.email, usertype='doctor').exists()

class IsPatient(permissions.BasePermission):
    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False
        return reg_tbl.objects.filter(email=request.user.email, usertype__in=['patient', 'customer']).exists()
