"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { generateIntro } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { Wand2, Loader2, Sparkles } from 'lucide-react';

const initialState = {
  message: '',
  introduction: null,
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Wand2 className="mr-2 h-4 w-4" />
      )}
      Generate Introduction
    </Button>
  );
}

export function AiIntroForm() {
  const [state, formAction] = useFormState(generateIntro, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message !== 'success') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div className="w-full">
      <Card className="bg-card/50 border-accent/30">
        <form action={formAction}>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sparkles className="text-primary" />
              AI-Powered Introduction
            </CardTitle>
            <CardDescription>
              Let AI craft a personalized introduction for you. Fill in your skills and experience to get started.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="skills">Your Skills</Label>
              <Textarea
                id="skills"
                name="skills"
                placeholder="e.g., UI/UX Design, React, Next.js, Motion Graphics, Figma..."
                rows={3}
                required
              />
              {state.errors?.skills && <p className="text-sm text-destructive">{state.errors.skills[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="experience">Your Experience</Label>
              <Textarea
                id="experience"
                name="experience"
                placeholder="e.g., 5 years of experience in creating animated web interfaces for tech startups..."
                rows={4}
                required
              />
               {state.errors?.experience && <p className="text-sm text-destructive">{state.errors.experience[0]}</p>}
            </div>
            <div className="space-y-3">
              <Label>Introduction For:</Label>
              <RadioGroup defaultValue="portfolio" name="requestedContent" className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="portfolio" id="r1" />
                  <Label htmlFor="r1">Portfolio</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="resume" id="r2" />
                  <Label htmlFor="r2">Resume</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cover letter" id="r3" />
                  <Label htmlFor="r3">Cover Letter</Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state.introduction && (
        <Card className="mt-6 bg-green-950/30 border-green-500/30">
          <CardHeader>
            <CardTitle className="font-headline text-lg text-green-400">Generated Introduction</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap">{state.introduction}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
