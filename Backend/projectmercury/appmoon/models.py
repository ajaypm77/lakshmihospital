from django.db import models

# Create your models here.
class dept_tbl(models.Model):
    name=models.CharField(max_length=50)
    description=models.CharField(max_length=50)
    def __str__(self):
        return self.name

class reg_tbl(models.Model):
    name=models.CharField(max_length=50)
    mob=models.IntegerField()
    email=models.EmailField(max_length=50)
    password=models.CharField(max_length=50)
    usertype=models.CharField(max_length=50)
    def __str__(self):
        return self.name

class Doctor_tbl(models.Model):
    doctor_name=models.CharField(max_length=50)
    doctor_img=models.FileField(upload_to="pictures")
    dept_name=models.ForeignKey(dept_tbl,on_delete=models.CASCADE)
    def __str__(self):
        return self.doctor_name

class book_tbl(models.Model):
    name=models.CharField(max_length=50)
    email=models.EmailField()
    mobile=models.IntegerField()
    gender=models.CharField(max_length=40)
    district=models.CharField(max_length=40)
    date=models.DateField()
    test=models.CharField(max_length=40)
    doctor_name=models.CharField(max_length=50)
    user=models.ForeignKey(reg_tbl,on_delete=models.CASCADE)
    def __str__(self):
        return self.name

        








            