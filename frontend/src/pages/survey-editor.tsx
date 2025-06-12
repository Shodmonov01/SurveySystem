import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeftIcon, EyeIcon, SaveIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SurveyQuestions } from '@/components/survey-questions';
import { SurveySettings } from '@/components/survey-settings';
import { Badge } from '@/components/ui/badge';
import apiClient from '@/api/api';

export function SurveyEditor() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isNew = id === undefined;

    const [survey, setSurvey] = useState({
        title: isNew ? 'Customer Satisfaction Survey' : '',
        description: isNew ? 'Help us improve by sharing your feedback' : '',
        type: 'CSAT Survey',
        businessUnit: 'Claims Management',
        welcomeMessage: 'Thank you for taking the time to provide feedback.',
        completionMessage: 'Thank you for your feedback! Your response has been recorded.',
        status: 'draft',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        questions: isNew
            ? [
                  {
                      id: '1',
                      type: 'rating',
                      text: 'How satisfied are you with our service?',
                      required: true,
                      scale: { min: 1, max: 5 },
                  },
              ]
            : [],
    });

    const handleChange = (field: string, value: string) => {
        if (field === 'type') {
            // Reset questions based on survey type
            const newQuestions =
                value === 'NPS Survey'
                    ? [
                          {
                              id: '1',
                              type: 'nps',
                              text: 'How likely are you to recommend our service to others?',
                              required: true,
                              scale: { min: 0, max: 10, minLabel: 'Not at all likely', maxLabel: 'Extremely likely' },
                          },
                          {
                              id: '2',
                              type: 'open',
                              text: 'What is the primary reason for your score?',
                              required: false,
                              placeholder: 'Type your answer here...',
                          },
                      ]
                    : [
                          {
                              id: '1',
                              type: 'rating',
                              text: 'How satisfied are you with our service?',
                              required: true,
                              scale: { min: 1, max: 5 }, // Reset to CSAT default
                          },
                      ];
            setSurvey({ ...survey, [field]: value, questions: newQuestions });
        } else {
            setSurvey({ ...survey, [field]: value });
        }
    };

    const handleBack = () => {
        navigate('/surveys');
    };

    const handleSave = async () => {
        try {
            const surveyData = {
                title: survey.title,
                description: survey.description,
                survey_type: survey.type === 'NPS Survey' ? 'nps' : 'csat',
                business_unit: getBusinessUnitId(survey.businessUnit),
                welcome_message: survey.welcomeMessage,
                completion_message: survey.completionMessage,
                is_active: survey.status !== 'draft',
                questions: survey.questions
                    .map((question, index) => {
                        if (question.type === 'nps') {
                            return {
                                text: question.text,
                                question_type: 'nps',
                                order: index,
                                is_required: question.required,
                                options: Array.from({ length: 11 }, (_, i) => ({
                                    text: i.toString(),
                                    order: i,
                                })),
                            };
                        } else if (question.type === 'open') {
                            return {
                                text: question.text,
                                question_type: 'open_text',
                                order: index,
                                is_required: question.required,
                                options: [{ text: question.placeholder || '' }],
                            };
                        } else if (question.type === 'multiple') {
                            return {
                                text: question.text,
                                question_type: 'multiple_choice',
                                order: index,
                                is_required: question.required,
                                options:
                                    question.options?.map((option, optIndex) => ({
                                        text: option,
                                        order: optIndex,
                                    })) || [],
                            };
                        } else if (question.type === 'yesno') {
                            return {
                                text: question.text,
                                question_type: 'multiple_choice',
                                order: index,
                                is_required: question.required,
                                options: [
                                    { text: 'Yes', order: 0 },
                                    { text: 'No', order: 1 },
                                ],
                            };
                        } else if (question.type === 'rating') {
                            return {
                                text: question.text,
                                question_type: 'rating',
                                order: index,
                                is_required: question.required,
                                options: Array.from({ length: question.scale?.max || 5 }, (_, i) => ({
                                    order: i,
                                })),
                            };
                        }
                        return null;
                    })
                    .filter((q): q is NonNullable<typeof q> => q !== null),
            };

            const token =
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzc3ODc1NzQ2LCJpYXQiOjE3NDYzMzk3NDYsImp0aSI6IjJjYTYwZWJjMTNmMDQ2OTA5NmM0Yzk3YjEzZDkzZmJlIiwidXNlcl9pZCI6MX0.Ubgn-HSwxTjl36uyv59lr80UxEMgRw1XIjOKNdsxU2M';
            await apiClient.post('/surveys/create', surveyData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            navigate('/surveys');
        } catch (error: any) {
            console.error('Failed to save survey:', error);
            if (error.response) {
                console.error('Response status:', error.response.status);
                console.error('Response headers:', error.response.headers);
                console.error('Response data:', error.response.data);
            } else if (error.request) {
                console.error('No response received:', error.request);
            } else {
                console.error('Error setting up request:', error.message);
            }
        }
    };

    const getBusinessUnitId = (unit: string): number => {
        const units: { [key: string]: number } = {
            'Claims Management': 1,
            'Customer Support': 2,
            Sales: 3,
            Marketing: 4,
        };
        return units[unit] || 1;
    };

    return (
        <div className="py-6 mx-6">
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="minimal" size="sm" onClick={handleBack}>
                        <ArrowLeftIcon className="h-4 w-4 mr-2" />
                        Back
                    </Button>
                    <h1 className="text-xl font-semibold">{isNew ? 'Create New Survey' : 'Edit Survey'}</h1>
                    <Badge variant="draft">Draft</Badge>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                        <EyeIcon className="h-4 w-4 mr-2" />
                        Preview
                    </Button>
                    <Button size="sm" onClick={handleSave}>
                        <SaveIcon className="h-4 w-4 mr-2" />
                        Save Survey
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 space-y-6">
                    <div className="space-y-4 rounded-md border p-4">
                        <div>
                            <Label htmlFor="title">Survey Title</Label>
                            <Input
                                id="title"
                                value={survey.title}
                                onChange={(e) => handleChange('title', e.target.value)}
                                className="mt-1"
                            />
                        </div>
                        <div>
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                value={survey.description}
                                onChange={(e) => handleChange('description', e.target.value)}
                                className="mt-1 min-h-[100px] resize-y"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="type">Survey Type</Label>
                                <Select value={survey.type} onValueChange={(value) => handleChange('type', value)}>
                                    <SelectTrigger id="type" className="mt-1">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="CSAT Survey">CSAT Survey</SelectItem>
                                        <SelectItem value="NPS Survey">NPS Survey</SelectItem>
                                        <SelectItem value="Custom Survey">Custom Survey</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="businessUnit">Business Unit</Label>
                                <Select
                                    value={survey.businessUnit}
                                    onValueChange={(value) => handleChange('businessUnit', value)}
                                >
                                    <SelectTrigger id="businessUnit" className="mt-1">
                                        <SelectValue placeholder="Select business unit" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Claims Management">Claims Management</SelectItem>
                                        <SelectItem value="Customer Support">Customer Support</SelectItem>
                                        <SelectItem value="Sales">Sales</SelectItem>
                                        <SelectItem value="Marketing">Marketing</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 rounded-md border p-4">
                        <div>
                            <Label htmlFor="welcomeMessage">Welcome Message</Label>
                            <Textarea
                                id="welcomeMessage"
                                value={survey.welcomeMessage}
                                onChange={(e) => handleChange('welcomeMessage', e.target.value)}
                                className="mt-1 resize-none"
                                placeholder="Enter a welcome message for your survey"
                            />
                        </div>
                        <div>
                            <Label htmlFor="completionMessage">Completion Message</Label>
                            <Textarea
                                id="completionMessage"
                                value={survey.completionMessage}
                                onChange={(e) => handleChange('completionMessage', e.target.value)}
                                className="mt-1 resize-none"
                                placeholder="Enter a message to display when the survey is completed"
                            />
                        </div>
                    </div>

                    <SurveyQuestions
                        questions={survey.questions}
                        setQuestions={(questions) => setSurvey({ ...survey, questions })}
                        surveyType={survey.type} // Pass survey type for question defaults
                    />
                </div>

                <div className="col-span-1">
                    <SurveySettings />
                </div>
            </div>
        </div>
    );
}