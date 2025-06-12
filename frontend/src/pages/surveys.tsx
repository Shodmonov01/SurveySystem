import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardPlusIcon } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/empty-state';
import { setCookie } from '@/lib/cookies';
import apiClient from '@/api/api';

export function Surveys() {
  const navigate = useNavigate();
  const [surveys, setSurveys] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 5; // Adjust based on backend configuration

  useEffect(() => {
    const fetchSurveys = async () => {
      try {
        const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzc3ODc1NzQ2LCJpYXQiOjE3NDYzMzk3NDYsImp0aSI6IjJjYTYwZWJjMTNmMDQ2OTA5NmM0Yzk3YjEzZDkzZmJlIiwidXNlcl9pZCI6MX0.Ubgn-HSwxTjl36uyv59lr80UxEMgRw1XIjOKNdsxU2M';
        setCookie('authToken', token);

        const response = await apiClient.get(`/surveys/my/?page=${currentPage}`);
        setSurveys(response.data.results);
        setTotalPages(Math.ceil(response.data.count / itemsPerPage));
        setLoading(false);
      } catch (err: any) {
        console.error('Failed to fetch surveys:', err);
        setError('Failed to load surveys. Please try again later.');
        setLoading(false);
        if (err.response) {
          console.error('Response status:', err.response.status);
          console.error('Response headers:', err.response.headers);
          console.error('Response data:', err.response.data);
        } else if (err.request) {
          console.error('No response received:', err.request);
        } else {
          console.error('Error setting up request:', err.message);
        }
      }
    };

    fetchSurveys();
  }, [currentPage]);

  const handleCreateSurvey = () => {
    navigate('/surveys/new');
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      setLoading(true);
    }
  };

  return (
    <div className="space-y-6 py-6 mx-6">
      <PageHeader
        heading="Surveys"
        actions={
          <Button onClick={handleCreateSurvey}>
            <ClipboardPlusIcon className="mr-2 h-4 w-4" />
            Create Survey
          </Button>
        }
      />

      <div className="rounded-md border">
        {loading ? (
          <div className="p-4 text-center">Loading surveys...</div>
        ) : error ? (
          <EmptyState
            icon={<ClipboardPlusIcon className="h-10 w-10 text-muted-foreground" />}
            title="Error loading surveys"
            description={error}
            action={
              <Button onClick={() => window.location.reload()}>Retry</Button>
            }
          />
        ) : surveys.length > 0 ? (
          <>
            <div className="divide-y">
              {surveys.map((survey) => (
                <div
                  key={survey.id}
                  className="flex items-center justify-between p-4 hover:bg-muted/50"
                >
                  <div className="grid gap-1">
                    <h3 className="font-medium">{survey.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      Created on {new Date(survey.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/surveys/${survey.id}`)}
                    >
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            {totalPages > 1 && (
              <div className="flex justify-between items-center p-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <span>
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        ) : (
          <EmptyState
            icon={<ClipboardPlusIcon className="h-10 w-10 text-muted-foreground" />}
            title="No surveys created yet"
            description="Get started by creating your first survey."
            action={
              <Button onClick={handleCreateSurvey}>Create Survey</Button>
            }
          />
        )}
      </div>
    </div>
  );
}