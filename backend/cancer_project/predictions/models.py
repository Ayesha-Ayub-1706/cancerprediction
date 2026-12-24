from django.db import models
from django.conf import settings


class Prediction(models.Model):

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='predictions'
    )

    Smoking = models.FloatField()
    Genetic_Risk = models.FloatField()
    Air_Pollution = models.FloatField()
    Alcohol_Use = models.FloatField()
    Obesity_Level = models.FloatField()

    predicted_severity_score = models.FloatField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.predicted_severity_score}"
