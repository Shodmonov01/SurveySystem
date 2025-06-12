from __future__ import annotations

from typing import Any

from django.core.management.base import BaseCommand

from api.survey.models import BusinessUnit


class Command(BaseCommand):
    help = "Setup initial data for the survey app"

    def handle(self, *_args: Any, **_kwargs: Any) -> None:
        business_units = [
            {"name": "Sales", "description": "Sales department"},
            {"name": "Support", "description": "Customer support"},
            {"name": "Claims Management", "description": "Claims processing department"},
            {"name": "Marketing", "description": "Marketing department"},
        ]

        for unit in business_units:
            BusinessUnit.objects.get_or_create(
                name=unit["name"],
                defaults={"description": unit["description"]},
            )
            self.stdout.write(
                self.style.SUCCESS(f"Created business unit: {unit['name']}"),
            )

        self.stdout.write(self.style.SUCCESS("Successfully set up initial survey data"))
