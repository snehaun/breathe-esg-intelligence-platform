from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse

def home(request):
    return HttpResponse("Breathe ESG Backend Running")
urlpatterns = [
    path('admin/', admin.site.urls),
    path('', home, name='home'),
    path('api/', include('companies.urls')),
    path('api/', include('ingestion.urls')),
    path('api/', include('emissions.urls')),
    path('api/', include('reviews.urls')),
    path('api/', include('audit.urls')),
]