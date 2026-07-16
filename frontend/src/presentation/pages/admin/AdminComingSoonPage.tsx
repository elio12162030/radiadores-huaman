import type { ComponentType } from 'react';
import { Card, CardBody } from '@/presentation/components/common';

type AdminComingSoonPageProps = {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
};

export function AdminComingSoonPage({ title, description, icon: Icon }: AdminComingSoonPageProps) {
  return (
    <Card variant="bordered" className="max-w-2xl">
      <CardBody>
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary-50 text-primary-700">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-primary-700">Panel administrativo</p>
            <h1 className="mt-1 font-heading text-2xl font-bold text-slate-950">{title}</h1>
            <p className="mt-2 text-sm text-slate-600">{description}</p>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
