from rest_framework.routers import DefaultRouter
from .views import DataSourceViewSet

router = DefaultRouter()
router.register(r'data-sources', DataSourceViewSet)

urlpatterns = router.urls