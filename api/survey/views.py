from __future__ import annotations

import logging
from typing import TYPE_CHECKING, Any, ClassVar

from django.db import models, transaction
from rest_framework import status
from rest_framework.permissions import IsAdminUser, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.viewsets import GenericViewSet, ReadOnlyModelViewSet

from api.common.routers import CustomViewRouter
from api.survey.models import (
    Question,
    QuestionOption,
    Survey,
)
from api.survey.serializers import (
    SurveyDetailSerializer,
    SurveyListSerializer,
)

if TYPE_CHECKING:
    from rest_framework.request import Request


router = CustomViewRouter()
logger = logging.getLogger(__name__)


@router.register(r"surveys/create", name="survey_create")
class SurveyCreateAPIView(APIView):
    """API View for creating surveys.

    POST /api/surveys/create/

    This endpoint allows admin users to create a new survey with questions
    and options in a single request.
    """

    permission_classes: ClassVar[list] = [IsAuthenticated, IsAdminUser]

    @transaction.atomic
    def post(self, request: Request) -> Response:
        """Create a new survey with questions and options.

                Request format:
        {
                    "title": "NPS Survey Example",
                    "description": "Measure customer loyalty and satisfaction",
                    "survey_type": "nps",
                    "business_unit": 1,
                    "welcome_message": "Thank you for taking the time to provide feedback.",
                    "completion_message": "Thank you for your feedback! Your response has been recorded.",
                    "is_active": true,
                    "questions": [
                        {
                            "text": "How likely are you to recommend our service to others?",
                            "question_type": "rating",
                            "order": 0,
                            "is_required": true,
                            "options": []
                        },
                        {
                            "text": "What is the primary reason for your score?",
                            "question_type": 3,
                            "order": 1,
                            "is_required": true,
                            "options": []
                        },
                        {
                            "text": "Are you satisfied with our customer service?",
                            "question_type": 4,
                            "order": 2,
                            "is_required": true,
                            "options": [
                                {"text": "Very satisfied", "order": 0},
                                {"text": "Satisfied", "order": 1},
                                {"text": "Neutral", "order": 2},
                                {"text": "Dissatisfied", "order": 3},
                                {"text": "Very dissatisfied", "order": 4}
                            ]
                        }
                    ]
                }
        """
        try:
            # Extract and validate survey data
            survey_data = {
                "title": request.data.get("title"),
                "description": request.data.get("description", ""),
                "survey_type": request.data.get("survey_type"),
                "business_unit_id": request.data.get("business_unit"),
                "welcome_message": request.data.get("welcome_message", ""),
                "completion_message": request.data.get("completion_message", ""),
                "is_active": request.data.get("is_active", True),
                "created_by": request.user,
            }

            # Create the survey
            survey = Survey.objects.create(**survey_data)

            # Process questions
            questions_data = request.data.get("questions", [])
            for question_data in questions_data:
                # Create question
                question = Question.objects.create(
                    survey=survey,
                    text=question_data.get("text"),
                    question_type=question_data.get("question_type"),
                    order=question_data.get("order", 0),
                    is_required=question_data.get("is_required", True),
                )

                # Create options if provided
                options_data = question_data.get("options", [])
                for option_data in options_data:
                    QuestionOption.objects.create(
                        question=question,
                        text=option_data.get("text"),
                        order=option_data.get("order", 0),
                    )

            # Return the created survey with details
            survey_detail = SurveyDetailSerializer(survey).data
            return Response(survey_detail, status=status.HTTP_201_CREATED)

        except Exception as e:
            logging.exception("Failed to create survey")
            return Response(
                {"error": f"Failed to create survey: {e!s}"},
                status=status.HTTP_400_BAD_REQUEST,
            )


@router.register(r"surveys/my", name="my-surveys")
class MySurveysReadOnlyViewSet(GenericViewSet):
    """Allows users to get their surveys.

    GET /surveys/my/
    """

    permission_classes: ClassVar[list] = [IsAuthenticated, IsAdminUser]
    serializer_class = SurveyListSerializer
    filterset_fields: ClassVar[list] = [
        "title",
        "is_active",
        "survey_type",
        "business_unit",
    ]

    def get_queryset(self) -> models.QuerySet:
        return Survey.objects.filter(
            created_by=self.request.user,
        ).values("id", "title", "description")

    def list(self, request: Request) -> Response:
        _ = request
        queryset = self.filter_queryset(self.get_queryset())
        page = self.paginate_queryset(queryset)
        if page is not None:
            return self.get_paginated_response(page)
        return Response(queryset)


@router.register(r"surveys", name="surveys")
class SurveyReadOnlyViewSet(ReadOnlyModelViewSet):
    """API View for listing surveys.

    GET surveys/

    This endpoint allows admin users to get surveys
    """

    permission_classes = ()
    authentication_classes = ()
    filterset_fields: ClassVar[list] = ["title", "description"]
    search_fields: ClassVar[list] = ["title"]
    ordering_fields: ClassVar[list] = ["id", "title"]
    ordering: ClassVar[list] = ["id"]

    def get_queryset(self) -> models.QuerySet:
        match self.action:
            case "list":
                return Survey.objects.filter(is_active=True).values(
                    "id",
                    "title",
                    "description",
                )
            case "retrieve":
                return Survey.objects.select_related(
                    "business_unit",
                ).prefetch_related(
                    "questions",
                    "questions__options",
                )
            case _:
                return Survey.objects.none()

    def get_serializer_class(self) -> type[object]:
        match self.action:
            case "retrieve":
                return SurveyDetailSerializer
            case _:
                return SurveyListSerializer

    def list(self, request: Request, *_args: Any, **_kwargs: Any) -> Response:
        _ = request
        queryset = self.filter_queryset(self.get_queryset())
        page = self.paginate_queryset(queryset)
        if page is not None:
            return self.get_paginated_response(page)
        return Response(queryset)
