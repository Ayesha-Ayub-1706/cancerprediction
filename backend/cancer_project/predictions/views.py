
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .serializers import (
    PredictionSerializer,
    PredictionHistorySerializer
)
from .ml_model import predict_severity
from .models import Prediction


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def predict(request):

    serializer = PredictionSerializer(data=request.data)

    if serializer.is_valid():

        input_data = serializer.validated_data

        result = predict_severity(input_data)

        Prediction.objects.create(
            user=request.user,
            Smoking=input_data['Smoking'],
            Genetic_Risk=input_data['Genetic_Risk'],
            Air_Pollution=input_data['Air_Pollution'],
            Alcohol_Use=input_data['Alcohol_Use'],
            Obesity_Level=input_data['Obesity_Level'],
            predicted_severity_score=round(result, 2)
        )

        return Response({
            "success": True,
            "predicted_severity_score": round(result, 2),
            "message": "Prediction generated and saved successfully"
        }, status=status.HTTP_200_OK)

    return Response({
        "success": False,
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


# Retrieve logged-in user's prediction history
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def prediction_history(request):

    predictions = Prediction.objects.filter(
        user=request.user
    ).order_by('-created_at')

    serializer = PredictionHistorySerializer(
        predictions,
        many=True
    )

    return Response({
        "success": True,
        "total_predictions": predictions.count(),
        "history": serializer.data
    }, status=status.HTTP_200_OK)


# Retrieve dashboard statistics
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_stats(request):

    total_predictions = Prediction.objects.filter(
        user=request.user
    ).count()

    return Response({
        "success": True,
        "total_predictions": total_predictions,
        "test_samples": 10000,
        "input_factors": 5,
        "model_name": "Linear Regression",
        "r2_score": 78.53
    }, status=status.HTTP_200_OK)
