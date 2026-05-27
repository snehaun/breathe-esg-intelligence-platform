from django.db import models
from companies.models import Company
from ingestion.models import DataSource


class EmissionRecord(models.Model):

    STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('APPROVED', 'Approved'),
        ('REJECTED', 'Rejected'),
    ]

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE
    )

    source = models.ForeignKey(
        DataSource,
        on_delete=models.CASCADE
    )

    category = models.CharField(max_length=100)
    activity_type = models.CharField(max_length=100)

    quantity = models.FloatField()
    unit = models.CharField(max_length=50)

    normalized_quantity = models.FloatField(
        blank=True,
        null=True
    )

    normalized_unit = models.CharField(
        max_length=50,
        blank=True,
        null=True
    )

    emissions_kg_co2e = models.FloatField(
        blank=True,
        null=True
    )

    is_suspicious = models.BooleanField(default=False)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='PENDING'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.company.name} - {self.activity_type}"