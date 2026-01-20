from rest_framework import serializers
from django.contrib.auth.models import User
from .models import reg_tbl, Doctor_tbl, book_tbl, dept_tbl

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

class RegTblSerializer(serializers.ModelSerializer):
    class Meta:
        model = reg_tbl
        fields = '__all__'

class RegisterSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=50)
    username = serializers.CharField(max_length=50, write_only=True)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    usertype = serializers.ChoiceField(choices=[('doctor', 'Doctor'), ('patient', 'Patient')])
    mob = serializers.IntegerField()

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("A user with that username already exists.")
        return value

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("A user with that email already exists.")
        return value

    def create(self, validated_data):
        # Create Django User for Auth
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        
        # Create Profile in reg_tbl
        profile = reg_tbl.objects.create(
            name=validated_data['name'],
            email=validated_data['email'],
            password=validated_data['password'], # Keeping it for now as per legacy, but ideally should hash or remove
            usertype=validated_data['usertype'],
            mob=validated_data['mob']
        )
        return profile

class DeptSerializer(serializers.ModelSerializer):
    class Meta:
        model = dept_tbl
        fields = '__all__'

class DoctorSerializer(serializers.ModelSerializer):
    dept_name = DeptSerializer(read_only=True)
    dept_id = serializers.PrimaryKeyRelatedField(
        queryset=dept_tbl.objects.all(), source='dept_name', write_only=True
    )

    class Meta:
        model = Doctor_tbl
        fields = '__all__'

# Serializer to expose reg_tbl doctors as "Doctors" for the frontend
class RegisteredDoctorSerializer(serializers.ModelSerializer):
    doctor_name = serializers.CharField(source='name') # Map 'name' to 'doctor_name'
    dept_name = serializers.SerializerMethodField() # Placeholder

    class Meta:
        model = reg_tbl
        fields = ['id', 'doctor_name', 'dept_name', 'email', 'mob']

    def get_dept_name(self, obj):
        return None # Or return a default like {"name": "General"}

class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = book_tbl
        fields = '__all__'
        extra_kwargs = {
            'user': {'read_only': True}
        }
