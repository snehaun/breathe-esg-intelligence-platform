from django.db import models
from emissions.models import EmissionRecord


class ReviewDecision(models.Model):

    DECISIONS = [
        ('APPROVED', 'Approved'),
        ('REJECTED', 'Rejected'),
    ]

    record = models.ForeignKey(
        EmissionRecord,
        on_delete=models.CASCADE
    )

    decision = models.CharField(
        max_length=20,
        choices=DECISIONS
    )

    comment = models.TextField(blank=True)

    reviewed_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.record.id} - {self.decision}"