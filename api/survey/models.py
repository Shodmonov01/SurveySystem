from __future__ import annotations

import uuid
from typing import ClassVar

from django.contrib.auth import get_user_model
from django.core.validators import MaxValueValidator
from django.db import models

User = get_user_model()


class BusinessUnit(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)

    def __str__(self) -> str:
        return str(self.name)


class Survey(models.Model):
    SURVEY_TYPE_NPS = "nps"
    SURVEY_TYPE_CSAT = "csat"
    SURVEY_TYPE_CUSTOM = "custom"

    SURVEY_TYPE_CHOICES: ClassVar[list[tuple[str, str]]] = [
        (SURVEY_TYPE_NPS, "NPS"),
        (SURVEY_TYPE_CSAT, "CSAT"),
        (SURVEY_TYPE_CUSTOM, "Custom"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    survey_type = models.CharField(
        max_length=20,
        choices=SURVEY_TYPE_CHOICES,
        default=SURVEY_TYPE_CUSTOM,
    )
    business_unit = models.ForeignKey(
        BusinessUnit,
        on_delete=models.CASCADE,
        related_name="surveys",
    )
    welcome_message = models.TextField(blank=True)
    completion_message = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_active = models.BooleanField(default=True)
    created_by = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="created_surveys",
    )

    def __str__(self) -> str:
        return str(self.title)


class Question(models.Model):
    QUESTION_TYPE_NPS = "nps"
    QUESTION_TYPE_RATING = "rating"
    QUESTION_TYPE_OPEN_TEXT = "open_text"
    QUESTION_TYPE_MULTIPLE_CHOICE = "multiple_choice"
    QUESTION_TYPE_YES_NO = "yes_no"

    QUESTION_TYPE_CHOICES: ClassVar[list[tuple[str, str]]] = [
        (QUESTION_TYPE_NPS, "NPS Scale"),
        (QUESTION_TYPE_RATING, "Rating"),
        (QUESTION_TYPE_OPEN_TEXT, "Open Text"),
        (QUESTION_TYPE_MULTIPLE_CHOICE, "Multiple Choice"),
        (QUESTION_TYPE_YES_NO, "Yes/No"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    survey = models.ForeignKey(Survey, on_delete=models.CASCADE, related_name="questions")
    question_type = models.CharField(
        max_length=20,
        choices=QUESTION_TYPE_CHOICES,
        default=QUESTION_TYPE_OPEN_TEXT,
    )
    text = models.TextField()
    order = models.PositiveIntegerField(default=0)
    is_required = models.BooleanField(default=True)

    class Meta:
        ordering: ClassVar[list] = ["order"]

    def __str__(self) -> str:
        return str(self.text)


class QuestionOption(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    question = models.ForeignKey(
        Question,
        on_delete=models.CASCADE,
        related_name="options",
    )
    text = models.CharField(max_length=255)
    order = models.PositiveIntegerField(default=0, validators=[MaxValueValidator(10)])

    class Meta:
        ordering: ClassVar[list] = ["order"]

    def __str__(self) -> str:
        return str(self.text)


class Recipient(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    survey = models.ForeignKey(
        Survey,
        on_delete=models.CASCADE,
        related_name="recipients",
    )
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    name = models.CharField(max_length=255, blank=True)
    token = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    sent_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    def __str__(self) -> str:
        return str(self.email)


class Response(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    recipient = models.ForeignKey(
        Recipient,
        on_delete=models.CASCADE,
        related_name="responses",
    )
    question = models.ForeignKey(
        Question,
        on_delete=models.CASCADE,
        related_name="responses",
    )
    answer_text = models.TextField(blank=True)
    answer_option = models.ForeignKey(
        QuestionOption,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="responses",
    )
    answer_number = models.IntegerField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"Response to {self.question.text} by {self.recipient.email}"
