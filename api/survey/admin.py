from __future__ import annotations

from django.contrib import admin

from .models import BusinessUnit, Question, QuestionOption, Recipient, Response, Survey


@admin.register(BusinessUnit)
class BusinessUnitAdmin(admin.ModelAdmin):
    list_display: tuple[str, ...] = ("name", "description")
    search_fields: tuple[str, ...] = ("name",)


@admin.register(Survey)
class SurveyAdmin(admin.ModelAdmin):
    list_display: tuple[str, ...] = (
        "title",
        "survey_type",
        "business_unit",
        "is_active",
        "created_at",
    )
    list_filter: tuple[str, ...] = ("survey_type", "business_unit", "is_active")
    search_fields: tuple[str, ...] = ("title", "description")
    date_hierarchy: str = "created_at"


@admin.register(Question)
class QuestionAdmin(admin.ModelAdmin):
    list_display: tuple[str, ...] = (
        "text",
        "survey",
        "question_type",
        "order",
        "is_required",
    )
    list_filter: tuple[str, ...] = ("survey", "question_type", "is_required")
    search_fields: tuple[str, ...] = ("text",)
    ordering: tuple[str, ...] = ("survey", "order")


@admin.register(QuestionOption)
class QuestionOptionAdmin(admin.ModelAdmin):
    list_display: tuple[str, ...] = ("text", "question", "order")
    list_filter: tuple[str, ...] = ("question",)
    search_fields: tuple[str, ...] = ("text",)


@admin.register(Recipient)
class RecipientAdmin(admin.ModelAdmin):
    list_display: tuple[str, ...] = ("email", "name", "survey", "sent_at", "completed_at")
    list_filter: tuple[str, ...] = ("survey", "sent_at", "completed_at")
    search_fields: tuple[str, ...] = ("email", "name")
    date_hierarchy: str = "sent_at"
    readonly_fields: tuple[str, ...] = ("token",)


@admin.register(Response)
class ResponseAdmin(admin.ModelAdmin):
    list_display: tuple[str, ...] = ("recipient", "question", "created_at")
    list_filter: tuple[str, ...] = ("recipient__survey", "question")
    search_fields: tuple[str, ...] = ("recipient__email", "question__text")
    date_hierarchy: str = "created_at"

    def get_answer(self, obj: Response) -> str:
        if obj.answer_text:
            return str(obj.answer_text)
        if obj.answer_option:
            return str(obj.answer_option.text)
        if obj.answer_number is not None:
            return str(obj.answer_number)
        return "No response"
