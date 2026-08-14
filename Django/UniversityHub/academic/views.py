from urllib import request
from rest_framework.permissions import IsAuthenticated
from django.http import HttpResponse
#def student_list(request):
    #return HttpResponse("List of Students")
def hello_world(request):
    return HttpResponse("Welcome to University Hub!")

from django.shortcuts import render
from .models import Course

from django.shortcuts import render, redirect
from .forms import StudentForm
from django.contrib.auth.models import User

def student_create(request):

    if request.method == 'POST':
        form = StudentForm(request.POST)

        if form.is_valid():

            # get login fields safely
            username = request.POST.get('username', '').strip()
            password = request.POST.get('password', '').strip()
            email = request.POST.get('email', '').strip()

            # validate login fields first
            if not username or not password or not email:
                return render(request,'academic/student_form.html',{
                    'form': form,
                    'error': 'All login fields required'
                })

            # prevent duplicate username crash
            if User.objects.filter(username=username).exists():
                return render(request,'academic/student_form.html',{
                    'form': form,
                    'error': 'Username already exists'
                })

            # create user first
            user = User.objects.create_user(
                username=username,
                password=password,
                email=email
            )

            # THEN create student object
            student = form.save(commit=False)
            student.user = user
            student.save()
            form.save_m2m()

            return redirect('course_list')

    else:
         form = StudentForm()

    return render(request,'academic/student_form.html',{'form': form})
from django.contrib.auth.forms import UserCreationForm
from django.shortcuts import render, redirect

def register_user(request):
    if request.method == 'POST':
        form = UserCreationForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('login')
    else:
        form = UserCreationForm()
        
    return render(
        request, 
        'registration/register.html', 
        {'form': form}
    )
from django.contrib.auth.decorators import login_required, user_passes_test
from django.http import HttpResponseForbidden
from .models import Student, Course
from django.shortcuts import render, redirect


# 1. The @login_required Decorator
# If a guest tries to access this, they are redirected to the login page automatically.

@login_required
def course_list(request):
    courses = Course.objects.all()
    context={
        'courses':courses,
        'page_title':'Available Courses'
    }
    return render(
        request,
        "academic/course_list.html",
        context
    )


# 2. Custom Permission Checks
# Define a check function: Returns True if user is a staff member

def is_admin(user):
    return user.is_staff


@user_passes_test(is_admin)
def delete_student(request, id):
    # Only staff can reach this code
    student = Student.objects.get(id=id)

    if student.user:
        student.user.delete()
    else:
        student.delete()

    return redirect('course_list')
@login_required
def student_profile(request,id):
    profile=Student.objects.get(id=id)
    if request.user!=profile.user:
        return HttpResponseForbidden("You are not authorized to view this profile")
    return HttpResponse("Profile allowed")


from django.http import JsonResponse
def api_course_list(request):
    courses = Course.objects.all()
    data = {'count':courses.count(),
             'results':list(courses.values('name','code','credits'))}
    return JsonResponse(data)
from rest_framework import viewsets
from .models import Course,Student
from .serializers import CourseSerializer,StudentSerializer
#this is one class handles Get (list),Get(Detail),Post,Put,Delete
class CourseViewSet(viewsets.ModelViewSet):
    queryset=Course.objects.all()
    serializer_class= CourseSerializer
    
class StudentViewSet(viewsets.ModelViewSet):
    queryset=Student.objects.all()
    serializer_class=StudentSerializer
    permission_classes=[IsAuthenticated]