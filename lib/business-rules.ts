import { ApplicationStatus } from './schema';

// Status flow validation
const statusFlow: Record<ApplicationStatus, ApplicationStatus[]> = {
  'Applied': ['Screening'],
  'Screening': ['Interview Scheduled'],
  'Interview Scheduled': ['Interview Completed'],
  'Interview Completed': ['Offered', 'Rejected'],
  'Offered': [],
  'Rejected': [],
};

export function canTransitionStatus(
  currentStatus: ApplicationStatus,
  newStatus: ApplicationStatus
): { valid: boolean; error?: string } {
  // Can't revert from Rejected
  if (currentStatus === 'Rejected') {
    return {
      valid: false,
      error: "Cannot change status from 'Rejected' to any other status",
    };
  }

  // Can't change if already in the same status
  if (currentStatus === newStatus) {
    return {
      valid: false,
      error: `Application is already in '${newStatus}' status`,
    };
  }

  // Check if transition is allowed
  const allowedTransitions = statusFlow[currentStatus];
  if (!allowedTransitions.includes(newStatus)) {
    return {
      valid: false,
      error: `Cannot transition from '${currentStatus}' to '${newStatus}'. Allowed transitions: ${allowedTransitions.join(', ') || 'None'}`,
    };
  }

  return { valid: true };
}

export function getNextAllowedStatuses(currentStatus: ApplicationStatus): ApplicationStatus[] {
  return statusFlow[currentStatus] || [];
}
