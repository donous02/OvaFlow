from rest_framework import permissions, viewsets

from apps.roles.models import Role
from apps.roles.serializers import RoleSerializer


class RoleViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = RoleSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Role.objects.filter(is_active=True)

