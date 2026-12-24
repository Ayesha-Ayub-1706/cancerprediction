
from rest_framework import serializers
from .models import Prediction


class PredictionSerializer(serializers.Serializer):

    Smoking = serializers.FloatField()
    Genetic_Risk = serializers.FloatField()
    Air_Pollution = serializers.FloatField()
    Alcohol_Use = serializers.FloatField()
    Obesity_Level = serializers.FloatField()


class PredictionHistorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Prediction
        fields = [
            'id',
            'Smoking',
            'Genetic_Risk',
            'Air_Pollution',
            'Alcohol_Use',
            'Obesity_Level',
            'predicted_severity_score',
            'created_at'
        ]
