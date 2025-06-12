from __future__ import annotations

from typing import ClassVar

from rest_framework import serializers

from api.survey.models import (
    BusinessUnit,
    Question,
    QuestionOption,
    Survey,
)


class BusinessUnitSerializer(serializers.ModelSerializer):
    class Meta:
        model = BusinessUnit
        fields: ClassVar[list] = ["id", "name", "description"]


class QuestionOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionOption
        fields: ClassVar[list] = ["id", "text", "order"]


class QuestionSerializer(serializers.ModelSerializer):
    options = QuestionOptionSerializer(many=True, read_only=True)

    class Meta:
        model = Question
        fields: ClassVar[list] = [
            "id",
            "text",
            "question_type",
            "order",
            "is_required",
            "options",
        ]


class SurveySerializer(serializers.ModelSerializer):
    class Meta:
        model = Survey
        fields: ClassVar[list] = [
            "id",
            "title",
            "description",
            "survey_type",
            "business_unit",
            "welcome_message",
            "completion_message",
            "is_active",
            "created_at",
            "updated_at",
            "created_by",
        ]
        read_only_fields: ClassVar[list] = ["created_at", "updated_at", "created_by"]


class SurveyListSerializer(serializers.Serializer):
    id = serializers.UUIDField(allow_null=True)
    title = serializers.CharField(allow_null=True)
    description = serializers.CharField(allow_null=True)


class SurveyDetailSerializer(serializers.ModelSerializer):
    business_unit_details = BusinessUnitSerializer(source="business_unit", read_only=True)
    questions = QuestionSerializer(many=True, read_only=True)

    class Meta:
        model = Survey
        fields: ClassVar[list] = [
            "id",
            "title",
            "description",
            "survey_type",
            "business_unit",
            "business_unit_details",
            "welcome_message",
            "completion_message",
            "created_at",
            "updated_at",
            "is_active",
            "created_by",
            "questions",
        ]
        read_only_fields: ClassVar[list] = ["created_at", "updated_at", "created_by"]
