interface Props {
  message: string;
}

function ErrorMessage({ message }: Props) {
  return (
    <div className="bg-red-100 text-red-700 p-4 rounded mb-4">
      {message}
    </div>
  );
}

export default ErrorMessage;