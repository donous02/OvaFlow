from rest_framework.permissions import BasePermission, SAFE_METHODS


def user_role_code(user) -> str:
    if getattr(user, "is_superuser", False):
        return "admin"
    role = getattr(user, "role", None)
    return getattr(role, "code", "") or ""


class IsAdminRole(BasePermission):
    def has_permission(self, request, view) -> bool:
        return bool(request.user and request.user.is_authenticated and user_role_code(request.user) == "admin")


class IsSupportOrAdmin(BasePermission):
    def has_permission(self, request, view) -> bool:
        return bool(
            request.user
            and request.user.is_authenticated
            and user_role_code(request.user) in {"admin", "support_agent"}
        )


class IsAuditorSupportOrAdminReadOnly(BasePermission):
    def has_permission(self, request, view) -> bool:
        if request.method not in SAFE_METHODS:
            return False
        return bool(
            request.user
            and request.user.is_authenticated
            and user_role_code(request.user) in {"admin", "support_agent", "auditor"}
        )


class TicketAccessPermission(BasePermission):
    def has_permission(self, request, view) -> bool:
        if not request.user or not request.user.is_authenticated:
            return False
        if request.method in SAFE_METHODS:
            return True
        return user_role_code(request.user) != "auditor"

    def has_object_permission(self, request, view, obj) -> bool:
        role_code = user_role_code(request.user)
        if role_code in {"admin", "support_agent", "auditor"}:
            return request.method in SAFE_METHODS or role_code != "auditor"
        return obj.requester_id == request.user.id


class RelatedTicketAccessPermission(TicketAccessPermission):
    def has_object_permission(self, request, view, obj) -> bool:
        ticket = getattr(obj, "ticket", obj)
        return super().has_object_permission(request, view, ticket)
