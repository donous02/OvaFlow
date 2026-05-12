from enum import StrEnum

from pydantic import BaseModel, Field


class Impact(StrEnum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class Urgency(StrEnum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class Priority(StrEnum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class TicketAnalysisInput(BaseModel):
    ticket_id: str
    title: str
    description: str


class ExtractedContext(BaseModel):
    affected_system: str | None = None
    environment: str | None = None
    detected_error: str | None = None
    incident_type: str | None = None
    has_outage: bool = False


class PriorityDecision(BaseModel):
    priority: Priority
    urgency: Urgency
    impact: Impact
    confidence: float = Field(ge=0, le=1)
    reason: str
    requires_human_review: bool = False

