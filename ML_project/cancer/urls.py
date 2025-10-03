from django.urls import path
from . import views

app_name = 'cancer'

urlpatterns = [
    path('', views.home, name='home'),  # This makes the home view the default page
]
