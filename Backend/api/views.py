from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Enrollment,ServiceEnquiry
from .serializers import EnrollmentSerializer,ServiceEnquirySerializer


@api_view(["POST"])
def enroll_create(request):
    """
    Frontend form data receive & DB save
    """
    serializer = EnrollmentSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(
            {"message": "Enrollment saved successfully"},
            status=status.HTTP_201_CREATED
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
@api_view(["GET"])
def enroll_list(request):
    enquiry=Enrollment.objects.all().order_by("-created_at")
    serializer=EnrollmentSerializer(enquiry,many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(["GET"])
def Enroll_Course(request, course):
    enrollments = Enrollment.objects.filter(course=course)

    if not enrollments.exists():
        return Response(
            {"error": "No enrollments found for this course"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = EnrollmentSerializer(enrollments, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["POST"])
def service_enquiry_create(request):
    serializer = ServiceEnquirySerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(
            {"message": "Service enquiry submitted successfully"},
            status=status.HTTP_201_CREATED
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(["GET"])
def service_enquiry_list(request):
    enquiries = ServiceEnquiry.objects.all().order_by("-created_at")
    serializer = ServiceEnquirySerializer(enquiries, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(["GET"])
def service_find(request, service):
    enquiries = ServiceEnquiry.objects.filter(service=service)

    if not enquiries.exists():
        return Response(
            {"message": "No service enquiries found for this service"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = ServiceEnquirySerializer(enquiries, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)