import { PlusIcon, ZapIcon } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/empty-state';

export function Triggers() {
  return (
    <div className="space-y-6 py-6 mx-6">
      <PageHeader
        heading="Triggers"
        text="Automate survey delivery based on events or schedules."
        actions={
          <Button>
            <PlusIcon className="mr-2 h-4 w-4" />
            Create Trigger
          </Button>
        }
      />

      <div className="rounded-lg border">
        <EmptyState
          icon={<ZapIcon className="h-10 w-10 text-muted-foreground" />}
          title="No triggers created"
          description="Triggers automatically send surveys based on events or schedules."
          action={
            <Button>
              <PlusIcon className="mr-2 h-4 w-4" />
              Create Trigger
            </Button>
          }
        />
      </div>
    </div>
  );
}