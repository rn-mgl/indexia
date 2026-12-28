import React from "react";

export const useForm = <Values extends Record<string, string>>(initial: Values) => {
  const [values, setValues] = React.useState(initial);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setValues((previous) => ({ ...previous, [name]: value }));
  };

  return { values, handleChange };
};
