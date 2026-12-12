import { addNotification, getRequest, updateRequest } from './mockDataService.js';

export function processDemoApproval(requestId, decision, comments, manager) {
  const request = getRequest(requestId);
  if (!request) throw new Error('This request could not be found.');
  if (!['Approved', 'Rejected', 'More Information Required'].includes(decision)) {
    throw new Error('Select a valid approval decision.');
  }
  const updated = updateRequest(requestId, {
    approval_status: decision,
    approval_comment: comments,
    approval_manager: manager.full_name,
  }, decision);
  addNotification({
    user_id: request.employee_id,
    request_id: request.id,
    message: `Your request “${request.title}” was updated: ${decision}.`,
  });
  window.dispatchEvent(new Event('workflow-requests-updated'));
  window.dispatchEvent(new Event('workflow-notifications-updated'));
  return updated;
}
