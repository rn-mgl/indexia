"use client";

import React from "react";
import FormActions from "@/components/form/FormActions";
import Input from "@/components/form/Input";
import AvatarPicker from "@/components/user/AvatarPicker";
import { PROFILE_SAVED_TOAST } from "@/configs/profile.config";
import { USER_NAME_MAX_LENGTH } from "@/configs/user.config";
import { useAvatarDraft } from "@/hooks/avatar.hook";
import { useForm } from "@/hooks/form.hook";
import { useUser } from "@/hooks/user.hook";
import type { ProfileFormProps } from "@/interfaces/profile.interface";
import { getErrorMessage } from "@/utils/api.util";
import { preloadAvatar } from "@/utils/avatar.util";
import { notify } from "@/utils/toast.util";
import { removeAvatar, updateName, uploadAvatar } from "@/utils/user.util";

// Closing it unmounts it, which is what throws away unsaved changes.
const ProfileEditor = (props: ProfileFormProps) => {
  const { user, onClose } = props;
  const { updateUser } = useUser();
  const { values, handleChange } = useForm({ name: user.name });
  const avatar = useAvatarDraft();

  const [isSaving, setIsSaving] = React.useState(false);

  const name = values.name.trim();
  const isNameChanged = name !== user.name;
  const hasChanges = isNameChanged || avatar.draft.status !== "kept";

  const saveAvatar = async () => {
    switch (avatar.draft.status) {
      case "replaced": {
        const saved = await uploadAvatar(avatar.draft.file);
        await preloadAvatar(saved.image);
        return updateUser(saved);
      }
      case "removed":
        return updateUser(await removeAvatar());
      case "kept":
        return;
    }
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSaving) return;

    setIsSaving(true);
    let isNameSaved = false;

    try {
      // Each part is kept as soon as it is saved, so a retry only sends the rest.
      if (isNameChanged) {
        updateUser(await updateName(name));
        isNameSaved = true;
      }

      await saveAvatar();

      notify.success(PROFILE_SAVED_TOAST);
      onClose();
    } catch (error) {
      console.log(error);
      notify.error({
        title: isNameSaved ? "Your name was saved, but not your picture" : "Couldn't save your profile",
        message: getErrorMessage(error, "Please try again."),
      });
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="fade-in flex w-full flex-col gap-6">
      <AvatarPicker
        name={name}
        savedUrl={user.image}
        draft={avatar.draft}
        isReading={avatar.isReading}
        isDisabled={isSaving}
        onPick={avatar.pick}
        onRemove={avatar.remove}
        onReset={avatar.reset}
      />

      <Input
        label="Name"
        id="name"
        name="name"
        placeholder="Name"
        type="text"
        value={values.name}
        required={true}
        disabled={isSaving}
        maxLength={USER_NAME_MAX_LENGTH}
        autoComplete="name"
        onChange={handleChange}
      />

      <FormActions
        label="Save changes"
        isSaving={isSaving}
        isDisabled={!hasChanges || !name || avatar.isReading}
        onCancel={onClose}
      />
    </form>
  );
};

export default ProfileEditor;
