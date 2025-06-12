import { useState } from 'react'
import {
    CopyIcon,
    Trash2Icon,
    PlusIcon,
    ChevronUpIcon,
    ChevronDownIcon,
    CornerDownRightIcon,
    AlertTriangleIcon,
    HashIcon,
    ListIcon,
    MessageSquareIcon,
    CheckSquareIcon
} from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

type QuestionType = 'nps' | 'open' | 'multiple' | 'yesno' | 'rating'

interface Question {
    id: string
    type: QuestionType
    text: string
    required?: boolean
    scale?: {
        min: number
        max: number
        minLabel?: string
        maxLabel?: string
    }
    placeholder?: string
    options?: string[]
}

interface SurveyQuestionsProps {
    questions: Question[]
    setQuestions: (questions: Question[]) => void
}

export function SurveyQuestions({ questions, setQuestions, surveyType }: SurveyQuestionsProps) {
    const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null)

    const handleAddQuestion = (type: QuestionType) => {
        const newQuestion: Question = {
            id: Date.now().toString(),
            type,
            text: getDefaultQuestionText(type),
            required: type === 'nps' || type === 'rating', 
        };

        if (type === 'nps' && surveyType === 'NPS Survey') {
            newQuestion.scale = { min: 0, max: 10, minLabel: 'Not at all likely', maxLabel: 'Extremely likely' };
        } else if (type === 'rating' && surveyType === 'CSAT Survey') {
            newQuestion.scale = { min: 1, max: 5 };
        } else if (type === 'open') {
            newQuestion.placeholder = 'Type your answer here...';
        } else if (type === 'multiple') {
            newQuestion.options = ['Option 1', 'Option 2', 'Option 3'];
        } else if (type === 'rating' && surveyType !== 'CSAT Survey') {
            newQuestion.scale = { min: 1, max: 5 };
        }

        setQuestions([...questions, newQuestion]);
    };

    const getDefaultQuestionText = (type: QuestionType): string => {
        switch (type) {
            case 'nps':
                return 'How likely are you to recommend our service to others?'
            case 'open':
                return 'What feedback do you have for us?'
            case 'multiple':
                return 'Which of the following options best describes your experience?'
            case 'yesno':
                return 'Were you satisfied with our service?'
            case 'rating':
                return 'How would you rate your experience?'
            default:
                return 'New Question'
        }
    }

    const getQuestionIcon = (type: QuestionType) => {
        switch (type) {
            case 'nps':
                return <HashIcon className='h-4 w-4' />
            case 'open':
                return <MessageSquareIcon className='h-4 w-4' />
            case 'multiple':
                return <ListIcon className='h-4 w-4' />
            case 'yesno':
                return <CheckSquareIcon className='h-4 w-4' />
            case 'rating':
                return <HashIcon className='h-4 w-4' />
            default:
                return <AlertTriangleIcon className='h-4 w-4' />
        }
    }

    const handleUpdateQuestion = (id: string, field: keyof Question, value: any) => {
        setQuestions(questions.map(q => (q.id === id ? { ...q, [field]: value } : q)))
    }

    const handleDuplicateQuestion = (id: string) => {
        const questionToDuplicate = questions.find(q => q.id === id)
        if (questionToDuplicate) {
            const duplicatedQuestion = {
                ...questionToDuplicate,
                id: Date.now().toString()
            }
            setQuestions([...questions, duplicatedQuestion])
        }
    }

    const handleDeleteQuestion = (id: string) => {
        setQuestions(questions.filter(q => q.id !== id))
        if (selectedQuestionId === id) {
            setSelectedQuestionId(null)
        }
    }

    const moveQuestionUp = (index: number) => {
        if (index <= 0) return // Can't move up if already at the top
        
        const newQuestions = [...questions]
        const temp = newQuestions[index]
        newQuestions[index] = newQuestions[index - 1]
        newQuestions[index - 1] = temp
        
        setQuestions(newQuestions)
    }

    const moveQuestionDown = (index: number) => {
        if (index >= questions.length - 1) return // Can't move down if already at the bottom
        
        const newQuestions = [...questions]
        const temp = newQuestions[index]
        newQuestions[index] = newQuestions[index + 1]
        newQuestions[index + 1] = temp
        
        setQuestions(newQuestions)
    }

    return (
        <div className='space-y-6 pb-6'>
            <div className='flex items-center justify-between'>
                <h2 className='text-lg font-medium'>Survey Questions</h2>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button>
                            <PlusIcon className='h-4 w-4 mr-2' />
                            Add Question
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align='end'>
                        <DropdownMenuItem onClick={() => handleAddQuestion('nps')}>
                            <HashIcon className='h-4 w-4 mr-2' />
                            <span>NPS Question</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAddQuestion('open')}>
                            <MessageSquareIcon className='h-4 w-4 mr-2' />
                            <span>Open Question</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAddQuestion('multiple')}>
                            <ListIcon className='h-4 w-4 mr-2' />
                            <span>Multiple Choice</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAddQuestion('yesno')}>
                            <CheckSquareIcon className='h-4 w-4 mr-2' />
                            <span>Yes/No Question</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAddQuestion('rating')}>
                            <HashIcon className='h-4 w-4 mr-2' />
                            <span>Rating Question</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className='space-y-4'>
                {questions.map((question, index) => (
                    <Card
                        key={question.id}
                        className={selectedQuestionId === question.id ? 'border-primary shadow-sm' : ''}
                        onClick={() => setSelectedQuestionId(question.id)}
                    >
                        <CardHeader className='flex flex-row items-start justify-between p-4 pb-2'>
                            <div className='flex items-center space-x-2'>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className='flex h-6 w-6 items-center justify-center rounded-md bg-muted text-xs'>
                                                {index + 1}
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent>Question {index + 1}</TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                                <div className='flex flex-col'>
                                    <div className='flex items-center gap-2'>
                                        {getQuestionIcon(question.type)}
                                        <Badge
                                            variant='outline'
                                            className='capitalize text-xs font-normal px-2 py-0 h-5'
                                        >
                                            {question.type === 'nps'
                                                ? 'NPS'
                                                : question.type === 'multiple'
                                                ? 'Multiple Choice'
                                                : question.type === 'yesno'
                                                ? 'Yes/No'
                                                : question.type === 'open'
                                                ? 'Open Text'
                                                : 'Rating'}
                                        </Badge>
                                        {question.required && (
                                            <Badge variant='outline' className='text-xs font-normal px-2 py-0 h-5'>
                                                Required
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className='flex items-center space-x-1'>
                            <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button 
                                                    onClick={e => {
                                                        e.stopPropagation()
                                                        moveQuestionUp(index)
                                                    }}
                                                    variant="minimal" 
                                                    disabled={index === 0}
                                                >
                                                    <ChevronUpIcon className='h-4 w-4' />
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>Move Up</TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button 
                                                    onClick={e => {
                                                        e.stopPropagation()
                                                        moveQuestionDown(index)
                                                    }}
                                                   variant="minimal"
                                                    disabled={index === questions.length - 1}
                                                >
                                                    <ChevronDownIcon className='h-4 w-4' />
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>Move Down</TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                onClick={e => {
                                                    e.stopPropagation()
                                                    handleDuplicateQuestion(question.id)
                                                }}
                                                variant="minimal"
                                                
                                            >
                                                <CopyIcon className='h-4 w-4' />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>Duplicate</TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                onClick={e => {
                                                    e.stopPropagation()
                                                    handleDeleteQuestion(question.id)
                                                }}
                                              variant="minimal"
                                            
                                            >
                                                <Trash2Icon className='h-4 w-4' />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>Delete</TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                                  
                            </div>
                        </CardHeader>
                        <CardContent className='p-4 pt-0'>
                            <div className='space-y-3'>
                                <div>
                                    <Input
                                        value={question.text}
                                        onChange={e => handleUpdateQuestion(question.id, 'text', e.target.value)}
                                        placeholder='Enter question text'
                                        className='w-full'
                                    />
                                </div>

                                {question.type === 'nps' && question.scale && (
                                    <div className='space-y-3'>
                                        <div className='flex gap-4 pt-2'>
                                            {Array.from({ length: question.scale.max - question.scale.min + 1 }).map(
                                                (_, i) => (
                                                    <div
                                                        key={i}
                                                        className='flex h-10 w-10 items-center justify-center rounded-full border'
                                                    >
                                                        {i + question.scale!.min}
                                                    </div>
                                                )
                                            )}
                                        </div>
                                        <div className='flex justify-between text-xs text-muted-foreground'>
                                            <span>{question.scale.minLabel}</span>
                                            <span>{question.scale.maxLabel}</span>
                                        </div>
                                    </div>
                                )}

                                

                                {question.type === 'multiple' && question.options && (
                                    <div className='space-y-2'>
                                        {question.options.map((option, optionIndex) => (
                                            <div key={optionIndex} className='flex items-center gap-2'>
                                                <div className='flex h-4 w-4 items-center justify-center rounded-full border' />
                                                <Input
                                                    value={option}
                                                    onChange={e => {
                                                        const updatedOptions = [...question.options!]
                                                        updatedOptions[optionIndex] = e.target.value
                                                        handleUpdateQuestion(question.id, 'options', updatedOptions)
                                                    }}
                                                    className='flex-1'
                                                />
                                                <Button
                                                    variant='ghost'
                                                    size='icon'
                                                    className='h-8 w-8'
                                                    onClick={() => {
                                                        const updatedOptions = question.options!.filter(
                                                            (_, i) => i !== optionIndex
                                                        )
                                                        handleUpdateQuestion(question.id, 'options', updatedOptions)
                                                    }}
                                                >
                                                    <Trash2Icon className='h-4 w-4' />
                                                </Button>
                                            </div>
                                        ))}
                                        <Button
                                            variant='outline'
                                            size='sm'
                                            className='mt-2'
                                            onClick={() => {
                                                const updatedOptions = [
                                                    ...question.options!,
                                                    `Option ${question.options!.length + 1}`
                                                ]
                                                handleUpdateQuestion(question.id, 'options', updatedOptions)
                                            }}
                                        >
                                            <PlusIcon className='mr-2 h-4 w-4' />
                                            Add Option
                                        </Button>
                                    </div>
                                )}

                                {question.type === 'yesno' && (
                                    <div className='flex gap-4 pt-2'>
                                        <div className='flex items-center gap-2 rounded-md border p-2 px-4'>
                                            <div className='h-4 w-4 rounded border' />
                                            <span>Yes</span>
                                        </div>
                                        <div className='flex items-center gap-2 rounded-md border p-2 px-4'>
                                            <div className='h-4 w-4 rounded border' />
                                            <span>No</span>
                                        </div>
                                    </div>
                                )}

                                {question.type === 'rating' && question.scale && (
                                    <div className='flex justify-start gap-2 pt-2'>
                                        {Array.from({ length: question.scale.max }).map((_, i) => (
                                            <div
                                                key={i}
                                                className='flex h-8 w-8 items-center justify-center rounded-md border'
                                            >
                                                {i + 1}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {questions.length === 0 && (
                    <div className='flex flex-col items-center justify-center rounded-md border border-dashed p-8 py-12'>
                        <div className='rounded-full bg-primary/10 p-3'>
                            <CornerDownRightIcon className='h-6 w-6 text-primary' />
                        </div>
                        <h3 className='mt-3 text-sm font-medium'>No questions added</h3>
                        <p className='mt-1 text-sm text-muted-foreground'>Get started by adding your first question</p>
                        <Button className='mt-4' onClick={() => handleAddQuestion('nps')}>
                            <PlusIcon className='mr-2 h-4 w-4' />
                            Add Question
                        </Button>
                    </div>
                )}

                <div>
                    <Card className='flex flex-wrap gap-4 p-4'>
                        <Button onClick={() => handleAddQuestion('nps')} variant="outline">
                            <HashIcon className='h-4 w-4 mr-2' />
                            <span>NPS Question</span>
                        </Button>
                        <Button onClick={() => handleAddQuestion('open')} variant="outline">
                            <MessageSquareIcon className='h-4 w-4 mr-2' />
                            <span>Open Question</span>
                        </Button>
                        <Button onClick={() => handleAddQuestion('multiple')} variant="outline">
                            <ListIcon className='h-4 w-4 mr-2' />
                            <span>Multiple Choice</span>
                        </Button>
                        <Button onClick={() => handleAddQuestion('yesno')} variant="outline">
                            <CheckSquareIcon className='h-4 w-4 mr-2' />
                            <span>Yes/No Question</span>
                        </Button>
                        <Button onClick={() => handleAddQuestion('rating')} variant="outline">
                            <HashIcon className='h-4 w-4 mr-2' />
                            <span>Rating Question</span>
                        </Button>
                    </Card>
                </div>
            </div>
        </div>
    )
}