
from django.urls import path
from . views import login, sign_up,verify_otp, otp_succes,otp_error,dashboard

urlpatterns = [
    path('login/',login, name = 'login'),
    path('sign_up/',sign_up, name = 'sign_up'),
    path('verify_otp/',verify_otp, name='verify_otp'),
    path('otp_succes/',otp_succes , name = 'otp_succes'),
    path('otp_error/', otp_error , name='otp_error'),
    path('dashboard/', dashboard, name='dashboard')
]
