from django.urls import path, include
from academic import admin
from academic import views
from rest_framework.routers import DefaultRouter

# 1. Create a default router instance
router = DefaultRouter()

# 2. Register the viewsets with the router
# 'Courses' is the URL prefix
router.register(r'courses',views.CourseViewSet)
router.register(r'students',views.StudentViewSet)

urlpatterns = [
   # path('students/', views.student_list),

   #path(route,view,name)
    path('hello/', views.hello_world, name='hello'),
    path('courses/', views.course_list, name='course_list'),
    #path("department/<int:id>/", views.department_detail, name="department_detail"),
    path("register-student/", views.student_create, name="student_create"),
    path("register/", views.register_user, name="register"),
    path("delete-student/<int:id>/", views.delete_student, name="delete_student"),
    path("profile/<int:id>/", views.student_profile),
    #path("api/courses/", views.api_course_list),
    #path("api/students/", views.api_student_list),
    #--------DRF ROUTER URLS--------
    path('api/', include(router.urls)),  # Include the router's URLs
    
    
] 