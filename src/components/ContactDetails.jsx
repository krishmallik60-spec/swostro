import React from 'react';
import { CustomIcon } from './SwostroSvgs';

const CONTACT_DETAILS = [
  { label: 'Phone', value: '+977 982-6071159', href: 'tel:+9779826071159', icon: 'phone' },
  { label: 'Alternate phone', value: '+977 9810111093', href: 'tel:+9779810111093', icon: 'phone' },
  { label: 'Email', value: 'swostroadmin@gmail.com', href: 'mailto:swostroadmin@gmail.com', icon: 'mail' },
  { label: 'Address', value: 'Kathmandu, Nepal', icon: 'location' },
];

export default function ContactDetails() {
  return (
    <dl className="mt-8 space-y-3">
      {CONTACT_DETAILS.map(({ label, value, href, icon }) => (
        <div
          key={label}
          className="flex items-center gap-3.5 rounded-2xl border border-mint-deep/70 bg-[#F7FBFA] p-4"
        >
          <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-teal shadow-xs">
            <CustomIcon name={icon} className="h-[18px] w-[18px]" />
          </span>
          <div>
            <dt className="text-[11px] font-medium text-ink-muted">{label}</dt>
            <dd className="text-sm font-semibold text-ink">
              {href ? <a href={href} className="transition hover:text-teal hover:underline">{value}</a> : value}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
