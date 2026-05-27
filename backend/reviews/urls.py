from rest_framework.routers import DefaultRouter
from .views import ReviewDecisionViewSet

router = DefaultRouter()
router.register(r'reviews', ReviewDecisionViewSet)

urlpatterns = router.urls