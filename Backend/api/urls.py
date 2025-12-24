from django.urls import path
from .views import enroll_create,service_enquiry_create,service_enquiry_list,enroll_list,Enroll_Course,service_find


urlpatterns = [
    path("enroll/", enroll_create), 
    path("service-enquiry/", service_enquiry_create),
     path("service-enquiry/list/", service_enquiry_list),
    path('enroll_list/',enroll_list),
    path("enroll/course/<str:course>/", Enroll_Course),
    path("Service-enquiry/service/<str:service>/",service_find)

]

