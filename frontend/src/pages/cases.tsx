import { PlusIcon, ListIcon } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/empty-state';

export function Cases() {
  return (
    <div className="space-y-6 py-6 mx-6">
      <PageHeader
        heading="Cases"
        text="Manage follow-up cases from survey responses."
        actions={
          <Button>
            <PlusIcon className="mr-2 h-4 w-4" />
            Create Case
          </Button>
        }
      />

      <div className="rounded-lg border">
        <EmptyState
          icon={<ListIcon className="h-10 w-10 text-muted-foreground" />}
          title="No cases available"
          description="Cases are created when survey responses need follow-up action."
          action={
            <Button variant="outline">
              <PlusIcon className="mr-2 h-4 w-4" />
              Create Manual Case
            </Button>
          }
        />
      </div>
    </div>
  );
}