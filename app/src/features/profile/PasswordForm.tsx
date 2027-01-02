"use client";

import Form from "@/components/form/Form";
import FormActions from "@/components/form/FormActions";
import Input from "@/components/form/Input";
import { AUTH_ACTIONS, AUTH_API_PATH, PASSWORD_MISMATCH_TOAST } from "@/configs/auth.config";
import { PASSWORD_CHANGED_TOAST, PROFILE_COPY } from "@/configs/profile.config";
import { useForm } from "@/hooks/form.hook";
import { useSubmit } from "@/hooks/submit.hook";
import type { ProfileFormProps } from "@/interfaces/profile.interface";
import ApiError from "@/libs/api.lib";
import { getErrorMessage, goToLogin, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

const PasswordForm = (props: ProfileFormProps) => {
  const { values, handleChange } = useForm({ current: "", password: "", confirmation: "" });
  const { isBusy, submit } = useSubmit();

  const handleSubmit = () =>
    submit(async () => {
      if (values.password !== values.confirmation) {
        notify.error(PASSWORD_MISMATCH_TOAST);
        return;
      }

      try {
        await requestApi(`${AUTH_API_PATH}/me?action=${AUTH_ACTIONS.password}`, "PATCH", {
          current_password: values.current,
          new_password: values.password,
        });

        notify.success(PASSWORD_CHANGED_TOAST);
        props.onClose();
      } catch (error) {
        console.log(error);

        // A wrong password answers 400, so this means the session has ended.
        if (error instanceof ApiError && error.status === 401) return goToLogin();

        notify.error({
          title: "Couldn't change your password",
          message: getErrorMessage(error, "Please try again."),
        });
      }
    });

  return (
    <Form isBusy={isBusy} onSubmit={handleSubmit} className="fade-in flex w-full flex-col gap-4">
      <div>
        <p className="font-header font-bold text-text">{PROFILE_COPY.passwordTitle}</p>
        <p className="font-body text-xs text-text/50">{PROFILE_COPY.passwordDescription}</p>
      </div>

      {/* Tells password managers which account this is. */}
      <input type="text" name="username" autoComplete="username" value={props.user.email} readOnly hidden />

      <Input
        label="Current password"
        id="current"
        name="current"
        placeholder="Current password"
        type="password"
        value={values.current}
        required={true}
        autoFocus
        autoComplete="current-password"
        onChange={handleChange}
      />

      <Input
        label="New password"
        id="password"
        name="password"
        placeholder="New password"
        type="password"
        value={values.password}
        required={true}
        autoComplete="new-password"
        onChange={handleChange}
      />

      <Input
        label="Repeat new password"
        id="confirmation"
        name="confirmation"
        placeholder="Repeat new password"
        type="password"
        value={values.confirmation}
        required={true}
        autoComplete="new-password"
        onChange={handleChange}
      />

      <FormActions label="Change password" isSaving={isBusy} onCancel={props.onClose} />
    </Form>
  );
};

export default PasswordForm;
