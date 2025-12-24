import csv
from django.contrib import admin
from django.http import HttpResponse

from .models import Enrollment, ServiceEnquiry


# ============================
# CSV EXPORT ACTION
# ============================
def export_as_csv(modeladmin, request, queryset):
    response = HttpResponse(content_type="text/csv")
    response["Content-Disposition"] = (
        f'attachment; filename="{modeladmin.model.__name__}.csv"'
    )

    writer = csv.writer(response)

    # Get model fields
    fields = [field.name for field in modeladmin.model._meta.fields]

    # Write header
    writer.writerow(fields)

    # Write rows
    for obj in queryset:
        writer.writerow([getattr(obj, field) for field in fields])

    return response


export_as_csv.short_description = "Export Selected as CSV"


# ============================
# ENROLLMENT ADMIN
# ============================
@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "phone",
        "course",
        "created_at",
    )

    search_fields = (
        "name",
        "email",
        "phone",
        "course",
    )

    list_filter = (
        "course",
        "created_at",
    )

    ordering = ("-created_at",)
    list_per_page = 25

    actions = [export_as_csv]


# ============================
# SERVICE ENQUIRY ADMIN
# ============================
@admin.register(ServiceEnquiry)
class ServiceEnquiryAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "phone",
        "service",
        "created_at",
    )

    search_fields = (
        "name",
        "email",
        "phone",
        "service",
        "message",
    )

    list_filter = (
        "service",
        "created_at",
    )

    ordering = ("-created_at",)
    list_per_page = 25

    actions = [export_as_csv]
