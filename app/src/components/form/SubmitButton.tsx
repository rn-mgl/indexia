const SubmitButton = (props: { label: string }) => (
  <button
    type="submit"
    className="w-full p-2 rounded-lg bg-primary text-background font-body text-sm font-bold text-center"
  >
    {props.label}
  </button>
);

export default SubmitButton;
