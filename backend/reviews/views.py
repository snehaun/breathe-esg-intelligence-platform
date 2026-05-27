from rest_framework import viewsets
from .models import ReviewDecision
from .serializers import ReviewDecisionSerializer


class ReviewDecisionViewSet(viewsets.ModelViewSet):

    queryset = ReviewDecision.objects.all()
    serializer_class = ReviewDecisionSerializer