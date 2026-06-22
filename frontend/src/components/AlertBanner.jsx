import React from 'react';
import { Alert } from 'react-bootstrap';
import { Check, X } from 'lucide-react';

export default function AlertBanner({ alert }) {
  if (!alert) return null;
  const Variant = alert.type === 'success' ? 'success' : 'danger';
  const Icon = alert.type === 'success' ? Check : X;
  return (
    <Alert variant={Variant} className="d-flex align-items-center mb-3" onClose={() => { }} dismissible>
      <Icon className="me-2" size={18} />
      <span>{alert.message}</span>
    </Alert>
  );
}
