from django.urls import path
from .views import add_student, register, login, view_students

urlpatterns = [
    path('register/', register, name='register'),
    path('login/', login, name='login'),
    path('student/', add_student, name='add_student'),
    path('students/', view_students, name='view_students'),
]
