import React, { useEffect, useState } from 'react';
import { getContactEmailParts, getMailtoHref } from '../../utils/contactInfo';

interface ObfuscatedEmailProps {
  className?: string;
  children?: (decoded: string) => React.ReactNode;
}

export const ObfuscatedEmail: React.FC<ObfuscatedEmailProps> = ({
  className = '',
  children,
}) => {
  const [parts, setParts] = useState<{ user: string; domain: string } | null>(null);

  useEffect(() => {
    setParts(getContactEmailParts());
  }, []);

  if (!parts) {
    return (
      <span className={className} aria-label="Direct contact email">
        krishnamaurya2204 [at] gmail [dot] com
      </span>
    );
  }

  const fullEmail = `${parts.user}@${parts.domain}`;

  return (
    <a href={getMailtoHref()} aria-label={fullEmail} className={className}>
      {children ? (
        children(fullEmail)
      ) : (
        <span>
          {parts.user}
          <span aria-hidden="true">&#64;</span>
          {parts.domain}
        </span>
      )}
    </a>
  );
};
