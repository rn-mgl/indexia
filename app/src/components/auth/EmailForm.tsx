"use client";

import Form from "@/components/form/Form";
import Input from "@/components/form/Input";
import SubmitButton from "@/components/form/SubmitButton";
import { useForm } from "@/hooks/form.hook";
import { useSubmit } from "@/hooks/submit.hook";
import type { EmailFormProps } from "@/interfaces/auth.interface";
import { getErrorMessage, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

// Asks for an email address and has the server send something to it.
const EmailForm = (props: EmailFormProps) => {
  const { values, handleChange } = useForm({ email: "" });
  const { isBusy, submit } = useSubmit();

  const handleSubmit = () =>
    submit(async () => {
      try {
        await requestApi(props.path, "POST", values);

        notify.success({
          title: "Email sent",
          message: props.successMessage,
        });
      } catch (error) {
        console.log(error);
        notify.error({
          title: "Couldn't send email",
          message: getErrorMessage(error, "We couldn't send the email. Please try again."),
        });
      }
    });

  return (
    <Form isBusy={isBusy} onSubmit={handleSubmit} className="flex flex-col items-start justify-center gap-4 w-full">
      <Input
        label="Email"
        id="email"
        name="email"
        placeholder="Email"
        type="email"
        value={values.email}
        required={true}
        onChange={handleChange}
      />

      <SubmitButton label={props.buttonLabel} busyLabel="Sending" isBusy={isBusy} />
    </Form>
  );
};

export default EmailForm;
