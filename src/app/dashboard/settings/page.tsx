"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { UserCircle, Bell, ShieldCheck, Palette, KeyRound, Mail, Settings as SettingsIcon, Sun, Moon } from 'lucide-react'; // Renamed Settings to SettingsIcon to avoid conflict
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/hooks/use-toast';
import { updateProfile, updateEmail, reauthenticateWithCredential, EmailAuthProvider, updatePassword } from 'firebase/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import LoadingSpinner from '@/components/ui/loading-spinner';

// Schemas for forms
const profileSchema = z.object({
  displayName: z.string().min(2, "Name must be at least 2 characters").max(50, "Name too long"),
});
type ProfileFormValues = z.infer<typeof profileSchema>;

const emailSchema = z.object({
  newEmail: z.string().email("Invalid email address"),
  currentPasswordForEmail: z.string().min(1, "Current password is required"),
});
type EmailFormValues = z.infer<typeof emailSchema>;

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters"),
  confirmNewPassword: z.string(),
}).refine(data => data.newPassword === data.confirmNewPassword, {
  message: "New passwords don't match",
  path: ["confirmNewPassword"],
});
type PasswordFormValues = z.infer<typeof passwordSchema>;


export default function SettingsPage() {
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [isProfileSaving, setIsProfileSaving] = useState(false);
  const [isEmailSaving, setIsEmailSaving] = useState(false);
  const [isPasswordSaving, setIsPasswordSaving] = useState(false);

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { displayName: user?.displayName || "" },
    values: { displayName: user?.displayName || "" }, // Keep form updated if user changes
  });

  const emailForm = useForm<EmailFormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: { newEmail: "", currentPasswordForEmail: "" },
  });

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmNewPassword: "" },
  });

  const handleProfileUpdate = async (values: ProfileFormValues) => {
    if (!user) return;
    setIsProfileSaving(true);
    try {
      await updateProfile(user, { displayName: values.displayName });
      toast({ title: "Profile Updated", description: "Your display name has been updated." });
    } catch (error: any) {
      toast({ title: "Profile Update Failed", description: error.message, variant: "destructive" });
    } finally {
      setIsProfileSaving(false);
    }
  };

  const handleEmailUpdate = async (values: EmailFormValues) => {
    if (!user || !user.email) return;
    setIsEmailSaving(true);
    try {
      const credential = EmailAuthProvider.credential(user.email, values.currentPasswordForEmail);
      await reauthenticateWithCredential(user, credential);
      await updateEmail(user, values.newEmail);
      toast({ title: "Email Updated", description: "Your email address has been updated. Please verify your new email." });
      emailForm.reset();
    } catch (error: any) {
      toast({ title: "Email Update Failed", description: error.message, variant: "destructive" });
    } finally {
      setIsEmailSaving(false);
    }
  };

  const handlePasswordUpdate = async (values: PasswordFormValues) => {
    if (!user || !user.email) return;
     setIsPasswordSaving(true);
    try {
      const credential = EmailAuthProvider.credential(user.email, values.currentPassword);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, values.newPassword);
      toast({ title: "Password Updated", description: "Your password has been successfully changed." });
      passwordForm.reset();
    } catch (error: any)
     {
      toast({ title: "Password Update Failed", description: error.message, variant: "destructive" });
    } finally {
      setIsPasswordSaving(false);
    }
  };

  if (authLoading) {
    return <div className="flex justify-center items-center h-full"><LoadingSpinner size={32}/></div>;
  }


  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <div className="flex items-center">
        <SettingsIcon className="mr-2 h-6 w-6 text-primary" />
        <h1 className="text-2xl font-semibold">Settings</h1>
      </div>
      <p className="text-muted-foreground">
        Manage your profile, security, and application preferences.
      </p>

      {/* Profile Information Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center"><UserCircle className="mr-2 h-5 w-5" /> Profile Information</CardTitle>
          <CardDescription>Update your personal details.</CardDescription>
        </CardHeader>
        <Form {...profileForm}>
          <form onSubmit={profileForm.handleSubmit(handleProfileUpdate)}>
            <CardContent className="space-y-4">
              <FormField
                control={profileForm.control}
                name="displayName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div>
                <Label htmlFor="email_static">Email Address (Cannot be changed here)</Label>
                <Input id="email_static" type="email" value={user?.email || ""} disabled 
                  className="mt-1"
                />
                 <p className="text-xs text-muted-foreground mt-1">To change your email, use the 'Update Email' section below.</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isProfileSaving}>
                {isProfileSaving && <LoadingSpinner className="mr-2 h-4 w-4" />}
                Save Profile
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <Separator />

      {/* Update Email Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center"><Mail className="mr-2 h-5 w-5" /> Update Email</CardTitle>
          <CardDescription>Change the email address associated with your account.</CardDescription>
        </CardHeader>
        <Form {...emailForm}>
          <form onSubmit={emailForm.handleSubmit(handleEmailUpdate)}>
            <CardContent className="space-y-4">
               <FormField
                control={emailForm.control}
                name="newEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="new.email@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={emailForm.control}
                name="currentPasswordForEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                     <p className="text-xs text-muted-foreground">Required to confirm your identity.</p>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isEmailSaving}>
                 {isEmailSaving && <LoadingSpinner className="mr-2 h-4 w-4" />}
                Update Email
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Separator />

      {/* Change Password Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center"><KeyRound className="mr-2 h-5 w-5" /> Change Password</CardTitle>
          <CardDescription>Update your account password.</CardDescription>
        </CardHeader>
         <Form {...passwordForm}>
          <form onSubmit={passwordForm.handleSubmit(handlePasswordUpdate)}>
            <CardContent className="space-y-4">
              <FormField
                control={passwordForm.control}
                name="currentPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={passwordForm.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={passwordForm.control}
                name="confirmNewPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm New Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isPasswordSaving}>
                {isPasswordSaving && <LoadingSpinner className="mr-2 h-4 w-4" />}
                Change Password
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Separator />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center"><Palette className="mr-2 h-5 w-5" /> Theme Preferences</CardTitle>
          <CardDescription>Customize the app appearance. (Theme toggle is in the header)</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Use the <Sun className="inline h-4 w-4" /> / <Moon className="inline h-4 w-4" /> icon in the header to toggle between light and dark themes. Your preference is saved automatically.
          </p>
        </CardContent>
      </Card>
      
      <Separator />
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center"><Bell className="mr-2 h-5 w-5" /> Notifications</CardTitle>
          <CardDescription>Manage your notification preferences. (Coming Soon)</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Notification settings for budget alerts, bill reminders, etc., will be available in a future update.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
