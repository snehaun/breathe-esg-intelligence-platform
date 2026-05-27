from django.db import models
from emissions.models import EmissionRecord


class AuditLog(models.Model):

    record = models.ForeignKey(
        EmissionRecord,
        on_delete=models.CASCADE
    )

    action = models.CharField(max_length=255)

    previous_value = models.TextField(
        blank=True,
        null=True
    )

    new_value = models.TextField(
        blank=True,
        null=True
    )

    timestamp = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.action