from django.db import models
from django.contrib.auth import get_user_model

# Create your models here.

User = get_user_model()

# class login(models.Model):
#     username = models.CharField(max_length=50 , null=True , blank=True)
#     password = models.CharField( max_length=50, null=True , blank=True)




# class signup(models.Model):

#     first_name = models.CharField(max_length=50, null=True , blank=True)
#     last_name = models.CharField(max_length=50, null=True , blank=True)
#     user_name = models.CharField(max_length=50, null=True , blank=True)
#     email = models.EmailField(max_length=254, null=True , blank=True)
#     password = models.CharField( max_length=50, null=True , blank=True)



class Profile(models.Model):
    user = models.OneToOneField( User, on_delete=models.CASCADE, null=True , blank=True)
    otp = models.CharField( max_length=6, null=True , blank=True)
    is_verified = models.BooleanField(default= False,)

    
    



