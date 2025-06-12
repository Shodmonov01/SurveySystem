import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Card } from './ui/card'
import { Eye } from 'lucide-react'
import { Button } from './ui/button'

export function SurveySettings() {
    return (
        <div className='space-y-6'>
            <Card className='space-y-6 p-4'>
                <div>
                    <h3 className='font-medium'>Question Settings</h3>
                    <p className='text-xs text-muted-foreground'>Edit the selected question</p>
                </div>
                <div className='flex items-center justify-center rounded-lg border border-dashed p-8'>
                    <p className='text-sm text-muted-foreground'>Select a question to edit its properties</p>
                </div>
            </Card>
            <Card className='space-y-6 p-4'>
                <div className='space-y-4'>
                    <div>
                        <h3 className='font-medium'>Banner Image</h3>
                        <p className='text-xs text-muted-foreground'>Add a banner image to your survey</p>
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor='banner-url'>Banner Image URL</Label>
                        <Input id='banner-url' placeholder='Enter image URL' className='w-full' />
                        <p className='text-xs text-muted-foreground'>Recommended size: 800×420 pixels</p>
                    </div>
                </div>
            </Card>

            <Card className='space-y-6 p-4'>
                <div className='space-y-4'>
                    <div>
                        <h3 className='font-medium'>Survey Theme</h3>
                        <p className='text-xs text-muted-foreground'>Customize the appearance of your survey</p>
                    </div>
                    <div className='space-y-4'>
                        <div>
                            <Label htmlFor='primary-color'>Primary Color</Label>
                            <div className='mt-2 flex items-center gap-4'>
                                <div className='h-10 w-full overflow-hidden rounded-md border'>
                                    <Input
                                        type='color'
                                        id='primary-color'
                                        defaultValue='#3b82f6'
                                        className='h-10 w-[100%] cursor-pointer border-0'
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <Label htmlFor='background-color'>Background Color</Label>
                            <div className='mt-2 flex items-center gap-4'>
                                <div className='h-10 w-full overflow-hidden rounded-md border'>
                                    <Input
                                        type='color'
                                        id='background-color'
                                        defaultValue='#ffffff'
                                        className='h-10 w-[100%] cursor-pointer border-0'
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
      
            <Card className='space-y-6 p-4'>
                <div className=''>
                    <h2 className='font-medium text-gray-900'>Survey Actions</h2>
                </div>
                <div className='border-t border-gray-200'></div>
                <div className=''>
                    <div className='flex justify-between items-center py-1'>
                        <span className='text-gray-600'>Created</span>
                        <span className='text-gray-900'>04.05.2025</span>
                    </div>
                    <div className='flex justify-between items-center py-1'>
                        <span className='text-gray-600'>Last updated</span>
                        <span className='text-gray-900'>04.05.2025</span>
                    </div>
                    <div className='flex justify-between items-center py-1'>
                        <span className='text-gray-600'>Questions</span>
                        <span className='text-gray-900'>2</span>
                    </div>
                </div>
                <div className='border-t border-gray-200'></div>
                <div className='flex items-center justify-between'>
                    <Button variant='minimal'>
                        <Eye className='w-5 h-5 mr-2' />
                        <span>Preview</span>
                    </Button>
                    <Button className='px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50'>
                        Activate Survey
                    </Button>
                </div>
            </Card>
        </div>
    )
}
