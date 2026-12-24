
from django.urls import path
from .views import (
    predict,
    prediction_history,
    dashboard_stats
)

urlpatterns = [
    path('predict/', predict, name='predict'),
    path('history/', prediction_history, name='prediction_history'),
    path('stats/', dashboard_stats, name='dashboard_stats'),
]
