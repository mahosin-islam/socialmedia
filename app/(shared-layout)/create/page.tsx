"use client";
import { createBlogAction } from '@/app/actions';
import { postSchema } from '@/app/schemas/blog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

function CreatePage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition()
  const form = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      contain: ""
    },
  });

  //creat-post

  function onSubmit(values: z.infer<typeof postSchema>) {
    startTransition(async () => {
      await createBlogAction(values)
      toast.success("Successfully created a post");
      router.push("/");
    })
  }
  return (
    <div className='py-12 mx-4'>
      <div className='text-center mb-12'>
        <h2 className='text-4xl font-semibold tracking-tight sm:text-5xl'>Creat post</h2>
        <p className='text-xl text-muted-foreground pt-2'>Share you thorughts with big world </p>
      </div>
      <Card className='w-full max-w-xl mx-auto'>
        <CardHeader>
          <CardTitle>Creat Blog Article</CardTitle>
          <CardDescription>Creat a new blog article..</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className='w-full max-w-xl mx-auto'>
            <FieldGroup className='gap-4'>
              <Controller
                name='title'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Title</FieldLabel>

                    <Input aria-invalid={fieldState.invalid} placeholder="title" {...field} />
                    {fieldState.invalid && fieldState.error && (
                      <FieldError>
                        {fieldState.error.message}
                      </FieldError>
                    )}
                  </Field>
                )}
              />
              <Controller
                name='contain'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Contain</FieldLabel>

                    <Textarea aria-invalid={fieldState.invalid} placeholder="Super cool blog contain " {...field} />
                    {fieldState.invalid && fieldState.error && (
                      <FieldError>
                        {fieldState.error.message}
                      </FieldError>
                    )}
                  </Field>
                )}
              />
              <Button disabled={isPending}>{
                isPending ? "loading.." : "Create post"
              }</Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default CreatePage