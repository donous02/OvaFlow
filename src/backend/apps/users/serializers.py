from rest_framework import serializers

from apps.users.models import User


class UserSerializer(serializers.ModelSerializer):
    role = serializers.CharField(source="role.code", read_only=True)

    class Meta:
        model = User
        fields = (
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "role",
            "job_title",
            "department",
        )
        read_only_fields = fields

