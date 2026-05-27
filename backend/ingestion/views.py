import pandas as pd

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser

from .models import DataSource
from .serializers import DataSourceSerializer

from emissions.models import EmissionRecord
from companies.models import Company


class DataSourceViewSet(viewsets.ModelViewSet):

    parser_classes = (MultiPartParser, FormParser)

    queryset = DataSource.objects.all()
    serializer_class = DataSourceSerializer

    @action(detail=False, methods=['post'], url_path='upload-csv')
    def upload_csv(self, request):

        file = request.FILES.get('file') or request.data.get('file')

        print(request.FILES)
        print(request.data)
        print(file)

        if not file:
            return Response(
                {"error": "No file uploaded"},
                status=status.HTTP_400_BAD_REQUEST
            )

        df = pd.read_csv(file)

        company, _ = Company.objects.get_or_create(
            name="Demo Company"
        )

        source = DataSource.objects.create(
            company=company,
            source_type='SAP'
        )

        for _, row in df.iterrows():

            quantity = float(row['Quantity'])

            is_suspicious = False

            if quantity > 10000:
                is_suspicious = True

            EmissionRecord.objects.create(
                company=company,
                source=source,
                category=row['Category'],
                activity_type=row['ActivityType'],
                quantity=quantity,
                unit=row['Unit'],
                normalized_quantity=quantity,
                normalized_unit=row['Unit'],
                emissions_kg_co2e=quantity * 2.5,
                is_suspicious=is_suspicious
            )

        return Response({
            "message": "CSV uploaded successfully"
        })