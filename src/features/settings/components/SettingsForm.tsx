'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserPreferences, userPreferencesSchema } from '@/features/settings/types';

export const SettingsForm = () => {
  const [isSaving, setIsSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserPreferences>({
    resolver: zodResolver(userPreferencesSchema),
    defaultValues: {
      displayName: 'Jo Intahson',
      email: 'admin@example.com',
      emailNotifications: true,
      marketingEmails: false,
    },
  });

  const onSubmit = (data: UserPreferences) => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      alert('Settings saved successfully!\n' + JSON.stringify(data, null, 2));
    }, 800);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 divide-y divide-zinc-200 dark:divide-zinc-800"
    >
      {/* Profile Section */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-10 pt-8 md:grid-cols-3">
        <div>
          <h2 className="text-base leading-7 font-semibold text-zinc-900 dark:text-white">
            Profile
          </h2>
          <p className="mt-1 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            This information will be displayed publicly so be careful what you share.
          </p>
        </div>

        <div className="md:col-span-2">
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
            <div className="sm:col-span-4">
              <label
                htmlFor="displayName"
                className="block text-sm leading-6 font-medium text-zinc-900 dark:text-white"
              >
                Display Name
              </label>
              <div className="mt-2">
                <input
                  type="text"
                  id="displayName"
                  {...register('displayName')}
                  className="block w-full rounded-md border-0 py-1.5 text-zinc-900 shadow-sm ring-1 ring-zinc-300 ring-inset placeholder:text-zinc-400 focus:ring-2 focus:ring-blue-600 focus:ring-inset sm:text-sm sm:leading-6 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 dark:focus:ring-blue-500"
                />
                {errors.displayName && (
                  <p className="mt-1 text-sm text-red-500">{errors.displayName.message}</p>
                )}
              </div>
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="email"
                className="block text-sm leading-6 font-medium text-zinc-900 dark:text-white"
              >
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  type="email"
                  {...register('email')}
                  className="block w-full rounded-md border-0 py-1.5 text-zinc-900 shadow-sm ring-1 ring-zinc-300 ring-inset placeholder:text-zinc-400 focus:ring-2 focus:ring-blue-600 focus:ring-inset sm:text-sm sm:leading-6 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 dark:focus:ring-blue-500"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-10 pt-8 md:grid-cols-3">
        <div>
          <h2 className="text-base leading-7 font-semibold text-zinc-900 dark:text-white">
            Notifications
          </h2>
          <p className="mt-1 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            We&apos;ll always let you know about important changes, but you pick what else you want
            to hear about.
          </p>
        </div>

        <div className="md:col-span-2">
          <div className="space-y-6">
            <div className="relative flex gap-x-3">
              <div className="flex h-6 items-center">
                <input
                  id="emailNotifications"
                  type="checkbox"
                  {...register('emailNotifications')}
                  className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:checked:bg-blue-500"
                />
              </div>
              <div className="text-sm leading-6">
                <label
                  htmlFor="emailNotifications"
                  className="font-medium text-zinc-900 dark:text-white"
                >
                  Email Notifications
                </label>
                <p className="text-zinc-500 dark:text-zinc-400">
                  Get notified when someone comments on your post.
                </p>
              </div>
            </div>
            <div className="relative flex gap-x-3">
              <div className="flex h-6 items-center">
                <input
                  id="marketingEmails"
                  type="checkbox"
                  {...register('marketingEmails')}
                  className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:checked:bg-blue-500"
                />
              </div>
              <div className="text-sm leading-6">
                <label
                  htmlFor="marketingEmails"
                  className="font-medium text-zinc-900 dark:text-white"
                >
                  Marketing Emails
                </label>
                <p className="text-zinc-500 dark:text-zinc-400">
                  Receive offers and promotions from our partners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-x-6 pt-8">
        <button
          type="button"
          className="text-sm leading-6 font-semibold text-zinc-900 dark:text-white"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
        >
          {isSaving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
};
