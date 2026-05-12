from config.celery import app

from apps.audit.models import AsyncTaskLog
from apps.notifications.models import Notification
from apps.tickets.models import Ticket, TicketHistory


def _start_log(task_name: str, task_id: str, entity_type: str, entity_id: str, payload: dict) -> AsyncTaskLog:
    return AsyncTaskLog.objects.create(
        task_name=task_name,
        task_id=task_id,
        status=AsyncTaskLog.Status.STARTED,
        entity_type=entity_type,
        entity_id=entity_id,
        payload=payload,
    )


def _finish_log(log: AsyncTaskLog, result: dict) -> dict:
    log.status = AsyncTaskLog.Status.SUCCESS
    log.result = result
    log.save(update_fields=["status", "result", "updated_at"])
    return result


def _fail_log(log: AsyncTaskLog, exc: Exception) -> None:
    log.status = AsyncTaskLog.Status.FAILED
    log.error = str(exc)
    log.save(update_fields=["status", "error", "updated_at"])


@app.task(name="tickets.process_new_ticket")
def process_new_ticket(ticket_id: str) -> dict[str, str]:
    log = _start_log(
        "tickets.process_new_ticket",
        process_new_ticket.request.id or "",
        "ticket",
        ticket_id,
        {"ticket_id": ticket_id},
    )
    try:
        ticket = Ticket.objects.get(id=ticket_id)
        TicketHistory.objects.create(
            ticket=ticket,
            actor=None,
            event_type=TicketHistory.EventType.UPDATED,
            metadata={"async_event": "new_ticket_processing_queued"},
        )
        return _finish_log(
            log,
            {
                "ticket_id": ticket_id,
                "status": "ready_for_future_ai_processing",
            },
        )
    except Exception as exc:
        _fail_log(log, exc)
        raise


@app.task(name="tickets.notify_ticket_change")
def notify_ticket_change(ticket_id: str, action: str) -> dict[str, str]:
    log = _start_log(
        "tickets.notify_ticket_change",
        notify_ticket_change.request.id or "",
        "ticket",
        ticket_id,
        {"ticket_id": ticket_id, "action": action},
    )
    try:
        ticket = Ticket.objects.select_related("requester", "assignee").get(id=ticket_id)
        recipients = [ticket.requester]
        if ticket.assignee and ticket.assignee_id != ticket.requester_id:
            recipients.append(ticket.assignee)

        for recipient in recipients:
            Notification.objects.create(
                recipient=recipient,
                subject=f"Ticket {action}: {ticket.title}",
                body=f"OvaFlow ticket {ticket.id} received event {action}.",
                metadata={"ticket_id": str(ticket.id), "action": action},
            )

        return _finish_log(
            log,
            {
                "ticket_id": ticket_id,
                "action": action,
                "notifications_created": len(recipients),
            },
        )
    except Exception as exc:
        _fail_log(log, exc)
        raise


@app.task(name="tickets.process_ticket_comment")
def process_ticket_comment(ticket_id: str, comment_id: str) -> dict[str, str]:
    log = _start_log(
        "tickets.process_ticket_comment",
        process_ticket_comment.request.id or "",
        "comment",
        comment_id,
        {"ticket_id": ticket_id, "comment_id": comment_id},
    )
    try:
        return _finish_log(
            log,
            {
                "ticket_id": ticket_id,
                "comment_id": comment_id,
                "status": "comment_ready_for_future_ai_processing",
            },
        )
    except Exception as exc:
        _fail_log(log, exc)
        raise


@app.task(name="tickets.process_ticket_attachment")
def process_ticket_attachment(ticket_id: str, attachment_id: str) -> dict[str, str]:
    log = _start_log(
        "tickets.process_ticket_attachment",
        process_ticket_attachment.request.id or "",
        "attachment",
        attachment_id,
        {"ticket_id": ticket_id, "attachment_id": attachment_id},
    )
    try:
        return _finish_log(
            log,
            {
                "ticket_id": ticket_id,
                "attachment_id": attachment_id,
                "status": "attachment_metadata_registered",
            },
        )
    except Exception as exc:
        _fail_log(log, exc)
        raise
