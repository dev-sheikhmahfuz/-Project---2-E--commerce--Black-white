import random
from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.mail import send_mail
from django.shortcuts import redirect, render
from .models import Profile

User = get_user_model()

# Create your views here.
def login(request):
    return render(request, 'auth/login.html')


def sign_up(request):
    if request.method == "POST":
        f_name = request.POST.get("first_name")
        l_name = request.POST.get("last_name")
        username = request.POST.get("username")
        email = request.POST.get("email")
        password = request.POST.get("password1")

        user = User.objects.create_user(
            first_name= f_name,
            last_name= l_name,
            username= username,
            email= email,
            password= password
        )

        otp = random.randint(111111, 999999)
        print(otp)

        Profile.objects.create(user = user, otp=otp)

        send_mail(
            subject="Your AETHER verification code",
            message=(
                f"Hello {username},\n\n"
                f"Thanks for signing up with AETHER.\n\n"
                f"Your one-time verification code is {otp}.\n"
                f"Please enter this code within 5 minutes to verify your email address.\n\n"
                f"If you did not request this, you can ignore this message.\n\n"
                f"Best regards,\n"
                f"AETHER"
            ),
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[email],
            fail_silently=False,
        )
        return redirect('verify_otp')

    return render(request,'auth/signup.html')

def verify_otp(request):
    if request.method == "POST":
        otp = (request.POST.get('otp') or '')
        prof = Profile.objects.filter(otp=otp).first()
        if prof:
            prof.is_verified = True
            prof.save()
            return redirect('otp_succes')

        return redirect('otp_error')

    return render(request, 'auth/otp.html')


def otp_succes(request):
    return render(request,'auth/otp_succes.html')

def otp_error(request):
    return render(request,'auth/otp_error.html')