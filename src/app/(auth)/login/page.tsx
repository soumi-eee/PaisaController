"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { signInWithEmailAndPassword, GoogleAuthProvider, GithubAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '@/lib/firebase/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { GithubIcon, Eye, EyeOff } from 'lucide-react'; 
import { FcGoogle } from "react-icons/fc"; // Using react-icons for Google Icon
import LoadingSpinner from '@/components/ui/loading-spinner';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isGithubLoading, setIsGithubLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleEmailLogin = async (values: LoginFormValues) => {
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      toast({ title: "Logged in successfully!" });
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuthLogin = async (providerType: 'google' | 'github') => {
    let provider;
    if (providerType === 'google') {
      provider = new GoogleAuthProvider();
      setIsGoogleLoading(true);
    } else {
      provider = new GithubAuthProvider();
      setIsGithubLoading(true);
    }
    
    try {
      await signInWithPopup(auth, provider);
      toast({ title: `Logged in with ${providerType.charAt(0).toUpperCase() + providerType.slice(1)} successfully!` });
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        title: `${providerType.charAt(0).toUpperCase() + providerType.slice(1)} Login Failed`,
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      if (providerType === 'google') setIsGoogleLoading(false);
      if (providerType === 'github') setIsGithubLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl">Welcome Back!</CardTitle>
        <CardDescription>Enter your credentials to access your PaisaTrack account.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleEmailLogin)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="name@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input 
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••" 
                        {...field} 
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading || isGoogleLoading || isGithubLoading}>
              {isLoading && <LoadingSpinner className="mr-2 h-4 w-4" />}
              Login
            </Button>
          </form>
        </Form>
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" onClick={() => handleOAuthLogin('google')} disabled={isLoading || isGoogleLoading || isGithubLoading}>
            {isGoogleLoading ? <LoadingSpinner className="mr-2 h-4 w-4" /> : <FcGoogle className="mr-2 h-5 w-5" />}
            Google
          </Button>
          <Button variant="outline" onClick={() => handleOAuthLogin('github')} disabled={isLoading || isGoogleLoading || isGithubLoading}>
            {isGithubLoading ? <LoadingSpinner className="mr-2 h-4 w-4" /> : <GithubIcon className="mr-2 h-4 w-4" />}
            GitHub
          </Button>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col space-y-2 text-sm">
        <Link href="/reset-password" passHref className="text-primary hover:underline">
          Forgot password?
        </Link>
        <p className="text-muted-foreground">
          Don't have an account?{' '}
          <Link href="/signup" passHref className="font-semibold text-primary hover:underline">
            Sign up
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
